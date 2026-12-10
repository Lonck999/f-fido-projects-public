<template>
  <VueLoading :loader="loader" :active="loading"></VueLoading>
</template>

<script lang="ts">
import VueLoading from 'vue-loading-overlay'
import 'vue-loading-overlay/dist/vue-loading.css'

export default {
  components: {
    VueLoading
  },
  props: {
    // 是否loading預設是false
    loading: {
      type: Boolean,
      default: false
    },
    // loading的效果
    loader: {
      type: String,
      default: 'dots'
    }
  }
}
</script>
