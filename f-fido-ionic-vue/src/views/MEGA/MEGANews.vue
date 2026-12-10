<template>
  <div>
    <div class="content-box">
      <div class="area-box">
        <div class="checkbox">
          <ul>
            <li v-dompurify-html="data.content" />
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { useRoute } from 'vue-router'
import { defineComponent, onBeforeMount, ref } from 'vue'
import { callAppHeaderBase } from '@/utils/eventBusUtil'

export default defineComponent({
  name: 'MEGANews',
  setup() {
    const route = useRoute()
    const data = ref()
    onBeforeMount(async () => {
      callAppHeaderBase.setAppHeader({
        appHeaderTitle: '',
        hideAppHeader: false
      })
      data.value = route.params
    })
    return {
      data
    }
  }
})
</script>