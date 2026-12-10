<template> 
  <main>
    <div class="content-block">
      <h3 class="line-title">如何註冊金融 Fast-ID？</h3>
      <div class="step-box margin_top1">
        <div class="step-title">
          <p>1.</p>
          <p>核驗身分</p>
        </div>
        <div class="step-content">
          <p>請持本行臨櫃開立帳戶之晶片金融卡至本行金融Fast-ID平台或支援金融Fast-ID註冊核驗交易之ATM進行身分核驗。</p>
          <img src="../../assets/img-atm.png" alt="atm" />
        </div>
      </div>
      <div class="step-box">
        <div class="step-title">
          <p>2.</p>
          <p>核驗成功</p>
        </div>
        <div class="step-content">
          <p>核驗成功後產生專屬於您的註冊用QR Code。</p>
        </div>
      </div>
      <div class="step-box">
        <div class="step-title">
          <p>3.</p>
          <p>掃描註冊</p>
        </div>
        <div class="step-content">
          <p>使用「合庫金融Fast-ID」APP，掃描QR Code並設定生物辨識以完成註冊。</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TCBRegIntro",
  components: {},
  setup() {
    
    return {};
  },
});
</script>