import { callModalBase, callModalBaseCancel } from '@/utils/eventBusUtil'
import { exitApp } from '@/utils/exitApp'

declare let IRoot: any
declare let device: any
declare let cordova: any

const irootCheck = () => {
  IRoot.isRooted((result: boolean) => {
    if (result) {
      callModalBase.show({
        title: '提醒',
        message: '兆豐身分認證無法於已破解(root或JB)之裝置執行，為保障您的交易安全性，請更換其他裝置。',
        closeButton: {
          text: '確定',
          cb: () => {
            exitApp()
          }
        }
      })
    }
  }, (error: any) => {
    console.error('irootCheck error', error)
  })
}

const simulatorCheck = () => {
  if (device.isVirtual) {
    callModalBaseCancel.showCancel({
      title: '提醒',
      message: '已偵測到本裝置將於虛擬環境執行兆豐身分認證，交易將具有潛在安全性風險，是否確認繼續執行？',
      cancelButton: {
        text: '不同意',
        cb: () => {
          exitApp()
        }
      },
      actionButton: {
          text: '同 意'
      }
    })
  }
}

const USBDebugCheck = () => {
  cordova.plugins.USBDebuggingChecker.checkUSBDebug((result: any) => {
    if (result.usbDebuggingEnabled) {
      callModalBase.show({
        title: '提醒',
        message: '提醒您，您已開啟USB偵錯，為了交易安全，請至[開發人員選項]>關閉USB偵錯後再重新開啟APP。',
        closeButton: {
          text: '確定',
          cb: () => {
            exitApp()
          }
        }
      })
    }
  }, (error: any) => {
    console.error('USBDebugCheck error', error)
  })
}

export { USBDebugCheck, irootCheck, simulatorCheck }
