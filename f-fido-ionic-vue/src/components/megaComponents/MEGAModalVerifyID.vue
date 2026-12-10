<template>
  <!-- The Modal -->
  <div id="myModal" class="modal" v-if="showModal">
    <!-- Modal content -->
    <div class="modal-content">
        <h1>請輸入身分證字號</h1>
        <div class="content-box">
            <div class="input-item" :class="{ 'error': validateIdError }">
            <!-- 有錯誤請在 input-item 加上 error -->
            <input
                v-if="!filterIdStatus"
                @blur="inputCustomerIDOnblur(customerID)"
                maxLength="10"
                autocapitalize="on"
                type="text"
                enterkeyhint="done"
                ref="myInput"
                v-model="customerID"
                placeholder="請輸入身分證字號"
            />
            <input
                v-else
                @focus="cleanId()"
                maxLength="10"
                autocapitalize="on"
                type="text"
                ref="myInput"
                enterkeyhint="done"
                v-model="filterId"
                placeholder="請輸入身分證字號"
            />
            <span class="error-msg">{{ errMsg }}</span>
            </div>
        </div>
        <div class="btn-box">
            <div>
                <button id="cancelBtn" @click="closeModal()" class="btn-gray">取 消</button>
                <button id="submitBtn" @click="verifyInputID()">確 定</button>
            </div>
        </div>
    </div>
  </div>
</template>

<script lang="ts">
import { callModalBase } from '@/utils/eventBusUtil'
import { validateId } from '@/utils/validateId'
import { defineComponent, ref, watch, nextTick } from 'vue'
import { idFilter } from '@/utils/userDataFilter'

export default defineComponent({
  emits: ['changeShowVerifyIDModal'],
  setup(props, target) {
    const customerID = ref('')
    const errMsg = ref('')
    const validateIdError = ref(false)
    const showModal = ref(false)
    const filterIdStatus = ref(false)
    const filterId = ref('')
    const myInput = ref<HTMLInputElement | null>(null)
    watch(
      () => props.showVerifyIDModal,
      (nV) => {
        showModal.value = nV
      },
      {
        immediate: true,
      }
    )
    // 監聽customerID的值
    watch(customerID, () => {
      // 如果customerID有動作，轉為大寫
      customerID.value = customerID.value.toUpperCase()
    })
    // 取消按鈕
    const closeModal = () => {
      // 清空輸入的值
      customerID.value = ''
      // 隱碼的狀態
      filterIdStatus.value = false
      showModal.value = false
      validateIdError.value = false
      target.emit('changeShowVerifyIDModal', false)
    }
    // 隱碼的時候點擊會直接清除input
    const cleanId = async () => {
      customerID.value = ''
      filterIdStatus.value = false
      validateIdError.value = false
      await nextTick()
      myInput.value?.focus()
    }
    // blur時檢查身分證格式
    const inputCustomerIDOnblur = (id: string) => {
      const validateIdStatus = validateId(id)
      if (!validateIdStatus) {
        validateIdError.value = true
        errMsg.value = '無效的身分證字號'
      } else {
        // 資料改隱碼
        filterIdStatus.value = true
        filterId.value = idFilter(id)
      }
    }
    //點擊確定
    const verifyInputID = async () => {
      // 身分證白名單依照逗號拆分成陣列並且過濾空白
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const whiteList = process.env.VUE_APP_PASS_WHITELIST.split(',').map((item: string) => item.trim())
      // 確認輸入的id是否在白名單內
      const whiteListCheck = whiteList.some((whiteListID: string)  => {
        return customerID.value === whiteListID
      })
      const validateIdStatus = validateId(customerID.value) || whiteListCheck ? true : false
      //身分證驗證過
      if (validateIdStatus) {
        try {
          showModal.value = false
          validateIdError.value = false
          target.emit('changeShowVerifyIDModal', false)
          // 檢查輸入身份證與小白單是否相同
        } catch (err: any) {
          console.error('verifyInputID', JSON.stringify(err))
          if (err) {
            if (err.code && !err.isHttpError) {
              callModalBase.show({
                title: '錯誤',
                message: `身分驗證發生錯誤
                ${process.env.VUE_APP_ALERT_LOG === 'YES' ? JSON.stringify(err): ''}`,
                closeButton: {
                  text: '確 定'
                }
              })
            } else {
              callModalBase.showErrorUtilMessage(err)
            }
          } else {
            callModalBase.showErrorUtilMessage(err)
          }
        }
      } else {
        validateIdError.value = true
        errMsg.value = '無效的身分證字號'
      }
    }
    return {
      closeModal,
      verifyInputID,
      inputCustomerIDOnblur,
      cleanId,
      customerID,
      showModal,
      errMsg,
      validateIdError,
      filterIdStatus,
      filterId,
      myInput
    }
  },
  props: {
    showVerifyIDModal: {
      type: Boolean,
      required: true,
      default: false,
    },
    qrContent: {
      type: String,
      required: true,
    },
  },
})
</script>

<style scoped lang="scss">
/* The Modal (background) */
.modal {
  position: fixed; /* Stay in place */
  z-index: 10; /* Sit on top */
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  overflow: auto;
  background-color: rgba(0, 0, 0, 0.45);

  /* Modal Content/Box */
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
      margin-top: 1.286rem;
      padding: 0;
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
