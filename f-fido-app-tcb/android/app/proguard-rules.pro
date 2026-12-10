# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# If your project uses WebView with JS, uncomment the following
# and specify the fully qualified class name to the JavaScript interface
# class:
#-keepclassmembers class fqcn.of.javascript.interface.for.webview {
#   public *;
#}

# Uncomment this to preserve the line number information for
# debugging stack traces.
#-keepattributes SourceFile,LineNumberTable

# If you keep the line number information, uncomment this to
# hide the original source file name.
#-renamesourcefileattribute SourceFile

-keep class tw.com.webcomm.fido.**{*;}

-keep class tw.com.webcomm.authsdk.** { *; }
-keep class org.spongycastle.**{*;}

-keep class tw.com.webcomm.fido.AuthSDKErrorCode
-keep class tw.com.webcomm.fido.GetSupportedAuthenticatorResponseVo
-keep class tw.com.webcomm.fido.AuthSDKPlugin

-keep class * extends com.**{*;}

-keep class * extends cordova.plugins.**{*;}

-keep class * extends de.cyberkatze.iroot.**{*;}

# 保留 org.apache.cordova 路徑下的類和成員
-keep class * extends org.apache.cordova.**{*;}

# 保留被 @com.getcapacitor.NativePlugin 註解標記的類中的 @com.getcapacitor.PluginMethod 方法
-keep @com.getcapacitor.NativePlugin public class *.**{*;}