import mitt from 'mitt'
export default mitt<Events>()

type Events = {
    modalBase: IModalBase
    appHeader: IAppHeader
    modalBaseCancel: IModalBaseCancel
    appLoading: number
}

export enum EVENT_TYPE {
    CALL_MODAL_BASE = 'modalBase',
    CALL_MODAL_BASE_CANCEL = 'modalBaseCancel',
    CALL_APP_HEADER = 'appHeader',
    CALL_APP_LOADING = 'appLoading'
}

interface IModalBase {
    show?: boolean,
    title?: string, // 註冊成功
    message?: string, // 已成功綁定此裝置
    closeButton?: {
        text: string, // 關 閉
        cb?: () => void,
    },
    isErrorMessage?: boolean,
    showRegisterSuccess?: boolean
}

interface IModalBaseCancel {
    show?: boolean,
    title?: string,
    message?: string,
    cancelButton?: {
        text: string, // 取 消
        cb?: () => void,
    },
    actionButton?: {
        text: string, // 確 定
        cb: () => void,
    },
    messageToLeft?: boolean
}

interface IAppHeader {
    hideAppHeader?: boolean,
    appHeaderTitle?: string
}