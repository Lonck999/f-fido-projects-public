import { IRegistrationRequest, IAuthenticatorRegistrationAssertion } from '@/utils/fido/registration/type'
import { ITransaction } from '@/utils/fido/authentication/type'
import { IOperationHeader } from '@/utils/fido/type'

// fido-portal 電文分類
//  |- fido-portal
//  |-- fido
//  |-- fisc

export abstract class BaseRequsetHeader {
}
export abstract class BaseRequestBody  {  
}

export interface apiSetBody {
    loadingStatus?: boolean // 是否要loading畫面預設是true
    timeOutSet?: number // timeout時間預設30
}
// 帶入身分證字號 紀錄使用者的行為
export interface IRequestBehaviorRecord {
    username: string
}
export interface IBaseRequest {
    header: IFidoPortalRequestHeader
    body: any
}
export interface IBaseResponse  {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: BaseRequestBody
}
export abstract class BaseResponseBody  {
}
// 回傳伺服器時間 及 到期時間 檢核時效性
export interface IResponseValidator {
    expireTime:string |number
    timer:string |number;
}

export interface IResponseFail {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功;
}

export interface IFidoPortalRequestHeader extends BaseRequsetHeader {
    appVersion: string
    channelCode: string
    deviceBrand: string
    deviceType: string
    deviceUuid: string
    deviceVersion: string
    userIp: string
    deviceIdentifier: string
    deviceName: string
    userId?:string
    verify?:string
    clientId?: string
    actionId?: string
}

// 註冊
// step 2 requestReg電文request
export interface IRequestRegRequestBody extends BaseRequestBody, IRequestBehaviorRecord {
    username: string
    rpServerData?: string
    appID?: string
    transaction?: ITransaction
    srcClientId?: string
}

// step 5 requestReg電文response
export interface IRegRequests{
    regRequests: Array<IRegistrationRequest>
}
export interface IRequestRegResp extends IBaseResponse {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: IRegRequests
}
// step 5 requestReg電文response

// step 21 doReg電文的request
export interface IRegResponses {
    // Response data for each Authenticator being registered.
    assertions: IAuthenticatorRegistrationAssertion[]

    // The base64url-encoded serialized FinalChallengeParams using UTF8 encoding which contains all parameters required for the server to verify the Final Challenge.
    fcParams: string

    // Operation Header Header的op欄位必須要設定為Reg
    header: IOperationHeader[]
}

// step 25 doReg電文的response
export interface IDoRegResp extends IBaseResponse {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: IRegistrationRequest
}

export interface IDoRegRequestBody extends BaseRequestBody, IRequestBehaviorRecord {
    // APP ID
    appID: string

    // 要使用的extension id列表
    extensionIdList: Array<string>

    // 推播或掃碼功能驗證碼
    pairCode: string

    // 交易資料
    transaction: ITransaction[]

    // 使用者名稱
    username: string
    // 請求來源
    srcClientId?: string
}

// 驗證流程--------
// step 2
export interface IRequestAuthRequestBody {
    // "username": "A123456789"
    // "appID": "https://api.example.com/facets"
    username: string
    appID: string
    srcClientId?: string
}
// step 6

export interface IAuthRequests {
    authRequests: Array<IRegistrationRequest>
}
export interface IRequestAuthResp extends IBaseResponse {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: IAuthRequests 
}

// step 17
export interface IDoAuthRequestBody {
    authResponses: any
    username: string
    srcClientId?: string
}
// step 21

export interface IDoAuthResp extends IBaseResponse {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: any
}

export interface IRequestPairAuthRequestBody extends BaseRequestBody, IRequestBehaviorRecord {
    pairCode: string
    username: string
    extensionIdList: any
    appID: string
    expireTime: string
    srcClientId?: string
}

export interface IRequestPairAuthResp extends IBaseResponse {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功 // OK代表成功
    data: any
}

export interface IDoDeregBody {
    appID: string
    authenticators: {
        aaid: string
        keyID: string
    }[]
    username: string
    srcClientId?: string
}

export interface resDoDeregBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        deRegRequests: {
            header: {
                upv: {
                    major: number
                    minor: number
                }
                op: string
                appID: string
            }
        authenticators: {
            aaid: string
            keyID: string
            }[]
        }[]
    }
}

export interface IDoFiscDeregBody {
    appID: string
    authenticators: {
        aaid: string
        keyID: string
    }[]
    username: string
    qrContent: string
    srcClientId?: string
}

export interface resFiscDeregBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        deRegRequests: {
            header: {
                upv: {
                    major: number
                    minor: number
                }
                op: string
                appID: string
            }
        authenticators: {
            aaid: string
            keyID: string
            }[]
        }[]
    }
}

export interface IFiscResponse {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
}

export interface IRequestVerifyATMQRBody extends BaseRequestBody {
    id: string //證號
    qrContent: string //QR CODE 內容
    appID: string // PTL_USER有多開一個欄位要寫入APPID
    email?: string // mail
    srcClientId?: string
}

export interface resVerifyATMQRBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
}

// 查詢客戶資訊 BODY
export interface IRequestQueryUserBody {
    id: string
    qrContent: string
    srcClientId?: string
}

// 查詢客戶資訊 res
export interface resQueryUserBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        userId: string // 使用者id
        name: string // 名字
        mobile: string // 手機號碼
        email: string // mail信箱
    }
}

// 點擊發送OTP BODY
export interface IRequestGenOTPBody {
    mobile: string // 手機號碼
    type: string // "類型 ex: FFIDOAPP_REG 中台將傳入參數轉大寫串 '_OTP_MSG' 查 db.config_setting key = 'FFIDOAPP_REG_OTP_MSG'"
    srcClientId?: string
}

// 點擊發送OTP res
export interface resGenOTPBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        resultCode: string
        resultMsg: string
        verifyCode: string // 驗面驗證序號
    }
}

// 點擊驗證OTP BODY
export interface IRequestValidateOTPBody {
    mobile: string // 手機號碼
    otpCode: string // OTP認證碼
    verifyCode: string // 驗面驗證序號
    srcClientId?: string
}

// 點擊驗證OTP BODY
export interface resValidateOTPBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code // 錯誤的return code
    message: string // OK代表成功
    data: {
        resultCode: string
        resultMsg: string
    }
}

// 查詢使用紀錄 BODY
export interface IRequestQueryUserLogBody {
    showNum: number | null
    page: number | null
    username: string
    appId?: string
    deviceId: string
    srcClientId?: string
}

interface resQueryUserLogBodyList {
    recordId: string // 用戶紀錄uuid
    userId: string // 使用者名稱
    type: string // 類型
    deviceIdentifier: string // 裝置識別值
    deviceName: string // 裝置名稱
    status: string // 執行結果
    createdTime: string // 建立時間
    creator: string // 建立者
    modifiedTime: string // 修改時間
    lastModifier: string // 最後修改者
    appId: string // APP ID
    deviceId: string // 裝置UUID
    action: string // 執行行為名稱
    srcClientId?: string
}
// 查詢使用紀錄 res
export interface resQueryUserLogBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        data: Array<resQueryUserLogBodyList>
        total: string // 總筆數
        page: string // 當前頁面
        totalpage: string // 總頁數
    }
}

// 檢核是否超過註冊上限 BODY
export interface IRequestValidateRegBody {
    appId?: string
    username: string
    deviceId: string
    srcClientId?: string
}

// 檢核是否超過註冊上限 res
export interface resValidateRegBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
}

interface resqueryAnncList {
    subject: string // 公告主題
    topFeature: string // 是否置頂
    startTime: string // 公告開始時間
    endTime: string // 公告結束時間
    content: string // 公告內容
}
// 最新消息 res
export interface resqueryAnncBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        announcementList:Array<resqueryAnncList>
    }
}
// 查詢條款 BODY
export interface IRequestQueryTermBody {
    termType: string // 同意條款類型，首次開啟app或驗證
    clientId?: string // 這個還不確定
    srcClientId?: string
}


interface IRequestQueryTermBodyArray {
    termId: string
    title: string
    content: string
    version: string
    note: string
    type: string
    termRequired: boolean
}
// 查詢條款 res
export interface resQueryTermBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        termInfo: {
            termId: string
            title: string
            content:string
            version: string
            subList?: Array<IRequestQueryTermBodyArray>
            termRequired: boolean
        }
    }
}

// 紀錄同意條款 BODY
interface questLogTermBodyObject {
    termId: string
    agree: string | boolean
    agreeTime: string
}
export interface IRequestLogTermBody {
    userId: string
    termInfo: {
        clientId?: string
        termType: string
        termId: string
        agree: string
        agreeTime: string
        subList?: Array<questLogTermBodyObject>
    }
    srcClientId?: string
}

// 紀錄同意條款 res
export interface resLogTermBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
}

// 檢核客戶是否可註冊 BODY
export interface IRequestVerifyUserBody {
    id?: string // 使用者證號
    qrContent: string // 小白單qrcode
    srcClientId?: string
}

// 檢核客戶是否可註冊 res
export interface resVerifyUserBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code// 0 成功 1 id錯誤、發卡行位在白名單內
    message: string // OK代表成功
}

// 查詢系統時間 res
export interface resQuerySysTimeBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code// 0 成功
    message: string // OK代表成功
    data: {
        serverTime: string // 系統時間
    }
}

// 更新客戶裝置資訊 BODY
export interface IRequestUpdateDevice {
    userId: string // 用戶識別碼
    deviceId: string // 裝置UUID
    appId?: string // APP ID
    deviceName?: string // 裝置名稱
    aaid?: string // 驗證器ID
    keyId?: string // 註冊的KeyID
    srcClientId?: string
}

export interface resUpdateDevice {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        deviceId: string // 裝置UUID
        deviceIdentifier: string // 裝置識別值
        deviceName: string // 裝置名稱
        status: string // 執行結果
        notifySts: string // 推播狀態
        osVersion: string // 裝置版本
        verify: string // 驗證類型
        bindingTime: string // 綁定時間
        deregistrationTime: string // 註銷時間
        createdTime: string // 建立時間
        creator: string // 建立者
        modifiedTime: string // 修改時間
        lastModifier: string // 最後修改者
        logoutTime: string // 登出時間
        appId: string // APP ID
        aaid: string // 驗證器ID
        keyId: string //註冊的KeyID
    }
}

// 註冊推播 BODY
export interface IRequestPushReg {
    username: string // 使用者名稱
    deviceToken: string // 裝置推播token
    srcClientId?: string
}

export interface resPushReg {
    returnCode: number | string
    returnMsg: string
}

export interface IRequestFidoQueryUser {
    id: string // 使用者名稱
    deviceId?: string // 裝置id
    appID?: string // appId
    srcClientId?: string
}

export interface resFidoQueryUser {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code
    message: string // OK代表成功
    data: {
        name: string // 使用者名稱
        mobile: string // 使用者手機
        email: string // 使用者信箱
        createdTime: string // 註冊時間
        birth: string // 使用者生日
        addr: string // 使用者聯絡地址
        deviceName: string // 裝置名稱
        Cmfcus21CityM: string // 通訊地址縣市
        cmfcus21TownM: string // 通訊地址鄉鎮
        cmfcus21AddrM: string // 通訊地址 / 郵政信箱
    }

}

export interface IRequestQueryAppVersionBody {
    appId?: string
    deviceType: string
    srcClientId?: string
}

export interface IResQueryAppVersionBody {
    code: number | string // 0是成功，1是錯誤
    statusCode?: string // 錯誤的return code// 0 成功
    message: string // OK代表成功
    data: {
        version: string // 版本號
    }
}

/**
 * SDK 錯誤紀錄
 * doSdkRecording request
 */
export interface IRequestSdkRecordingBody {
    recordTime: string,      // 錯誤發生時間
    userId?: string | null,  // 使用者 ID
    sdkParam?: string,       // 帶入 sdk 的參數
    errorCode?: string | number,      // SDK 錯誤代碼
    errorMsg?: string,       // SDK 錯誤訊息
    method?: string,         // SDK 錯誤的 method
}
// doSdkRecording response
export interface IResSdkRecording {
    code: number | string,    // 錯誤代碼，0是成功，1是失敗
    message: string,          // 錯誤訊息，OK是成功
}