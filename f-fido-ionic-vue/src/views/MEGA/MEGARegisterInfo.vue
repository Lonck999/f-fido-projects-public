<template>
  <div >
    <div class="content-box fix-box fix-without-bg">
      <!-- TODO:這邊是設備確認的內容start -->
      <div class="area-box">
            <div class="device-info">
                <img src="../../assets/ic-phone.svg" alt="phone">
                <div class="info">
                    <p>您的設備資訊</p>
                    <p>{{ deviceInfo }}</p>
                </div>
            </div>
            <p class="margin-top1 text-center fontsize0">請確認是否在此裝置申請兆豐身分認證。</p>
        </div>
        <div class="notice-box">
            <p class="title">注意事項</p>
            <ul class="list-gold-point">
                <li>本應用程式之註冊僅支援符合FIDO標準之生物辨識功能行動裝置，如：<br>
                    行動裝置同時提供指紋與臉部辨識兩種功能，但該裝置僅有臉部辨識符合FIDO標準，則本應用程式僅能透過臉部辨識完成註冊。（FIDO資訊請參考<a @click="openUrl"> https://api.example.com/</a>）</li>
                <li>如您發現生物辨識無法使用，請至您的行動裝置系統設定，確認是否尚未設定生物辨識。若您已完成設定，請確認是否允許本應用程式使用生物辨識。</li>
            </ul>
        </div>
        <!-- TODO:這邊是設備確認的內容end -->
    </div>
    <div class="btn-box">
      <div>
        <button @click="clickNotAgree" class="btn-gray">取消</button>
        <button @click="clickAgree">確定</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { useRouter } from 'vue-router'
import { defineComponent, ref, onBeforeMount } from 'vue'
import { callModalBase, callAppHeaderBase } from '@/utils/eventBusUtil'

export default defineComponent({
  name: 'MEGARegisterInfo',
  setup() {
    const router = useRouter()
    const deviceInfo = ref('')
    onBeforeMount(async () => {
      callAppHeaderBase.setAppHeader({
        appHeaderTitle: '註冊確認',
        hideAppHeader: false
      })
      await getDevieInfo()
    })

    const getDevieInfo =  async () => {
      deviceInfo.value = 'i phone 13'
    }
    const clickAgree = async () => {
      callModalBase.show({
        title: '綁定成功',
        message: '已成功綁定此裝置',
        closeButton: {
          text: '確 定',
          cb: () => {
            router.push({
              name: 'MEGAHome',
            })
          }
        }
      })
    }
    const clickNotAgree = () => {
      router.push({ name: 'MEGAHome' })
    }
    const openUrl = () => {
      window.open('https://api.example.com/', '_system')
    }
    return {
      clickAgree,
      clickNotAgree,
      openUrl,
      deviceInfo
    }
  }
})
</script>