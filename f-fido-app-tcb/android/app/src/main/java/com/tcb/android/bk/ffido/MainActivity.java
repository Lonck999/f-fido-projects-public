package com.tcb.android.bk.ffido;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.Context;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.WindowManager;
import android.widget.Toast;

import com.dutchconcepts.capacitor.barcodescanner.BarcodeScanner;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;
import com.google.android.gms.common.ConnectionResult;
import com.google.android.gms.common.GoogleApiAvailability;
import com.google.android.gms.common.GooglePlayServicesNotAvailableException;
import com.google.android.gms.common.GooglePlayServicesRepairableException;
import com.google.android.gms.common.GooglePlayServicesUtil;
import com.google.android.gms.security.ProviderInstaller;

import java.util.ArrayList;
import com.akexorcist.screenshotdetection.ScreenshotDetectionDelegate;

import co.nimblehq.recentapps.thumbnailhiding.RecentAppsThumbnailHidingLifecycleTracker;
import co.nimblehq.recentapps.thumbnailhiding.RecentAppsThumbnailHidingListener;

public class MainActivity extends BridgeActivity implements ScreenshotDetectionDelegate.ScreenshotDetectionListener, RecentAppsThumbnailHidingListener {
  private final static int PLAY_SERVICES_RESOLUTION_REQUEST = 9000;
  private final static String TAG = "TCB F-FIDO Push";
  private static Activity mainActivity;
  static boolean isBackgroundMode = false;
  public static ScreenshotDetectionDelegate screenshotDetectionDelegate;
  public static RecentAppsThumbnailHidingLifecycleTracker recentAppsThumbnailHidingLifecycleTracker;
  Handler handler = new Handler(Looper.getMainLooper());

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);

    // !! new class !!
    screenshotDetectionDelegate = new ScreenshotDetectionDelegate(this, this);
    recentAppsThumbnailHidingLifecycleTracker = new RecentAppsThumbnailHidingLifecycleTracker();

    Context context = getApplicationContext();
    String installerPackageName = context.getPackageManager().getInstallerPackageName(context.getPackageName());
    if (installerPackageName != null && installerPackageName.startsWith("com.tcb.android.bk.ffido.MainActivity")) {

    } else {

    }
    // Initializes the Bridge
    this.init(savedInstanceState, new ArrayList<Class<? extends Plugin>>() {{
      add(BarcodeScanner.class);
    }});
    // ATTENTION: This was auto-generated to handle app links.
    Intent appLinkIntent = getIntent();
    String appLinkAction = appLinkIntent.getAction();
    Uri appLinkData = appLinkIntent.getData();
    if (checkPlayServices()) {
      upgradeSecurityProvider();
    } else {
      Log.i(TAG, "No valid Google Play Services APK found.");
    }
    mainActivity = this;
  }

  @Override
  public void onStart() {
    super.onStart();
    // 開啟Screenshot檢測
    screenshotDetectionDelegate.startScreenshotDetection();
    // 開啟recent app追蹤
    recentAppsThumbnailHidingLifecycleTracker.onActivityStarted(mainActivity);
  }

  @Override
  public void onResume() {
    super.onResume();
    isBackgroundMode = false;
    Log.d(TAG, "Native onResume: " + isBackgroundMode);
  }

  @Override
  public void onPause() {
    super.onPause();
    isBackgroundMode = true;
    Log.d(TAG, "Native onPause: " + isBackgroundMode);
  }

  @Override
  public void onStop() {
    super.onStop();
    // 關閉Screenshot檢測
    screenshotDetectionDelegate.stopScreenshotDetection();
  }

  /**
   * cordova-plugin-screenshotv2用於取得存取裝置權限以及檢測存取位置
   * 
   * 必須在onStart開啟activity才能執行
   * 必須允許存取裝置權限才會跳提醒，但如拒絕也能截圖
   * 開啟app時問的存取裝置權限也同於後面按下讀取圖片時所問的權限
   * @param path
   */
  @Override
  public void onScreenCaptured(String path) {
    // Do something when screen was captured
    Log.d("ScreenShot", "detect screenshot");
    if(!isBackgroundMode) {
      Toast.makeText(mainActivity, "【提醒】您有擷取螢幕畫面資料，請務必妥善保管確保使用安全。", Toast.LENGTH_LONG).show();
    }
  }

  @Override
  public void onScreenCapturedWithDeniedPermission() {
    // Do something when screen was captured but read external storage permission has denied
    Log.d("ScreenShot", "no permission");
    if(!isBackgroundMode) {
      // 不管有無允許相片權限其實都能截圖並儲存，此toast先註解避免不必要的疑惑
      // Toast.makeText(mainActivity, "Please grant read external storage permission for screenshot detection", Toast.LENGTH_LONG).show();
    }
  }

  /**
   * recent app 追蹤，必須在onStart開啟activity才能執行
   * @param activity
   * @param inRecentAppsMode
   */
  @Override
  public void onRecentAppsTriggered(Activity activity, boolean inRecentAppsMode) {
    if (inRecentAppsMode) {
      getWindow().setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE);
      handler.removeCallbacksAndMessages(null);
      handler.postDelayed(
              new Runnable() {
                public void run() {
                  getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
                }
              }, 5000); // 改成2000會導致Android OS 7.1.1以下裝置無法使用
    }
  }

  //check google play service
  private boolean checkPlayServices() {
    GoogleApiAvailability googleAPI = GoogleApiAvailability.getInstance();
    int result = googleAPI.isGooglePlayServicesAvailable(this);
    if(result != ConnectionResult.SUCCESS) {
      if(googleAPI.isUserResolvableError(result)) {
        googleAPI.getErrorDialog(this, result, PLAY_SERVICES_RESOLUTION_REQUEST).show();
      }

      return false;
    }

    return true;
  }

  private final void upgradeSecurityProvider() {
    try {
      ProviderInstaller.installIfNeeded(this);
    } catch (GooglePlayServicesRepairableException e) {
      GooglePlayServicesUtil.showErrorNotification(e.getConnectionStatusCode(), this);
      e.printStackTrace();
      return;
    } catch (GooglePlayServicesNotAvailableException e) {
      e.printStackTrace();
      return;
    }
  }

  // Resource Verification
  public static void resourceVerification() {
    String title = "提示訊息";
    String message = "因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X0001)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Debugger Detection
  public static void debuggerDetection() {
    String title = "提示訊息";
    String message = "因系統偵測到debug 模式，為維護您的權益，爰暫不提供本服務。(X0002)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Emulator Detection
  public static void emulatorDetection() {
    String title = "提示訊息";
    String message = "因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X0003)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Root Detection
  public static void rootDetection() {
    String title = "提示訊息";
    String message = "因系統偵測到本行動裝置疑似遭破解，為維護您的權益，爰暫不提供本服務。(X0004)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Hook Detection
  public static void hookDetection() {
    String title = "提示訊息";
    String message = "因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X0005)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Dynamic Instrumentation Detection
  public static void dynamicInstrumentationDetection() {
    String title = "提示訊息";
    String message = "因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X0006)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Checksum
  public static void checksum() {
    String title = "提示訊息";
    String message = "因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X0007)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Signature Check
  public static void signatureCheck() {
    String title = "提示訊息";
    String message = "因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X0008)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Virtualization Detection
  public static void virtualizationDetection() {
    String title = "提示訊息";
    String message = "因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X0009)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  // Virtual Control Detection
  public static void virtualControlDetection() {
    String title = "提示訊息";
    String message = "因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X0010)";
    String okButton = "確認";
    alert(title, message, okButton);
  }

  public static void alert(String title, String message, String okButton) {
    mainActivity.runOnUiThread(new Runnable() {
      @Override
      public void run() {
        AlertDialog.Builder alertDialog = new AlertDialog.Builder(mainActivity);
        alertDialog.setTitle(title);
        alertDialog.setMessage(message);
        alertDialog.setCancelable(false);
        alertDialog.setPositiveButton(okButton,
          new DialogInterface.OnClickListener() {
            public void onClick(DialogInterface dialog, int which) {
              dialog.dismiss();
              // 關閉App
              System.exit(0);
            }
          });
        alertDialog.show();
      }
    });
  }

}
