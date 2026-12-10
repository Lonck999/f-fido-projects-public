export default [
    {
        path: '',
        redirect: '/mega/home'
    },
    {
        path: '/mega/home',
        name: 'MEGAHome',
        component: () => import('../views/MEGA/MEGAHome.vue')
    },
    // 起始頁同意條款
    {
        path: '/mega/termsFirst',
        name: 'MEGATermsFirst',
        component: () => import('../views/MEGA/MEGATermsFirst.vue')
    },
    // 註冊同意條款
    {
        path: '/mega/termsRegister',
        name: 'MEGATermsRegister',
        component: () => import('../views/MEGA/MEGATermsRegister.vue')
    },
    // 認證頁同意條款
    {
        path: '/mega/termsCertified',
        name: 'MEGATermsCertified',
        component: () => import('../views/MEGA/MEGATermsCertified.vue')
    },
    {
        path: '/MEGA/deeplink',
        name: 'MEGADeeplink',
        component: () => import('../views/MEGA/MEGADeeplink.vue'),
    },
    // 註冊掃描頁
    {
        path: '/mega/register/scanner',
        name: 'MEGARegScanner',
        component: () => import('../views/MEGA/MEGARegScanner.vue')
    },
    // 驗證掃描頁
    {
        path: '/mega/auth/scanner',
        name: 'MEGAAuthScanner',
        component: () => import('../views/MEGA/MEGAAuthScanner.vue')
    },
    // otp驗證頁
    {
        path: '/mega/register/otp',
        name: 'MEGAOtp',
        component: () => import('../views/MEGA/MEGAOtp.vue')
    },
    // 註冊說明頁
    {
        path: '/mega/register/registerInfo',
        name: 'MEGARegisterInfo',
        component: () => import('../views/MEGA/MEGARegisterInfo.vue')
    },
    // 設定
    {
        path: '/mega/setting/deviceInfo',
        name: 'MEGADeviceInfo',
        component: () => import('../views/MEGA/MEGADeviceInfo.vue')
    },
    {
        path: '/mega/News',
        name: 'MEGANews',
        component: () => import('../views/MEGA/MEGANews.vue')
    },
    // 兆豐_金融Fast-ID_是否為2.0驗證-Y-是否要求共享-Y-點擊同意_1
    {
        path: '/mega/Certification',
        name: 'MEGACertification',
        component: () => import('../views/MEGA/MEGACertification.vue')
    },
    // 兆豐_金融Fast-ID_是否為2.0驗證-Y-是否要求共享-Y-點擊同意-點擊同意
    // 兆豐_金融Fast-ID_是否為2.0驗證-Y-是否要求共享-Y-點擊同意-點擊不同意
    {
        path: '/mega/CertificationResult',
        name: 'MEGACertificationResult',
        component: () => import('../views/MEGA/MEGACertificationResult.vue')
    },
    // 兆豐_金融Fast-ID_按下帳戶資訊按鈕-按下使用紀錄按鈕_1
    // 兆豐_金融Fast-ID_按下帳戶資訊按鈕-按下使用紀錄按鈕_2
    {
        path: '/mega/AccountInformation',
        name: 'MEGAAccountInformation',
        component: () => import('../views/MEGA/MEGAAccountInformation.vue')
    },
]