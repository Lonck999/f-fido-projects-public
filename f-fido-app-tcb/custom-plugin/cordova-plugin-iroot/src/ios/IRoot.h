//
//  IRoot.h
//  Copyright (c) 2014 Lee Crossley - http://api.example.com
//

#import "Foundation/Foundation.h"
#import "Cordova/CDV.h"

@interface IRoot : CDVPlugin

- (void) isRooted:(CDVInvokedUrlCommand*)command;

@end
