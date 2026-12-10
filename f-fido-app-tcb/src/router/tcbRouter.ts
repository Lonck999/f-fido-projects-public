export default [
  {
    path: "",
    redirect: "/tcb/home",
  },
  // 首頁
  {
    path: "/tcb/home",
    name: "TCBHome",
    component: () => import("../views/TCB/TCBHome.vue"),
  },
  // 註冊教學頁
  {
    path: "/tcb/register/intro",
    name: "TCBRegIntro",
    component: () => import("../views/TCB/TCBRegIntro.vue"),
  },
  // 註冊同意條款頁
  {
    path: "/tcb/register/termsRegister",
    name: "TCBTermsRegister",
    component: () => import("../views/TCB/TCBTermsRegister.vue"),
  },
  // OTP驗證頁
  {
    path: "/tcb/register/otp",
    name: "TCBOtp",
    component: () => import("../views/TCB/TCBOtp.vue"),
  },
  // 註冊完成頁
  {
    path: "/tcb/regSuccess",
    name: "TCBRegSuccess",
    component: () => import("../views/TCB/TCBRegSuccess.vue"),
  },
  // 使用者資訊頁
  {
    path: "/tcb/auth/userInfo",
    name: "TCBUserInfo",
    component: () => import("../views/TCB/TCBUserInfo.vue"),
  },
  // 裝置資訊頁
  {
    path: "/tcb/auth/deviceInfo",
    name: "TCBDeviceInfo",
    component: () => import("../views/TCB/TCBDeviceInfo.vue"),
  },
  // 金融Fast-ID_是否為2.0驗證 (p1~p2)
  {
    path: "/tcb/face/faceSet",
    name: "TCBFaceSet",
    component: () => import("../views/TCB/TCBFaceSet.vue"),
  },
  // 金融Fast-ID_是否為2.0驗證 - 驗證結果 (p3~p5)
  {
    path: "/tcb/face/faceResult",
    name: "TCBFaceResult",
    component: () => import("../views/TCB/TCBFaceResult.vue"),
  },
  // 裝置資訊 (p6~p8)
  {
    path: "/tcb/auth/deviceInfoB",
    name: "TCBDeviceInfoB",
    component: () => import("../views/TCB/TCBDeviceInfoB.vue"),
  },
];
