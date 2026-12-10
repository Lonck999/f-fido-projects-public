<template>
  <div ref="containerRef">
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
        <button @click="clickNotAgree" class="btn-gray">不同意</button>
        <button @click="clickAgree">同意</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeMount, ref, watchEffect } from 'vue'
import { callAppHeaderBase, callModalBase } from '@/utils/eventBusUtil'
import { exitApp } from '@/utils/exitApp'
import { useRouter } from 'vue-router'

export default defineComponent({
    name: 'MEGATermsFirst',
    setup() {
    const containerRef = ref<HTMLElement | null>(null)
    const canActive = ref(false)
    const router = useRouter()
    onBeforeMount(async () => {
      callAppHeaderBase.setAppHeader({
        appHeaderTitle: '存取權限宣告',
        hideAppHeader: false
      })
    })
    watchEffect(() => {
      if (containerRef.value) {
        checkScrollbar()
      }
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
    const openUrl = (url: string) => {
      const regex = /<a>(.*?)<\/a>/
      const match = url.match(regex)
      if (match) {
        window.open(match[1], '_system')
      }
    }
    const clickSub = (type: string, content: string) => {
      if (type === '1') {
        window.open(content, '_system')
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
      if(scrollTop + clientHeight >= scrollHeight - 1) {
        canActive.value = true
      }
    }
    const clickAgree = async () => {
      try {
        router.push({ name: 'MEGAHome', query: { isfrom: 'fromTermsFirst' }})
      } catch (err: any) {
        console.error('clickAgree err: ', err)
        callModalBase.showErrorUtilMessage(err)
      }
    }
    const clickNotAgree = () => {
      exitApp()
    }
    return {
      clickNotAgree,
      clickAgree,
      openUrl,
      clickSub,
      containerRef
    }
  }
})
</script>