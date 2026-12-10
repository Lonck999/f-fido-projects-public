<template>
  <!-- 主畫面 -->
  <main>
    <div class="content-block fix-box">
      <div class="fix-scroll">
        <h1 class="margin_bot1">OTP驗證</h1>
        <div class="input-item">
          <label>網頁檢核碼</label>
          <input type="text" v-model="verifyCode" disabled />
        </div>
        <!-- 有錯誤請在 input-item 加上 error -->
        <!-- <div class="input-item" :class="{ error: otpError }"> -->
        <div class="input-item" :class="{ error: otpError }">
          <label>OTP驗證碼</label>
          <button
            :class="canSendOtpAgain ? 'btn-otp green-otp-btn' : 'btn-otp'"
            :disabled="!canSendOtpAgain"
          >
            <p>重發驗證碼</p>
            <p v-if="!canSendOtpAgain">
              OTP失效時間剩餘：<span class="red">{{ OTPSecond }}</span> 秒
            </p>
          </button>
          <input
            type="tel"
            placeholder="請輸入OTP驗證碼"
            v-model="otpNumber"
            maxLength="6"
            :disabled="canSendOtpAgain"
          />
          <span class="error-msg">您已輸入錯誤 {{ errCount }} 次</span>
        </div>
        <div class="note-box">
          <p class="title">提醒您</p>
          <p>
            <span class="red"
              >每日OTP驗證碼發送次數達5次時，電腦即自動停止此驗證服務，請隔日再進行驗證。</span
            >
          </p>
        </div>
      </div>
    </div>
    <div class="btn-box fix-btn-box">
      <button class="btn-border" @click="clickGoBack()">取 消</button>
      <button @click="clickGoNext()">確 定</button>
    </div>
  </main>
</template>

<script lang="ts">
import { callAppHeaderBase, callModalBase } from "@/utils/eventBusUtil";
import { AppState, Plugins } from "@capacitor/core";
import moment from "moment";
import { defineComponent, onBeforeMount, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "TCBOtp",
  components: {},
  setup() {
    const { App } = Plugins;
    const router = useRouter();
    const OTPSecond = ref(300); // OTP驗證碼秒數設定
    const canSendOtpAgain = ref(false); // 是否能重新發送OTP驗證碼
    const otpNumber = ref(""); // 輸入OTP驗證碼
    const verifyCode = ref("1234"); // 網頁檢核碼
    const otpError = ref(false); // OTP驗證碼是否輸入錯誤
    const errCount = ref(1); // OTP驗證碼錯誤次數
    const USE_OTP = "YES"; // 當環境設定使用OTP
    let goBackgroundTime: object; // 待在背景的秒數物件
    let isBackground = false; // 是否待在背景
    let timeDifference: number; // 待在背景的秒數物件取出來的秒數值

    onBeforeMount(async () => {
      if (USE_OTP) {
        // 讀秒
        changeOTPSecond();
      }
    });

    onMounted(() => {
      // 設定header Title
      callAppHeaderBase.setAppHeader({
        appHeaderTitleText: "註冊金融 Fast-ID",
      });
    });

    // 監聽otpNumber的值
    watch(otpNumber, () => {
      // 過濾非數字
      otpNumber.value = otpNumber.value.replace(/\D/g, "");
    });

    // OTP讀秒
    const changeOTPSecond = () => {
      if (OTPSecond.value > 0 && !isBackground) {
        canSendOtpAgain.value = false; // 關閉重發簡訊按鈕
        OTPSecond.value -= 1;
        setTimeout(changeOTPSecond, 1000);
      } else if (OTPSecond.value === 0) {
        canSendOtpAgain.value = true; // 開啟重發簡訊按鈕
      }
    };

    // 因為退背景的話時間倒數會暫停所以監控退背景的行為
    App.addListener("appStateChange", async (state: AppState) => {
      // 如果不等於300秒代表點過發送otp
      if (OTPSecond.value !== 300) {
        // isActive false 代表退背景
        if (!state.isActive) {
          isBackground = true;
          goBackgroundTime = moment();
        } else {
          // 退背景回來扣除中間的時間差再重新觸發扣秒數行為
          isBackground = false;
          timeDifference = moment().diff(goBackgroundTime, "second");
          OTPSecond.value = OTPSecond.value - timeDifference;
          if (OTPSecond.value <= 0) {
            OTPSecond.value = 0;
          }
          // 扣除完秒數後繼續讀秒
          changeOTPSecond();
        }
      }
    });

    // 確定
    const clickGoNext = async () => {
      callModalBase.show({
        title: "註冊成功",
        message: "已成功註冊此裝置",
        closeButton: {
          text: "關 閉",
          cb: () => {
            router.push({
              name: "TCBRegSuccess",
            });
          },
        },
        state: "success",
      });
    };

    // 取消
    const clickGoBack = () => {
      otpError.value = false;
      router.replace({ name: "TCBHome" });
    };

    return {
      OTPSecond,
      otpNumber,
      verifyCode,
      canSendOtpAgain,
      otpError,
      errCount,
      clickGoBack,
      clickGoNext,
      changeOTPSecond,
    };
  },
});
</script>
