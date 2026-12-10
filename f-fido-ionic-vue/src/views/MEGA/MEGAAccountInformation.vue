<template>
  <div class="unit">
    <div class="content-box">
      <ul class="subTabs">
        <!-- 顯示所在單元請加 active，如非請移除 -->
        <li @click="changeTab('1')" :class="showTab === '1' ? 'active' : ''">
          使用紀錄
        </li>
        <li @click="changeTab('2')" :class="showTab === '2' ? 'active' : ''">
          帳戶資訊
        </li>
        <span class="slider"></span>
      </ul>

      <div
        class="unitCollapseList margin-top1125"
        :class="{ focus: collapseSwitch[0] }"
      >
        <a
          href="javascript:;"
          class="unitCollapseTitle"
          @click="collapseSwitch[0] = !collapseSwitch[0]"
        >
          待確認請求
          <img src="@/assets/ic-back-up.svg" alt="" v-if="collapseSwitch[0]" />
          <img src="@/assets/ic-arrow-gold-down.svg" alt="" v-else />
        </a>

        <div class="unitCollapseMain">
          <div>
            <ul>
              <li>
                <p class="listTitle">申請時間</p>
                <p class="listText">2024/12/01 16:30</p>
              </li>
              <li>
                <p class="listTitle">申請機構</p>
                <p class="listText">XX證券</p>
              </li>
              <li>
                <p class="listTitle">申請服務</p>
                <p class="listText">申辦線上開戶</p>
              </li>
              <li>
                <p class="listTitle">申請逾期時間</p>
                <p class="listText">2024/12/01 17:29</p>
              </li>
              <li>
                <p class="listTitle">是否有資料共享</p>
                <p class="listText">是</p>
              </li>
              <li>
                <p class="listTitle">共享內容</p>
                <p class="listText">
                  <b>姓名、Email、生日</b>
                  <b>、手機號碼</b>
                </p>
              </li>
              <li class="center">
                <p class="listTitle">驗證狀態</p>
                <p class="fontsize0 unitTypeText purple">待驗證</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        class="unitCollapseList margin-top1125"
        :class="{ focus: collapseSwitch[1] }"
      >
        <a
          href="javascript:;"
          class="unitCollapseTitle"
          @click="collapseSwitch[1] = !collapseSwitch[1]"
        >
          請求紀錄
          <img src="@/assets/ic-back-up.svg" alt="" v-if="collapseSwitch[1]" />
          <img src="@/assets/ic-arrow-gold-down.svg" alt="" v-else />
        </a>

        <div class="unitCollapseMain">
          <div>
            <dl ref="insetCollapseItem" :class="{ focus: insetCollapseSwitch }">
              <dd>
                <ul>
                  <li>
                    <p class="listTitle">申請時間</p>
                    <p class="listText">2024/12/01 16:30</p>
                  </li>
                  <li>
                    <p class="listTitle">申請機構</p>
                    <p class="listText">XX證券</p>
                  </li>
                </ul>
              </dd>
              <dd>
                <ul
                  :style="{
                    height: insetCollapseSwitch
                      ? insetCollapseHeight[0]
                      : '0px',
                  }"
                >
                  <li>
                    <p class="listTitle">申請服務</p>
                    <p class="listText">申辦線上開戶</p>
                  </li>
                  <li>
                    <p class="listTitle">申請逾期時間</p>
                    <p class="listText">2024/12/01 17:29</p>
                  </li>
                  <li>
                    <p class="listTitle">是否有資料共享</p>
                    <p class="listText">是</p>
                  </li>
                  <li>
                    <p class="listTitle">共享內容</p>
                    <p class="listText">
                      <b>姓名、Email、生日</b>
                      <b>、手機號碼</b>
                    </p>
                  </li>
                  <li>
                    <p class="listTitle">驗證狀態</p>
                    <p class="listText">已完成</p>
                  </li>
                </ul>
                <a
                  href="javascript:;"
                  class="collapseBtn"
                  :class="{ focus: insetCollapseSwitch }"
                  @click="insetCollapseSwitch = !insetCollapseSwitch"
                  ><img src="@/assets/ic-db-back-down.svg" alt=""
                /></a>
              </dd>
            </dl>

            <ul>
              <li>
                <p class="listTitle">時間</p>
                <p class="listText">2024/12/01 16:30</p>
              </li>
              <li>
                <p class="listTitle">操作項目</p>
                <p class="listText">請求驗證</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onBeforeMount, onMounted, ref, nextTick } from "vue";
import { callAppHeaderBase } from "@/utils/eventBusUtil";

export default defineComponent({
  name: "MEGAAccountInformation",
  setup() {
    onBeforeMount(async () => {
      callAppHeaderBase.setAppHeader({
        appHeaderTitle: "帳戶資訊",
        hideAppHeader: false,
      });
    });

    onMounted(async () => {
      await nextTick();
      if (insetCollapseItem.value) {
        const targets = insetCollapseItem.value.querySelectorAll(
          "dd:not(:first-of-type) ul"
        );

        targets.forEach((item: any) => {
          insetCollapseHeight.value.push(item.clientHeight + "px");
        });
      }
    });

    const showTab = ref("1");
    const collapseSwitch = ref([true, true]);

    const insetCollapseSwitch = ref(true);
    const insetCollapseItem: any = ref(null);
    const insetCollapseHeight: any = ref([]);

    const changeTab = (tab: string) => {
      showTab.value = tab;
    };

    return {
      showTab,
      collapseSwitch,
      insetCollapseSwitch,
      insetCollapseItem,
      insetCollapseHeight,
      changeTab,
    };
  },
});
</script>

<style lang="scss" src="@/assets/styles/unit.scss" scoped></style>
