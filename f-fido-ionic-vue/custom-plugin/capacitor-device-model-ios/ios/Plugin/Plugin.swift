import Foundation
import Capacitor

@objc(DeviceModelPlugin)
public class DeviceModelPlugin: CAPPlugin {
    @objc func getModelInfo(_ call: CAPPluginCall) {
        var size = 0
        sysctlbyname("hw.machine", nil, &size, nil, 0)
        var machine = [CChar](repeating: 0, count: size)
        sysctlbyname("hw.machine", &machine, &size, nil, 0)
        let model = String(cString: machine)
        
        call.success([
            "model": model
        ])
    }
}
