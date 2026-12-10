<template>
  <div id="myModal" class="modal" v-if="modalBaseAddCancel.show">
    <div class="modal-content">
      <h1>
        {{ modalBaseAddCancel.title }}
      </h1>
      <div class="content-box">
        <div class="img-box">
          <!-- 錯誤樣式，橘紅色打叉圓形 -->
          <img v-if="modalBaseAddCancel.state === 'fail'" src="../assets/ic-fail.svg" alt="錯誤">
          <!-- 警告樣式，黃色驚嘆號三角形 -->
          <img v-if="modalBaseAddCancel.state === 'warning'" src="../assets/ic-alert.svg" alt="警告">
          <!-- 成功樣式，綠色勾圓形 -->
          <img v-if="modalBaseAddCancel.state === 'success'" src="../assets/ic-success.svg" alt="成功">
        </div>
        <p class="margin_top1 center">
          {{ modalBaseAddCancel.message }}
        </p>
      </div>
      <div class="btn-box">
        <button id="cancelBtn" @click="modalBaseAddCancel.cancelButton.cb()" class="btn-border">
          {{ modalBaseAddCancel.cancelButton.text }}
        </button>
        <button id="confirmBtn" @click="modalBaseAddCancel.actionButton.cb()">
          {{ modalBaseAddCancel.actionButton.text }}
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs } from "vue";

export default defineComponent({
  name: 'TCBModalBaseAddCancel',
  setup(props) {
    const propsToRefs = toRefs(props);
    const modalBaseAddCancel = reactive({
      show: propsToRefs.showModalBase, // 須自行實作雙向綁定
      title: propsToRefs.modalTitle,
      message: propsToRefs.modalMessage,
      cancelButton: {
        text: propsToRefs.modalCancelButtonText,
        cb: propsToRefs.modalCancelButtonCb,
      },
      actionButton: {
        text: propsToRefs.modalActionButtonText,
        cb: propsToRefs.modalActionButtonCb,
      },
      state: propsToRefs.modalState
    });

    return { modalBaseAddCancel };
  },
  props: {
    showModalBase: {
      type: Boolean,
      required: true,
      default: true,
    },
    modalTitle: {
      type: String,
      default: "系統訊息",
    },
    modalMessage: {
      type: String,
      default: "系統訊息",
    },
    modalCancelButtonText: {
      type: String,
      default: "取 消",
    },
    modalCancelButtonCb: {
      type: Function,
      default: () => {
        console.log("modalCancelButtonCb");
      },
    },
    modalActionButtonText: {
      type: String,
      default: "確 定",
    },
    modalActionButtonCb: {
      type: Function,
      default: () => {
        console.log("modalActionButtonCb");
      },
    },
    modalState: {
      type: String,
      default: "warning"
    }
  },
});
</script>

<style scoped>
/* The Modal (background) */
.modal {
  position: fixed; /* Stay in place */
  z-index: 10; /* Sit on top */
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
}
.modal-content .content-box {
  margin-top: 10px;
}
.modal-content .content-box p {
  font-size: 1rem;
  color: #000000;
}
.modal-content .btn-box button {
  padding: 8px;
}
</style>
