import { Capacitor, Plugins } from "@capacitor/core";
const { ExitAppIosPlugin } = Plugins;

export const exitApp = () => {
  if (Capacitor.getPlatform() === "ios") {
    ExitAppIosPlugin.killApp().then();
  } else {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    navigator["app"].exitApp();
  }
  
}