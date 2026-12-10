import { EXECUTE_TYPE } from '@/utils/fido/enums/FidoAuthType'
import router from '@/router/index'
import { callModalBaseCancel } from '@/utils/eventBusUtil'
import { Plugins, Capacitor } from '@capacitor/core'
import { urlHandler } from '@/utils/deepLinkUtil'
import { fcmTokenStorage } from './securestorage'
import { PLATFORM_TYPE } from '@/enums/platformTye'

const { PushNotifications, FCMPlugin } = Plugins
const fcm = FCMPlugin
// 推播區塊
const addFcmListeners = async () => {
    await PushNotifications.addListener('registration', async token => {
        const fcmToken = token.value
        console.info('PushNotifications token: ', fcmToken)
        fcmTokenStorage.setFcmTokenToSecureStorage(fcmToken)
    })

    await PushNotifications.addListener('registrationError', (err) => {
        console.error('Registration error: ', err.error)
    })

    await PushNotifications.addListener(
        // 這個在前台時才會觸發
        'pushNotificationReceived',
        async (notification) => {
            // notification.data.key = value 可在firebase上自行設定
            // 處理推播帶的訊息
            // 推播key-value有限制只能帶200字元的限制
            notificationsUtil(notification, true)
        }
    )

    await PushNotifications.addListener(
        'pushNotificationActionPerformed',
        (notification) => {
            notificationsUtil(notification)
        }
    )
}
// isFrontend true代表app開啟裝態
// 橫幅點開跟開啟狀態取到的推播格式不同
const notificationsUtil = (notification: any, isFrontend = false) => {
    const isAgreePermission = window.localStorage.getItem('IS_AGREE_PERMISSION') ? 'Y' : 'N'
    let urlHandlerData
    let title
    let msg
    if (Capacitor.getPlatform() === PLATFORM_TYPE.IOS) {
        urlHandlerData = isFrontend ? notification.data.url : notification.notification.data.url
        title = isFrontend ? notification.data.title : notification.notification.data.title
        msg = isFrontend ? notification.data.body : notification.notification.data.body
    } else {
        urlHandlerData = isFrontend ? notification.data.url : notification.notification.data.url
        title = isFrontend ? notification.data.title : notification.notification.data.title
        msg = isFrontend ? notification.data.msg : notification.notification.data.msg
    }
    const urlObj = urlHandler(urlHandlerData)
    const page = urlObj.page
    const deepLinkObj = urlObj.query
    if (page === 'auth' && deepLinkObj.content.length > 0) {
        // 未註冊的話阻擋
        if (isAgreePermission !== 'Y') {
            router.push({
                name: 'MEGAHome',
            })
            return
        }
        const authLParams = {
            executeType: EXECUTE_TYPE.AUTH,
            content: deepLinkObj.content,
            expireTime: deepLinkObj.expireTime,
            timer: deepLinkObj.timer,
            clientId: deepLinkObj.clientId
        }
        callModalBaseCancel.showCancel({
            title: title ? title : '提醒',
            message: msg ? msg: '【驗證通知】您有一筆驗證交易，請點選並完成驗證。',
            cancelButton: {
                text: '不同意'
            },
            actionButton: {
                text: '同 意',
                cb: () => {
                    router.push({
                        name: 'MEGATermsCertified',
                        params: authLParams,
                    })
                }
            },
            messageToLeft: true
        })
    }
}

const registerNotifications = async () => {
    await PushNotifications.requestPermission()
    await PushNotifications.register( )
}

// 初始化fcm
const initFcm = async () => {
    // apns 流程
    // external required step
    // register for push
    await registerNotifications()
    // fcm 流程
    fcm.setAutoInit({ enabled: true })
    // Check the auto initialization status
    fcm.isAutoInitEnabled().then((r: any) => {
        console.log('Auto init is ' + (r.enabled ? 'enabled' : 'disabled'))
    })
}


const subscribeFcmTopic = () => {
    // now you can subscribe to a specific topic
    fcm.subscribeTo({ topic: 'test' })
        .catch((err: any) => console.log(err))
}

export { initFcm, subscribeFcmTopic, addFcmListeners, registerNotifications }
