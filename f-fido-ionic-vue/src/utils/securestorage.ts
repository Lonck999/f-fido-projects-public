import 'capacitor-secure-storage-plugin'
import { firstTimeInstallStorage } from './localStorage'
import { Plugins } from '@capacitor/core'
const { Device } = Plugins
const { SecureStoragePlugin, SplashScreen } = Plugins

const USE_HASH_ID = process.env.VUE_APP_USE_HASH_ID === 'YES'

export enum SECURE_STORAGE_KEY {
  USER_NAME = 'userName',
  USER_NAME_HASH = 'userNameHash',
  USER_NAME_WITH_STAR = 'userNameWithStar',
  FCM_TOKEN = 'FCM_TOKEN',
  FCM_TOKEN_IS_REGISTER = 'FCM_TOKEN_IS_REGISTER',
  DEVICE_UUID =REDACTED'DEVICE_UUID'
}
const setSecureStorage = async (key: string, value: string) => {
  console.log('setSecureStorage key = ', key, ' , value = ', value)
  await SecureStoragePlugin.set({ key, value })
    .then(success => console.log('setSecureStorage success:', success))
    .catch(err => console.error('setSecureStorage err:', err))
}

const getSecureStorage = async (key: string): Promise<string> => {
  return await SecureStoragePlugin.get({ key })
    .then(success => {
      console.log('getSecureStorage success:', success)
      if (success.value) {
        return success.value
      } else {
        throw success
      }
    })
    .catch(err => {
      console.error('getSecureStorage err:', err)
      throw err
    })
}

const removeSecureStorage = async (key: string) => {
  SecureStoragePlugin.remove({ key })
    .then(success => console.log('removeSecureStorage success:', success))
    .catch(err => console.error('removeSecureStorage err:', err))
}
const clearSecureStorage = async () => {
  SecureStoragePlugin.clear()
    .then(success => console.log('clearSecureStorage success:', success))
    .catch(err => console.error('clearSecureStorage err:', err))
}

const setUserNameWithStarToSecureStorage = (userName: string) => {
  const star = getUserNameWithStar(userName)
  setSecureStorage(SECURE_STORAGE_KEY.USER_NAME_WITH_STAR, star)
}
const getUserNameWithStarToSecureStorage = () => {
  return getSecureStorage(SECURE_STORAGE_KEY.USER_NAME_WITH_STAR)
}
const removeUserNameWithStatToSecureStorage = () => {
  removeSecureStorage(SECURE_STORAGE_KEY.USER_NAME_WITH_STAR)
}

const setUserNameToSecureStorage = (userName: string) => {
  let key = ''
  let value = ''
  if (USE_HASH_ID) {
    key = SECURE_STORAGE_KEY.USER_NAME_HASH
    value = userName
  } else {
    key = SECURE_STORAGE_KEY.USER_NAME
    value = userName
  }
  setSecureStorage(key, value)
  setUserNameWithStarToSecureStorage(userName)
}
const getUserNameFromSecureStorage = () => {
  const key = USE_HASH_ID ? SECURE_STORAGE_KEY.USER_NAME_HASH : SECURE_STORAGE_KEY.USER_NAME
  return getSecureStorage(key)
}

const removeUserNameFromSecureStorage = () => {
  const key = USE_HASH_ID ? SECURE_STORAGE_KEY.USER_NAME_HASH : SECURE_STORAGE_KEY.USER_NAME
  removeSecureStorage(key)
  removeUserNameWithStatToSecureStorage()
}

const setFcmTokenToSecureStorage = (fcmToken: string) => {
  setSecureStorage(SECURE_STORAGE_KEY.FCM_TOKEN, fcmToken)
}

const getFcmTokenToSecureStorage = () => {
  return getSecureStorage(SECURE_STORAGE_KEY.FCM_TOKEN)
}
const removeFcmTokenToSecureStorage = () => {
  removeSecureStorage(SECURE_STORAGE_KEY.FCM_TOKEN)
}

const setFcmTokenIsRegisterToSecureStorage = (fcmTokenIsRegister: string) => {
  setSecureStorage(SECURE_STORAGE_KEY.FCM_TOKEN_IS_REGISTER, fcmTokenIsRegister)
}

const getFcmTokenIsRegisterToSecureStorage = () => {
  return getSecureStorage(SECURE_STORAGE_KEY.FCM_TOKEN_IS_REGISTER)
}
const removeFcmTokenIsRegisterToSecureStorage = () => {
  removeSecureStorage(SECURE_STORAGE_KEY.FCM_TOKEN_IS_REGISTER)
}

const setUUIDToSecureStorage = (UUID: string) => {
  setSecureStorage(SECURE_STORAGE_KEY.DEVICE_UUID, UUID)
}
const getUUIDToSecureStorage = () => {
  return getSecureStorage(SECURE_STORAGE_KEY.DEVICE_UUID)
}
const removeUUIDToSecureStorage = () => {
  removeSecureStorage(SECURE_STORAGE_KEY.DEVICE_UUID)
} 

export const getUserNameWithStar = (usename:string)=> usename.slice(0, 3) + '****' + usename.slice(7, 11)

const uuidStorage = {
  setUUIDToSecureStorage,
  getUUIDToSecureStorage,
  removeUUIDToSecureStorage
}

const userNameStorage = {
  setUserNameToSecureStorage,
  getUserNameFromSecureStorage,
  removeUserNameFromSecureStorage,
  getUserNameWithStarToSecureStorage
}

const fcmTokenStorage = {
  setFcmTokenToSecureStorage,
  getFcmTokenToSecureStorage,
  removeFcmTokenToSecureStorage,
  setFcmTokenIsRegisterToSecureStorage,
  getFcmTokenIsRegisterToSecureStorage,
  removeFcmTokenIsRegisterToSecureStorage
}
export {
  setSecureStorage,
  getSecureStorage,
  removeSecureStorage,
  clearSecureStorage,
  userNameStorage,
  fcmTokenStorage,
  uuidStorage
}

// 每次app啟動都會檢查
const checkSecureStorageHasUUID = REDACTED'已檢查過初次安裝')
      // 確認有沒有uuid沒有的話在存secureStorage
      await checkSecureStorageHasUUID()
    } else {
      console.log('尚未檢查過初次安裝')
      // 代表曾經安裝過，需將舊的secureStorage內容都移除，除了UUID需要固定所以要重新加回來
      const uuid = REDACTED'error 尚未檢查過初次安裝', error)
    // 代表未安裝過，需將舊的secureStorage內容都移除，除了UUID需要固定所以要重新加回來
    const uuid = REDACTED