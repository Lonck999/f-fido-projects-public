import { Capacitor } from '@capacitor/core'
import { callModalBase } from '@/utils/eventBusUtil'
import router from '@/router/index'
import { userNameStorage } from '@/utils/securestorage'
import { PLATFORM_TYPE } from '@/enums/platformTye'

declare let cordova: any
export const alertSetBio = () => {
  callModalBase.show({
    message: '系統偵測到您的行動裝置尚未設定生物辨識，請先進行設定後，再重新註冊！',
    closeButton: {
      text: '確 定',
      cb: () => {
        if (Capacitor.getPlatform() === PLATFORM_TYPE.IOS) {
          cordova.plugins.settings.open('touch')
        } else {
          cordova.plugins.settings.open('security')
        }
      }
    }
  })
}

export const alertResetBio = () => {
  callModalBase.show({
    message: '系統偵測到您的生物辨識有異動，請重新註冊！',
    closeButton: {
      text: '確 定',
      cb: () => {
        // 跳轉回去
        router.replace({ name: 'MEGAHome' })
        // 更新資料
        window.localStorage.removeItem('IS_AGREE_PERMISSION')
        window.localStorage.removeItem('IS_AGREE_REGISTER_TERMS')
        // 跳轉回去
        userNameStorage.removeUserNameFromSecureStorage()
      }
    }
  })
}