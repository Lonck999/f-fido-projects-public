<template>
  <!-- header 這層去控制logo是置中樣式（center）或置左樣式（between） -->
  <header v-if="!hideAppHeader" :class="isCenter ? 'center' : 'between'">
    <!-- center樣式 -->
    <div :class="centerClass">
      <div @click="$router.back()" class="back-btn">返回</div>
      <div class="title">
        <h1>{{ headerTitle.appHeaderTitleText }}</h1>
        <img src="../src/assets/img-logo.svg" alt="" />
      </div>
      <!-- 這個 div 是去推中間 title 寬度～不能刪 -->
      <div></div>
    </div>

    <!-- between 樣式 -->
    <div :class="isDeviceInfo ? 'info' : 'btn'">
      <div class="title">
        <img src="../src/assets/img-logo.svg" alt="" />
      </div>
      <div>
        <div
          class="info-btn"
          @click="$router.push({ name: 'TCBDeviceInfo' })"
        ></div>
        <button @click="$router.back()">登 出</button>
      </div>
    </div>
  </header>

  <ModalBase
    :showModalBase="modalBase.show"
    :showModalRegisterSuccess="modalBase.showRegisterSuccess"
    :modalTitle="modalBase.title"
    :modalMessage="modalBase.message"
    :modalCloseButtonText="modalBase.closeButton.text"
    :modalCloseButtonCb="modalBase.closeButton.cb"
    :modalIsErrorMessage="modalBase.isErrorMessage"
    :modalState="modalBase.state"
  />
  <ModalBaseAddCancel
    :showModalBase="modalBaseAddCancel.show"
    :modalTitle="modalBaseAddCancel.title"
    :modalMessage="modalBaseAddCancel.message"
    :modalCancelButtonText="modalBaseAddCancel.cancelButton.text"
    :modalCancelButtonCb="modalBaseAddCancel.cancelButton.cb"
    :modalActionButtonText="modalBaseAddCancel.actionButton.text"
    :modalActionButtonCb="modalBaseAddCancel.actionButton.cb"
    :modalState="modalBaseAddCancel.state"
  />
  <AppLoading :loading="isLoading" />
  <RouterView />
</template>

<script lang="ts">
import AppLoading from "@/components/TCBAppLoading.vue";
import ModalBase from "@/components/TCBModalBase.vue";
import ModalBaseAddCancel from "@/components/TCBModalBaseAddCancel.vue";
import { EVENT_TYPE } from "@/utils/eventBus";
import { AppState, Plugins } from "@capacitor/core";
import moment from "moment";
import { defineComponent, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  callAppHeaderBase,
  callAppLoading,
  callModalBase,
  callModalBaseAddCancel,
} from "./utils/eventBusUtil";

export default defineComponent({
  name: "App",
  components: { ModalBase, ModalBaseAddCancel, AppLoading },
  // root 的setup不可用 async
  setup() {
    console.log("into App -----------------");

    const { App } = Plugins;
    const route = useRoute();
    const router = useRouter();
    let timeDifference: number; // 待在背景的秒數物件取出來的秒數值
    let goBackgroundTime: object; // 待在背景的秒數物件
    const modalLoadingCounter = ref(0);
    const isLoading = ref(false);

    // Header setting
    const hideAppHeader = ref(false); // 隱藏整個Header
    const isCenter = ref(false); // 置中樣式（center），預設false，給首頁用
    const isDeviceInfo = ref(true); // 是否出現資訊鈕（首頁），預設true，給首頁用
    const centerClass = ref("logo back"); // 設定center情境的class來判斷是哪些類型的header

    watch(
      route,
      (to) => {
        console.log("to: ", to.name);
        console.log("watch route.name = ", route.name);

        // 置左樣式(between)，判斷TCBUserInfo、TCBHome
        switch (to.name) {
          case "TCBUserInfo":
            isCenter.value = false;
            isDeviceInfo.value = false;
            break;
          case "TCBHome":
            isCenter.value = false;
            isDeviceInfo.value = true;
            break;
          case "TCBFaceSet":
            isCenter.value = false;
            isDeviceInfo.value = false;
            break;
          case "TCBFaceResult":
            isCenter.value = false;
            isDeviceInfo.value = false;
            break;
          default:
            isCenter.value = true;
            break;
        }

        // 置中樣式(center)，判斷class該帶哪些，此設定參數控在tcbStyle.scss
        switch (to.name) {
          case "TCBRegSuccess":
            // 此頁只要顯示logo
            centerClass.value = "logo";
            break;
          case "TCBRegIntro":
            // 此兩頁顯示logo和返回鍵
            centerClass.value = "logo back";
            break;
          case "TCBDeviceInfoB":
            // 此兩頁顯示logo和返回鍵
            centerClass.value = "logo back";
            break;
          default:
            // 其餘都為有Title和返回鍵(不考慮TCBHome、TCBUserInfo，他們為between，就算設定到也沒差)
            centerClass.value = "text back";
            break;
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

    /* ---------------------------------- 全域 alert & header ---------------------------------- */
    // modalBase設定
    const modalBase = reactive({
      show: false,
      title: "",
      message: "",
      closeButton: {
        text: "",
        cb: () => {
          modalBase.show = false;
        },
      },
      isErrorMessage: false,
      showRegisterSuccess: false,
      state: "",
    });
    // 註冊全域 default modalBase
    callModalBase.register(
      ({
        show = true,
        title = "系統訊息",
        message = "網路連線不穩，請您稍後再試或聯繫客服(P0002)",
        closeButton = {
          text: "關 閉",
          cb: () => {
            modalBase.show = false;
          },
        },
        isErrorMessage = false,
        showRegisterSuccess = false,
        state = "warning",
      }) => {
        console.log("handle eventBus = ", EVENT_TYPE.CALL_MODAL_BASE);
        const callback = () => {
          modalBase.show = false;
          closeButton.cb();
        };

        // 控制放在app.vue的modalBase彈窗顯示的內容
        modalBase.show = show;
        modalBase.title = title;
        modalBase.message = message;
        modalBase.closeButton.text = closeButton.text;
        modalBase.closeButton.cb = callback;
        modalBase.isErrorMessage = isErrorMessage;
        modalBase.showRegisterSuccess = showRegisterSuccess;
        modalBase.state = state;
      }
    );

    // modalBaseAddCancel設定
    const modalBaseAddCancel = reactive({
      show: false,
      title: "",
      message: "",
      cancelButton: {
        text: "",
        cb: () => {
          modalBaseAddCancel.show = false;
        },
      },
      actionButton: {
        text: "",
        cb: () => {
          modalBaseAddCancel.show = false;
        },
      },
      state: "",
    });
    // 註冊全域 default modalBaseAddCancel
    callModalBaseAddCancel.registerCancelAndConfirm(
      ({
        show = true,
        title = "系統訊息",
        message = "",
        cancelButton = {
          text: "取 消",
          cb: () => {
            modalBaseAddCancel.show = false;
          },
        },
        actionButton = {
          text: "確 定",
          cb: () => {
            modalBaseAddCancel.show = false;
          },
        },
        state = "warning",
      }) => {
        console.log(
          "handle eventBus = ",
          EVENT_TYPE.CALL_MODAL_BASE_Add_CANCEL
        );
        const cancelCallback = () => {
          modalBaseAddCancel.show = false;
          cancelButton.cb();
        };
        const actionCallback = () => {
          modalBaseAddCancel.show = false;
          actionButton.cb();
        };

        // 控制放在app.vue的modalBaseAddCancel彈窗顯示的內容
        modalBaseAddCancel.show = show;
        modalBaseAddCancel.title = title;
        modalBaseAddCancel.message = message;
        modalBaseAddCancel.cancelButton.text = cancelButton.text;
        modalBaseAddCancel.cancelButton.cb = cancelCallback;
        modalBaseAddCancel.actionButton.text = actionButton.text;
        modalBaseAddCancel.actionButton.cb = actionCallback;
        modalBaseAddCancel.state = state;
      }
    );

    // callAppHeaderBase設定
    const headerTitle = reactive({
      appHeaderTitleText: "",
    });
    // 註冊全域 callAppHeaderBase
    callAppHeaderBase.registerAppHeader(({ appHeaderTitleText = "" }) => {
      headerTitle.appHeaderTitleText = appHeaderTitleText;
    });

    callAppLoading.registerAppLoading((loadingCounter = 0) => {
      modalLoadingCounter.value += loadingCounter;
    });

    // 監控安卓點擊返回鍵行為
    App.addListener("backButton", () => {
      if (route.name === "TCBHome") {
        App.exitApp();
      } else {
        router.replace({ name: "TCBHome" });
      }
    });

    // 監控退背景的行為，如退背景6分鐘需導回首頁，並檢測一些項目
    App.addListener("appStateChange", async (state: AppState) => {
      // isActive false 代表退背景
      if (!state.isActive) {
        goBackgroundTime = moment();
      } else {
        timeDifference = moment().diff(goBackgroundTime, "second");
        console.log("BackGround Time Second: ", timeDifference);
        if (timeDifference >= 360) {
          if (route.name !== "TCBHome") {
            router.replace({ name: "TCBHome" });
          }
        }
      }
    });

    return {
      hideAppHeader,
      modalBase,
      modalBaseAddCancel,
      headerTitle,
      isCenter,
      isDeviceInfo,
      centerClass,
      isLoading,
    };
  },
});
</script>
