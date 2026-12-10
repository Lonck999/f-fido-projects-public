import { HTTP, HTTPResponse } from '@awesome-cordova-plugins/http'
import { IBaseRequest, apiSetBody } from './type'
import { userNameStorage } from '@/utils/securestorage'
import { getHash512 } from '@/utils/cryptoUtil'
import { callAppLoading } from '@/utils/eventBusUtil'
import moment from 'moment'
import { ApiRespCode } from './apiRespCode'
import { FISCStatusCode } from '@/utils/fiscStatusCode'
import { Plugins } from '@capacitor/core'

const { Network } = Plugins
const BASE_URL = process.env.VUE_APP_BASE_URL
const HEADER_CLIENTID = process.env.VUE_APP_CLIENTID 
const NEED_ADD_ACTIONID = [ // 特定api要多帶actionId
    'requestReg',
    'requestTokenReg',
    'doReg',
    'doDereg',
    'requestAuth',
    'requestPairAuth',
    'requestAuthPush',
    'doAuth',
    'verifyATMQR'
]
const FISC_API_NEEED_USERID = [// fisc電文中需要帶userId的api
    'doReg',
    'doDereg'
]
const OUTTER_HEADERS = {
    Accept: '*/*',
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    //fido portal api security 相關
    channelId: 'fiapp', // 通路ID 會限定能打的api,
    time: 'YYYYMMDDHHmmss',
    code: ''// 用約定好的key + time 通過特定算法組合 再sha512
    // appVersion: '1.4',
    // deviceUuid: 'deviceId',
    // deviceVersion: 'android 7.0',
    // deviceBrand: 'samsung note7',
    // deviceType: 'android',
    // userIp: '192.0.2.1'
}
const getOutterHeaders = () => {
    return handleApiSecurity(OUTTER_HEADERS)
}

const handleApiSecurity = (outterHeaders: typeof OUTTER_HEADERS) => {
    try {
        const date = new Date()
        const gmt8Time = date.toLocaleString('en-US', { timeZone: 'Asia/Taipei' })
        const currentTime = moment(gmt8Time).format('YYYYMMDDHHmmss')
        const keyPlusTime = process.env.VUE_APP_API_SECURITY_KEY + currentTime
        const code = getHash512(keyPlusTime)
        // outterHeaders.channelId = process.env.VUE_APP_CHANNEL_CODE
        outterHeaders.channelId = process.env.VUE_APP_CHANNEL_CODE !== undefined ? process.env.VUE_APP_CHANNEL_CODE : ''
        outterHeaders.code = code
        outterHeaders.time = currentTime// YYYYMMDDHHmmss
        return outterHeaders
    } catch (e) {
        console.error('handleApiSecurity err:', e)
        return outterHeaders
    }

}

export const httpSetServerTrustMode = (mode: 'default' | 'legacy' | 'nocheck' | 'pinned' = 'pinned') => {
    HTTP.setServerTrustMode(mode)
}
export const httpSetDataSerializer = (serializer: 'urlencoded' | 'json' | 'utf8' | 'multipart' | 'raw' = 'json') => {
    HTTP.setDataSerializer(serializer)
}

export const doGet = async (url: string, parameters: any = {}, httpSet?: apiSetBody) => {
    // httpSet 非必填可以設定timeout時間跟是否要loading效果
    const needLoading = httpSet?.loadingStatus !== false ? true : false
    if (needLoading) {
        // loading 計算加1
        callAppLoading.setAppLoading(1)
    }
    // 網路設定
    httpSetServerTrustMode()
    httpSetDataSerializer()
    // 設定timeout
    HTTP.setRequestTimeout(httpSet?.timeOutSet ? httpSet.timeOutSet: 30)
    try {
        const headers = getOutterHeaders()
        console.log(`doGet url: ${url}, headers: ${headers}`)
        const res = await HTTP.get(BASE_URL + url, parameters, headers)
        return res
    } catch (err: any) {
        console.error(`${url} doGet err:`, err)
        if (err) {
            if (!err.status) {
                throw JSON.stringify(err)
            } else {
                const errorHandler = handleAdvancedHttpError(err)
                console.error('errorHandler: ', errorHandler)
                const  status = await Network.getStatus()
                const errObj = {
                    isHttpError: true,
                    code: err.status,
                    message: errorHandler
                } as any
                // false 代表沒連接網路
                if (!status.connected) {
                    errObj.connected = status.connected
                }
                throw JSON.stringify(errObj)
            }
        } else {
            throw JSON.stringify(err)
        }
    }  finally {
        if (needLoading) {
            // loading 計算減1
            // 如果會連續打api不設定setTimeout畫面會有閃爍感所以設定setTimeout拉到所有行為都結束的最後
            setTimeout(() => {
                callAppLoading.setAppLoading(-1)
            }, 200)
        }
    }
}

export const doPost = async (url: string, body: IBaseRequest, httpSet?: apiSetBody) => {
    // httpSet 非必填可以設定timeout時間跟是否要loading效果
    const needLoading = httpSet?.loadingStatus !== false ? true : false
    if (needLoading) {
        // loading 計算加1
        callAppLoading.setAppLoading(1)
    }
    // 網路設定
    httpSetServerTrustMode()
    httpSetDataSerializer()
    // 設定timeout
    HTTP.setRequestTimeout(httpSet?.timeOutSet ? httpSet.timeOutSet: 30)
    try {
        const headers = getOutterHeaders()
        const urlType = url.split('/')[1] as 'fido' | 'fisc'
        const urlContent = url.split('/')[2]
        await handleUserBehaviorRecord(body, urlType, urlContent)
        console.log(`doPost url: ${url} , body: ${JSON.stringify(body)}, headers: ${JSON.stringify(headers)}`)
        // 為了給fido portal追蹤使用者行為 每隻電文需都帶有username
        const res = await HTTP.post(BASE_URL + url, body, headers)

        const respData = JSON.parse(res.data)
        console.log(url + ' = ', JSON.stringify(respData))
        if (ApiRespCode.SERVICE_ERROR === respData.code || FISCStatusCode.FAIL === respData.code) {
            throw respData
        } else if (ApiRespCode.FORBIDDEN === respData.code) {
            // api security 有效性檢核失敗 403
            respData.message = '認證失敗'
            throw respData
        } else if (ApiRespCode.SUCCESS !== respData.code && ApiRespCode.SERVICE_ERROR !== respData.code) {
            // 非特定錯誤 401 , 408 ,400
            respData.message = '系統發生錯誤，請稍後重試！'
            throw respData
        }
        res.data = JSON.stringify(respData)
        // loading 效果設定
        return res.data // 實作
    } catch (err: any) {
        console.error(`${url} doPost err:`, err)
        if (err) {
            if (!err.status) {
                throw JSON.stringify(err)
            } else {
                const errorHandler = handleAdvancedHttpError(err)
                console.error('errorHandler: ', errorHandler)
                const  status = await Network.getStatus()
                const errObj = {
                    isHttpError: true,
                    code: err.status,
                    message: errorHandler
                } as any
                // false 代表沒連接網路
                if (!status.connected) {
                    errObj.connected = status.connected
                }
                throw JSON.stringify(errObj)
            }
        } else {
            throw JSON.stringify(err)
        }
    } finally {
        if (needLoading) {
            // loading 計算減1
            // 如果會連續打api不設定setTimeout畫面會有閃爍感所以設定setTimeout拉到所有行為都結束的最後
            setTimeout(() => {
                callAppLoading.setAppLoading(-1)
            }, 200)
        }
    }
}

const handleUserBehaviorRecord = async (body: IBaseRequest, urlType: 'fido' | 'fisc', urlContent: string) => {
    if (urlType === 'fisc') {
        // fisc的header不需要userId
        // doreg與doDereg的fisc api額外判斷
        const fiscApiCheck = FISC_API_NEEED_USERID.some(data => {
            return data === urlContent
        })
        if (fiscApiCheck) {
            body.header.userId = body.body.username || body.body.userId || body.body.id
        } else {
            delete body.header.userId
        }
    } else if (urlType === 'fido' && ((body.body.username || body.body.userId || body.body.id) && !body.header.userId)) {
        // 將body 的header加上 userId
        body.header.userId = body.body.username || body.body.userId || body.body.id
        // 從SecureStorage或是body獲取username並加工req body中的body, header
        // 目的是為了讓portal紀錄使用者行為
    } else if (urlType === 'fido' && ((!body.body.username || !body.body.userId || !body.body.id) || !body.header.userId)) {
        try {
            const userName = await userNameStorage.getUserNameFromSecureStorage()
            if (userName && !body.header.userId) {
                body.header.userId = userName
            }
        } catch (err) {
            console.error('handleUserBehaviorRecord err = ', err)
        }
    }
    const needAddActionIdAndClientId = NEED_ADD_ACTIONID.some(data => {
        return data === urlContent
    })
    body.header.clientId = HEADER_CLIENTID // clientId 客戶代碼，原本沒有全帶改為一律都帶
    // body新多帶srcClientId
    if (!body.body.srcClientId) {
        body.body.srcClientId = body.header.clientId // body沒有srcClientId的話body的srcClientId等於的header的clientId
    }
    if (needAddActionIdAndClientId) { // 特定的api才需要多帶clientId、actionId
        body.header.actionId = urlContent // actionId 動作代碼
    } else {
        delete body.header.actionId
    }
    return body
}

/**
 * 
 * @param err 
 * GENERIC: -1, // 伺服器錯誤
 * SSL_EXCEPTION: -2, // 伺服器錯誤
 * SERVER_NOT_FOUND: -3,// 找不到伺服器
 * TIMEOUT: -4,//要求逾時
 * UNSUPPORTED_URL: -5,// 伺服器錯誤
 * NOT_CONNECTED: -6,// 無法連接伺服器
 * POST_PROCESSING_FAILED: -7,// 伺服器錯誤
 * ABORTED: -8,// 要求中斷
 * @returns 
 */
const handleAdvancedHttpError = (err: HTTPResponse) => {
    const errCode = err.status
    switch (errCode) {
        case HTTP.ErrorCode.GENERIC:
        case HTTP.ErrorCode.SSL_EXCEPTION:
        case HTTP.ErrorCode.UNSUPPORTED_URL:
        case HTTP.ErrorCode.POST_PROCESSING_FAILED:
            err.error = '伺服器錯誤'
            break
        case HTTP.ErrorCode.SERVER_NOT_FOUND:
            err.error = '找不到伺服器'
            break
        case HTTP.ErrorCode.TIMEOUT:
            err.error = '要求逾時'
            break
        case HTTP.ErrorCode.NOT_CONNECTED:
            err.error = '無法連接伺服器'
            break
        case HTTP.ErrorCode.ABORTED:
            err.error = '要求中斷'
            break
    }
    return err
}