package com.dutchconcepts.capacitor.barcodescanner;

import static android.content.Context.MODE_PRIVATE;

import android.Manifest;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.hardware.Camera;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.util.Base64;
import android.util.Log;
import android.view.ViewGroup;
import android.widget.FrameLayout;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.NativePlugin;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.BinaryBitmap;
import com.google.zxing.MultiFormatReader;
import com.google.zxing.RGBLuminanceSource;
import com.google.zxing.Reader;
import com.google.zxing.Result;
import com.google.zxing.ResultPoint;
import com.google.zxing.common.HybridBinarizer;
import com.journeyapps.barcodescanner.BarcodeCallback;
import com.journeyapps.barcodescanner.BarcodeResult;
import com.journeyapps.barcodescanner.BarcodeView;
import com.journeyapps.barcodescanner.DefaultDecoderFactory;
import com.journeyapps.barcodescanner.camera.CameraSettings;

import org.json.JSONException;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


@NativePlugin(permissionRequestCode = BarcodeScanner.REQUEST_CODE)
public class BarcodeScanner extends Plugin implements BarcodeCallback {

    private BarcodeView mBarcodeView;

    private int currentCameraId = Camera.CameraInfo.CAMERA_FACING_BACK;

    private boolean isScanning = false;
    private boolean shouldRunScan = false;
    private boolean didRunCameraSetup = false;
    private boolean didRunCameraPrepare = false;
    private boolean isBackgroundHidden = false;
    private boolean isTorchOn = false;
    private String envUrl = ""; // 先宣告環境url
    private String ffidoUrl = "F-FIDO://";  // 宣告F-FIDO url
    private int scanCounter = 0;  // 計算掃描次數

    // declare a map constant for allowed barcode formats
    private static final Map<String, BarcodeFormat> supportedFormats = supportedFormats();

    private static Map<String, BarcodeFormat> supportedFormats() {
        Map<String, BarcodeFormat> map = new HashMap<>();
        // 1D Product
        map.put("UPC_A", BarcodeFormat.UPC_A);
        map.put("UPC_E", BarcodeFormat.UPC_E);
        map.put("UPC_EAN_EXTENSION", BarcodeFormat.UPC_EAN_EXTENSION);
        map.put("EAN_8", BarcodeFormat.EAN_8);
        map.put("EAN_13", BarcodeFormat.EAN_13);
        // 1D Industrial
        map.put("CODE_39", BarcodeFormat.CODE_39);
        map.put("CODE_93", BarcodeFormat.CODE_93);
        map.put("CODE_128", BarcodeFormat.CODE_128);
        map.put("CODABAR", BarcodeFormat.CODABAR);
        map.put("ITF", BarcodeFormat.ITF);
        // 2D
        map.put("AZTEC", BarcodeFormat.AZTEC);
        map.put("DATA_MATRIX", BarcodeFormat.DATA_MATRIX);
        map.put("MAXICODE", BarcodeFormat.MAXICODE);
        map.put("PDF_417", BarcodeFormat.PDF_417);
        map.put("QR_CODE", BarcodeFormat.QR_CODE);
        map.put("RSS_14", BarcodeFormat.RSS_14);
        map.put("RSS_EXPANDED", BarcodeFormat.RSS_EXPANDED);
        return Collections.unmodifiableMap(map);
    }

    private boolean hasCamera() {
        // @TODO(): check: https://stackoverflow.com/a/57974578/8634342
        if (getActivity().getPackageManager().hasSystemFeature(PackageManager.FEATURE_CAMERA_ANY)) {
            return true;
        } else {
            return false;
        }
    }

    private void setupCamera() {
        // @TODO(): add support for switching cameras
        // @TODO(): add support for toggling torch

        getActivity()
            .runOnUiThread(
                () -> {
                    // Create BarcodeView
                    mBarcodeView = new BarcodeView(getActivity());

                    // Configure the camera (front/back)
                    CameraSettings settings = new CameraSettings();
                    settings.setRequestedCameraId(currentCameraId);
                    mBarcodeView.setCameraSettings(settings);
                    
                    /**
                     * 此段會註解是為了提升掃描成功率，故不做相機畫面比例切割了，用前端畫面去切
                     * 所以實際上掃描畫面會是全螢幕
                     */
                    // 改成非全螢幕
                    // 取螢幕高度
                    // int parentHeight = ((ViewGroup) bridge.getWebView().getParent()).getHeight();
                    // 取螢幕寬度
                    // int parentWidth = ((ViewGroup) bridge.getWebView().getParent()).getWidth();

                    // cameraView的起始Ｙ值（相機畫面要0.35的比例，所以上下各0.325的黑畫面）
                    // int cameraViewHeight = (int) (parentHeight * 0.35);
                    // cameraView的起始X值（相機畫面要0.7的比例，所以左右各0.15的黑畫面）
                    // int cameraViewWidth = (int) (parentWidth * 0.7);

                    FrameLayout.LayoutParams cameraPreviewParams = new FrameLayout.LayoutParams(
                        FrameLayout.LayoutParams.WRAP_CONTENT,
                        FrameLayout.LayoutParams.WRAP_CONTENT
                        // X值也就是寬的位置
                        // cameraViewWidth,
                        // Ｙ值也就是高的位置
                        // cameraViewHeight
                    );
                    // 從上面算0.325的比例開始顯示相機畫面
                    // cameraPreviewParams.topMargin = (int) (parentHeight*0.325);
                    // 從左邊算0.15的比例開始顯示相機畫面
                    // cameraPreviewParams.leftMargin = (int) (parentWidth*0.15);

                    // Set BarcodeView as sibling View of WebView
                    ((ViewGroup) bridge.getWebView().getParent()).addView(mBarcodeView, cameraPreviewParams);

                    // Bring the WebView in front of the BarcodeView
                    // This allows us to completely style the BarcodeView in HTML/CSS
                    bridge.getWebView().bringToFront();

                    mBarcodeView.resume();
                }
            );

        didRunCameraSetup = true;
    }

    private void dismantleCamera() {
        // opposite of setupCamera

        getActivity()
            .runOnUiThread(
                () -> {
                    if (mBarcodeView != null) {
                        mBarcodeView.pause();
                        mBarcodeView.stopDecoding();
                        ((ViewGroup) bridge.getWebView().getParent()).removeView(mBarcodeView);
                    }
                }
            );

        isScanning = false;
        didRunCameraSetup = false;
        didRunCameraPrepare = false;

        // If a call is saved and a scan will not run, free the saved call
        if (getSavedCall() != null && !shouldRunScan) {
            freeSavedCall();
        }
    }

    private void prepare() {
        // undo previous setup
        // because it may be prepared with a different config
        dismantleCamera();

        // setup camera with new config
        setupCamera();

        // indicate this method was run
        didRunCameraPrepare = true;

        if (shouldRunScan) {
            scan();
        }
    }

    private void destroy() {
        showBackground();
        dismantleCamera();
        this.setTorch(false);
    }

    private void configureCamera() {
        getActivity()
            .runOnUiThread(
                () -> {
                    PluginCall call = getSavedCall();

                    if (call == null || mBarcodeView == null) {
                        Log.d("scanner", "Something went wrong with configuring the BarcodeScanner.");
                        return;
                    }

                    if (call.hasOption("targetedFormats")) {
                        JSArray targetedFormats = call.getArray("targetedFormats");
                        ArrayList<BarcodeFormat> formatList = new ArrayList<>();

                        if (targetedFormats != null && targetedFormats.length() > 0) {
                            for (int i = 0; i < targetedFormats.length(); i++) {
                                try {
                                    String targetedFormat = targetedFormats.getString(i);
                                    BarcodeFormat targetedBarcodeFormat = supportedFormats.get(targetedFormat);
                                    if (targetedBarcodeFormat != null) {
                                        formatList.add(targetedBarcodeFormat);
                                    }
                                } catch (JSONException e) {
                                    e.printStackTrace();
                                }
                            }
                        }

                        if (formatList.size() > 0) {
                            mBarcodeView.setDecoderFactory(new DefaultDecoderFactory(formatList));
                        } else {
                            Log.d("scanner", "The property targetedFormats was not set correctly.");
                        }
                    }
                }
            );
    }

    private void scan() {
        if (!didRunCameraPrepare) {
            if (hasCamera()) {
                if (!hasPermission(Manifest.permission.CAMERA)) {
                    Log.d("scanner", "No permission to use camera. Did you request it yet?");
                } else {
                    shouldRunScan = true;
                    prepare();
                }
            }
        } else {
            didRunCameraPrepare = false;

            shouldRunScan = false;

            configureCamera();

            final BarcodeCallback b = this;
            getActivity()
                .runOnUiThread(
                    () -> {
                        if (mBarcodeView != null) {
                            mBarcodeView.decodeSingle(b);
                        }
                    }
                );

            hideBackground();

            isScanning = true;
        }
    }

    private void hideBackground() {
        getActivity()
            .runOnUiThread(
                () -> {
                    bridge.getWebView().setBackgroundColor(Color.TRANSPARENT);
                    bridge.getWebView().loadUrl("javascript:document.documentElement.style.backgroundColor = 'transparent';void(0);");
                    isBackgroundHidden = true;
                }
            );
    }

    private void showBackground() {
        getActivity()
            .runOnUiThread(
                () -> {
                    bridge.getWebView().setBackgroundColor(Color.WHITE);
                    bridge.getWebView().loadUrl("javascript:document.documentElement.style.backgroundColor = '';void(0);");
                    isBackgroundHidden = false;
                }
            );
    }

    @Override
    public void barcodeResult(BarcodeResult barcodeResult) {
        JSObject jsObject = new JSObject();

        if (scanCounter < 20) {
            // 為修復可能掃描失敗問題，改為掃20次，直到掃出要的url為止
            if (barcodeResult.getText() != null &&
                (
                    barcodeResult.getText().contains(envUrl) ||
                    barcodeResult.getText().contains(ffidoUrl)
                )
            ) {
                scanCounter = 0;
                jsObject.put("hasContent", true);
                jsObject.put("content", barcodeResult.getText());
                if (getSavedCall() != null) {
                    getSavedCall().resolve(jsObject);
                }
                destroy();
            } else {
                scanCounter++;
                Log.d("scanCounter", String.valueOf(scanCounter));
                // 掃失敗就持續掃
                final BarcodeCallback b = this;
                mBarcodeView.decodeContinuous(b);
            }
        } else {
            // 掃超過20次帶給前端空值並離開
            jsObject.put("hasContent", true);
            jsObject.put("content", "");
            if (getSavedCall() != null) {
                getSavedCall().resolve(jsObject);
            }
            destroy();
        }
    }

    @Override
    public void handleOnPause() {
        if (mBarcodeView != null) {
            mBarcodeView.pause();
        }
    }

    @Override
    public void handleOnResume() {
        if (mBarcodeView != null) {
            mBarcodeView.resume();
        }
    }

    @Override
    public void possibleResultPoints(List<ResultPoint> resultPoints) {}

    @PluginMethod
    public void prepare(PluginCall call) {
        prepare();
        call.resolve();
    }

    @PluginMethod
    public void hideBackground(PluginCall call) {
        hideBackground();
        call.resolve();
    }

    @PluginMethod
    public void showBackground(PluginCall call) {
        showBackground();
        call.resolve();
    }

    @PluginMethod
    public void startScan(PluginCall call) {
        // 將前端環境url跟重置的掃描次數帶過來
        envUrl = call.getString("url");
        scanCounter = call.getInt("scanCounter");
        saveCall(call);
        scan();
    }

    @PluginMethod
    public void stopScan(PluginCall call) {
        destroy();
        call.resolve();
    }

    @PluginMethod
    public void decodeQRCode(PluginCall call) {
        saveCall(call);
        decodeQRCodeFromBase64(call);
    }

    private void decodeQRCodeFromBase64(PluginCall call) {
        String base64String = call.getString("base64String");
        if (base64String != null && !base64String.isEmpty()) {
            // 解碼 Base64 字串為 byte 陣列
            byte[] data = Base64.decode(base64String, Base64.DEFAULT);
            // 解碼 byte 陣列為 Bitmap 圖片
            Bitmap bitmap = BitmapFactory.decodeByteArray(data, 0, data.length);
            if (bitmap != null) {
                // 取得 Bitmap 圖片的寬度和高度
                int width = bitmap.getWidth();
                int height = bitmap.getHeight();
                // 將 Bitmap 圖片的像素資訊存入 int 陣列
                int[] pixels = new int[width * height];
                bitmap.getPixels(pixels, 0, width, 0, 0, width, height);
                // 建立 RGBLuminanceSource 物件
                RGBLuminanceSource source = new RGBLuminanceSource(width, height, pixels);
                // 建立 BinaryBitmap 物件
                BinaryBitmap binaryBitmap = new BinaryBitmap(new HybridBinarizer(source));
                // 建立 Reader 物件，這裡使用 MultiFormatReader
                Reader reader = new MultiFormatReader();
                try {
                    // 解碼 QR 碼，取得解碼結果
                    Result result = reader.decode(binaryBitmap);
                    // 取得解碼後的內容
                    String content = result.getText();
                    // 建立回傳結果的 JSON 物件
                    JSObject jsObject = new JSObject();
                    jsObject.put("content", content);
                    jsObject.put("hasContent", true);
                    call.resolve(jsObject);
                } catch (Exception e) {
                    // 當解碼失敗時
                    Log.e("decodeQRCodeFromBase64", String.valueOf(e));
                    // 建立回傳結果的 JSON 物件
                    JSObject jsObject = new JSObject();
                    jsObject.put("content", "");
                    jsObject.put("hasContent", false);
                    call.resolve(jsObject);
                }
            } else {
                // 當無法解析 Bitmap 圖片
                JSObject jsObject = new JSObject();
                jsObject.put("content", "");
                jsObject.put("hasContent", false);
                call.resolve(jsObject);
            }
        } else {
            // 當 base64String 為空或為空字串時
            JSObject jsObject = new JSObject();
            jsObject.put("content", "");
            jsObject.put("hasContent", false);
            call.resolve(jsObject);
        }
    }

    static final int REQUEST_CODE = 57351;

    private static final String TAG_PERMISSION = "permission";

    private static final String GRANTED = "granted";
    private static final String DENIED = "denied";
    private static final String ASKED = "asked";
    private static final String NEVER_ASKED = "neverAsked";

    private static final String PERMISSION_NAME = Manifest.permission.CAMERA;

    private PluginCall savedCall;
    private JSObject savedReturnObject;

    void _checkPermission(PluginCall call, boolean force) {
        this.savedReturnObject = new JSObject();

        if (hasPermission(PERMISSION_NAME)) {
            // permission GRANTED
            this.savedReturnObject.put(GRANTED, true);
        } else {
            // permission NOT YET GRANTED

            // check if asked before
            boolean neverAsked = isPermissionFirstTimeAsking(PERMISSION_NAME);
            if (neverAsked) {
                this.savedReturnObject.put(NEVER_ASKED, true);
            }

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                // from version Android M on,
                // on runtime,
                // each permission can be temporarily denied,
                // or be denied forever
                if (neverAsked || getActivity().shouldShowRequestPermissionRationale(PERMISSION_NAME)) {
                    // permission never asked before
                    // OR
                    // permission DENIED, BUT not for always
                    // So
                    // can be asked (again)
                    if (force) {
                        // request permission
                        // also set this.savedCall = call
                        // so a callback can be made from the handleRequestPermissionsResult
                        pluginRequestPermission(PERMISSION_NAME, REQUEST_CODE);
                        this.savedCall = call;
                        return;
                    }
                } else {
                    // permission DENIED
                    // user ALSO checked "NEVER ASK AGAIN"
                    this.savedReturnObject.put(DENIED, true);
                }
            } else {
                // below android M
                // no runtime permissions exist
                // so always
                // permission GRANTED
                this.savedReturnObject.put(GRANTED, true);
            }
        }
        call.resolve(this.savedReturnObject);
    }

    private static String PREFS_PERMISSION_FIRST_TIME_ASKING = "PREFS_PERMISSION_FIRST_TIME_ASKING";

    private void setPermissionFirstTimeAsking(String permission, boolean isFirstTime) {
        SharedPreferences sharedPreference = getActivity().getSharedPreferences(PREFS_PERMISSION_FIRST_TIME_ASKING, MODE_PRIVATE);
        sharedPreference.edit().putBoolean(permission, isFirstTime).apply();
    }

    private boolean isPermissionFirstTimeAsking(String permission) {
        return getActivity().getSharedPreferences(PREFS_PERMISSION_FIRST_TIME_ASKING, MODE_PRIVATE).getBoolean(permission, true);
    }

    @Override
    protected void handleRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.handleRequestPermissionsResult(requestCode, permissions, grantResults);

        if (this.savedCall == null || this.savedReturnObject == null || permissions.length <= 0) {
            // No stored plugin call for permissions request result
            return;
        }
        String permission = permissions[0];

        // the user was apparently requested this permission
        // update the preferences to reflect this
        setPermissionFirstTimeAsking(permission, false);

        boolean granted = false;
        if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
            granted = true;
        }

        // indicate that the user has been asked to accept this permission
        this.savedReturnObject.put(ASKED, true);

        if (granted) {
            // permission GRANTED
            Log.d(TAG_PERMISSION, "Asked. Granted");
            this.savedReturnObject.put(GRANTED, true);
        } else {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                if (getActivity().shouldShowRequestPermissionRationale(permission)) {
                    // permission DENIED
                    // BUT not for always
                    Log.d(TAG_PERMISSION, "Asked. Denied For Now");
                } else {
                    // permission DENIED
                    // user ALSO checked "NEVER ASK AGAIN"
                    Log.d(TAG_PERMISSION, "Asked. Denied");
                    this.savedReturnObject.put(DENIED, true);
                }
            } else {
                // below android M
                // no runtime permissions exist
                // so always
                // permission GRANTED
                Log.d(TAG_PERMISSION, "Asked. Granted");
                this.savedReturnObject.put(GRANTED, true);
            }
        }
        // resolve saved call
        this.savedCall.resolve(this.savedReturnObject);
        // release saved vars
        this.savedCall = null;
        this.savedReturnObject = null;
    }

    @PluginMethod
    public void checkPermission(PluginCall call) {
        Boolean force = call.getBoolean("force", false);

        _checkPermission(call, force);
    }

    private static final int RESULT_CODE = 8309;

    @PluginMethod
    public void openAppSettings(PluginCall call) {
        Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getAppId(), null));
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivityForResult(call, intent, RESULT_CODE);
        call.resolve();
    }

    private void setTorch(boolean on) {
        if (on != isTorchOn) {
            isTorchOn = on;
            getActivity()
                .runOnUiThread(
                    () -> {
                        if (mBarcodeView != null) {
                            mBarcodeView.setTorch(on);
                        }
                    }
                );
        }
    }

    @PluginMethod
    public void enableTorch(PluginCall call) {
        this.setTorch(true);
        call.resolve();
    }

    @PluginMethod
    public void disableTorch(PluginCall call) {
        this.setTorch(false);
        call.resolve();
    }

    @PluginMethod
    public void toggleTorch(PluginCall call) {
        this.setTorch(!this.isTorchOn);
        JSObject result = new JSObject();
        result.put("isTorchOn", this.isTorchOn);
        call.resolve(result);
    }
}
