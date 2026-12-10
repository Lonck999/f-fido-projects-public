# 包版流程

初次下載
```
npm install
```

包版指令
```
npm run build-<mode>
npx cap sync
```

## 兆豐sit
```
npm run build-mega.sit
npx cap sync
```

## 兆豐uat
```
npm run build-mega.uat
npx cap sync
```

## 兆豐正式區
```
npm run build-production
npx cap sync
```

## web開啟指令
```
npm run serve
```

## 手機測試
babel.config.js程式碼會過濾掉log可以註解掉

# APP功能
註冊
	-條款頁
	-註冊使用說明頁
	-OTP頁
	-註冊掃描頁
註銷
	-操作記錄
	-註銷
驗證(正掃 推播 跳轉)
	- 身份核實 (線上開戶,申請網銀)
		- 不同裝置 電腦登網銀 手機App驗證
		- 相同裝置 手機開web 手機App驗證
	- 身份核驗
		- 不同裝置 電腦登網銀 手機App驗證
		- 相同裝置 手機開web 手機App驗證
推播
	- 點擊推播訊息進行身份驗證、註冊

## 註冊
小白單格式
自行: https://api.example.com/register?content=<qrcode內容>
他行:F-FIDO://<qrcode內容>

## 驗證
https://api.example.com/auth?content=<qrcode內容>&expireTime=<此qrcode失效期間>&timer=<此qrcode有效時間>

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


# plugin 使用優先順序
capacitor
capacitor-community
cordova-plugin

# android 金鑰 
專案下的
fido-portal
密碼 : webcomm
alias : fido-portal

# 測試
## 註冊小白單
https://api.example.com/pages/viewpage.action?spaceKey=PR22080002&title=QR_TEST_CASE


Now using node v14.17.6 (npm v6.14.15)