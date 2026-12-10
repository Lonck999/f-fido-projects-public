import { Plugins } from '@capacitor/core'
import { callModalBase, callModalBaseCancel } from '@/utils/eventBusUtil'
import { doQueryAppVersion } from '@/api/api'
import { exitApp } from '@/utils/exitApp'
import { PLATFORM_TYPE } from "@/enums/platformTye";

export const checkVersion = async () => {
  try {
    const androidStore = 'https://play.google.com/store/apps/details?id=tw.com.megabank.ffido.m'
    const appleStore = 'https://apps.apple.com/tw/app/id1658961341'
    const { Device } = Plugins
    const info = await Device.getInfo()
    const params = {
      appId: process.env.VUE_APP_FIDO_FACETS,
      deviceType: info.platform
    }
    // portal api設定版本號
    const apiVersionres = await doQueryAppVersion(params)
    // app 版本號
    const appVersion = info.appVersion
    // api取得版本數字陣列
    const apiVersionArray = apiVersionres.data.version.split('.').map(Number)
    // app取得版本數字陣列
    const appVersionArray = appVersion.split('.').map(Number)
    const smallVersionCheckFlag = window.localStorage.getItem('APP_VERSION_CHECK_FLAG') && (window.localStorage.getItem('APP_VERSION_CHECK_FLAG') === apiVersionres.data.version) ? true : false
    if (apiVersionres.data.version !== appVersion) {
      // 大版號不同要強制更新
      if (apiVersionArray[0] > appVersionArray[0]) {
        // 強更提醒
        callModalBase.show({
          message: '親愛的客戶您好，為提供您更好的服務品質，請點選下方「更新」，至App Store / Play商店進行程式更新，謝謝您。',
          closeButton: {
            text: '更 新',
            cb: () => {
              if (info.platform === PLATFORM_TYPE.IOS) {
                window.open(appleStore, '_system')
              } else {
                window.open(androidStore, '_system')
              }
            }
          }
        })
      } else {
        // 如有確認過代表使用者已經點過關閉按鈕
        if (smallVersionCheckFlag) {
          return
        }
        // 不強更提醒只跳一次
        if ((apiVersionArray[1] > appVersionArray[1]) || ((apiVersionArray[1] >= appVersionArray[1]) && (apiVersionArray[2] > appVersionArray[2]))) {
          callModalBaseCancel.showCancel({
            message: `App已更新版本${apiVersionres.data.version}，邀請您立即更新體驗。`,
            cancelButton: {
              text: '關 閉',
              cb: () => {
                window.localStorage.setItem('APP_VERSION_CHECK_FLAG', apiVersionres.data.version)
              }
            },
            actionButton: {
              text: '更 新',
              cb: () => {
                if (info.platform === PLATFORM_TYPE.IOS) {
                  window.open(appleStore, '_system')
                } else {
                  window.open(androidStore, '_system')
                }
              }
            }
          })
        }
      }
    } else {
      // 版號確認相同
      // 如果有小版號確認flag在刪除
      if (smallVersionCheckFlag) {
        window.localStorage.removeItem('APP_VERSION_CHECK_FLAG')
      }
    }
  } catch (error) {
    // 錯誤的話關閉app
    console.error('checkVersion error:', error)
    callModalBase.showErrorUtilMessage(error, () => {
      exitApp()
    })
  }
}