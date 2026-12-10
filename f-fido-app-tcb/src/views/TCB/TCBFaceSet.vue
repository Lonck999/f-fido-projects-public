<template>
  <main>
    <div class="unit-face-box">
      <div class="top-box hide-roll">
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

        <p class="bold green unit-margin_top20 unit-f16">
          是否確認使用 金融 Fast-ID 驗證以下服務 ?
        </p>

        <a
          href="javascript:;"
          class="unit-link bold unit-margin_top20 unit-gray unit-f16"
        >
          群益證券申辦線上開戶
        </a>

        <ul class="unit-infoList unit-margin_top20">
          <li>
            <p>申請驗證時間 :</p>
            <p>2024/10/16 10:00:00</p>
          </li>
        </ul>

        <p class="bold unit-margin_top20 unit-gray">
          本服務將提供您的資料及驗證結果予 <b class="bold brown">群益證券</b>
        </p>
        <div class="account-box unit-margin_top10">
          <div class="cell">
            <p>服務類別</p>
            <p>帳戶業務</p>
          </div>
          <div class="cell">
            <p>行動電話</p>
            <p>09111***22</p>
          </div>
          <div class="cell">
            <p>電子郵件</p>
            <p>t*****@gmail.com</p>
          </div>
        </div>

        <div class="unit-radio-area unit-margin_top20">
          <p class="unit-radio-title required">是否同意分享個人資料 ?</p>
          <div class="unit-radio-box">
            <label>
              <input type="radio" name="canAuth" v-model="canAuth" />
              <p>同意</p>
            </label>
            <label>
              <input type="radio" name="canAuth" v-model="canAuth" />
              <p>不同意</p>
            </label>
          </div>
        </div>

        <div class="checkbox unit-margin_top40">
          <input type="checkbox" />
          <label>本人已詳閱合作金庫商業銀行 金融 Fast-ID 服務約定事項</label>
        </div>
      </div>

      <div class="btn-box">
        <button class="btn-border" type="button">取 消</button>
        <button type="button" :class="{ disabled: !canAuth }">驗證</button>
      </div>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TCBFaceSet",
  components: {},
  setup() {
    const canAuth = ref(null);

    return {
      canAuth,
    };
  },
});
</script>

<style lang="scss" src="@/assets/styles/unit.scss" scoped></style>
