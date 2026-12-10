import mitt from "mitt";

export default mitt<Events>()

type Events = {
    modalBase: IModalBase
    modalBaseAddCancel: IModalBaseAddCancel
    appHeader: IAppHeader
    appLoading: number
};

export enum EVENT_TYPE {
    CALL_MODAL_BASE = "modalBase",
    CALL_MODAL_BASE_Add_CANCEL = "modalBaseAddCancel",
    CALL_APP_HEADER = "appHeader",
    CALL_APP_LOADING = "appLoading"
}

interface IModalBase {
    show?: boolean,
    title?: string,
    message?: string,
    closeButton?: {
        text: string, // 確 定
        cb: () => void,
    },
    isErrorMessage?: boolean,
    showRegisterSuccess?: boolean,
    state?: string
}

interface IModalBaseAddCancel {
    show?: boolean,
    title?: string,
    message?: string,
    cancelButton?: {
        text: string, // 取 消
        cb: () => void
    },
    actionButton?: {
        text: string, // 確 定
        cb: () => void
    },
    state?: string
}

interface IAppHeader {
    appHeaderTitleText?: string
}