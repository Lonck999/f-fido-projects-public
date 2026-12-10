<template>
  <main>
    <div class="unit-face-box">
      <div class="top-box hide-roll unit-full">
        <div class="topic">
          <p>金融 Fast-ID</p>
        </div>
        <div class="mark-title">
          <p>帳戶資訊</p>
        </div>
        <div class="account-box">
          <div class="cell">
            <p>使用者姓名</p>
            <p>李*明</p>
          </div>
        </div>

        <div class="unit-result-box unit-margin_top20">
          <div class="img-box">
            <img src="@/assets/ic-success.svg" alt="成功" />
          </div>
          <p class="unit-result-title">驗證成功</p>
          <p class="unit-result-text">
            <template v-if="situation !== 2">
              您已完成 金融 Fast-ID 驗證 並同意提供以下資料予 <b>群益證券</b>
            </template>
            <template v-else>
              您已完成 金融 Fast-ID 驗證
              <br />
              請依照 群益證券 指示進行後續流程
            </template>
          </p>
        </div>

        <ul class="unit-infoList no-line center-mode unit-margin_top20">
          <li>
            <p>申請驗證時間 :</p>
            <p>2024/10/16 10:00:00</p>
          </li>
        </ul>

        <div class="account-box unit-margin_top20" v-if="situation === 0">
          <div class="cell">
            <p>行動電話</p>
            <p>09111***22</p>
          </div>
          <div class="cell">
            <p>電子郵件</p>
            <p>t*****@gmail.com</p>
          </div>
        </div>

        <p
          class="bold center unit-gray unit-margin_top20"
          v-if="situation !== 2"
        >
          請依照 群益證券 指示進行後續流程
        </p>
      </div>

      <div class="btn-box margin_top0">
        <button type="button">返回原金融機構服務頁面</button>
      </div>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TCBFaceResult",
  components: {},
  setup() {
    // 0 => 點擊同意
    // 1 => 點擊同意 - 1
    // 2 => 點擊不同意
    const situation = ref(0);

    return {
      situation,
    };
  },
});
</script>

<style lang="scss" src="@/assets/styles/unit.scss" scoped></style>
