import { inject, InjectionKey, readonly } from 'vue'

// 定義型別
export const mapStateKey: InjectionKey<mapState> = Symbol('mapState')

// 定義export default的物件內容 
export interface mapState {
    state: {
        isFidoBinded?: boolean
        firstPerssion?: string
        registerPerssion?: string
        userInfo?: object
    },
    changeFidoBinded: (...args: any[]) => void
    setFirstPerssion: (...args: any[]) => void
    setRegisterPerssion: (...args: any[]) => void
    setUserInfo: (...args: any[]) => void
}
const state = {
    isFidoBinded: false,// 是否註冊FIDO
    firstPerssion: '', // 是否有同意過註冊前的同意條款
    registerPerssion: '',
    userInfo: { // 使用者資訊
        name: '',
        createdTime: '',
        mobile: '',
        deviceName: '',
        platformAndOsVersion: ''
    }
}

const changeFidoBinded = (isBinded: boolean) => {
    state.isFidoBinded = isBinded
}

const setFirstPerssion = (firstPerssion: string) => {
    state.firstPerssion = firstPerssion
}

const setRegisterPerssion = (registerPerssion: string) => {
    state.registerPerssion = registerPerssion
}

const setUserInfo = (userInfo: {
    name: string,
    createdTime: string,
    mobile: string,
    deviceName: string,
    platformAndOsVersion: string
}) => {
    state.userInfo = userInfo
}

export default {
    state: readonly(state),
    changeFidoBinded,
    setFirstPerssion,
    setRegisterPerssion,
    setUserInfo
}

// 處理inject的undefined
export function injectStrict<T>(key: InjectionKey<T>, fallback?: T) {
    const resolved = inject(key, fallback)
    if (!resolved) {
        throw new Error(`Could not resolve ${key.description}`)
    }
    return resolved
}


