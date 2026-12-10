<template>
  <div>
    <div class="content-box fix-box">
      <div class="area-box">
        <ul>
          <li>sjlfkdslfsd</li>
          <li>1298492830</li>
        </ul>
        <div class="checkbox">
          <input type="checkbox" :id="'kjljl'"/>
          <label >sdfskdjfllsdfsds</label>
        </div>
      </div>
    </div>
    <div class="btn-box">
      <div>
        <button @click="clickNotAgreeTerms" class="btn-gray">不同意</button>
        <button @click="clickAgreeTerms">同意</button>
      </div>
    </div>
  </div>
  <ModalVerifyID
    :showVerifyIDModal="showVerifyIDModal"
    :qrContent="qrContent"
    @changeShowVerifyIDModal="changeShowVerifyIDModal"
  />
</template>

<script lang="ts">
import { defineComponent, ref, onBeforeMount, watchEffect } from 'vue'
import ModalVerifyID from '@/components/megaComponents/MEGAModalVerifyID.vue'
import { useRoute, useRouter } from 'vue-router'
import { callAppHeaderBase } from '@/utils/eventBusUtil'

export default defineComponent({
  name: 'MEGATermsRegister',
  components: { ModalVerifyID },
  setup() {
    const containerRef = ref<HTMLElement | null>(null)
    const canActive = ref(false)
    const route = useRoute()
    const router = useRouter()
    const showVerifyIDModal = ref(false)
    const qrContent = ref(route.params.content as string)
    const inputId = ref('')
    watchEffect(() => {
      if (containerRef.value) {
        checkScrollbar()
      }
    })
    // 打條款取得條款內容
    onBeforeMount(async () => {
      callAppHeaderBase.setAppHeader({
        appHeaderTitle: '服務約定條款',
        hideAppHeader: false
      })
    })
    const checkScrollbar = () => {
      const clientHeight = document.documentElement.clientHeight
      const scrollHeight = document.documentElement.scrollHeight
      if (scrollHeight > clientHeight) {
        // 當有需要滑動時監控滑動是否到底部
        window.addEventListener('scroll', canActiveCheck)
      } else {
        canActive.value = true
      }
    }
    const canActiveCheck = () => {
      // scrollTop是滑動時，距離頂部的距離
      // 有些手機上document.documentElement.scrollTop永遠都會是0所以新增window.pageYOffset、document.body.scrollTop
      const scrollTop = document.documentElement.scrollTop || window.pageYOffset || document.body.scrollTop
      // windowHeight是可視區的高度
      const clientHeight = document.documentElement.clientHeight
      // scrollHeight滑動條的總高度
      const scrollHeight = document.documentElement.scrollHeight
      // 到底部的判斷
      if (scrollTop + clientHeight >= scrollHeight - 1) {
        canActive.value = true
      }
    }
    const clickNotAgreeTerms = () => {
      router.push({ name: 'MEGAHome' })
    }
    const clickAgreeTerms = async () => {
      showVerifyIDModal.value = true
    }
    const changeShowVerifyIDModal = () => {
      showVerifyIDModal.value = false
    }
    return {
      clickAgreeTerms,
      clickNotAgreeTerms,
      changeShowVerifyIDModal,
      inputId,
      showVerifyIDModal,
      qrContent,
      containerRef
    }
  }
})
</script>
