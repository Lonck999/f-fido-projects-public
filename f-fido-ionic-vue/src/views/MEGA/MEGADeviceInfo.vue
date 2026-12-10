<template>
  <div>
    <div class="content-box">
    <ul class="subTabs">
        <!-- 顯示所在單元請加 active，如非請移除 -->
        <li @click="changeTab('1')" :class="showTab === '1'? 'active': ''">使用紀錄</li>
        <li @click="changeTab('2')" :class="showTab === '2'? 'active': ''">帳戶資訊</li>
        <span class="slider"></span>
      </ul>
      <div class="tab-content">
        <!-- 顯示中tab-pane加上active -->
        <div v-if="showTab === '1'" class="tab-pane active">
          <div class="list-box">
            <div class="list-cell" v-for="list in userLogList" :key="list.recordId">
              <p>{{ list.action }}</p>
              <p>{{ list.createdTime }}</p>
            </div>
          </div>
        </div>
        <div v-else class="tab-pane active">
          <div class="account-box">
            <div class="info">
              <div>
                <p>姓名</p>
                <p v-if="userInfo.name">{{ userInfo.name }}</p>
                <p v-else> -- </p>
              </div>
              <div>
                <p>手機號碼</p>
                <p v-if="userInfo.name">{{ userInfo.mobile }}</p>
                <p v-else> -- </p>
              </div>
            </div>
            <div class="info-btn">
              <button class="btn-s btn-gray" @click="clickDeRegister">註銷服務</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onBeforeMount, ref } from 'vue'
import { userNameStorage } from '@/utils/securestorage'
import { doDeRegister } from '@/utils/fido/deregistration/deregUtil'
import { doDeregistrationbyUserName } from '@/utils/fido/deregistration/deregistration'
import { callModalBase, callModalBaseCancel, callAppHeaderBase } from '@/utils/eventBusUtil'
import { useRouter } from 'vue-router'
import { fiodAuthUAF } from '@/utils/fido/authentication/authUtil'
import { StatusCode } from '@/utils/fido/statusCode'
import { alertSetBio, alertResetBio } from '@/utils/alertUtil'
import { apiStatusCode } from '@/api/apiStatusCode'

export default defineComponent({
  name: 'MEGADeviceInfo',
  setup() {
    const router = useRouter()
    const showTab = ref('1')
    const userInfo = ref({
      name: '王＊明',
      mobile: '0912-***-678'

    })
    const userLogList = ref()

    onBeforeMount(async () => {
      callAppHeaderBase.setAppHeader({
        appHeaderTitle: '帳戶資訊',
        hideAppHeader: false
      })
      await getUserLog()
    })
    const changeTab = (tab: string) => {
      showTab.value = tab
    }
    const getUserLog = async () => {
      try {
        // 使用者使用紀錄
        userLogList.value = [
          {
            recordId: "123456789",
            action: "執行驗證",
            createdTime: "2023/07/25",
          },
          {
            recordId: "123456789",
            action: "請求驗證",
            createdTime: "2023/07/25",
          },
        ]
      } catch (err: any) {
        console.error('getUserLog err: ', err)
        if (err) {
          if (err.code && !err.isHttpError) {
            callModalBase.show({
              title: '提醒',
              message: `查詢客戶查詢使用紀錄錯誤
              ${process.env.VUE_APP_ALERT_LOG === 'YES' ? JSON.stringify(err): ''}`,
              closeButton: {
                text: '回首頁',
                cb: () => {
                  router.replace({ name: 'MEGAHome' })
                }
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
    // 註銷 --------------------------------------------- start
    const clickDeRegister = async () => {
      callModalBaseCancel.showCancel({
        title: '提醒',
        message: '您是否確定要註銷兆豐身分認證服務？（註銷後您須重新至ATM進行驗證並取得QR Code）',
        cancelButton: {
          text: '取消'
        },
        actionButton: {
          text: '確定',
          cb: () => {
            goDeRegister()
          }
        }
      })
    }
    const goDeRegister = async () => {
      try {
        const userName = await userNameStorage.getUserNameFromSecureStorage()
        const displayName = await userNameStorage.getUserNameWithStarToSecureStorage() //打星號的userId
        // 要註銷前先確認生物驗證、有過才能走下一步
        await fiodAuthUAF(userName, displayName)
        try {
          // 打電文的方式註銷
          await doDeRegister(userName)
        } catch (error) {
          console.error('doDeRegister error: ', error)
          // 電文有問題的話直接用sdk的方式註銷
          await doDeregistrationbyUserName(userName)
        } finally {
          // 刪除 SecureStorage裡的值
          userNameStorage.removeUserNameFromSecureStorage()
          // 更新資料
          window.localStorage.removeItem('IS_AGREE_PERMISSION')
          window.localStorage.removeItem('IS_AGREE_REGISTER_TERMS')
          callModalBase.show({
            title: '註銷完成',
            message: '此裝置已完成註銷作業，請重新至ATM進行驗證並取得QR Code',
            closeButton: {
              text: '回首頁',
              cb: () => {
                router.push({
                  name: 'MEGAHome'
                })
              }
            }
          })
        }
      } catch (err: any) {
        console.error('goDeRegister error: ', err)
        if (err) {
          if (err.code && !err.isHttpError) {
            if (err.code === StatusCode.DEVICE_NOT_SUPPORTED) {
              alertSetBio()
            } else if (err.code === StatusCode.USER_BIOMETRY_NOT_CURRENT_SET) {
              alertResetBio()
            } else if (err.code === StatusCode.USER_LOCKOUT || err.code === StatusCode.USER_BIOMETRY_TEMP_LOCKOUT) {
              // TODO: 文案
              callModalBase.showWithErrorMessage('生物辨識超過錯誤次數，請關閉裝置螢幕並重新解除螢幕鎖')
            } else {
              let messeage
              switch (err.statusCode) {
                case apiStatusCode.E0008:
                  messeage = `很抱歉，您未符合金融Fast-ID驗證之身分，如有問題，請洽本行客服中心(0800-016168)!`
                  break
                default:
                  messeage = `註銷作業發生錯誤`
                  break
              }
              callModalBase.show({
                title: '提醒',
                message: `${messeage}${process.env.VUE_APP_ALERT_LOG === 'YES' ? JSON.stringify(err): ''}`,
                closeButton: {
                  text: '回首頁',
                  cb: () => {
                    router.replace({ name: 'MEGAHome' })
                  }
                }
              })
            }
          } else {
            callModalBase.showErrorUtilMessage(err)
          }
        } else {
          callModalBase.showErrorUtilMessage(err)
        }
      }
    }
    return { clickDeRegister, changeTab, showTab, userInfo, userLogList }
  }
})
</script>
