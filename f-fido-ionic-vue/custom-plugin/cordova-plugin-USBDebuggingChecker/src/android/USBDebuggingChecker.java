package com.plugin.dev;

import android.os.Build;
import android.provider.Settings;

import org.apache.cordova.CordovaPlugin;
import org.apache.cordova.CallbackContext;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

public class USBDebuggingChecker extends CordovaPlugin {

    @Override
    public boolean execute(String action, JSONArray args, CallbackContext callbackContext) throws JSONException {
        if (action.equals("checkUSBDebug")) {
            boolean isUSBDebuggingEnabled = false;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN_MR1) {
                // 檢查 Android 4.2 及更高版本的設備
                // Settings.Global.ADB_ENABLED 不等於0代表有開
                // Settings.Global.getInt
                // 第一個參數contentResolver訪問設備的設置
                // 第二個參數name 要獲取的設置名稱
                // 第三個def 預設值找不到cath時返回的預設值
                isUSBDebuggingEnabled = Settings.Global.getInt(cordova.getActivity().getContentResolver(), Settings.Global.ADB_ENABLED, 0) == 1;
            } else {
                // 檢查 Android 4.1 及更低版本的設備
                // 與Settings.Global.getInt基本上差不多
                isUSBDebuggingEnabled = Settings.Secure.getInt(cordova.getActivity().getContentResolver(), Settings.Secure.ADB_ENABLED, 0) == 1;
            }

            // 建立回傳結果的 JSON 對象
            JSONObject result = new JSONObject();
            result.put("usbDebuggingEnabled", isUSBDebuggingEnabled);

            // 回傳結果給 Cordova
            callbackContext.success(result);
            return true;
        }

        return false;
    }
}