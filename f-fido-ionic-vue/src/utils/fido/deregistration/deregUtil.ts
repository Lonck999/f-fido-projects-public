import { doDereg, fiscDoDereg, validateRegDevice } from '@/api/api'
import { userNameStorage } from '@/utils/securestorage'
import { getSupportedAuthenticator } from '../registration/registration'
import { IRegistrationRequest } from '../registration/type'
import { doDeregistrationbyReq } from './deregistration'

const getSupportedAuthenticatorData = async (
    data: IRegistrationRequest
) => {
    try {
        const res = await getSupportedAuthenticator(data)
        return res
    } catch (error) {
        console.error('getSupportedAuthenticatorData: ', error)
    }
}

export const doDeRegister = async (userName: string) => {
    try {
        const validateRegDeviceParams = {
            username: userName,
            rpServerData: userName,
            appID: process.env.VUE_APP_FIDO_FACETS
        }
        const validateRegDeviceData = await validateRegDevice(validateRegDeviceParams)
        const supportedAuthenticator = await getSupportedAuthenticatorData(validateRegDeviceData.data.regRequests[0])
        const options = {
            appID: process.env.VUE_APP_FIDO_FACETS,
            authenticators: [
                {
                    aaid: supportedAuthenticator.aaid,
                    keyID: supportedAuthenticator.keyID
                }
            ],
            username: userName
        }
        // 打portal註銷電文在打sdk註銷
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        const res = await doDereg(options)
        await doDeregistrationbyReq(res.data.deRegRequests)
        await userNameStorage.removeUserNameFromSecureStorage()
    } catch (error) {
        console.error('doDeRegister error: ', error)
        throw error
    }
}

// 發動syncRegData跟UpdateDevice發生錯誤時才打的
export const doFiscDeRegister = async (userName: string, qrContent: string) => {
    try {
        const validateRegDeviceParams = {
            username: userName,
            rpServerData: userName,
            appID: process.env.VUE_APP_FIDO_FACETS
        }
        const validateRegDeviceData = await validateRegDevice(validateRegDeviceParams)
        const supportedAuthenticator = await getSupportedAuthenticatorData(validateRegDeviceData.data.regRequests[0])
        const options = {
            appID: process.env.VUE_APP_FIDO_FACETS,
            authenticators: [
                {
                    aaid: supportedAuthenticator.aaid,
                    keyID: supportedAuthenticator.keyID
                }
            ],
            username: userName,
            qrContent: qrContent
        }
        // 打portal註銷電文在打sdk註銷
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        const res = await fiscDoDereg(options)
        await doDeregistrationbyReq(res.data.deRegRequests)
        await userNameStorage.removeUserNameFromSecureStorage()
    } catch (error) {
        console.error('doDeRegister error: ', error)
        throw error
    }
}