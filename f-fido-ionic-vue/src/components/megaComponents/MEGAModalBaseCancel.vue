<template>
  <!-- The Modal -->
  <div id="myModal" class="modal" v-if="modalBase.show">
    <!-- Modal content -->
    <div class="modal-content">
      <h1>
        {{ modalBase.title }}
      </h1>
      <div class="content-box" :style="{ 'text-align': modalMessageToLeft ? 'left':'center'} ">
        <p>{{ modalBase.message }}</p>
      </div>
      <div class="btn-box">
        <div>
            <button id="myBtn" @click="modalBase.cancelButton.cb()" class="btn-gray">
            {{ modalBase.cancelButton.text }}
            </button>
            <button id="myBtn" @click="modalBase.actionButton.cb()">
            {{ modalBase.actionButton.text }}
            </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, reactive, toRefs } from 'vue'

export default defineComponent({
  name: 'MEGAModalBaseCancel',
  setup(props) {
    const propsToRefs = toRefs(props)
    const modalBase = reactive({
      show: propsToRefs.showModalBase, // 須自行實作雙向綁定
      title: propsToRefs.modalTitle,
      message: propsToRefs.modalMessage,
      cancelButton: {
        text: propsToRefs.modalCancelButtonText,
        cb: propsToRefs.modalCancelButtonCb
      },
      actionButton: {
        text: propsToRefs.modalActionButtonText,
        cb: propsToRefs.modalActionButtonCb
      }
    })

    return { modalBase }
  },
  props: {
    showModalBase: {
      type: Boolean,
      required: true,
      default: true
    },
    modalTitle: {
      type: String,
      default: '提醒'
    },
    modalMessage: {
      type: String,
      default: '提醒'
    },
    modalCancelButtonText: {
      type: String,
      default: '取 消'
    },
    modalCancelButtonCb: {
      type: Function,
      default: () => {
        console.log('modalCancelButtonCb')
      }
    },
    modalActionButtonText: {
      type: String,
      default: '確 定'
    },
    modalActionButtonCb: {
      type: Function,
      default: () => {
        console.log('modalCloseButtonCb')
      }
    },
    modalMessageToLeft: {
      type: Boolean,
      required: true,
      default: true
    }
  }
})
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

  // Modal Content/Box
  &-content {
    position: relative;
    top: 50%;
    left: 50%;
    width: 80%; /* Could be more or less, depending on screen size */
    min-width: 290px;
    max-width: 600px;
    background: #ffffff;
    border-radius: 10px;
    box-shadow: 1px 1px 13px 1px rgba(0, 0, 0, 0.1);
    padding: 1.429rem;
    transform: translate(-50%, -50%);

    h1 {
      text-align: center;
      font-size: 1.286rem;
      font-weight: bold;
    }

    .content-box {
      text-align: center;
      margin-top: 1.286rem;
      padding: 0;

      p {
        font-size: 1.143rem;
        color: #333333;
        line-height: 1.5rem;
      }
    }

    .btn-box {
      background: unset;
      margin-top: 1.786rem;
      padding: 0;

      > div {
        max-width: 400px;
      }

      button {
        padding: 8px;
      }
    }
  }
}
</style>
