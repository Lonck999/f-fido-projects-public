<template>
  <div class="scan-header">
    <div class="wrapper">
      <nav>
        <!-- 開啟中請加 active -->
        <button @click="changeFlashlight" class="flash" :class="flashight ? 'active' : ''"></button>
        <h1>掃描註冊QR Code</h1>
        <button @click="clickClose" class="close"></button>
      </nav>
    </div>
  </div>
  <main class="scan-page">
    <div class="top-black"></div>
    <div class="bottom-black">
      <p>請將欲掃描QR Code放至在框內</p>
    </div>
  </main>
</template>
<script lang="ts">
import { urlHandler } from '@/utils/deepLinkUtil'
import { callModalBase, callModalBaseCancel } from '@/utils/eventBusUtil'
import {
  startScan,
  stopScan,
  checkPermission,
  openFlashight,
  closeFlashight
} from '@/utils/scannerUtil'
import { defineComponent, ref, onBeforeMount } from 'vue'
import { onBeforeRouteLeave, useRouter } from 'vue-router'
import { getFromBase64String } from '@/utils/cryptoUtil'
import { apiStatusCode } from '@/api/apiStatusCode'

declare let cordova: any
export default defineComponent({
  name: 'MEGARegScanner',
  setup() {
    const router = useRouter()
    const flashight = ref(false)
    // 關閉掃描返回首頁
    const clickClose = async () => {
      router.push({ name: 'MEGAHome' })
    }

    // 閃光燈切換
    const changeFlashlight = () => {
      flashight.value = !flashight.value
      if (flashight.value) {
        openFlashight()
      } else {
        closeFlashight()
      }
    }

    // 確認相機權限 有授權則開啟相機
    const handleCameraPermisson = async () => {
      let checkPermissionStatus = await checkPermission()
      if (checkPermissionStatus) {
        await startRegisterScan()
      } else {
        callModalBaseCancel.showCancel({
          title: '提醒',
          message: '尚未開啟相機驗證',
          cancelButton: {
            text: '下次再說',
            cb: () => {
              router.push({ name: 'MEGAHome' })
            }
          },
          actionButton: {
            text: '前往設定',
            cb: () => {
              cordova.plugins.diagnostic.switchToSettings()
            }
          }
        })
      }
    }

    const startRegisterScan = async () => {
      try {
        const scanResult = await startScan()
        const AppUrl = process.env.VUE_APP_URL
        // 確認掃描結果符合格式，開頭必須為 VUE_APP_URL 或 F-FIDO://
        if (!scanResult.content.startsWith(`${AppUrl}/register`) && !scanResult.content.startsWith('F-FIDO://')) {
          callModalBase.showWithErrorMessageAndCb('QR Code未支援本服務', () => {
            router.replace({ name: 'MEGAHome' })
          })
          return
        }
        let result
        let qrContent
        if (scanResult.content.startsWith('F-FIDO://')) {
          result = scanResult.content.replace('F-FIDO://', '')
          qrContent = result
        } else {
          result = urlHandler(scanResult.content)
          qrContent = result.query.content
        }
        const qrContentDecode = JSON.parse(getFromBase64String(qrContent))
        // 確認掃描結果是否符合授權要求，若否則提示使用兆豐銀行ATM
        if (qrContentDecode.acqBank !== '0170000' && process.env.VUE_APP_CHECK_ACQBANK === 'YES') {
          callModalBase.showWithErrorMessageAndCb('很抱歉，請使用兆豐銀行ATM進行金融Fast-ID註冊。', () => {
            router.replace({ name: 'MEGAHome' })
          })
          return
        }
        router.push({
          name: 'MEGATermsRegister',
        })
      } catch (err: any) {
        console.error('startRegisterScan err: ', err)
        if (err) {
          if (err.code && !err.isHttpError) {
            let messeage
            switch (err.statusCode) {
              case apiStatusCode.FISC_USER_DOREG_ERROR:
                messeage = `本功能僅提供兆豐銀行客戶使用，不便之處，敬請見諒！`
                break
              case apiStatusCode.E0008:
                messeage = `很抱歉，您未符合金融Fast-ID註冊之身分，如有問題，請洽本行客服中心(0800-016168)!`
                break
              default:
                messeage = `很抱歉，您的QR Code已逾時，請重新至ATM進行驗證並取得QR Code`
                break
            }
            callModalBase.show({
              title: '提醒',
              message: `${messeage}${process.env.VUE_APP_ALERT_LOG === 'YES' ? JSON.stringify(err): ''}`,
              closeButton: {
                text: '確 定',
                cb: () => {
                  router.replace({ name: 'MEGAHome' })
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
    onBeforeMount(async ()=> {
      // 確認相機權限
      await handleCameraPermisson()
    })

    // 關閉相機
    onBeforeRouteLeave(() => {
      stopScan()
    })

    return {
      clickClose,
      changeFlashlight,
      flashight
    }
  }
})
</script>
