# 包版必須使用指令

Shell Script
```
sh build.sh
```

# 包版指令流程

初次下載
```
npm install
```

包版指令基礎範例(純範例不要使用，包版一律用 build.sh)
```
npm run build-webcomm
npx cap sync
```

## 合庫sit
```
npm run build-tcb.sit
npx cap sync
```

## 合庫uat
```
npm run build-tcb.uat
npx cap sync
```

## 合庫prod
```
npm run build-tcb.prod
npx cap sync
```

## web開啟指令
```
npm run serve
```

# 頁面
## 命名

|主功能|頁面|命名|備註|
|---|---|---|---|
|入口|App|App.vue|所有畫面都是此App.vue的子組件，用來定義整體結構或樣式|
|首頁|首頁|TCBHome|
|首頁|deeplink頁|TCBDeeplink|
|註冊|存取權限宣告頁|TCBTermsFirst|
|註冊|介紹頁|TCBRegIntro|
|註冊|註冊條款頁|TCBTermsRegister|
|註冊|正掃頁|TCBRegScanner|
|註冊|OTP頁|TCBOtp|
|註冊|完成頁|TCBRegSuccess|
|驗證|首頁|TCBHomeAuth|由TCBHome開啟後再導至TCBHomeAuth，用來多做一層專門驗證用的路由畫面|
|驗證|帳戶資訊頁|TCBUserInfo|
|驗證|裝置資訊頁|TCBDeviceInfo|
|驗證|正掃頁|TCBAuthScanner|

# plugin 使用優先順序
1. capacitor  
2. capacitor-community  
3. cordova-plugin  

# android 產 keyStore 注意事項
當設定好 keystore 之後 build 出來的 release or debug apk，需使用Android Studio 的 keytool 去查看 sha1。目的是確保 sha1  
是真正從 keystore 取得的，而不會因不同開發者的 local keytool 造成取得出不同的 sha1 問題。  
`"/Applications/Android Studio.app/Contents/jbr/Contents/Home/bin/keytool" -printcert -jarfile app-debug.apk`

## 註冊
小白單格式  
自行: https://api.example.com/register?content=<qrcode內容>  
他行: F-FIDO://<qrcode內容>

## 驗證
https://api.example.com/auth?content=<qrcode內容>&expireTime=<此qrcode失效期間>&timer=<此qrcode有效時間>

# android 金鑰 
專案下的fido-portal  
密碼 : webcomm  
alias : fido-portal

# 測試
## 註冊小白單
https://api.example.com/pages/viewpage.action?spaceKey=PR22080002&title=QR_TEST_CASE

## 驗證登入demo網站
http://api.example.com/tcb/login
身分證用限用P248525538

# git commit 規範
[淺談 Git Flow 與 commit 規範 | 是 Ray 不是 Array (israynotarray.com)](https://api.example.com/git/20200914/1124442109/)


```
-   feat - 新增/修改功能 (Feature)
-   fix - 修正 Bug (bug fix)
-   docs - 修改/新增文件 (documentation)
-   style - 修改程式碼格式或風格，不影響原有運作，例如 ESLint (formatting, missing semi colons, …)
-   refactor - 重構 or 優化，不屬於 bug 也不屬於新增功能等
-   test - 增加測試功能 (when adding missing tests)
-   chore - 增加或修改第三方套件(輔助工具)等 (maintain)
```
```
feat: xxxxxx
jira-123 fido登入功能
```

Now using node v14.17.6 (npm v6.14.15)