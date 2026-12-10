package com.xmexe.exe.ScreenShot;
/**
 * Created by Abay on 2015/8/24.
 */
import android.Manifest;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.Build;
import android.util.Log;

import org.apache.cordova.CordovaWebView;
import org.apache.cordova.CordovaInterface;
import org.apache.cordova.CordovaPlugin;
import org.apache.cordova.CallbackContext;
import org.json.JSONArray;
import org.json.JSONException;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;

import rx.Subscriber;
import rx.android.schedulers.AndroidSchedulers;
import rx.schedulers.Schedulers;

public class ScreenShot extends CordovaPlugin {
    private static final String LOG_TAG = "ScreenShot";
    // 預設舊版權限 READ_EXTERNAL_STORAGE
    protected static String[] PERMISSIONS = {Manifest.permission.READ_EXTERNAL_STORAGE};
    public static final int PERMISSION_DENIED_ERROR = 20;
    public static final int SAVE_SCREENSHOT_SEC = 0;
    public static final int SAVE_SCREENSHOT_URI_SEC = 1;
    private ScreenShot instance = null;
    public ScreenShot() {
        instance = this;
    }
    @Override
    public void initialize(CordovaInterface cordova, CordovaWebView webView) {
        // final CordovaWebView wv = webView;

        Log.d(LOG_TAG, "No Method In This Plugin");
        super.initialize(cordova, webView);
        // 因 targetSdkVersion 33 變成 READ_MEDIA_IMAGES，新增判斷
        if (Build.VERSION.SDK_INT == 33) {
            PERMISSIONS = new String[]{Manifest.permission.READ_MEDIA_IMAGES};
        }
        // 因 targetSdkVersion 34 多了 READ_MEDIA_VISUAL_USER_SELECTED，新增判斷
        if (Build.VERSION.SDK_INT >= 34) {
            PERMISSIONS = new String[]{Manifest.permission.READ_MEDIA_IMAGES, Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED};
        }

        // 關閉問權限，根本不影響截圖功能
        // 檢查是否擁有 PERMISSIONS 陣列中的每一個權限，如果缺少任何一個權限，就會請求所有權限並停止迴圈，避免重複請求權限
        // for (String permission : PERMISSIONS) {
        //     if (!PermissionHelper.hasPermission(this, permission)) {
        //         PermissionHelper.requestPermissions(this, SAVE_SCREENSHOT_SEC, PERMISSIONS);
        //         break;
        //     }
        // }
        RxScreenshotDetector.start(webView.getContext())
                .subscribeOn(Schedulers.io())
                .observeOn(AndroidSchedulers.mainThread())
                // .compose(this.<String>bindUntilEvent(ActivityEvent.PAUSE))
                .subscribe(new Subscriber<String>() {
                    @Override
                    public void onCompleted() {

                    }

                    @Override
                    public void onError(Throwable e) {
                        e.printStackTrace();
                    }

                    @Override
                    public void onNext(String path) {
                        // mTextView.setText(mTextView.getText() + "\nScreenshot: " + path);

                        // Log.d("MainActivity", "path ： " + path);
                        // if (instance != null) {
                        //     instance.webView.loadUrl("javascript:receiveScreenShotCallback('" + path + "');");
                        // }
                    }
                });

    }

    @Override
    public boolean execute(String action, JSONArray args, CallbackContext callbackContext) throws JSONException {
        Log.d(LOG_TAG, "No Method In This Plugin");
        return false;
    }



    /**
     * 計算圖片的縮放值
     *
     * @param options
     * @param reqWidth
     * @param reqHeight
     * @return
     */
    public static int calculateInSampleSize(BitmapFactory.Options options,
                                            int reqWidth, int reqHeight) {
        // Raw height and width of image
        final int height = options.outHeight;
        final int width = options.outWidth;
        int inSampleSize = 1;

        if (height > reqHeight || width > reqWidth) {

            // Calculate ratios of height and width to requested height and
            // width
            final int heightRatio = Math.round((float) height
                    / (float) reqHeight);
            final int widthRatio = Math.round((float) width / (float) reqWidth);

            // Choose the smallest ratio as inSampleSize value, this will
            // guarantee
            // a final image with both dimensions larger than or equal to the
            // requested height and width.
            inSampleSize = heightRatio < widthRatio ? heightRatio : widthRatio;
        }

        return inSampleSize;
    }
    /**
     * 根據路徑獲得突破並壓縮返回bitmap用於顯示
     *
     * @param
     * @return
     */
    public static Bitmap getSmallBitmap(String filePath) {
        try {
            Thread.sleep(1000);
            final BitmapFactory.Options options = new BitmapFactory.Options();
            options.inJustDecodeBounds = true;
            BitmapFactory.decodeFile(filePath, options);

            // Calculate inSampleSize
            options.inSampleSize = calculateInSampleSize(options, 320, 480);

            // Decode bitmap with inSampleSize set
            options.inJustDecodeBounds = false;
            return  BitmapFactory.decodeFile(filePath, options);
        } catch (InterruptedException e) {
            e.printStackTrace();
            return null;
        }

    }
    public static File saveSmallBitmap(String filepath) throws IOException {
        Bitmap bitmap = getSmallBitmap(filepath);
        File file = new File(filepath.trim());
        String fileName = file.getName();
        String path = filepath.substring(0, filepath.lastIndexOf("/"));
        String newFileName = path + "/_cropped_" + fileName;
        File f = new File(newFileName);
        f.createNewFile();
        FileOutputStream fOut = null;
        try {
            fOut = new FileOutputStream(f);
        } catch (FileNotFoundException e) {
            e.printStackTrace();
        }
        if (fOut != null) {
            bitmap.compress(Bitmap.CompressFormat.PNG, 100, fOut);
            try {
                if (fOut != null) {
                    fOut.flush();
                }
            } catch (IOException e) {
                e.printStackTrace();
            }
            try {
                fOut.close();
            } catch (IOException e) {
                e.printStackTrace();
            }
        }
        return f;
    }

//    OnScreenShotTakenListener mOnScreenShotTakenListener = new OnScreenShotTakenListener(){
//        public void onScreenshotTaken(Uri uri){
//            Log.e("MainActivity", "onScreenshotTaken");
//            Log.e("MainActivity", "onScreenshotTaken " + uri.getPath());
//
//            String js = String
//                    .format("cordova.plugins.ScreetShot.receiveMessageInAndroidCallback('%s');",
//                            uri.getPath());
//
//
//            try {
//                if (instance != null){
//                    instance.webView.sendJavascript(js);
//                }
//
//
////			String jsEvent=String
////					.format("cordova.fireDocumentEvent('jpush.receiveMessage',%s)",
////							data.toString());
////			instance.webView.sendJavascript(jsEvent);
//            } catch (NullPointerException e) {
//
//            } catch (Exception e) {
//
//            }
//
//        }
//    };
}
