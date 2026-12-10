<template>
  <main>
    <div class="login-box">
      <div class="top-box">
        <div class="topic">
          <p>金融 Fast-ID</p>
        </div>
        <div class="mark-title">
          <p>帳戶資訊</p>
        </div>
        <div class="account-box">
          <div class="cell">
            <p>使用者姓名</p>
            <p>王＊明</p>
          </div>
          <div class="cell">
            <p>註冊日</p>
            <p>2023-07-25 10:43</p>
          </div>
        </div>
        <div class="btn-box">
          <button
            class="btn-border"
            type="button"
            @click="
              $router.push({
                name: 'TCBDeviceInfo',
                params: { doQuery: 'true' },
              })
            "
          >
            帳戶資訊
          </button>
          <button type="button" @click="clickAuth()">驗證</button>
        </div>
      </div>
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
  </main>
</template>

<script lang="ts">
import { callModalBase } from "@/utils/eventBusUtil";
import { defineComponent, ref } from "vue";

interface AnnouncementList {
  subject: string; // 公告主題
  topFeature: string; // 是否置頂
  startTime: string; // 公告開始時間
  endTime: string; // 公告結束時間
  content: string; // 公告內容
}

export default defineComponent({
  name: "TCBUserInfo",
  components: {},
  setup() {
    const userInfo = ref(); // 客戶資訊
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

    const clickAuth = async () => {
      callModalBase.show({
        title: "系統訊息",
        message: "此為測試版，無法驗證",
        closeButton: {
          text: "確定",
          cb: () => {
            //
          },
        },
        state: "fail",
      });
    };

    return {
      userInfo,
      newList,
      errNewList,
      clickAuth,
    };
  },
});
</script>
