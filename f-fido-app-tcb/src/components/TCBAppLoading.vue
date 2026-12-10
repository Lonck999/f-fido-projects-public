<template>
  <VueLoading :loader="loader" :active="loading" :color="color"></VueLoading>
</template>

<script lang="ts">
import VueLoading from "vue-loading-overlay";
import "vue-loading-overlay/dist/vue-loading.css";

export default {
  components: {
    VueLoading
  },
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    loader: {
      type: String,
      default: "dots"
    },
    color: {
      type: String,
      default: "#008061"
    }
  }
}
</script>