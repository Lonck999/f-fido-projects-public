<template>
  <div>
    <!-- 如果尚未登入請加上 logout-box -->
    <div class="content-box home-box" :class="!isBinded ? 'logout-box': ''">
      <div class="home-bg"></div>
      <div class="info-box">
        <!-- 登入後首頁顯示內容 -->
        <div class="info-card" v-if="isBinded">
          <div class="top">
            <div>
              <p>使用者姓名</p>
              <p v-if="userInfo">{{ userInfo.name }}</p>
              <p v-else> -- </p>
            </div>
            <div>
              <p>註冊銀行別</p>
              <p>兆豐銀行</p>
            </div>
          </div>
          <div class="bottom">
            <div>
              <p>註冊日</p>
              <p v-if="userInfo">{{ userInfo.createdTime }}</p>
              <p v-else> -- </p>
            </div>
            <div>
              <p>行動裝置</p>
              <p>{{ mobileVersion }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="enter-box" >
        <!-- 登入後首頁顯示內容 -->
        <template v-if="isBinded">
          <div @click="$router.push({name: 'MEGADeviceInfo'})">
            <img src="../../assets/ic-account.svg" alt="帳戶資訊">
            <p>帳戶資訊</p>
          </div>
          <div @click="$router.push({name: 'MEGAAuthScanner'})">
            <img src="../../assets/ic-auth.svg" alt="認證">
            <p>認證</p>
          </div>
        </template>
      </div>

        <!-- 登入後首頁顯示內容 -->
      <div class="news-box" v-if="isBinded">
        <h3>最新消息</h3>
        <div class="news-area">
          <div @click="goNews(item)" v-for="(item, index) in newList" :key="`newList${index}`" class="cell" :class="item.topFeature === 'Y' ? 'important' : ''">
            <p>{{ item.subject }}</p>
            <p>{{ item.startTime }}</p>
          </div>
        </div>
      </div>
        <!-- 登入前首頁顯示內容 -->
      <div class="fido-info" v-else>
        <h2>金融Fast-ID驗證</h2>
        <div class="icon-area">
          <p>簡單註冊後即可快速又安全地<br>申請多項金融服務</p>
        </div>
        <div class="link-box" @click="openUrl">
          <img src="../../assets/ic-speaker.svg" alt="news">
          <div class="link-info">
            <p>想知道如何註冊和使用嗎？</p>
            <p>點擊前往查看</p>
          </div>
        </div>
      </div>
    </div>
    <!-- 登入後首頁footer顯示內容 -->
    <div class="footer" v-if="isBinded">
      <div @click.prevent="clickfooterbutton(1)">
        <img src="../../assets/ic-bank.svg" alt="兆豐銀行">
        <p>兆豐銀行</p>
      </div>
      <div @click.prevent="clickfooterbutton(2)">
        <img src="../../assets/ic-megabank.svg" alt="行動銀行">
        <p>行動銀行</p>
      </div>
      <div @click.prevent="clickfooterbutton(3)">
        <img src="../../assets/ic-loan.svg" alt="兆豐證券">
        <p>兆豐證券</p>
      </div>
      <div @click.prevent="clickfooterbutton(4)">
        <img src="../../assets/ic-policy.svg" alt="兆豐保險">
        <p>兆豐保險</p>
      </div>
    </div>
    <!-- 登入前首頁footer顯示內容 -->
    <div class="footer" v-else>
      <div @click="$router.push({ name: 'MEGARegScanner' })">
        <img src="../../assets/ic-scan.svg" alt="兆豐銀行">
        <p>點擊開始註冊</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref, ComponentPublicInstance, defineExpose } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { callAppHeaderBase, callModalBase } from '@/utils/eventBusUtil'
import { injectStrict, mapStateKey } from '@/store'
import { Plugins } from '@capacitor/core'
import moment from 'moment'
import { phoneFilter, nameFilter } from '@/utils/userDataFilter'

interface IInstance extends ComponentPublicInstance {
  checkBindStatus(): void
}

export default defineComponent({
  name: 'MEGAHome',
  beforeRouteEnter: (_to, _from, next) => {
      next(async (vm) => {
        const instance = vm as IInstance
        await instance.checkBindStatus()
      })
  },
})
</script>

<script lang="ts" setup>
    const { App } = Plugins
    const isloading = ref(true)
    const userInfo = ref()
    const mobileVersion = ref()
    const route = useRoute()
    const router = useRouter()
    const starCustomerID = ref('**********')
    const mapStore = injectStrict(mapStateKey)
    const isBinded = ref(true)
    const qrContent = ref(route.params.content as string)
    const newList = ref()

    
    // 確認是否已註冊 --------------------------------------------- start
    const checkFidoLogin = async () => {
      try {
        await getNews()
        await getDoFidoQueryUser()
        return true
      } catch (error: any) {
        console.error('checkFidoLogin', error)
        return false
      }
    }
    // 取得最新消息
    const getNews = async () => {
      newList.value = [
        {
          subject: "subTest1",
          topFeature: "Y",
          startTime: "2024/01/01",
          endTime: "2024/12/31",
          content: "contentTest1",
        },
        {
          subject: "subTest2",
          topFeature: "N",
          startTime: "2024/02/01",
          endTime: "2024/03/01",
          content: "contentTest2",
        }
      ]
    }
    // 點擊最新消息
    const goNews = async (data: object) => {
      router.push({
        name: 'MEGANews',
        params: {
          ...data
        }
      })
    }
    // 查詢客戶資訊
    const getDoFidoQueryUser = async () => {
      try {
        userInfo.value = {
          name: nameFilter('王小明'),
          createdTime: moment().format('YYYY/MM/DD HH:mm:ss'),
          mobile: phoneFilter('0900-000-000'),
          deviceName: 'i phone 13',
          platformAndOsVersion: `$ios 17.1`
        }
        mobileVersion.value = `i phone 13, ios 17.1`
        mapStore.setUserInfo(userInfo.value)
      } catch (err: any) {
        console.error('getDoFidoQueryUser error: ', err)
        if (err) {
          if (err.code && !err.isHttpError) {
            callModalBase.show({
            title: '提醒',
              message: `查詢客戶資訊錯誤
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

    const checkBindStatus = async () => {
      try {
        isloading.value = true
        // 先確認有無點過同意條款
        isBinded.value = await checkFidoLogin()
      } catch (error) {
        isBinded.value = false
        isloading.value = false
        console.error('checkBindStatus error: ', error)
      }
    }
    // 最新資訊
    const openUrl = () => {
      window.open('https://api.example.com/digital-finance/fast-id/fast-id', '_system')
    }
    const clickfooterbutton = (type: number) => {
      // 1:兆銀、2:行銀、3:兆證、4:兆產
      switch (type) {
        case 1:
          window.open('https://api.example.com/personal', '_system')
          break
        case 2:
          App.openUrl({ url: 'megabank.ibmb://' })
          break
        case 3:
          window.open('https://api.example.com/', '_system')
          break
        default:
          window.open('https://api.example.com/', '_system')
          break
      }
    }
    onMounted(() => {
      callAppHeaderBase.setAppHeader({
        appHeaderTitle: '',
        hideAppHeader: true
      })
    })
    
    defineExpose({
      checkBindStatus,
      clickfooterbutton,
      openUrl,
      goNews,
      isBinded,
      starCustomerID,
      qrContent,
      userInfo,
      newList,
      mobileVersion
    })
</script>
