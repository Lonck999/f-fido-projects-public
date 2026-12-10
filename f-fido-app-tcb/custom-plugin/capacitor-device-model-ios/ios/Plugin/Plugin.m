#import <Foundation/Foundation.h>
#import <Capacitor/Capacitor.h>

CAP_PLUGIN(DeviceModelPlugin, "DeviceModelPlugin",
    CAP_PLUGIN_METHOD(getModelInfo, CAPPluginReturnPromise);
)
