import {
  IFidoPortalRequestHeader,
  IRequestRegRequestBody,
  IRequestRegResp,
  IDoRegResp,
  IDoAuthRequestBody,
  IDoDeregBody,
  resDoDeregBody,
  IRequestAuthResp,
  IRequestPairAuthRequestBody,
  IRequestPairAuthResp,
  IRequestVerifyATMQRBody,
  IRequestQueryTermBody,
  IRequestLogTermBody,
  IRequestVerifyUserBody,
  IRequestValidateRegBody,
  IRequestGenOTPBody,
  IRequestValidateOTPBody,
  IRequestQueryUserLogBody,
  IRequestUpdateDevice,
  IRequestQueryUserBody,
  IRequestPushReg,
  resUpdateDevice,
  resQueryTermBody,
  resLogTermBody,
  resVerifyUserBody,
  resQuerySysTimeBody,
  resqueryAnncBody,
  resValidateRegBody,
  resQueryUserLogBody,
  resValidateOTPBody,
  resGenOTPBody,
  resQueryUserBody,
  resVerifyATMQRBody,
  resPushReg,
  IRequestFidoQueryUser,
  resFidoQueryUser,
  IRequestQueryAppVersionBody,
  IResQueryAppVersionBody,
  IDoFiscDeregBody,
  resFiscDeregBody,
  IRequestSdkRecordingBody,
  IResSdkRecording
} from './type'
import { doGet, doPost } from './advancedHttp'
import { Capacitor, Plugins } from '@capacitor/core'
import { getModelInfo } from '@/utils/getIosDevice'
import { getIp } from '@/utils/getIpUtil'
import { uuidStorage } from '@/utils/securestorage'
import { PLATFORM_TYPE } from '@/enums/platformTye'

const { Device } = Plugins
const mockInnerHeader = {
  appVersion: 'v8',
  channelCode: 'channel-webcomm',
  deviceBrand: 'google',
  deviceType: 'chrome',
  deviceUuid: '550e8400-e29b-41d4-a716-446655440000',
  deviceVersion: '92.0.4515.107',
  userIp: '127.0.0.1',
  deviceIdentifier: "mock deivce",
  deviceName: "mock deivce",
  verify:'',
  appID: process.env.VUE_APP_FIDO_FACETS,
}

const getInnerHeader = async (bodyNoUserIdHeaderNeed?: string) => {
  // bodyNoUserIdHeaderNeed非強制要帶
  if (!Capacitor.isNative) {
    return mockInnerHeader
  }
  const info = await Device.getInfo()
  const userIp = await getIp()
  let deviceIdentifier
  let deviceName
  const deviceUuid = REDACTED'channel-webcomm',
    deviceBrand: info.manufacturer,
    deviceType: info.platform,
    deviceUuid: deviceUuid,
    deviceVersion: info.osVersion,
    userIp: userIp,
    deviceIdentifier: deviceIdentifier,
    deviceName: deviceName,
    verify:'',
    appID: process.env.VUE_APP_FIDO_FACETS,
  } as IFidoPortalRequestHeader
  // 多此判斷解決body沒有userId或userName時header需要userId時的問題
  if (bodyNoUserIdHeaderNeed) {
    returnData.userId = bodyNoUserIdHeaderNeed
  }
  return returnData
}

// requestReg改為/fido/validateRegDevice，此api與requestReg完全一樣，只是不留操作記錄。原requestReg會在每次開啟app時留下操作記錄
// step 2 5
export const validateRegDevice = async (params: IRequestRegRequestBody): Promise<IRequestRegResp> => {
  console.log('excute validateRegDevice')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/validateRegDevice', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// fido 註冊流程
// step 2 5
export const requestReg = async (params: IRequestRegRequestBody): Promise<IRequestRegResp> => {
  console.log('excute requestReg')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/requestReg', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// step 21 25
export const doReg = async (params: string, userVerification: string, username = '', qrContent: string): Promise<IDoRegResp> => {
  console.log('excute doReg')
  const regResponses = JSON.parse(params)
  const innerHeader = await getInnerHeader()
  innerHeader.verify = userVerification
  const req = {
    header: innerHeader,
    body: {
      regResponses,
      qrContent,
      username
    }
  }
  return doPost('/fisc/doReg', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// fido 驗證流程
// step 2 6
/**
 * 登入 或 轉帳驗證 的發起電文
 * @param params
 * @returns
 */
export const requestAuth = async (params: IRequestRegRequestBody): Promise<IRequestAuthResp> => {
  console.log('excute requestAuth')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/requestAuth', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}
// 同requestAuth只差在api不檢核警示戶
export const validateAuth = async (params: IRequestRegRequestBody): Promise<IRequestAuthResp> => {
  console.log('excute validateAuth')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/validateAuth', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

/**
 * 在auth SDK 的doAuthentication 後發動 向FIDO Server 做確認
 * @param params
 * @returns
 */
export const doAuth = async (params: IDoAuthRequestBody): Promise<IRequestAuthResp> => {
  console.log('excute doAuth')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/doAuth', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// qrcode doAuth
/**
 * QR登入網銀 的發起電文
 * @param params
 * @returns
 */
export const requestPairAuth = async (params: IRequestPairAuthRequestBody): Promise<IRequestPairAuthResp> => {
  console.log('excute requestPairAuth')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/requestPairAuth', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// doDereg
export const doDereg = async (params: IDoDeregBody): Promise<resDoDeregBody> => {
  console.log('excute doDereg')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/doDereg', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

export const fiscDoDereg = async (params: IDoFiscDeregBody): Promise<resFiscDeregBody> => {
  console.log('excute doDereg')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fisc/doDereg', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

export const getFacetsWithCDVHttps = (): Promise<any> => {
  console.log('excute getFacetsWithCDVHttps')
  return doGet('/fido/facets').then((res) => JSON.parse(res.data), (error) => { throw JSON.parse(error) })
}

// qrcode 掃小白單
export const doVerifyATMQR = async (params: IRequestVerifyATMQRBody): Promise<resVerifyATMQRBody> => {
  console.log('excute doVerifyATMQR')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fisc/verifyATMQR', req).then((res: any) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 查詢客戶資訊
export const doFiscQueryUser = async (params: IRequestQueryUserBody): Promise<resQueryUserBody> => {
  console.log('excute doFiscQueryUser: ')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fisc/queryUser', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 取得使用者資料
export const doFidoQueryUser = async (params: IRequestFidoQueryUser): Promise<resFidoQueryUser> => {
  console.log('excute doFidoQueryUser: ')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/queryUser', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 點擊發送OTP
export const doGenOTP = async (params: IRequestGenOTPBody, headerUserId: string): Promise<resGenOTPBody> => {
  // 多帶headerUserId是為了要帶讓header可以帶userId
  console.log('excute doGenOTP: ')
  const innerHeader = await getInnerHeader(headerUserId)
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/genOTP', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 點擊驗證OTP
export const doValidateOTP = async (params: IRequestValidateOTPBody, headerUserId:string): Promise<resValidateOTPBody> => {
  console.log('excute doValidateOTP: ')
  const innerHeader = await getInnerHeader(headerUserId)
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/validateOTP', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 查詢使用紀錄
export const doQueryUserLog = async (params: IRequestQueryUserLogBody): Promise<resQueryUserLogBody> => {
  console.log('excute doQueryUserLog: ')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/queryUserLog', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}


// 檢核是否超過註冊上限
export const doValidateReg = async (params: IRequestValidateRegBody): Promise<resValidateRegBody> => {
  console.log('excute doValidateReg: ')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/validateReg', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 查詢最新消息
export const doQueryAnnc = async (): Promise<resqueryAnncBody> => {
  console.log('excute doQueryAnnc: ')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: {}
  }
  return doPost('/fido/queryAnnc', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 查詢條款
export const doQueryTerm = async (params: IRequestQueryTermBody): Promise<resQueryTermBody> => {
  console.log('excute doQueryTerm: ')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/queryTerm', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 紀錄同意條款
export const doLogTerm = async (params: IRequestLogTermBody): Promise<resLogTermBody> => {
  console.log('excute doLogTerm: ')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/logTerm', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}
// 檢核輸入ID客戶是否可註冊或判斷判斷qrcode 是否兆豐的
export const doVerifyUser = async (params: IRequestVerifyUserBody): Promise<resVerifyUserBody> => {
  console.log('excute doVerifyUser: ')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fisc/verifyUser', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 取得系統時間
export const doQuerySysTime = async (): Promise<resQuerySysTimeBody> => {
  console.log('excute doQuerySysTime')
  return doGet('/fido/querySysTime', {}, { loadingStatus: false }).then((res) => JSON.parse(res.data), (error) => { throw JSON.parse(error) })
}

// 更新裝置資訊
export const doupdateDevice = async (params: IRequestUpdateDevice): Promise<resUpdateDevice> => {
  console.log('excute doupdateDevice')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/updateDevice', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// 註冊推播(僅在註冊後推播deviceToken有更換需要打這隻)
export const doPushReg = async (params: IRequestPushReg): Promise<resPushReg> => {
  console.log('excute doupdateDevice')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/doPushReg', req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}
// 取得版本號
export const doQueryAppVersion = async (params: IRequestQueryAppVersionBody): Promise<IResQueryAppVersionBody> => {
  console.log('excute doQueryAppVersion')
  const innerHeader = await getInnerHeader()
  const req = {
    header: innerHeader,
    body: params
  }
  return doPost('/fido/queryAppVersion', req, { loadingStatus: false }).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) })
}

// SDK 錯誤紀錄
export const doSdkRecording = async (params: IRequestSdkRecordingBody): Promise<IResSdkRecording> => {
  console.log("excute doSdkRecording: ");
  const innerHeader = await getInnerHeader();

  const req = {
    header: innerHeader,
    body: params
  };
  return doPost("/fido/sdkRecording", req).then((res) => JSON.parse(res), (error) => { throw JSON.parse(error) });
}