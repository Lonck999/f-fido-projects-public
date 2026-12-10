<template>
  <main>
    <div class="content-block fix-box">
      <div id="fix-scroll" class="fix-scroll" @scroll="scrollEvent">
        <div
          id="terms-box"
          class="terms-box"
          v-for="list in termObject"
          :key="list.termId"
        >
          <!-- 此提示文字為綠色粗體效果，如無需要上方提示請註解 -->
          <!-- <p class="green bold margin_bot05">我同意合作金庫銀行提供授權於f-fido以下內容使用</p> -->
          <!-- <h3 class="line-title" v-dompurify-html="list.title"></h3> -->
          <!-- 列表樣式 -->
          <!-- <ul class="list-cjk" /> -->
          <p v-dompurify-html="list.content" />
          <br />
          <div class="checkbox">
            <input type="checkbox" v-model="isCheckedTerms" />
            <label>本人已閱讀並瞭解上述服務條款之內容</label>
          </div>
          <div class="checkbox">
            <input type="checkbox" v-model="isCheckedFee" />
            <label>本人已瞭解並同意上述手續費收費內容</label>
          </div>
        </div>
      </div>
    </div>
    <div class="btn-box fix-btn-box">
      <button @click="clickNotAgreeTerms()" class="btn-border">不同意</button>
      <button @click="clickAgreeTerms()" :class="!isAgree ? 'btn-border' : ''">
        同意
      </button>
    </div>
  </main>
</template>

<script lang="ts">
import { callAppHeaderBase, callModalBase } from "@/utils/eventBusUtil";
import { defineComponent, onMounted, onUpdated, ref, watch } from "vue";
import { useRouter } from "vue-router";

interface TermInfoList {
  termId: string; // 條款編號
  title: string; // 標題
  content: string; // 內容
  version: string; // 版本
}

export default defineComponent({
  name: "TCBTermsRegister",
  components: {},
  setup() {
    const router = useRouter();
    const isAgree = ref(false); // 是否能點擊同意
    const isScrollEnd = ref(false); // 是否滑到底過
    const isCheckedTerms = ref(false); // 同意條款頁checkBox
    const isCheckedFee = ref(false); // 同意手續費checkBox
    const termObject = ref<TermInfoList[]>([
      {
        termId: "01",
        title: "titleTest",
        content: "contentTest",
        version: "1.0.0",
      },
    ]); // 條款頁

    onMounted(() => {
      // 設定header Title
      callAppHeaderBase.setAppHeader({
        appHeaderTitleText: "同意服務條款",
      });
    });

    // 畫面渲染完判斷條款內容高度
    onUpdated(() => {
      const fixScroll = document.getElementById("fix-scroll"); // 取得<div id="fix-scroll">元件
      const termsBox = document.getElementById("terms-box"); // 取得<div id="terms-box">元件

      if (fixScroll && termsBox) {
        const viewBox = fixScroll.clientHeight; // Box可視區的高度
        const scrollHeight = termsBox.clientHeight; // 條款內容總高度

        // 不用滑動，一定要else if的條件，不然會影響到scrollEvent的邏輯
        if (
          scrollHeight <= viewBox &&
          isCheckedTerms.value &&
          isCheckedFee.value
        ) {
          isAgree.value = true;
        } else if (
          scrollHeight <= viewBox &&
          !isCheckedTerms.value &&
          !isCheckedFee.value
        ) {
          isAgree.value = false;
        }
      } else {
        callModalBase.showWithErrorMessageAndCb(
          "網路連線不穩，請您稍後再試或聯繫客服(P0002)",
          "warning",
          () => {
            router.replace({ name: "TCBHome" });
          }
        );
      }
    });

    // 偵測是否滑動條款
    const scrollEvent = (event: any) => {
      const scrollTop = event.currentTarget.scrollTop; // 滑動時，距離頂部的距離
      const viewHeight = event.currentTarget.clientHeight; // Box可視區的高度
      const scrollHeight = event.currentTarget.scrollHeight; // 滑動條的總高度

      // 滑到底部的判斷(因為scrollTop滑到底可能不為整數，這樣相加viewHeight不會 >= scrollHeight，所以scrollHeight需-1)
      if (scrollTop + viewHeight >= scrollHeight - 1) {
        // 設flag代表滑到底過
        isScrollEnd.value = true;
      }
    };

    // 判斷是否滑到底 & 勾選條款
    const handleIsAgreeChange = () => {
      if (isCheckedTerms.value && isCheckedFee.value && isScrollEnd.value) {
        isAgree.value = true;
      } else {
        isAgree.value = false;
      }
    };

    // 監控isCheckedTerms、isCheckedFee和isScrollEnd的改變，並觸發handleIsAgreeChange
    watch([isCheckedTerms, isCheckedFee, isScrollEnd], handleIsAgreeChange);

    // 同意
    const clickAgreeTerms = async () => {
      // 未看完條款 or 未勾選，alert擋掉
      if (!isCheckedTerms.value || !isCheckedFee.value) {
        callModalBase.showWithErrorMessage(
          "必須勾選同意條款內容，才能點擊同意",
          "warning"
        );
        return;
      } else if (isAgree.value === false) {
        callModalBase.showWithErrorMessage(
          "必須向下捲動看完條款，才能點擊同意",
          "warning"
        );
        return;
      }

      router.push({ name: "TCBOtp" });
    };

    // 不同意
    const clickNotAgreeTerms = () => {
      router.back();
    };

    return {
      isAgree,
      termObject,
      isCheckedTerms,
      isCheckedFee,
      clickNotAgreeTerms,
      clickAgreeTerms,
      scrollEvent,
    };
  },
});
</script>
