package com.plugin.dm;

import org.apache.cordova.CallbackContext;
import org.apache.cordova.CordovaPlugin;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;


import android.Manifest;
import android.content.Intent;
import android.content.Context;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.ColorMatrix;
import android.graphics.ColorMatrixColorFilter;
import android.graphics.Paint;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;

import android.util.Log;

import androidx.core.content.ContextCompat;

import com.google.android.gms.tasks.OnSuccessListener;
import com.google.android.gms.tasks.Task;
import com.google.mlkit.vision.barcode.BarcodeScanner;
import com.google.mlkit.vision.barcode.BarcodeScanning;
import com.google.mlkit.vision.barcode.common.Barcode;
import com.google.mlkit.vision.common.InputImage;

import java.util.List;


public class ZbarReader extends CordovaPlugin {

    private CallbackContext callbackContext;
    private static final int GALLERY_REQUEST_CODE = 99978;

    private static final int REQUEST_PERMISSION_CODE = 99923;

    @Override
    public boolean execute(String action, JSONArray args, CallbackContext callbackContext) {
        this.callbackContext = callbackContext;
        Context context = cordova.getActivity().getApplicationContext();
        try {
            JSONObject passData = null;
            if (args.length() > 0) {
                passData = args.getJSONObject(0);
            }
            if (action.equals("readQrcode")) {
                readQrcode();
            }
        }catch (JSONException e) { // 白箱報告 Overly Broad Catch 修正
            callbackContext.error(-1);
        }

        return true;

    }


    private void readQrcode() throws JSONException {
        // 預設舊版權限READ_EXTERNAL_STORAGE
        String[] PERMISSIONS = {Manifest.permission.READ_EXTERNAL_STORAGE};
        // 因 Android API 33 變成 READ_MEDIA_IMAGES，新增判斷
        if (Build.VERSION.SDK_INT == 33) {
            PERMISSIONS = new String[]{Manifest.permission.READ_MEDIA_IMAGES};
        }
        // 因 Android API 34 多了 READ_MEDIA_VISUAL_USER_SELECTED，新增判斷
        if (Build.VERSION.SDK_INT >= 34) {
            PERMISSIONS = new String[]{Manifest.permission.READ_MEDIA_IMAGES, Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED};
        }

        // 檢查所有權限是否都已授予
        boolean anyPermissionsGranted = false;
        boolean isReadMediaVisualUserSelected = false;
        for (String permission : PERMISSIONS) {
            if (ContextCompat.checkSelfPermission(cordova.getContext(), permission) == PackageManager.PERMISSION_GRANTED) {
                if (permission.equals(Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)) {
                    isReadMediaVisualUserSelected = true;
                }
                anyPermissionsGranted = true;
                break;
            }
        }

        if (!anyPermissionsGranted) {
            callbackContext.error("沒有權限");
        } else {
            if (isReadMediaVisualUserSelected) {
                Intent intent = new Intent(MediaStore.ACTION_PICK_IMAGES);
                intent.setType("image/*");
                cordova.startActivityForResult(this, intent, GALLERY_REQUEST_CODE);
            } else {
                Intent intent = new Intent(Intent.ACTION_PICK);
                intent.setType("image/*");
                String[] mimeTypes = {"image/jpeg", "image/png"};
                intent.putExtra(Intent.EXTRA_MIME_TYPES,mimeTypes);
                /* startActivityForResult才能從Native App層收到回傳值 */
                cordova.startActivityForResult(this, intent, GALLERY_REQUEST_CODE);
            }
        }
    }

    /* startActivityForResult用法 */
    @Override
    public void onActivityResult(final int requestCode, final int resultCode, final Intent data) {
        // Handle other results if exists.
        super.onActivityResult(requestCode, resultCode, data);

        if(requestCode == GALLERY_REQUEST_CODE && data != null){
            Uri selectedImage = data.getData();
            String[] filePathColumn = { MediaStore.Images.Media.DATA };
            Cursor cursor = cordova.getActivity().getContentResolver().query(selectedImage,
                    filePathColumn, null, null, null);
            cursor.moveToFirst();

            int columnIndex = cursor.getColumnIndex(filePathColumn[0]);
            String picturePath = cursor.getString(columnIndex);
            cursor.close();

            Bitmap yourSelectedImage = BitmapFactory.decodeFile(picturePath);
            readBarcodes(yourSelectedImage);

        } else {
            Log.d("ZbarReader","Not Choice Photo");
            callbackContext.error("沒有選相片");
        }
    }
    
    /**
     * 讀取 Image
     * @param bitmap input bitmap
     */
    private void readBarcodes(Bitmap bitmap){

//        int[] rotationDegrees = new int[]{0, 90, 180, 270};

        BarcodeScanner scanner = BarcodeScanning.getClient();

        // 針對影像進行處理，先調高對比度後，再將周圍的補上白邊提高辨識度。
        InputImage image = InputImage.fromBitmap(addPaddingToBitmap(increaseContrast(bitmap, 1.5F), 30), 0);
        Task<List<Barcode>> result = scanner.process(image).addOnSuccessListener(new OnSuccessListener<List<Barcode>>() {
            @Override
            public void onSuccess(List<Barcode> barcodes) {
                Log.d("ZbarReader", String.valueOf(barcodes.size()));
                JSONObject object = new JSONObject();
                if (barcodes.size() >= 1) {
                    try {
                        object.put("content", barcodes.get(0).getRawValue());
                        object.put("hasContent", true);

                        callbackContext.success(object);
                    } catch (JSONException ignored) {
                        Log.e("ZbarReader","JSONException");
                    }
                } else {
                    try {
                        object.put("content", "");
                        object.put("hasContent", false);

                        callbackContext.success(object);
                    } catch (JSONException ignored) {
                        Log.e("ZbarReader","JSONException");
                    }

                }
            }
        });
    }

    /**
     * Padding BitMap -> 周圍填上白色
     * @param originalBitmap 原圖
     * @param paddingSize 周圍大小
     * @return BitMap
     */
    public Bitmap addPaddingToBitmap(Bitmap originalBitmap, int paddingSize) {
        int widthWithPadding = originalBitmap.getWidth() + (2 * paddingSize);
        int heightWithPadding = originalBitmap.getHeight() + (2 * paddingSize);

        Bitmap paddedBitmap = Bitmap.createBitmap(widthWithPadding, heightWithPadding, originalBitmap.getConfig());
        Canvas canvas = new Canvas(paddedBitmap);
        canvas.drawColor(Color.WHITE); // 設定填充顏色為白色

        int left = paddingSize;
        int top = paddingSize;
        canvas.drawBitmap(originalBitmap, left, top, null);

        return paddedBitmap;
    }

    /**
     * 修改BitMap對比度
     * @param bitmap 原圖
     * @param contrast 對比度大小
     * @return BitMap
     */
    public Bitmap increaseContrast(Bitmap bitmap, float contrast) {
        Bitmap adjustedBitmap = Bitmap.createBitmap(bitmap.getWidth(), bitmap.getHeight(), bitmap.getConfig());
        Canvas canvas = new Canvas(adjustedBitmap);
        Paint paint = new Paint();

        ColorMatrix colorMatrix = new ColorMatrix();
        colorMatrix.setSaturation(contrast); // 設定對比度的增量

        ColorMatrixColorFilter colorFilter = new ColorMatrixColorFilter(colorMatrix);
        paint.setColorFilter(colorFilter);

        canvas.drawBitmap(bitmap, 0, 0, paint);

        return adjustedBitmap;
    }

    
}
