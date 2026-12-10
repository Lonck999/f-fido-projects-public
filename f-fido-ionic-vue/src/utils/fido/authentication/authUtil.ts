import { validateAuth, requestPairAuth, doAuth } from '@/api/api'
import { IRequestAuthRequestBody, IRequestPairAuthRequestBody, IDoAuthRequestBody } from '@/api/type'
import { userNameStorage } from '@/utils/securestorage'
import { doAuthentication } from './authentication'

// fido驗證流程(FIDO UAF Authentication) 目前只為了for兆豐登入前跟註銷前驗證生物辨識用
export const fiodAuthUAF = async (userName: string, displayName: string = userName) => {
  try {
    // 發電文
    const params = {
      username: userName,
      extensionIdList: [],
      appID: process.env.VUE_APP_FIDO_FACETS,
    } as IRequestAuthRequestBody
    const requestAuthResp = await validateAuth(params)

    const options = {
      req: JSON.stringify(requestAuthResp.data.authRequests),
      username: userName,
      extsData: {},
      displayName: displayName
    }
    // auth SDK驗證
    await doAuthentication(options)
  } catch (error) {
    console.error('fiodAuthUAF' + JSON.stringify(error))
    throw error
  }
}

// fido驗證流程(qrcode login)
export const fidoAuth = async (pairCode: string, userName: string, displayName: string = userName, expireTime: string, srcClientId?: string) => {
  try {
    const params = {
      pairCode: pairCode,
      username: userName,
      extensionIdList: [],
      appID: process.env.VUE_APP_FIDO_FACETS,
      expireTime: expireTime
    } as IRequestPairAuthRequestBody
    // 有值的話新增srcClientId
    if (srcClientId) {
      params.srcClientId = srcClientId
    }
    // step 16~21 requestPairAuth
    // 發電文
    const requestPairAuthResp = await requestPairAuth(params)

    const options = {
      req: JSON.stringify(requestPairAuthResp.data.authRequests),
      username: userName,
      extsData: {},
      displayName: displayName,
    }
    // step 22~26 doAuthentication
    // auth SDK驗證
    const doAuthenticationResp = await doAuthentication(options)
    
    const doAuthParams = {
      username: userName,
      authResponses: JSON.parse(doAuthenticationResp),
    } as IDoAuthRequestBody
    // 有值的話新增srcClientId
    if (srcClientId) {
      doAuthParams.srcClientId = srcClientId
    }
    // step 27~33 doAuth
    // auth SDK 向 FIDO server驗證
    await doAuth(doAuthParams)
  } catch (error) {
    console.error('fidoAuth error: ', JSON.stringify(error))
    throw error
  }
}

// 驗證qrcode
export const handleAuthQRCode = async (params: any) => {
  try {
    const pairCode = params.content as string
    // 過期時間
    const expireTime = params.expireTime as string
    // 多久過期
    const timer = params.timer as string
    // fido本身有擋檢核，所以拔除驗證的qrcode檢核expireTime是否過期
    // 只純粹檢核是否有expireTime與timer
    if (!(expireTime && timer)) {
      throw new Error('QRCODE is no expireTime and timer')
    } else {
      const userName = await userNameStorage.getUserNameFromSecureStorage()
      const displayName = await userNameStorage.getUserNameWithStarToSecureStorage() //打星號的userId
      if (params.clientId) {
        // 如果是
        await fidoAuth(pairCode, userName, displayName, expireTime, params.clientId)
      } else {
        await fidoAuth(pairCode, userName, displayName, expireTime)
      }
    }
  } catch (error) {
    console.error('handleAuthQRCode error: ', error)
    throw error
  }
}