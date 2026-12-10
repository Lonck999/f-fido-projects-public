import { Plugins } from "@capacitor/core";
import eventBus, { EVENT_TYPE } from "./eventBus";
const { Device } = Plugins;

// 共用的 store url
const androidStore = "https://play.google.com/store/apps/details?id=com.tcb.android.bk.ffido";
const appleStore = "https://apps.apple.com/tw/app/id6474107446";

// 註冊彈窗(一個按鈕) -> [確定]
export const register = (cb: (...args: any[]) => void) => {
    eventBus.on(
        EVENT_TYPE.CALL_MODAL_BASE,
        cb
    );
}

// 彈窗顯示
export const show = (params: any) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, params);
}

// 註冊彈窗(兩個按鈕) -> [取消] & [確定]
export const registerCancelAndConfirm = (cb: (...args: any[]) => void) => {
    eventBus.on(
        EVENT_TYPE.CALL_MODAL_BASE_Add_CANCEL,
        cb
    );
}

// 彈窗顯示
export const showCancelAndConfirm = (params: any) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE_Add_CANCEL, params);
}

// BASE錯誤訊息--------------------------------------------------------
/**
 * 顯示系統錯誤訊息 無cb
 */
export const showWithErrorMessage = (errorMessage: string, state: string) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, {
        title: "系統訊息",
        message: errorMessage,
        isErrorMessage: true,
        state: state
    });
}

/**
 * 顯示系統錯誤訊息 有cb
 */
export const showWithErrorMessageAndCb = (errorMessage: string, state: string, cb: () => void) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, {
        title: "系統訊息",
        message: errorMessage,
        closeButton: {
            text: "確 定",
            cb: cb
        },
        isErrorMessage: true,
        state: state
    });
}

/**
 * 顯示 http 錯誤訊息 有cb
 */
export const showHttpErrorMessage = async (errorCode: number, errorMessage: string, state: string, cb: () => void = () => {eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, { show: false })}) => {
    // 取得裝置資訊
    const info = await Device.getInfo();

    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, {
        title: "系統訊息",
        message: errorMessage,
        closeButton: {
            text: errorCode === -2 ? "立即更新" : "確 定",
            cb: () => {
                if (errorCode === -2) {
                    if (info.platform === "ios") {
                        window.open(appleStore, "_system");
                    } else {
                        window.open(androidStore, "_system");
                    }
                } else {
                    cb();
                }
            }
        },
        isErrorMessage: true,
        state: state
    });
}

export const callModalBase = {
    // 註冊彈窗
    register,
    // 客製訊息
    show,
    // 錯誤訊息
    showWithErrorMessage,
    showWithErrorMessageAndCb,
    // http錯訊
    showHttpErrorMessage,
}

export const callModalBaseAddCancel = {
    // 註冊彈窗
    registerCancelAndConfirm,
    // 客製訊息
    showCancelAndConfirm
}

// 註冊AppHeader
export const registerAppHeader = (cb: (...args: any[]) => void) => {
    eventBus.on(
        EVENT_TYPE.CALL_APP_HEADER,
        cb
    );
}

// 設定AppHeader
export const setAppHeader = (params: object) => {
    eventBus.emit(EVENT_TYPE.CALL_APP_HEADER, params);
}

export const callAppHeaderBase = {
    registerAppHeader,
    setAppHeader
}

// 註冊AppLoading
export const registerAppLoading = (cb: (...args: any[]) => void) => {
    eventBus.on(
        EVENT_TYPE.CALL_APP_LOADING,
        cb
    );
}

// 設定appLoading
export const setAppLoading = (params: number) => {
    eventBus.emit(EVENT_TYPE.CALL_APP_LOADING, params);
}

export const callAppLoading = {
    registerAppLoading,
    setAppLoading
}