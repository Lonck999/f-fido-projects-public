#import "AlertPlugin.h"

@implementation AlertPlugin

#define IS_IPAD UI_USER_INTERFACE_IDIOM() == UIUserInterfaceIdiomPad

#define kWindowFrame   [[UIScreen mainScreen] bounds]
#define kWindowWidth   kWindowFrame.size.width
#define kWindowHeight  kWindowFrame.size.height

// Resource Verification
void __attribute__ ((nothrow)) resourceVerification() {
    NSString *title = @"提示訊息";
    NSString *message = @"因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X1001)";
    NSString *okButton = @"確認";
    dispatch_async(dispatch_get_main_queue(), ^{
        [AlertPlugin alert:title withMessage:message withOk:okButton];
    });
}

// Debugger Detection
void __attribute__ ((nothrow)) debuggerDetection() {
    NSString *title = @"提示訊息";
    NSString *message = @"因系統偵測到debug 模式，為維護您的權益，爰暫不提供本服務。(X1002)";
    NSString *okButton = @"確認";
    dispatch_async(dispatch_get_main_queue(), ^{
        [AlertPlugin alert:title withMessage:message withOk:okButton];
    });
}

// JailBreak Detection
void __attribute__ ((nothrow)) jailBreakDetection() {
    NSString *title = @"提示訊息";
    NSString *message = @"因系統偵測到本行動裝置疑似遭破解，為維護您的權益，爰暫不提供本服務。(X1003)";
    NSString *okButton = @"確認";
    dispatch_async(dispatch_get_main_queue(), ^{
        [AlertPlugin alert:title withMessage:message withOk:okButton];
    });
}

// Hook Detection
void __attribute__ ((nothrow)) hookDetection() {
    NSString *title = @"提示訊息";
    NSString *message = @"因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X1004)";
    NSString *okButton = @"確認";
    dispatch_async(dispatch_get_main_queue(), ^{
        [AlertPlugin alert:title withMessage:message withOk:okButton];
    });
}

// Dynamic Instrumentation Detection
void __attribute__ ((nothrow)) dynamicInstrumentationDetection() {
    NSString *title = @"提示訊息";
    NSString *message = @"因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X1005)";
    NSString *okButton = @"確認";
    dispatch_async(dispatch_get_main_queue(), ^{
        [AlertPlugin alert:title withMessage:message withOk:okButton];
    });
}

// (Object-C)Swizzling Detection
void __attribute__ ((nothrow)) swizzlingDetection() {
    NSString *title = @"提示訊息";
    NSString *message = @"因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X1005)";
    NSString *okButton = @"確認";
    dispatch_async(dispatch_get_main_queue(), ^{
        [AlertPlugin alert:title withMessage:message withOk:okButton];
    });
}

// Checksum
void __attribute__ ((nothrow)) checksum() {
    NSString *title = @"提示訊息";
    NSString *message = @"因系統偵測到非正常使用模式，為維護您的權益，爰暫不提供本服務。(X1007)";
    NSString *okButton = @"確認";
    dispatch_async(dispatch_get_main_queue(), ^{
        [AlertPlugin alert:title withMessage:message withOk:okButton];
    });
}

// - (void)callAlert:(CDVInvokedUrlCommand*)command
// {
//     [self.commandDelegate runInBackground:^{
//         // Get the call back ID and echo argument
//         __block NSString *callbackId = [command callbackId];
//         [self alertModel];
//     }];
// }

// - (void) alertModel {
//     NSString *title = @"系統訊息";
//     NSString *message = @"check01";
//     NSString *okButton = @"確認";
//     [self alert:title withMessage:message withOk:okButton];
// }

+ (void) killApp {
    exit(0);
}

+ (void) alert:(NSString*)title withMessage:(NSString*)message withOk:(NSString*)okButton {
    __block CDVPluginResult* result = nil;
    UIAlertController * alert=[UIAlertController alertControllerWithTitle:title
        message:message
        preferredStyle:UIAlertControllerStyleAlert];
    
    UIAlertAction* yesButton = [UIAlertAction actionWithTitle:okButton
        style:UIAlertActionStyleDefault
        handler:^(UIAlertAction * action) {
            result = [CDVPluginResult resultWithStatus:CDVCommandStatus_OK messageAsString:(okButton != nil ? okButton : @"確認")];
            [AlertPlugin killApp];
            // [self.commandDelegate sendPluginResult:result callbackId:callbackId];
        }];
    [alert addAction:yesButton];
   
    if (IS_IPAD) {
        CGRect rect = CGRectMake( (kWindowWidth - 300) / 2,  100, 300, 400);
        alert.popoverPresentationController.sourceView = alert.view;
        alert.popoverPresentationController.sourceRect = rect;
        alert.popoverPresentationController.permittedArrowDirections = UIPopoverArrowDirectionUp;
    }
    [[AlertPlugin currentApplicationViewController] presentViewController:alert animated:YES completion:nil];
}

/**
 * Method to Get the Current Application View Controller
 *
 * @return the Application View Controller
 */
+ (UIViewController *) currentApplicationViewController {
    UIWindow *window = [UIApplication sharedApplication].keyWindow;
    UIViewController *rootViewController = window.rootViewController;
    
    if([rootViewController isKindOfClass:[UIViewController class]]){
        return [[UIApplication sharedApplication]delegate].window.rootViewController;
    } else {
        UINavigationController *navigationController = (UINavigationController *)[[UIApplication sharedApplication]delegate].window.rootViewController;
        return(UIViewController *)[navigationController topViewController];
    }
    return nil;
}

@end
