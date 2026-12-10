<template>
  <div class="unit-slide-box">
    <a href="javascript:;" class="unit-slide-btn" @click="slideLv1 = !slideLv1">
      <p>{{ props?.title }}</p>
      <template v-if="slideLv1">
        <img src="@/assets/ic-slide-close.svg" alt="" />
      </template>
      <template v-else>
        <img src="@/assets/ic-slide-open.svg" alt="" />
      </template>
    </a>
    <div class="unit-slide-item" ref="slideItem" :class="{ focus: slideLv1 }">
      <div class="scroll-wrap">
        <slot name="lv1"></slot>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, watchEffect, nextTick } from "vue";

export default defineComponent({
  name: "TCBSlideList",
  components: {},
  props: {
    title: {
      type: String,
      default: "",
    },
  },
  setup(props) {
    const slideLv1 = ref(true); // 外層展開選單
    const slideItem = ref();
    const slideLv1Height = ref("0px");

    onMounted(async () => {
      // await nextTick();
      // slideLv1Height.value = slideItem.value.scrollHeight + "px";
    });

    // watchEffect(async () => {
    //   if (slideItem.value) {
    //     if (slideLv1.value) {
    //       await nextTick();
    //       slideItem.value.style.height = slideItem.value.scrollHeight + "px";
    //     } else {
    //       await nextTick();
    //       slideItem.value.style.height = "0px";
    //     }
    //   }
    // });

    return {
      slideLv1,
      slideItem,
      slideLv1Height,
      props,
    };
  },
});
</script>

<style lang="scss" src="@/assets/styles/unit.scss" scoped></style>
<style lang="scss" scoped></style>
