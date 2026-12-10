import CryptoJS from 'crypto-js'
import { Base64 } from 'js-base64'

export const getHash256 = (data: string) => {
    const hash = CryptoJS.SHA256(data)
    const hashStr = hash.toString(CryptoJS.enc.Hex)
    return hashStr
}

export const getHash512 = (data: string): string => {
    const hash = CryptoJS.SHA512(data)
    const hashStr = hash.toString(CryptoJS.enc.Hex)
    return hashStr
}

export const getToBase64String = (data: string) => {
    return Base64.encode(data)
}
export const getFromBase64String = (base64Data: string) => {
    return Base64.decode(base64Data)
}

/**
 * 使用AES/GCM加密
 * @param data
 * @param key 
 * @param iv 
 * @returns 
 */
export const encrypt = async (data: string, key:string, iv: string) => {
    // 建立編碼器
    const encoder = new TextEncoder()
    // 將數據、密鑰和初始向量（IV）轉換為 ArrayBuffer
    const dataBuffer = encoder.encode(data)
    const keyBuffer = encoder.encode(key)
    // 匯入加密密鑰
    const importedKey = await window.crypto.subtle.importKey(
        'raw',
        keyBuffer,
        { name: 'AES-GCM' },
        false,
        ['encrypt', 'decrypt']
    )
    // 將初始向量（IV）轉換為 ArrayBuffer
    const ivBuffer = encoder.encode(iv)
    // 加密數據
    const encryptedBuffer = await window.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: ivBuffer },
        importedKey,
        dataBuffer
    )
    // 將加密後的數據轉換為 Base64 字串
    const encryptedContent = btoa(String.fromCharCode(...new Uint8Array(encryptedBuffer)))
    return encryptedContent
}

/**
 * 使用AES/GCM解密
 * @param cipherData 需要解密的資料
 * @param hash iv值為身分證hash後前12碼
 * 
 */
export const decrypt = async (cipherData: string, hash: string) => {
    // 建立編碼器和解碼器
    const encoder = new TextEncoder()
    const decoder = new TextDecoder()
    // 取得解密密鑰和初始向量（IV）
    const dlock = `${process.env.VUE_APP_DECRYPT}`
    const iv = hash.slice(0, 12)
    // 將解密密鑰和初始向量（IV）轉換為 ArrayBuffer
    const keyBuffer = encoder.encode(dlock)
    const ivBuffer = encoder.encode(iv)
    // 匯入解密密鑰
    const importedKey = await window.crypto.subtle.importKey(
        'raw',
        keyBuffer,
        { name: 'AES-GCM' },
        false,
        ['encrypt', 'decrypt']
    )
    // 將密文數據解碼為 Uint8Array
    const encryptedBuffer = Uint8Array.from(atob(cipherData), c => c.charCodeAt(0))
    // 解密數據
    const decryptedBuffer = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: ivBuffer },
        importedKey,
        encryptedBuffer
    )
    const decryptedContent = decoder.decode(decryptedBuffer)
    return decryptedContent
}
