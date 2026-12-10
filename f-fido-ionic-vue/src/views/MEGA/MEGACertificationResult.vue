<template>
  <div class="unit">
    <div class="lightBox" :class="{ focus: lightBoxSwitch }">
      <div class="lightMain">
        <template v-if="lightBoxType === 0">
          <div class="result">
            <img src="@/assets/ic-success.svg" alt="" />
            <p>授權成功</p>
          </div>

          <p class="fontsize2 margin-top15">
            茲同意兆豐銀行將本人資料及驗證結果予
            <b class="fontsize2 gold">元大銀行</b>
          </p>

          <ul class="unitList margin-top15">
            <li>
              <p class="fontsize2">手機號碼</p>
              <p class="fontsize2 gold">0911***111</p>
            </li>
            <li>
              <p class="fontsize2">90天內異動手機號碼</p>
              <p class="fontsize2 gold">否</p>
            </li>
          </ul>

          <p class="fontsize2 margin-top15">
            請依照 <b class="fontsize2 gold">元大銀行</b> 網頁指示進行後續流程
          </p>

          <div class="btn-box margin-top1625">
            <div>
              <button class="btn-gray" @click="lightBoxSwitch = false">
                確 定
              </button>
            </div>
          </div>
        </template>
        <template v-if="lightBoxType === 1">
          <div class="result">
            <img src="@/assets/ic-success.svg" alt="" />
            <p>認證成功</p>
          </div>

          <p class="fontsize2 margin-top15">您已完成 金融 Fast-ID 認證</p>

          <p class="fontsize2 margin-top15">
            請依照 <b class="fontsize2 gold">元大銀行</b> 網頁指示進行後續流程
          </p>

          <div class="btn-box margin-top1625">
            <div>
              <button class="btn-gray" @click="lightBoxSwitch = false">
                確 定
              </button>
            </div>
          </div>
        </template>
      </div>
    </div>

    <div class="content-box">
      <div class="area-box">
        <p class="fontsize2 fw-500">同意條款</p>
        <p class="fontsize0 margin-top075">
          茲同意兆豐銀行將本人資料及驗證結果
          <br />
          予 <b class="fontsize0 gold">元大銀行</b>
        </p>

        <p class="fontsize0 margin-top075 unitTypeText">申請服務</p>
        <p class="fontsize0 gold margin-top075">數位存款帳戶線上開戶</p>

        <p class="fontsize0 margin-top075 unitTypeText">資料共享</p>

        <ul class="unitList margin-top075">
          <li>
            <p class="fontsize0">手機號碼</p>
            <p class="fontsize0 gold">0911***111</p>
          </li>
          <li>
            <p class="fontsize0">90天內異動手機號碼</p>
            <p class="fontsize0 gold">否</p>
          </li>
        </ul>

        <div class="unitTermBox">
          <div class="unitTermMain">
            <p class="unitTermTitle fontsize0 fw-500">
              「兆豐銀行金融FIDO服務約定條款」
            </p>
            <p class="unitTermSubTitle fw-500">(2024.7版)</p>
            <p class="unitTermText fontsize0">
              我們致力於保護您的隱私與資料安全。請注意，使用我們的服務即表示您同意遵守以下條款：您需對使用本服務的所有活動負責，不得違反任何適用的法律法規，並承諾不會從事任何非法、詐欺或侵犯他人權利的行為。我們尊重並保護您的個人資料，僅在法律允許或經您同意的情況下使用。如有任何疑問或需求，請隨時與我們聯繫。僅在法律允許或經您同意的情況下使用。僅在法律允許或經您同意的情況下使用。僅在法律允許或經您同意的情況下使用。僅在法律允許或經您同意的情況下使用。僅在法律允許或經您同意的情況下使用。
            </p>
          </div>
          <div class="unitTermHintBox gold">
            請滑動並詳閱本條款完整內容
            <img src="@/assets/ic-arrow-gold-down-radius.svg" alt="" />
          </div>
        </div>
      </div>
    </div>

    <div class="btn-box">
      <div>
        <button class="btn-gray">不同意</button>
        <button>同 意</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeMount, ref } from "vue";
import { callAppHeaderBase } from "@/utils/eventBusUtil";

export default defineComponent({
  name: "MEGACertification",
  setup() {
    onBeforeMount(async () => {
      callAppHeaderBase.setAppHeader({
        appHeaderTitle: "認證同意確認",
        hideAppHeader: false,
      });
    });

    const lightBoxSwitch = ref(true);
    const lightBoxType = ref(0);

    return {
      lightBoxSwitch,
      lightBoxType,
    };
  },
});
</script>

<style lang="scss" src="@/assets/styles/unit.scss" scoped></style>
