import { SUPPORTED_AUTH_STATUS } from '@/utils/supportedAuthUtil'
import { ISupportedAuthenticator } from './type'

export const getSupportedAuthenticatorMessage = (
    authenticator: ISupportedAuthenticator
) => {
    switch (authenticator.message) {
        case SUPPORTED_AUTH_STATUS.ENROLLED:
            return '此帳號已經註冊過'

        case SUPPORTED_AUTH_STATUS.SUPPORTED:
            return '此帳號尚未註冊'

        case SUPPORTED_AUTH_STATUS.NOT_SUPPORTED:
            return '您尚未設定螢幕鎖定密碼（pin 碼），請您先至手機設定功能完成螢幕鎖定密碼（pin 碼）' //不支援SDK

        case SUPPORTED_AUTH_STATUS.LOCKOUT:
            return 'SDK LOCK鎖定'

        case SUPPORTED_AUTH_STATUS.NOT_ENROLLED:
            return '未啟用SDK驗證器'

        case SUPPORTED_AUTH_STATUS.FAILED:
            return '前置條件錯誤'
        
        case SUPPORTED_AUTH_STATUS.ENROLLED_DEVICE_NOT_SUPPORTED:
            return '請開啟螢幕鎖或生物辨識'

        case SUPPORTED_AUTH_STATUS.ENROLLED_AUTHENTICATOR_INACTIVE:
            return '註冊的驗證方式未啟用'

        case SUPPORTED_AUTH_STATUS.ENROLLED_POLICY_NOT_ALLOWED:
            return 'POLICY檢查不合法'

        default: return '未知的驗證器錯誤'
    }

}