<template>
  <main>
    <div class="content-block">
      <div class="mark-title">
        <p>裝置資訊</p>
      </div>

      <ul class="subTabs unit-margin_top10">
        <li
          class="tab"
          @click="showTab = '1'"
          :class="showTab === '1' ? 'active' : ''"
        >
          帳戶資訊
        </li>
        <li
          class="tab"
          @click="showTab = '2'"
          :class="showTab === '2' ? 'active' : ''"
        >
          使用紀錄
        </li>
        <span class="slider"></span>
      </ul>

      <p class="unit-f14 light-green unit-margin_top10">
        ※ 顯示近三個月內之資料
      </p>

      <TCBSlideList class="unit-margin_top10" :title="'待確認請求'">
        <template #lv1>
          <div class="account-box unit-margin_top20">
            <div class="cell">
              <p>申請時間</p>
              <p>2024/12/01 16:30:00</p>
            </div>
            <div class="cell">
              <p>申請機構</p>
              <p>XX證券</p>
            </div>
            <div class="cell">
              <p>申請服務</p>
              <p>申辦線上開戶</p>
            </div>
            <div class="cell">
              <p>申請逾期時間</p>
              <p>2024/12/01 17:29:00</p>
            </div>
            <div class="cell">
              <p>是否有資料共享</p>
              <p>是</p>
            </div>
            <div class="cell">
              <p>共享内容</p>
              <p>
                姓名、Email、生日
                <br />
                、手機號碼
              </p>
            </div>
            <div class="cell">
              <p>驗證狀態</p>
              <p class="unit-wait">待驗證</p>
            </div>
          </div>
        </template>
      </TCBSlideList>

      <TCBSlideList class="unit-margin_top20" :title="'請求紀錄'">
        <template #lv1>
          <div
            class="account-box unit-margin_top20"
            :class="{ focus: slideLv2[0] }"
          >
            <div class="cell">
              <p>申請時間</p>
              <p>2024/12/01 16:30:00</p>
            </div>
            <div class="cell">
              <p>申請機構</p>
              <p>XX證券</p>
            </div>

            <div class="unit-slide-item" ref="lv2ItemA">
              <div class="scroll-wrap">
                <div class="cell">
                  <p>申請服務</p>
                  <p>申辦線上開戶</p>
                </div>
                <div class="cell">
                  <p>申請逾期時間</p>
                  <p>2024/12/01 17:29:00</p>
                </div>
                <div class="cell">
                  <p>是否有資料共享</p>
                  <p>是</p>
                </div>
                <div class="cell">
                  <p>共享内容</p>
                  <p>
                    姓名、Email、生日
                    <br />
                    、手機號碼
                  </p>
                </div>
                <div class="cell">
                  <p>驗證狀態</p>
                  <p class="green">已完成</p>
                </div>
              </div>
            </div>

            <a
              href="javascript:;"
              class="unit-slide-lv2-switch"
              @click="slideLv2[0] = !slideLv2[0]"
            >
              <template v-if="slideLv2[0]">
                <img src="@/assets/ic-slide-lv2-close.svg" alt="" />
              </template>
              <template v-else>
                <img src="@/assets/ic-slide-lv2-open.svg" alt="" />
              </template>
            </a>
          </div>
          <div
            class="account-box unit-margin_top14"
            :class="{ focus: slideLv2[1] }"
          >
            <div class="cell">
              <p>時間</p>
              <p>2024/12/01 13:15:00</p>
            </div>
            <div class="cell">
              <p>操作項目</p>
              <p>請求驗證</p>
            </div>
            <div class="unit-slide-item" ref="lv2ItemB">
              <div class="scroll-wrap">
                <div class="cell">
                  <p>申請機構</p>
                  <p>XX證券</p>
                </div>
              </div>
            </div>

            <a
              href="javascript:;"
              class="unit-slide-lv2-switch"
              @click="slideLv2[1] = !slideLv2[1]"
            >
              <template v-if="slideLv2[1]">
                <img src="@/assets/ic-slide-lv2-close.svg" alt="" />
              </template>
              <template v-else>
                <img src="@/assets/ic-slide-lv2-open.svg" alt="" />
              </template>
            </a>
          </div>
        </template>
      </TCBSlideList>
    </div>
  </main>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, watchEffect, nextTick } from "vue";
import TCBSlideList from "@/components/TCBSlideList.vue";

export default defineComponent({
  name: "TCBDeviceInfoB",
  components: { TCBSlideList },
  setup() {
    const showTab = ref("1"); // 起始顯示的tab內容
    const slideLv2 = ref([true, true]); // 內層展開選單
    // const slideLv2Height = ref(["", ""]);
    const lv2ItemA = ref();
    const lv2ItemB = ref();

    onMounted(async () => {
      // slideLv2Height.value[0] = lv2ItemA.value.clientHeight + "px";
      // slideLv2Height.value[1] = lv2ItemB.value.clientHeight + "px";
      
      // lv2ItemA.value.style.height = slideLv2Height.value[0];
      // lv2ItemB.value.style.height = slideLv2Height.value[1];
      // await nextTick();
    });

    // watchEffect(async () => {
    //   if (lv2ItemA.value) {
    //     if (slideLv2.value[0]) {
    //       await nextTick();
    //       lv2ItemA.value.style.height = slideLv2Height.value[0];
    //     } else {
    //       await nextTick();
    //       lv2ItemA.value.style.height = "0px";
    //     }
    //   }

    //   if (lv2ItemB.value) {
    //     if (slideLv2.value[1]) {
    //       await nextTick();
    //       lv2ItemB.value.style.height = slideLv2Height.value[1];
    //     } else {
    //       await nextTick();
    //       lv2ItemB.value.style.height = "0px";
    //     }
    //   }
    // });

    return {
      showTab,
      slideLv2,
      lv2ItemA,
      lv2ItemB,
      TCBSlideList,
    };
  },
});
</script>

<style lang="scss" src="@/assets/styles/unit.scss" scoped></style>
