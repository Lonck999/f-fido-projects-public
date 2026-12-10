
import { Plugins } from '@capacitor/core'
const { Storage } = Plugins

const setStorage = async (key: string, value: string) => {
    await Storage.set({
        key,
        value,
    })
}
const getStorage = async (key: string,) => {
    const { value } = await Storage.get({ key })
    return value
}
const removeStorage = async (key: string,) => {
    await Storage.remove({ key })
}

export const localStorage = {
    set: setStorage,
    get: getStorage,
    remove: removeStorage,
}

const FIRST_TIME_INSTALL_FLAG = 'checked'
const setFisrtTimeInstall = async () => {
    // 檢查是否初次安裝
    await setStorage('checkFisrtTimeInstall', FIRST_TIME_INSTALL_FLAG)
}
const getFisrtTimeInstall = async () => {
    // 檢查是否初次安裝
    const { value } = await Storage.get({ key: 'checkFisrtTimeInstall' })
    return value
}

export const firstTimeInstallStorage = {
    set: setFisrtTimeInstall,
    get: getFisrtTimeInstall,
    flag: FIRST_TIME_INSTALL_FLAG
}