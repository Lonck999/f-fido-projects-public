package cordova.plugin.alert;

import android.app.AlertDialog;
import android.content.DialogInterface;

import org.apache.cordova.CallbackContext;
import org.apache.cordova.CordovaPlugin;
import org.json.JSONArray;
import org.json.JSONException;

/**
 * This class echoes a string called from JavaScript.
 */
public class AlertPlugin extends CordovaPlugin {
    @Override
    public boolean execute(String action, JSONArray args, CallbackContext callbackContext) throws JSONException {
        if (action.equals("callAlert")) {
            cordova.getActivity().runOnUiThread(new Runnable() {
                public void run() {
                    alertModel();
                }
            });
            return true;
        }
        // sendPluginResult(null, callbackContext);
        return false;
    }

    public void alertModel() {
        String title = "系統訊息";
        String message = "check01";
        String okButton = "確認";
        alert(title, message, okButton);
    }

    public void alert(String title, String message, String okButton) {
        AlertDialog.Builder alertDialog = new AlertDialog.Builder(cordova.getActivity().getWindow().getContext());
        alertDialog.setTitle(title);
        alertDialog.setMessage(message);
        alertDialog.setPositiveButton(okButton,
            new DialogInterface.OnClickListener() {
                public void onClick(DialogInterface dialog, int which) {
                    // sendPluginResult(ok, callbackContext);
                    dialog.dismiss();
                }
            });
        alertDialog.show();
    }

    // private void sendPluginResult(String message, CallbackContext callbackContext) {
    //     if (message != null && message.length() > 0) {
    //         callbackContext.success(message);
    //     } else {
    //         callbackContext.error("Alert Argument was null");
    //     }
    // }
}
