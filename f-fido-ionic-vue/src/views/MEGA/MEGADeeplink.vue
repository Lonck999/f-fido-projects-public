<template>
  <main></main>
</template>

<script lang="ts">
import { defineComponent, onBeforeMount } from 'vue'
import { EXECUTE_TYPE } from '@/utils/fido/enums/FidoAuthType'
import { useRoute } from 'vue-router'
import router from '@/router'
import { urlHandler } from '@/utils/deepLinkUtil'

export default defineComponent({
  name: 'MEGADeeplink',
  components: {},
  setup() {
    onBeforeMount(async () => {
      try {
        const isAgreePermission = window.localStorage.getItem('IS_AGREE_PERMISSION') && window.localStorage.getItem('IS_AGREE_REGISTER_TERMS') ? 'Y' : 'N'
        const route = useRoute()
        const url = route.params.url
        const urlObj = urlHandler(url)
        const page = urlObj.page
        const deepLinkObj = urlObj.query
        console.log('page = ', page)
        console.log('deepLinkObj = ', JSON.stringify(deepLinkObj))
        //走deeplink 流程
        // 註冊
        if (page === 'register' && deepLinkObj.content.length > 0) {
          if (isAgreePermission === 'Y') {
            router.push({
              name: 'MEGAHome',
            })
            return
          }
          const registerParams = {
            executeType: EXECUTE_TYPE.REGISTER,
            content: deepLinkObj.content,
          }

          router.push({
            name: 'MEGATermsFirst',
            params: registerParams,
          })
        // 驗證
        } else if (page === 'auth' && deepLinkObj.content.length > 0) {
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
            clientId: deepLinkObj.clientId,
            isMobile: deepLinkObj.isMobile
          }
          router.push({
            name: 'MEGATermsCertified',
            params: authLParams,
          })
        } else {
          router.push({
            name: 'MEGAHome',
          })
        }
      } catch (error) {
        console.error('MEGADeeplink error = ', JSON.stringify(error))
        router.push({
          name: 'MEGAHome',
        })
      }
    })

    return {}
  },
})
</script>
