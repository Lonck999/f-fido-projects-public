<template>
  <main>
    <!-- 上半部畫面 -->
    <!-- 讓圈圈消失請加 hide-roll -->
    <div :class="isBinded ? 'top-box' : 'top-box hide-roll'">
      <div class="topic">
        <p>金融 Fast-ID</p>
      </div>
      <div class="home-img">
        <img src="../../assets/img-home.png" alt="" />
      </div>
      <p class="sec-content">
        使用金融 Fast-ID 無密碼驗證<br />保障您的個資安全
      </p>
      <!-- 註冊 -->
      <div v-if="!isBinded">
        <div class="teach-box" @click="$router.push({ name: 'TCBRegIntro' })">
          <p>不知道怎麼註冊嗎？</p>
        </div>
        <div class="btn-box">
          <button
            type="button"
            @click="$router.push({ name: 'TCBTermsRegister' })"
          >
            註 冊
          </button>
        </div>
      </div>
      <!-- 登入 -->
      <div v-if="isBinded">
        <div class="teach-box" @click="$router.push({ name: 'TCBRegSuccess' })">
          <p>金融 Fast-ID 可以用在哪？</p>
        </div>
        <div class="btn-box">
          <button type="button" @click="$router.push({ name: 'TCBUserInfo' })">
            登 入
          </button>
        </div>
      </div>
    </div>

    <!-- 下半部畫面(登入畫面才有最新消息) -->
    <div v-if="isBinded">
      <div class="bottom-box">
        <div class="mark-title">
          <p>最新消息</p>
        </div>
        <div class="news-box" v-if="!errNewList">
          <!-- 置頂加上pin-top -->
          <div
            v-for="(item, index) in newList"
            :key="`newList${index}`"
            :class="item.topFeature === 'Y' ? 'news-list pin-top' : 'news-list'"
          >
            <p>{{ item.subject }}</p>
            <!-- 顯示時間與內容 -->
            <a>more</a>
          </div>
        </div>
        <!-- 無資料顯示以下 -->
        <div class="news-box" v-if="errNewList">
          <div>
            <p class="no-info">{{ errNewList }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="link-box">
      <!-- <div class="link-cell">
        <a href="javascript:void(0)">
        <img src="../../assets/ic-line.svg" alt="line" />
        </a>
        <a href="javascript:void(0)">
        <img src="../../assets/ic-youtube.svg" alt="youtube" />
        </a>
        <a href="javascript:void(0)">
        <img src="../../assets/ic-ig.svg" alt="ig" />
        </a>
        <a href="javascript:void(0)">
        <img src="../../assets/ic-facebook.svg" alt="facebook" />
        </a>
      </div> -->
      <p>©合作金庫銀行 版權所有</p>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

interface AnnouncementList {
  subject: string; // 公告主題
  topFeature: string; // 是否置頂
  startTime: string; // 公告開始時間
  endTime: string; // 公告結束時間
  content: string; // 公告內容
}

export default defineComponent({
  name: "TCBHome",
  setup() {
    const isBinded = ref(false); // 是否綁定狀態
    const newList = ref<AnnouncementList[]>([
      {
        subject: "subTest1",
        topFeature: "Y",
        startTime: "2024/01/01",
        endTime: "2024/12/31",
        content: "contentTest1",
      },
      {
        subject: "subTest2",
        topFeature: "N",
        startTime: "2024/02/01",
        endTime: "2024/03/01",
        content: "contentTest2",
      },
    ]); // 最新消息
    const errNewList = ref(); // 最新消息錯訊

    return {
      isBinded,
      newList,
      errNewList,
    };
  },
});
</script>
