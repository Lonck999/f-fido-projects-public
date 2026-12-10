<template>
  <main>
    <div class="content-block">
      <h3 class="line-title">我可以利用合庫金融 Fast-ID 做哪些事情？</h3>
      <div class="teach-block top">
        <img src="../../assets/img-user.png" alt="user">
        <div>
          <p>可以使用於合庫數位存款/合庫證券開戶身分驗證</p>
        </div>
      </div>
      <div class="teach-block bottom">
        <div>
          <p>合庫行動銀行生物辨識可升級為金融 Fast-ID 驗證</p>
        </div>
        <img src="../../assets/img-phone.png" alt="user phone">
      </div>
    </div>
    <div class="btn-box">
      <button type="button" @click="clickGoHome()">我知道了！</button>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "TCBRegSuccess",
  components: {},
  setup() {
    const router = useRouter();

    // 返回首頁
    const clickGoHome = () => {
      router.replace({ name: "TCBHome"});
    }

    return {
      clickGoHome
    };
  },
});
</script>