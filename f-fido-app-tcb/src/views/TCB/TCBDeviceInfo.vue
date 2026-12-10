<template>
  <main>
    <div class="content-block fix-box-full">
      <!-- 從UserInfo點進來 -->
      <ul v-if="doQuery" class="subTabs">
        <!-- 顯示所在單元請加 active，如非請移除 -->
        <li
          class="tab"
          @click="changeTab('1')"
          :class="showTab === '1' ? 'active' : ''"
        >
          帳戶資訊
        </li>
        <li
          class="tab"
          @click="changeTab('2')"
          :class="showTab === '2' ? 'active' : ''"
        >
          使用紀錄
        </li>
        <span class="slider"></span>
      </ul>

      <!-- 從Home點進來 -->
      <ul v-else class="subTabs">
        <!-- 顯示所在單元請加 active，如非請移除 -->
        <li
          class="tab"
          @click="changeTab('1')"
          :class="showTab === '1' ? 'active' : ''"
        >
          裝置資訊
        </li>
      </ul>

      <div class="tab-content">
        <!-- 顯示中tab-pane加上active -->
        <!-- 帳戶資訊 -->
        <div v-if="showTab === '1'" class="tab-pane active">
          <div class="account-box">
            <!-- 從UserInfo進來才顯示姓名 -->
            <div v-if="doQuery" class="cell">
              <p>使用者姓名</p>
              <p>王＊明</p>
            </div>
            <div v-if="doQuery" class="cell">
              <p>註冊日</p>
              <p>2023-07-25 10:43</p>
            </div>
            <div class="cell">
              <p>手機軟體版本</p>
              <p>ios 16.1</p>
            </div>
            <div class="cell">
              <p>合庫金融Fast-ID版本</p>
              <p>1.0.0</p>
            </div>
            <div class="cell">
              <p>裝置名稱</p>
              <p>iPhone 16</p>
            </div>
            <div v-if="doQuery" class="btn-box">
              <button @click="clickDeRegister()">註銷帳號</button>
            </div>
          </div>
        </div>
        <!-- 顯示中tab-pane加上active -->
        <!-- 使用紀錄 -->
        <div v-if="showTab === '2'" class="tab-pane active">
          <p class="light-green">※ 顯示近三個月內之資料</p>
          <div class="list-box" v-if="!errUserLogList">
            <div class="list-cell">
              <p>操作</p>
              <p>時間</p>
            </div>
            <div
              class="list-cell"
              v-for="list in userLogList"
              :key="list.recordId"
            >
              <p>{{ list.action }}</p>
              <p>{{ list.createdTime }}</p>
            </div>
          </div>
          <!-- 使用紀錄收到空值的錯訊 -->
          <div class="list-box" v-if="errUserLogList">
            <p class="no-info">{{ errUserLogList }}</p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script lang="ts">
import {
  callAppHeaderBase,
  callModalBaseAddCancel,
} from "@/utils/eventBusUtil";
import { defineComponent, onMounted, ref } from "vue";
import { useRoute } from "vue-router";

interface QueryUserLogList {
  recordId: string; // 用戶紀錄uuid
  action: string; // 執行行為名稱
  createdTime: string; // 建立時間
}

export default defineComponent({
  name: "TCBDeviceInfo",
  setup() {
    const route = useRoute();
    const showTab = ref("1"); // 起始顯示的tab內容
    const userLogList = ref<QueryUserLogList[]>([
      {
        recordId: "123456789",
        action: "執行驗證",
        createdTime: "2023/07/25",
      },
      {
        recordId: "123456789",
        action: "請求驗證",
        createdTime: "2023/07/25",
      },
    ]); // 使用紀錄
    const errUserLogList = ref(); // 使用紀錄錯訊
    const doQuery = ref(route.params.doQuery); // 如果是從UserInfo點進來的，會帶string true，才能執行電文

    onMounted(() => {
      // 設定header Title
      if (doQuery.value) {
        callAppHeaderBase.setAppHeader({
          appHeaderTitleText: "帳戶資訊",
        });
      } else {
        callAppHeaderBase.setAppHeader({
          appHeaderTitleText: "裝置資訊",
        });
      }
    });

    // tab setting
    const changeTab = (tab: string) => {
      showTab.value = tab;
    };

    const clickDeRegister = async () => {
      callModalBaseAddCancel.showCancelAndConfirm({
        title: "提醒您",
        message:
          "請再次確認是否註銷「合庫金融Fast-ID」。提醒您，註銷後如欲重新使用本服務，須重新註冊並將收取註冊手續費。",
        cancelButton: {
          text: "取 消",
          cb: () => {
            //
          },
        },
        actionButton: {
          text: "確定註銷",
          cb: () => {
            //
          },
        },
        state: "warning",
      });
    };

    return {
      showTab,
      userLogList,
      errUserLogList,
      doQuery,
      clickDeRegister,
      changeTab,
    };
  },
});
</script>
