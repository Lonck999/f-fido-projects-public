<template>
  <div class="scan-header">
    <div class="wrapper">
      <nav>
        <b></b>
        <h1>掃描註冊QR Code</h1>
        <button @click="clickClose" class="close"></button>
      </nav>
    </div>
  </div>
  <main class="scan-page">
    <div class="top-black">
      <p>請將欲掃描QR Code放至在框內</p>
    </div>
    <div class="bottom-black">
      <ul>
        <li>
          <a href="javascript:;">
            <img src="@/assets/ic-image.svg" alt="" />
            <p>讀取圖片</p>
          </a>
        </li>
        <li>
          <a href="javascript:;" @click="lightFocus = !lightFocus">
            <img src="@/assets/ic-light-focus.svg" alt="" v-if="lightFocus" />
            <img src="@/assets/ic-light.svg" alt="" v-else />
            <p>開啟手電筒</p>
          </a>
        </li>
      </ul>
    </div>
  </main>
</template>
<script lang="ts">
import { urlHandler } from "@/utils/deepLinkUtil";
import { callModalBase, callModalBaseCancel } from "@/utils/eventBusUtil";
import {
  stopScan,
  checkPermission,
  startScan,
  openFlashight,
  closeFlashight,
} from "@/utils/scannerUtil";
import { defineComponent, ref, onBeforeMount } from "vue";
import { onBeforeRouteLeave, useRouter } from "vue-router";

declare let cordova: any;
export default defineComponent({
  name: "MEGAAuthScanner",
  setup() {
    const router = useRouter();
    const flashight = ref(false);
    const lightFocus = ref(false)
    // 關閉掃描返回首頁
    const clickClose = async () => {
      router.push({ name: "MEGAHome" });
    };

    // 閃光燈切換
    const changeFlashlight = () => {
      flashight.value = !flashight.value;
      if (flashight.value) {
        openFlashight();
      } else {
        closeFlashight();
      }
    };

    // 確認相機權限 有授權則開啟相機
    const handleCameraPermisson = async () => {
      let checkPermissionStatus: boolean = await checkPermission();
      // 確認相機權限
      if (checkPermissionStatus) {
        // 開啟相機掃描
        await startAuthScan();
      } else {
        // 沒開啟彈窗提醒
        callModalBaseCancel.showCancel({
          title: "提醒",
          message: "尚未開啟相機驗證",
          cancelButton: {
            text: "下次再說",
            cb: () => {
              router.push({ name: "MEGAHome" });
            },
          },
          actionButton: {
            text: "前往設定",
            cb: () => {
              // 使用cordova.plugins.diagnostic 套件開啟相機權限設定
              cordova.plugins.diagnostic.switchToSettings();
            },
          },
        });
      }
    };

    const startAuthScan = async () => {
      const scanResult = await startScan();
      const AppUrl = process.env.VUE_APP_URL;
      // 需檢查格式 https:// 是否為VUE_APP_URL
      if (!scanResult.content.startsWith(AppUrl)) {
        callModalBase.showWithErrorMessageAndCb(
          "本功能僅提供兆豐銀行客戶使用，不便之處，敬請見諒！",
          () => {
            router.replace({ name: "MEGAHome" });
          }
        );
        return;
      }
      // 將qrcode內容解析
      const result = urlHandler(scanResult.content);
      // 將qrcode內容帶到驗證條款頁
      const authParams = {
        content: result.query.content,
        expireTime: result.query.expireTime,
        timer: result.query.timer,
        clientId: result.query.clientId,
      };
      router.push({
        name: "MEGATermsCertified",
        params: authParams,
      });
    };
    onBeforeMount(async () => {
      // 確認相機權限
      // await handleCameraPermisson();
    });
    // 關閉相機
    onBeforeRouteLeave(() => {
      stopScan();
    });

    return {
      clickClose,
      changeFlashlight,
      flashight,
      lightFocus
    };
  },
});
</script>
