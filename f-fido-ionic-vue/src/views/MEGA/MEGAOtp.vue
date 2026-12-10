<template>
  <div>
    <div class="content-box fix-box">
      <div class="area-box">
        <p class="margin-top05 text-center">簡訊驗證碼已發送至 <span class="gold">{{ filterPhone }}</span></p>
        <p class="margin-top05 text-center">簡訊頁面驗證序號 {{ verifyCode }}</p>
        <div class="otp-area">
          <p>請輸入6位數字簡訊驗證碼</p>
          <div class="otp-input-area">
            <input
              v-for="(num, index) in OTPNumberList"
              :key="index"
              type="tel"
              v-model="num.val"
              maxlength="6"
              class="otp-input"
              @input="copyOTP()"
              @keyup="nextFocus($event,index)"
              @keydown="changeValue(index)"
              />
          </div>
          <p class="margin-top1">簡訊密碼有效剩餘時間 <span class="gold bold fontsize6">{{ OTPSecond }}</span> 秒</p>
          <!-- 可以點選時 btn-gray 刪除，加上 btn-gold -->
          <button class="margin-top1 btn-s" :class="!canSendOtpAgain ? 'btn-gray': ''" :disabled="!canSendOtpAgain" @click="clickSendOTP">重新發送驗證碼</button>
        </div>
      </div>
    </div>
    <div class="btn-box">
      <div>
        <button class="btn-gray" @click="clickGoBack">暫不設定</button>
        <button @click="clickGoNext">下一步</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { callModalBase, callAppHeaderBase } from '@/utils/eventBusUtil'
import { useRouter, useRoute } from 'vue-router'
import { defineComponent, ref, onBeforeMount } from 'vue'
import moment from 'moment'
import { Plugins, AppState } from '@capacitor/core'
import { phoneFilter } from '@/utils/userDataFilter'

export default defineComponent({
  name: 'MEGAOtp',
  setup() {
    // store 
    const { App } = Plugins
    // otp號碼list
    const OTPNumberList = ref([
      {
        val: ''
      },
      {
        val: ''
      },
      {
        val: ''
      },
      {
        val: ''
      },
      {
        val: ''
      },
      {
        val: ''
      }
    ])
    const verifyCode = ref()
    // otp倒數時間
    const OTPSecond = ref(300)
    // 能否點擊發送otp的判斷
    const canSendOtpAgain = ref(false) 
    const router = useRouter()
    const route = useRoute()
    const filterPhone = ref('')
    // 註冊者基本資料
    const userInfo = {
      phone: '',
      email: ''
    }
    // 退到背景的時間
    let goBackgroundTime: object
    // 退背景到重新回到app的秒數時間
    let timeDifference: number
    // 是否退背景
    let isBackground = false
    onBeforeMount(async () => {
      try {
        callAppHeaderBase.setAppHeader({
          appHeaderTitle: '手機門號驗證',
          hideAppHeader: false
        })
        await getDoFiscQueryUser()
        await clickSendOTP()
      } catch (error) {
        console.error('MEGAOtp onBeforeMount error: ', error)
      }
    })
    // 發送otp行為
    const clickSendOTP = async () => {
      try {
        if (userInfo.phone === '') {
          callModalBase.show({
            title: '提醒',
            message: `很抱歉，因您於本行未留存有效之手機號碼，請洽臨櫃新增留存，或於網路銀行、網路ATM更新您的手機號碼。`,
            closeButton: {
              text: '確 定',
              cb: () => {
                router.push({ name: 'MEGAHome'})
              },
            }
          })
          return
        }
        verifyCode.value = 'abc'
        changeOTPSecond()
      } catch (err: any) {
        console.error('clickSendOTP err: ', err)
        if (err) {
          if (err.code && !err.isHttpError) {
            callModalBase.show({
              title: '提醒',
              message: `發送OTP錯誤
              ${process.env.VUE_APP_ALERT_LOG === 'YES' ? JSON.stringify(err): ''}`,
              closeButton: {
                text: '確 定',
                cb: () => {
                  canSendOtpAgain.value = true
                },
              }
            })
          } else {
            callModalBase.showErrorUtilMessage(err)
          }
        } else {
          callModalBase.showErrorUtilMessage(err)
        }
      }
    }
    // 300秒倒數計時行為
    const changeOTPSecond = () => {
      if (OTPSecond.value > 0 && !isBackground) {
        canSendOtpAgain.value = false
        OTPSecond.value -= 1
        setTimeout(changeOTPSecond, 1000)
      } else if (OTPSecond.value === 0 || OTPSecond.value < 0) {
        canSendOtpAgain.value = true
        OTPSecond.value = 300
      }
    }
    // otp一次性帶入
    const copyOTP = () => {
      const firstNumLen = OTPNumberList.value[0].val.length
      var dom = document.getElementsByClassName('otp-input')
      if (firstNumLen === 6) {
        const toArr = Array.from(OTPNumberList.value[0].val)
        OTPNumberList.value.forEach((res, resIndex) => {
          res.val = toArr[resIndex]
        })
        const domLast = dom[0];
        (domLast as HTMLElement).blur()
        return
      }
    }
    // otp在輸入時自動focus下一個input的行為
    const nextFocus = (event: KeyboardEvent, index: number) => {
      var dom = document.getElementsByClassName('otp-input'),
      currInput = dom[index],
      nextInput = dom[index + 1],
      lastInput = dom[index - 1]
      /*這裏的keyCode 根據不同的平臺或許不同,安卓就是不是8*/
      if (event.keyCode != 8) {
        if (index < (OTPNumberList.value.length - 1)) {
          (nextInput as HTMLElement).focus()
        } else {
          (currInput as HTMLElement).blur()
        }
      } else {
        if (index !=0) {
          (lastInput as HTMLElement).focus()
        }
      }
    }
    /*當鍵盤按下的時候清空原有的數*/
    const changeValue = (index: number) => {
      OTPNumberList.value[index].val = ''
    }

    const clickGoNext = async () => {
      try {
        // 將otplist重新組成string
        const OTPNumber = OTPNumberList.value.reduce((acc, cur) => {
          return acc + cur.val
        }, '')
        if (OTPNumber.length < 6) {
          callModalBase.show({
            title: '提醒',
            message: '請輸入正確的OTP號碼',
            closeButton: {
              text: '確 定'
            }
          })
          return
        }
        const passOTPCheck = process.env.VUE_APP_PASS_OTP === 'YES'
        if (passOTPCheck) {
          router.push({
            name: 'MEGARegisterInfo',
            params: {
              ...route.params,
              email: 'user@example.com'
            }
          })
        } else {
          // code 錯誤代碼，0000是成功,S009是驗證失敗
          router.push({
            name: 'MEGARegisterInfo',
            params: {
              ...route.params,
              email: userInfo.email
            }
          })
        }
      } catch (err: any) {
        console.error('doValidateOTP err: ', err)
        if (err) {
          if (err.code && !err.isHttpError) {
            callModalBase.show({
              title: '提醒',
              message: `請輸入正確的OTP號碼
              ${process.env.VUE_APP_ALERT_LOG === 'YES' ? JSON.stringify(err): ''}`,
              closeButton: {
                text: '確 定'
              }
            })
          } else {
            callModalBase.showErrorUtilMessage(err)
          }
        } else {
          callModalBase.showErrorUtilMessage(err)
        }
      }
    }
    const clickGoBack = () => { router.push({ name: 'MEGAHome'}) }
    const getDoFiscQueryUser = async () => {
      try {
        filterPhone.value = phoneFilter('0900-000-000')
        userInfo.phone = '0900-000-000'
        userInfo.email = 'user@example.com'
      } catch (err: any) {
        console.error('getDoFiscQueryUser error: ', err)
        if (err) {
          if (err.code && !err.isHttpError) {
            callModalBase.show({
              title: '提醒',
              message: `取得使用者資訊錯誤
              ${process.env.VUE_APP_ALERT_LOG === 'YES' ? JSON.stringify(err): ''}`,
              closeButton: {
                text: '確 定',
                cb: () => {
                  router.push({ name: 'MEGAHome'})
                }
              }
            })
          } else {
            callModalBase.showErrorUtilMessage(err, () => {
              router.push({ name: 'MEGAHome'})
            })
          }
        } else {
          callModalBase.showErrorUtilMessage(err, () => {
              router.push({ name: 'MEGAHome'})
          })
        }
      }
    }
    // 因為退背景的話時間倒數會暫停所以監控退背景的行為
    App.addListener('appStateChange', async (state: AppState) => {
      // 如果不等於300秒代表點過發送otp
      if (OTPSecond.value !== 300) {
          // isActive false 代表退背景
          if (!state.isActive) {
          isBackground = true
          goBackgroundTime = moment()
        } else {
          // 退背景回來扣除中間的時間差再重新觸發扣秒數行為
          isBackground = false
          timeDifference = moment().diff(goBackgroundTime, 'second')
          if ((OTPSecond.value - timeDifference) < 0 ) {
            OTPSecond.value = 300
            canSendOtpAgain.value = true
          } else {
            OTPSecond.value = OTPSecond.value - timeDifference
            changeOTPSecond()
          }
        }
      }
    })
    
    return {
      clickSendOTP,
      clickGoBack,
      clickGoNext,
      nextFocus,
      changeValue,
      copyOTP,
      canSendOtpAgain,
      OTPNumberList,
      OTPSecond,
      filterPhone,
      verifyCode
    }
  }
})
</script>
