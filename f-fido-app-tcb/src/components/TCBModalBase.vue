<template>
<div id="myModal" class="modal" v-if="modalBase.show">
  <div class="modal-content">
    <h1 :class="{ error: modalBase.isErrorMessage }">
      {{ modalBase.title }}
    </h1>
    <div class="content-box">
      <div class="img-box">
        <!-- 錯誤樣式，橘紅色打叉圓形 -->
        <img v-if="modalBase.state === 'fail'" src="../assets/ic-fail.svg" alt="錯誤">
        <!-- 警告樣式，黃色驚嘆號三角形 -->
        <img v-if="modalBase.state === 'warning'" src="../assets/ic-alert.svg" alt="警告">
        <!-- 成功樣式，綠色勾圓形 -->
        <img v-if="modalBase.state === 'success'" src="../assets/ic-success.svg" alt="成功">
      </div>
      <p class="margin_top1 center">{{ modalBase.message }}</p>
    </div>
    <div class="btn-box">
      <button id="myBtn" @click="modalBase.closeButton.cb()">
        {{ modalBase.closeButton.text }}
      </button>
    </div>
  </div>
</div>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs } from "vue";

export default defineComponent({
  name: 'TCBModalBase',
  setup(props) {
    const propsToRefs = toRefs(props);
    const modalBase = reactive({
      show: propsToRefs.showModalBase, // 須自行實作雙向綁定
      title: propsToRefs.modalTitle,
      message: propsToRefs.modalMessage,
      closeButton: {
        text: propsToRefs.modalCloseButtonText,
        cb: propsToRefs.modalCloseButtonCb,
      },
      isErrorMessage: propsToRefs.modalIsErrorMeessage,
      showRegisterSuccess: propsToRefs.showModalRegisterSuccess,
      state: propsToRefs.modalState
    });

    return { modalBase };
  },
  props: {
    showModalBase: {
      type: Boolean,
      required: true,
      default: true,
    },
    showModalRegisterSuccess: {
      type: Boolean,
      default: false,
    },
    modalTitle: {
      type: String,
      default: "系統訊息",
    },
    modalMessage: {
      type: String,
      default: "系統訊息",
    },
    modalCloseButtonText: {
      type: String,
      default: "關 閉",
    },
    modalCloseButtonCb: {
      type: Function,
      default: () => {
        console.log("modalCloseButtonCb");
      },
    },
    modalIsErrorMeessage: {
      type: Boolean,
      default: false,
    },
    modalState: {
      type: String,
      default: "warning"
    }
  },
});
</script>

<style lang="scss" scoped>
/* The Modal (background) */
.modal {
  position: fixed; /* Stay in place */
  z-index: 11; /* Sit on top */
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  /* width: 100%; Full width */
  /* height: 100%; Full height */
  overflow: auto; /* Enable scroll if needed */
  /* background-color: rgb(0, 0, 0); Fallback color */
  background-color: rgba(0, 0, 0, 0.45);
}

/* Modal Content/Box */
.modal-content {
  position: relative;
  top: 50%;
  left: 50%;
  width: 80%; /* Could be more or less, depending on screen size */
  min-width: 290px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 1px 1px 13px 1px rgba(0, 0, 0, 0.1);
  padding: 15px 22px 20px 22px;
  transform: translate(-50%, -50%);
}
.modal-content h1 {
  font-size: 1.286rem;
  font-weight: bold;
  color: #008061;
  &.error {
    color: rgba(#ff5400, $alpha: 0.05);
  }
}
.modal-content .content-box {
  margin-top: 10px;
}
.modal-content .content-box p {
  font-size: 1rem;
  color: #000000;
}
.modal-content .finish-box {
  position: relative;
  background: #f7f7f7;
  border-radius: 5px;
  margin-top: 10px;
  padding: 2rem 1rem;
}
.modal-content .finish-box::after {
  content: "";
  position: absolute;
  bottom: 0;
  right: 1rem;
  width: 96px;
  height: 89px;
  background: url(../assets/img-finish.svg) no-repeat center / contain;
}
.modal-content .finish-box p {
  position: relative;
  width: calc(100% - 96px - 1.5rem);
  text-align: right;
  font-size: 1.143rem;
  font-weight: bold;
  color: #008061;
  white-space: nowrap;
}
.modal-content .finish-box p::after {
  content: "";
  position: absolute;
  top: calc((100% - 47px) / 2);
  right: -1.2rem;
  width: 18px;
  height: 47px;
  background: url(../assets/img-yell.svg) no-repeat center / contain;
}
.btn-box {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  button {
    &:not(:nth-of-type(1)) {
      margin-left: 0.5rem;
    }
  }
}
.modal-content .btn-box button {
  padding: 8px;
}

/* The Close Button */
.close {
  color: #aaa;
  float: right;
  font-size: 28px;
  font-weight: bold;
}

.close:hover,
.close:focus {
  color: black;
  text-decoration: none;
  cursor: pointer;
}
</style>
