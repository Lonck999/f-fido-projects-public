import eventBus, { EVENT_TYPE } from './eventBus'

export const register = (cb: (...args: any[]) => void) => {
    eventBus.on(
        EVENT_TYPE.CALL_MODAL_BASE,
        cb
    )
}

export const show = (params: any) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, params)
}
/**
 * 顯示系統訊息 無cb
 * @param message 
 */
export const showWithMessage = (message: string) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, {
        title: '提醒',
        message: message,
    })
}

// 顯示系統訊息
export const showErrorUtilMessage = (err: any, cb?: () => void) => {
    const errmessage = (!err.connected && 'connected' in err) ? '請確認您的網路連線，再重新連線' : '系統發生錯誤，請稍後重試！'
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, {
        title: '提醒',
        message: `${errmessage}${process.env.VUE_APP_ALERT_LOG === 'YES' ? JSON.stringify(err): ''}`,
        closeButton: {
            text: '確 定',
            cb: cb
        }
    })
}

// 顯示系統錯誤訊息 無cb
export const showWithErrorMessage = (errorMessage: string) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, {
        title: '提醒',
        message: errorMessage,
        isErrorMessage: true,
    })
}
// 顯示系統錯誤訊息 有cb
export const showWithErrorMessageAndCb = (errorMessage: string, cb: () => void) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE, {
        title: '提醒',
        message: errorMessage,
        closeButton: {
            text: '確 定',
            cb: cb
        },
        isErrorMessage: true,
    })
}

export const callModalBase = {
    // 註冊彈窗
    register,
    // 全客製
    show,
    // 提醒
    showWithMessage,
    showErrorUtilMessage,
    // 錯誤訊息
    showWithErrorMessage,
    showWithErrorMessageAndCb,
}

// 取消確定彈窗註冊
export const registerCancel = (cb: (...args: any[]) => void) => {
    eventBus.on(
        EVENT_TYPE.CALL_MODAL_BASE_CANCEL,
        cb
    )
}

// 取消確定彈窗顯示
export const showCancel = (params: object) => {
    eventBus.emit(EVENT_TYPE.CALL_MODAL_BASE_CANCEL, params)
}

export const callModalBaseCancel = {
    registerCancel,
    showCancel,
}

// 註冊AppHeader
export const registerAppHeader = (cb: (...args: any[]) => void) => {
    eventBus.on(
        EVENT_TYPE.CALL_APP_HEADER,
        cb
    )
}

// 設定appHeader
export const setAppHeader = (params: object) => {
    eventBus.emit(EVENT_TYPE.CALL_APP_HEADER, params)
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
    )
}

// 設定appLoading
export const setAppLoading = (params: number) => {
    eventBus.emit(EVENT_TYPE.CALL_APP_LOADING, params)
}
export const callAppLoading = {
    registerAppLoading,
    setAppLoading
}