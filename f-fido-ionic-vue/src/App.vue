<template>
  <header
    v-if="!hideAppHeader"
    :class="!headerTiltle.hideAppHeader ? 'header_b' : 'header_a'"
  >
    <template v-if="!headerTiltle.hideAppHeader">
      <!-- 有返回用這個 -->
      <div class="back" @click="goBack" v-if="!hideBackBtn">返回</div>
      <!-- 沒有返回用這個 -->
      <div v-else />
      <h1>{{ headerTiltle.appHeaderTitle }}</h1>
      <div />
      <!-- 只有logo -->
    </template>
    <template v-else>
      <img src="../src/assets/img-logo.png" alt="" />
    </template>
  </header>

  <ModalBaseComponent
    :showModalBase="modalBase.show"
    :showModalRegisterSuccess="modalBase.showRegisterSuccess"
    :modalTitle="modalBase.title"
    :modalMessage="modalBase.message"
    :modalCloseButtonText="modalBase.closeButton.text"
    :modalCloseButtonCb="modalBase.closeButton.cb"
    :modalIsErrorMessage="modalBase.isErrorMessage"
  />
  <ModalBaseCancelComponent
    :showModalBase="modalBaseCancel.show"
    :modalTitle="modalBaseCancel.title"
    :modalMessage="modalBaseCancel.message"
    :modalCancelButtonText="modalBaseCancel.cancelButton.text"
    :modalCancelButtonCb="modalBaseCancel.cancelButton.cb"
    :modalActionButtonText="modalBaseCancel.actionButton.text"
    :modalActionButtonCb="modalBaseCancel.actionButton.cb"
    :modalMessageToLeft="modalBaseCancel.messageToLeft"
  />
  <MEGALoading :loading="isLoading" />
  <router-view />
</template>

<script lang="ts">
import { defineComponent, provide, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  initFcm,
  subscribeFcmTopic,
  addFcmListeners,
  registerNotifications,
} from "@/utils/fcmUtil";
import { addDeepLinkListener } from "@/utils/deepLinkUtil";
import ModalBaseComponent from "@/components/megaComponents/MEGAModalBase.vue";
import ModalBaseCancelComponent from "@/components/megaComponents/MEGAModalBaseCancel.vue";
import {
  callModalBase,
  callModalBaseCancel,
  callAppHeaderBase,
  callAppLoading,
} from "./utils/eventBusUtil";
import {
  irootCheck,
  simulatorCheck,
  USBDebugCheck,
} from "./utils/safetyCheckUtil";
import store, { mapStateKey } from "./store";
import { Plugins, AppState, Capacitor } from "@capacitor/core";
import MEGALoading from "@/components/megaComponents/MEGALoading.vue";
import { checkVersion } from "@/utils/checkVersionUtil";
import { PLATFORM_TYPE } from "@/enums/platformTye";

export default defineComponent({
  name: "App",
  components: {
    ModalBaseComponent,
    ModalBaseCancelComponent,
    MEGALoading,
  },
  setup() {
    provide(mapStateKey, store);
    const { App, Device, PushNotifications } = Plugins;
    const route = useRoute();
    const router = useRouter();
    const hideAppHeader = ref(false);
    const hideBackBtn = ref(true);
    const modalLoadingCounter = ref(0);
    const isLoading = ref(false);
    watch(
      route,
      (to) => {
        // 相機頁面需隱藏整個header
        if ("MEGAAuthScanner" === to.name || "MEGARegScanner" === to.name) {
          hideAppHeader.value = true;
        } else {
          hideAppHeader.value = false;
        }
        const hideHeaderBackList = [
          "MEGAHome",
          "MEGATermsFirst",
          "MEGAOtp",
          "MEGATermsRegister",
          "MEGARegisterInfo",
        ];
        const needHide = hideHeaderBackList.some((res) => {
          return to.name === res;
        });
        // 首頁需隱藏header上的返回鍵
        if (needHide) {
          hideBackBtn.value = true;
        } else {
          hideBackBtn.value = false;
        }
      },
      {
        deep: true,
      }
    );
    watch(modalLoadingCounter, (value) => {
      if (value > 0) {
        isLoading.value = true;
      } else {
        isLoading.value = false;
      }
    });
    const modalBase = reactive({
      show: false,
      title: "註冊成功",
      message: "已成功綁定此裝置",
      closeButton: {
        text: "關 閉",
        cb: () => {
          modalBase.show = false;
        },
      },
      isErrorMessage: false,
      showRegisterSuccess: false,
    });

    const modalBaseCancel = reactive({
      show: false,
      title: "提醒",
      message: "提醒",
      cancelButton: {
        text: "取 消",
        cb: () => {
          modalBaseCancel.show = false;
        },
      },
      actionButton: {
        text: "確 定",
        cb: () => {
          modalBaseCancel.show = false;
        },
      },
      messageToLeft: false,
    });

    const headerTiltle = reactive({
      hideAppHeader: false,
      appHeaderTitle: "",
    });
    Device.getInfo().then((info) => {
      if (info.platform == PLATFORM_TYPE.ANDROID) {
        // fcm 設定
        initFcm();
        subscribeFcmTopic();
        addFcmListeners();
        // depplink設定
        addDeepLinkListener();
        // root 檢測
        irootCheck();
        // 虛擬機檢測
        simulatorCheck();
        // USB偵錯檢測
        if (process.env.NODE_ENV === "production") {
          USBDebugCheck();
        }
        // 啟動app的時候關閉推播紅點點
        PushNotifications.removeAllDeliveredNotifications();
        setTimeout(() => {
          // 版本確認
          // 加上setTimeout確保不會被其他談窗給覆蓋
          checkVersion();
        }, 0);
      } else if (info.platform == PLATFORM_TYPE.IOS) {
        registerNotifications();
        addFcmListeners();
        // depplink設定
        addDeepLinkListener();
        // root 檢測
        irootCheck();
        // 虛擬機檢測
        simulatorCheck();
        // 啟動app的時候關閉推播紅點點
        PushNotifications.removeAllDeliveredNotifications();
        setTimeout(() => {
          // 版本確認
          // 加上setTimeout確保不會被其他談窗給覆蓋
          checkVersion();
        }, 0);
      } else {
        console.log("I am web!");
      }
    });
    // 註冊全域 modalBase
    callModalBase.register(
      ({
        show = true,
        title = "系統資訊",
        message = "提醒",
        closeButton = {
          text: "關 閉",
          cb: () => {
            modalBase.show = false;
          },
        },
        isErrorMessage = false,
        showRegisterSuccess = false,
      }) => {
        const callback = () => {
          modalBase.show = false;
          if (typeof closeButton.cb === "function") {
            closeButton.cb();
          }
        };

        // 控制放在app.vue的modalBase彈窗顯示的內容
        modalBase.show = show;
        modalBase.title = title;
        modalBase.message = message;
        modalBase.closeButton.text = closeButton.text;
        modalBase.closeButton.cb = callback;
        modalBase.isErrorMessage = isErrorMessage;
        modalBase.showRegisterSuccess = showRegisterSuccess;
      }
    );

    // 註冊全域 modalBaseCancel
    callModalBaseCancel.registerCancel(
      ({
        show = true,
        title = "系統資訊",
        message = "提醒",
        cancelButton = {
          text: "取 消",
          cb: () => {
            modalBase.show = false;
          },
        },
        actionButton = {
          text: "確 定",
          cb: () => {
            modalBaseCancel.show = false;
          },
        },
        messageToLeft = false,
      }) => {
        const cancelCallback = () => {
          modalBaseCancel.show = false;
          if (typeof cancelButton.cb === "function") {
            cancelButton.cb();
          }
        };
        const actionCallback = () => {
          modalBaseCancel.show = false;
          if (typeof actionButton.cb === "function") {
            actionButton.cb();
          }
        };

        // 控制放在app.vue的modalBase彈窗顯示的內容
        modalBaseCancel.show = show;
        modalBaseCancel.title = title;
        modalBaseCancel.message = message;
        modalBaseCancel.cancelButton.text = cancelButton.text;
        modalBaseCancel.cancelButton.cb = cancelCallback;
        modalBaseCancel.actionButton.text = actionButton.text;
        modalBaseCancel.actionButton.cb = actionCallback;
        modalBaseCancel.messageToLeft = messageToLeft;
      }
    );

    // 註冊全域 callAppHeaderBase
    callAppHeaderBase.registerAppHeader(
      ({ hideAppHeader = false, appHeaderTitle = "" }) => {
        headerTiltle.hideAppHeader = hideAppHeader;
        headerTiltle.appHeaderTitle = appHeaderTitle;
      }
    );

    callAppLoading.registerAppLoading((loadingCounter = 0) => {
      modalLoadingCounter.value += loadingCounter;
    });
    // 監控安卓點擊返回鍵行為
    App.addListener("backButton", () => {
      if (route.name === "MEGAHome" || route.name === "MEGATermsFirst") {
        App.exitApp();
      } else {
        router.push({ name: "MEGAHome" });
      }
    });
    App.addListener("appStateChange", async (state: AppState) => {
      if (state.isActive) {
        if (Capacitor.getPlatform() === PLATFORM_TYPE.IOS) {
          // root 檢測
          irootCheck();
          // 虛擬機檢測
          simulatorCheck();
          setTimeout(() => {
            // 版本確認
            // 加上setTimeout確保不會被其他談窗給覆蓋
            checkVersion();
          }, 0);
          // 啟動app的時候關閉推播紅點點
          PushNotifications.removeAllDeliveredNotifications();
        } else {
          // root 檢測
          irootCheck();
          // 虛擬機檢測
          simulatorCheck();
          // USB偵錯檢測
          if (process.env.NODE_ENV === "production") {
            USBDebugCheck();
          }
          setTimeout(() => {
            // 版本確認
            // 加上setTimeout確保不會被其他談窗給覆蓋
            checkVersion();
          }, 0);
          // 啟動app的時候關閉推播紅點點
          PushNotifications.removeAllDeliveredNotifications();
        }
      }
    });

    const goBack = () => {
      router.back();
    };

    return {
      hideAppHeader,
      hideBackBtn,
      modalBase,
      modalBaseCancel,
      headerTiltle,
      isLoading,
      goBack,
    };
  },
});
</script>

<style scoped lang="scss">
header {
  position: fixed;
  top: 0;
  /* top: env(safe-area-inset-top); */
  left: 0;
  right: 0;
  height: 4.6rem;
  height: calc(4.6rem + env(safe-area-inset-top));
  padding: 1.35rem 1.43rem 0rem;
  padding: calc(1.35rem + env(safe-area-inset-top)) 1.43rem 0rem;
  z-index: 5;

  &:before {
    content: "";
    position: absolute;
    top: 0;
    top: env(safe-area-inset-top);
    left: 0;
    right: 0;
    width: 100vw;
    height: 7rem;
    z-index: -1;
    background: url(../src/assets/img-header.png) no-repeat center bottom 0 /
      100%;
  }

  &:after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    width: 100vw;
    height: env(safe-area-inset-top);
    background: #ffffff;
  }

  img {
    height: 100%;
  }
}

h1 {
  font-weight: bold;
  font-size: 1.43rem;
}

.header_a {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 1.35rem 2.143rem 0rem;
  padding: calc(1.35rem + env(safe-area-inset-top)) 2.143rem 0rem;
}

.header_b {
  display: flex;
  justify-content: space-between;
  align-items: center;

  > div {
    min-width: 50px;
  }
}

.back {
  color: #aa8420;
  background: url(../src/assets/ic-back.svg) no-repeat left center / 8px;
  padding-left: 1.2rem;
}

@media all and (min-width: 500px) {
  header {
    background: #ffffff;
    border-bottom: 5px solid #aa8420;
    box-shadow: 6px 6px 13px 1px rgba(51, 51, 51, 0.1);
    padding: calc(1.35rem + env(safe-area-inset-top)) 2rem 1rem;
  }

  &:before {
    display: none;
  }

  .header_a {
    justify-content: center;
  }
}
</style>
