<template>
  <div
    :class="classObj"
    class="app-wrapper"
    :style="{ '--current-color': theme }"
  >
    <div
      v-if="device === 'mobile' && sidebar.opened"
      class="drawer-bg"
      @click="handleClickOutside"
    />
    <div class="sidebar-div">
      <leader-menus v-if="sidebar.opened" class="sidebar-container1">
      </leader-menus
      ><!--v-if="!sidebar.hide" -->
    </div>

    <div
      :class="{ hasTagsView: needTagsView, sidebarHide: sidebar.hide }"
      class="main-container"
    >
      <div :class="{ 'fixed-header': fixedHeader }">
        <navbar @setLayout="setLayout" @setDirver="setDirver" />
        <!-- <tags-view v-if="needTagsView" /> -->
      </div>
      <div style="display: flex">
        <app-main v-model:roleData="roleDatas"></app-main>
      </div>
      <settings ref="settingRef" />
    </div>
    <!-- 引导结束遮罩层 -->
    <div class="guide-mask" v-if="isShowEnd">
      <div class="guide-content">
        <img src="../assets/images/Group.png" alt="" class="guide-img" />
        <div class="guide-text-end" @click="endguide">扬帆起航</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, onUnmounted } from "vue";
import { driver } from "driver.js"; // 引入driver.js
import "driver.js/dist/driver.css"; // 引入driver.js的样式
import { useWindowSize } from "@vueuse/core";
import leaderMenus from "./components/Sidebar/LeaderMenu";
import { AppMain, Navbar, Settings, TagsView } from "./components";
/* import SidebarMain from './components/Sidebar/index' */
import defaultSettings from "@/settings";
import useAppStore from "@/store/modules/app";
import useSettingsStore from "@/store/modules/settings";
import {
  getMenuStatus,
  setStorage,
  getStorage,
  setMenuRoute,
  setMenuStatus,
  removeStorage,
  getMenuRoute,
} from "@/utils/auth";
import usePermissionStore from "@/store/modules/permission";
import { getRoutersParam } from "@/api/menu";
import { computed } from "vue";
import { guideParams } from "@/api/menu.js";
import useUserStore from "@/store/modules/user";
const userStore = useUserStore();
//let statusSlide= ref(false)
//let routeData=sidebarSo.value.MenuRoute;
const settingsStore = useSettingsStore();
const theme = computed(() => settingsStore.theme);
const sidebar = computed(() => useAppStore().sidebar);
const device = computed(() => useAppStore().device);
const needTagsView = computed(() => settingsStore.tagsView);
const fixedHeader = computed(() => settingsStore.fixedHeader);
const classObj = computed(() => ({
  hideSidebar: !sidebar.value.opened,
  openSidebar: sidebar.value.opened,
  withoutAnimation: sidebar.value.withoutAnimation,
  mobile: device.value === "mobile",
}));
const { width, height } = useWindowSize();
const isShowEnd = ref(false);
const roleDatas = ref({});
const WIDTH = 992; // refer to Bootstrap's responsive design
watchEffect(() => {
  if (device.value === "mobile" && sidebar.value.opened) {
    useAppStore().closeSideBar({
      withoutAnimation: false,
    });
  }
  if (width.value - 1 < WIDTH) {
    useAppStore().toggleDevice("mobile");
    useAppStore().closeSideBar({
      withoutAnimation: true,
    });
  } else {
    useAppStore().toggleDevice("desktop");
  }
});
function firstFunClick(val) {
  roleDatas.value = val;
  console.log("99999999999999999999999", val);
}
const clickStatus = ref(false);
function handleClickOutside() {
  useAppStore().closeSideBar({
    withoutAnimation: false,
  });
}

const settingRef = ref(null);

function setLayout() {
  settingRef.value.openSetting();
}
function setDirver() {
  if (sidebar.value.opened) {
    useAppStore().closeSideBar({
      withoutAnimation: false,
    });
  }
  showTips();
}
function endguide() {
  isShowEnd.value = false;
}
function showTips() {
  setStorage("guiding", "1");
  const steps = [
    {
      element: "#hamburger-container", // 提示框出现的位置
      popover: {
        popoverClass: "driverjs-theme",
        title: "第一步 (1/11)",
        description: "点击导航可快速查找系统中所有的菜单。快来操作一下吧~",
        position: "left",
        onNextClick: async () => {
          await useAppStore().toggleSideBar();
          let timer = setTimeout(() => {
            driverObj.moveNext();
          }, 200);
          // 下一步的回调函数，可以自定义，若不写，则默认为下一步
        },
      },
    },
    {
      element: "#组织权限",
      popover: {
        title: "第二步 (2/11)",
        side: "left",
        description:
          "在组织权限模块可维护您单位的组织结构以及单位管理员等信息~",
        onNextClick: async () => {
          driverObj.moveNext();
        },
        // onPrevClick: async () => {
        //   driverObj.movePrev();
        // },
      },
    },
    {
      element: "#人员名册",
      popover: {
        title: "第三步 (3/11)",
        side: "right",
        description:
          "维护好组织权限后可在此模块维护您单位的人员数据、也可查看对应的人员档案及人员设置~",
        onNextClick: async () => {
          driverObj.moveNext();
          //   showLeader.value = false;
          //   console.log(showLeader.value);
        },
      },
    },
    {
      element: "#心理测评",
      popover: {
        title: "第四步 (4/11)",
        description:
          "在这里可对您单位所有的人员发起测评及查看测评任务/报告；预警数据的处理和心理工作的记录均在此模块中进行~",
        side: "right",
        onNextClick: async () => {
          driverObj.moveNext();
        },
      },
    },
    {
      element: "#资源管理",
      popover: {
        title: "第五步 (5/11)",
        description:
          "资源管理模块包含了学生/员工所有的心理科普以及心理训练等内容的配置~",
        side: "right",
        onNextClick: async () => {
          driverObj.moveNext();
        },
      },
    },
    {
      element: "#预约管理",
      popover: {
        title: "第六步 (6/11)",
        description:
          "心理咨询师和功能室预约都需要在这里提前配置呦，预约详情、排班、设置等操作均在此模块完成~",
        side: "right",
        onNextClick: async () => {
          driverObj.moveNext();
        },
      },
    },
    {
      element: "#数据统计",
      popover: {
        title: "第七步 (7/11)",
        description:
          "此模块包含大量的数据统计，包含人员、测评、预警、科普、预约等多个模块的数据统计及分析~",
        side: "right",
        onNextClick: async () => {
          driverObj.moveNext();
        },
      },
    },
    {
      element: "#物联数据",
      popover: {
        title: "第八步 (8/11)",
        description:
          "拓展区域内以物联设备为主，若您未采购设备可联系销售人员进行心理设备的采购，若已采购可进行配置设备的具体信息~",
        side: "right",
        onNextClick: async () => {
          await useAppStore().toggleSideBar();
          driverObj.moveNext();
        },
      },
    },
    {
      element: "#bigScreen",
      popover: {
        title: "第九步 (9/11)",
        description:
          "点击可展示本单位/下属单位的大屏数据，稍后可进行点击尝试一下~",
        side: "right",
        onNextClick: async () => {
          driverObj.moveNext();
        },
      },
    },
    {
      element: "#orgModel",
      popover: {
        title: "第十步 (10/11)",
        description: "点击单位名称可对单位信息以及全局的配置信息进行设置~",
        side: "right",
        onNextClick: async () => {
          driverObj.moveNext();
        },
      },
    },
    {
      element: "#avatar",
      popover: {
        title: "第十一步 (11/11)",
        description: "点击个人头像可进行个人账号信息进行设置~",
        side: "right",
        onNextClick: async () => {
          driverObj.moveNext();
        },
      },
    },
  ];
  const driverObj = new driver({
    prevBtnText: "上一步",
    nextBtnText: "下一步",
    doneBtnText: "我知道了",
    stageBackground: "#000",
    closeBtnText: "关闭",
    // showButtons: ["next", "previous", "close"], // 是否显示按钮
    showButtons: ["next", "close"], // 是否显示按钮
    showProgress: false, // 是否显示步骤进度
    steps: steps, // 步骤列表
    allowClose: false, // 是否点击蒙层进行关闭
    onPopoverRender: (popover, { config, state }) => {
      const firstButton = document.createElement("span");
      firstButton.classList.add("pass-btn");
      firstButton.innerText = "跳过";
      firstButton.style.cssText =
        "position: absolute;right: 10px;top: 10px;cursor: pointer;color: #000;font-size: 14px;";
      popover.footerButtons.appendChild(firstButton);
      firstButton.addEventListener("click", () => {
        isShowEnd.value = true;
        let data = {
          orgId: getStorage("orgId"),
          guideFlag: 1,
        };
        guideParams(data).then((res) => {
          if (res.code === 200) {
            driverObj.destroy();
          }
        });
        if (getStorage("guiding")) {
          removeStorage("guiding");
        }
      });
    },
    onDestroyStarted: () => {
      isShowEnd.value = true;
      let data = {
        orgId: getStorage("orgId"),
        guideFlag: 1,
      };
      guideParams(data).then((res) => {
        if (res.code === 200) {
          driverObj.destroy();
        }
      });
      if (getStorage("guiding")) {
        removeStorage("guiding");
      }
    },
  });

  driverObj.drive();
  clearTimeout(timer);
}
onUnmounted(() => {
  // 卸载driver.js
  //   driverObj.destroy();
});
</script>
<style lang="scss" scoped>
@import "@/assets/styles/mixin.scss";
@import "@/assets/styles/variables.module.scss";
.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;

  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}
.guide-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.5);
  .guide-content {
    position: relative;
    width: 1000px;
    height: 530px;
    position: absolute;
    left: 50%;
    top: 50%;

    transform: translate(-50%, -50%);
    .guide-img {
      width: 100%;
      height: 100%;
    }
    .guide-text-end {
      cursor: pointer;
      padding: 8px 30px;
      border-radius: 5px;
      color: #fff;
      background-color: #3f99ff;
      position: absolute;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
    }
  }
}
.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$base-sidebar-width});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px);
}

.sidebarHide .fixed-header {
  width: 100%;
}

.mobile .fixed-header {
  width: 100%;
}
</style>
