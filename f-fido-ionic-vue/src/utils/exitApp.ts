import { Capacitor, Plugins } from '@capacitor/core'
import { PLATFORM_TYPE } from '@/enums/platformTye'
const { ExitAppIosPlugin } = Plugins
declare let navigator: any

export const exitApp = () => {
  if (Capacitor.getPlatform() === PLATFORM_TYPE.IOS) {
    ExitAppIosPlugin.killApp().then()
  } else {
    navigator['app'].exitApp()
  }
  
}