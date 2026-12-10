#import <Foundation/Foundation.h>
#import <Cordova/CDVPlugin.h>

@interface AlertPlugin : CDVPlugin

- (void)callAlert:(CDVInvokedUrlCommand *)command;

void __attribute__ ((nothrow)) resourceVerification();
void __attribute__ ((nothrow)) debuggerDetection();
void __attribute__ ((nothrow)) jailBreakDetection();
void __attribute__ ((nothrow)) hookDetection();
void __attribute__ ((nothrow)) dynamicInstrumentationDetection();
void __attribute__ ((nothrow)) swizzlingDetection();
void __attribute__ ((nothrow)) checksum();

@end