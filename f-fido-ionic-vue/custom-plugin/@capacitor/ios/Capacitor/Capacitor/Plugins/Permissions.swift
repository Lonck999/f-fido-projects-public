import Foundation
import UserNotifications

/**
 * Allow to check hardware permissions
 */
@objc(CAPPermissionsPlugin)
public class CAPPermissionsPlugin: CAPPlugin {
  fileprivate static let uknownPermissionValue = "Unknown permission value"
  
  @objc func query(_ call: CAPPluginCall) {
    guard let name = call.getString("name") else {
      call.reject("Must provide a permission to check")
      return
    }
    
    switch (name) {
    case "notifications":
      return checkNotifications(call)
    case "clipboard-read", "clipboard-write":
      return checkClipboard(call)
    default:
      return call.reject("Unknown permission type")
    }
  }

  func checkNotifications(_ call: CAPPluginCall) {
    UNUserNotificationCenter.current().getNotificationSettings(completionHandler: { settings in
      let ret: String
      switch settings.authorizationStatus {
      case .authorized, .provisional:
        ret = "granted"
      #if swift(>=5.3)
      case .ephemeral:
        ret = "granted"
      #endif
      case .denied:
        ret = "denied"
      case .notDetermined:
        ret = "prompt"
      @unknown default:
        call.reject(CAPPermissionsPlugin.uknownPermissionValue)
        return
      }
      
      call.resolve([
        "state": ret
      ])
    })
  }
  
  func checkClipboard(_ call: CAPPluginCall) {
    call.resolve([
      "state": "granted"
    ])
  }

}
