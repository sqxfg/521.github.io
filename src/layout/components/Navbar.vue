<template>
  <div class="navbar" :style="{ backgroundColor: sideTheme.sliderBg }">
    <div class="left-menu">
      <hamburger
        id="hamburger-container"
        :is-active="appStore.sidebar.opened"
        class="hamburger-container"
        @toggleClick="toggleSideBar"
      />
      <div class="orgModel" v-if="!adminStatus" :id="'orgModel'">
        <span
          @click="toNav"
          :style="{ color: sideTheme.bgColor }"
          style="font-size: 16px; cursor: pointer"
        >
          {{ orgName }}
        </span>
        <!-- <el-dropdown @command="handleCommandOrg" trigger="click">
          <span :style="{ color: sideTheme.bgColor }" style="font-size: 16px">
            {{ orgName }}
          </span>
          <template #dropdown>
            <el-dropdown-menu>
        
              <el-dropdown-item command="a">单位信息</el-dropdown-item>
          
              <el-dropdown-item command="b">切换账号</el-dropdown-item>
           
              <el-dropdown-item command="b">切换角色</el-dropdown-item>
          
            </el-dropdown-menu>
          </template>
        </el-dropdown> -->
      </div>
      <!-- <breadcrumb
        id="breadcrumb-container"
        class="breadcrumb-container"
        v-if="!settingsStore.topNav"
      /> -->
      <top-nav
        id="topmenu-container"
        class="topmenu-container"
        v-if="settingsStore.topNav"
      />
    </div>
    <div class="right-menu">
      <div
        v-if="level == '1' && userStore.userDetail.orgNature != 5"
        class="dataBigScreen"
        :style="{ backgroundColor: sliderObj.bgIconColor }"
        @click="setBigScreen"
        :id="'bigScreen'"
      >
        <div class="icon">
          <el-icon :style="{ color: sliderObj.iconColor }">
            <Expand />
          </el-icon>
        </div>
        <div :style="{ color: sliderObj.iconColor }">大屏数据</div>
      </div>
      <div
        class="dataBigScreen"
        style="width: 35px; padding: 0"
        :style="{ backgroundColor: sliderObj.bgIconColor }"
        @click="OrgEquipmentMailbox"
        v-hasPermi="['system:OrgEquipmentMailbox:list']"
      >
        <div class="icon">
          <el-icon :style="{ color: sliderObj.iconColor }">
            <Message />
          </el-icon>
        </div>
        <!-- <div :style="{ color: sliderObj.iconColor }">心理信箱</div> -->
      </div>
      <div
        class="dataBigScreen"
        v-if="open1"
        style="width: 35px; padding: 0"
        :style="{ backgroundColor: sliderObj.bgIconColor }"
        @click="setDirver"
      >
        <div class="icon">
          <el-icon :style="{ color: sliderObj.iconColor }">
            <Opportunity />
          </el-icon>
        </div>
        <!-- <div :style="{ color: sliderObj.iconColor }">系统指引</div> -->
      </div>
      <div
        class="dataBigScreen"
        style="width: 35px; padding: 0"
        :style="{ backgroundColor: sliderObj.bgIconColor }"
        @click="noteMsg"
      >
        <div class="icon">
          <el-icon :style="{ color: sliderObj.iconColor }">
            <Bell />
          </el-icon>
          <div v-if="showMsgIcon" class="msgIcon"></div>
        </div>
      </div>
      <notMsg :showMsg="showMsg" @msg:show="changeShowMsg"></notMsg>
      <div class="avatar-container" :id="'avatar'">
        <el-dropdown
          @command="handleCommand"
          class="right-menu-item hover-effect"
          trigger="click"
        >
          <div class="avatar-wrapper">
            <img :src="userStore.avatar" class="user-avatar" />
            <el-icon
              ><caret-bottom :style="{ color: sideTheme.textColor }"
            /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <!-- <router-link to="/user/profile"> -->
              <!-- <app-link to="/user/profile"> -->
              <el-dropdown-item command="userCenter">个人中心</el-dropdown-item>
              <!-- </app-link> -->

              <!-- </router-link> -->
              <el-dropdown-item command="setLayout">
                <span>主题设置</span>
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <span>退出登录</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ElMessageBox, ElMessage } from "element-plus";
import Breadcrumb from "@/components/Breadcrumb";
import TopNav from "@/components/TopNav";
import Hamburger from "@/components/Hamburger";
import Screenfull from "@/components/Screenfull";
import SizeSelect from "@/components/SizeSelect";
import HeaderSearch from "@/components/HeaderSearch";
import RuoYiGit from "@/components/RuoYi/Git";
import RuoYiDoc from "@/components/RuoYi/Doc";
import useAppStore from "@/store/modules/app";
import useUserStore from "@/store/modules/user";
import useSettingsStore from "@/store/modules/settings";
import usePermissionStore from "@/store/modules/permission";
import AppLink from "./Sidebar/Link.vue";
import variables from "@/assets/styles/variables.module.scss";
import notMsg from "./notMsg";
import {
  getToken,
  getStorage,
  setStorage,
  removeStorage,
  removeMenuRoute,
  removeMenuStatus,
} from "@/utils/auth.js";
import { number } from "echarts/core";
import { set } from "nprogress";
const { proxy } = getCurrentInstance();

const appStore = useAppStore();
const userStore = useUserStore();
const open1 = ref(false);
const showMsgIcon = ref(false);

const settingsStore = useSettingsStore();
const sidebarSo = computed(() => appStore.sidebar);
let sliderObj = {
  sliderBg: "",
  textColor: "",
  bgColor: "",
  iconColor: "",
  bgIconColor: "#fff",
};
const unreadNum = ref("");
const param = computed(() => userStore.userDetail.userName);
const showMsg = ref(false);
const chatVisible = ref(false);
const orgName = computed(() => {
  if (getStorage("orgName")) {
    return getStorage("orgName");
  }
});
const level = computed(() => userStore.level);

const orgNature = computed(() => userStore.organInfo.orgNature);
const adminStatus = computed(() => userStore.adminStatus);
const sideTheme = computed(() => {
  switch (settingsStore.sideTheme) {
    case "theme-dark":
      sliderObj.sliderBg = variables.menuBackground;
      sliderObj.textColor = variables.menuColor;
      sliderObj.bgColor = "#FFFFFF";
      sliderObj.iconColor = "#323549";
      sliderObj.bgIconColor = "#fff";
      break;
    case "theme-light":
      sliderObj.sliderBg = variables.menuLightBackground;
      sliderObj.textColor = variables.menuLightColor;
      sliderObj.bgIconColor = "#3794FE";
      sliderObj.bgColor = "#409EFF";
      sliderObj.iconColor = "#fff";
      console.log(456);
      break;
    case "theme-green":
      sliderObj.sliderBg = variables.menuGreenBackground;
      sliderObj.textColor = variables.menuGreenColor;
      sliderObj.bgColor = "#fff";
      sliderObj.iconColor = "#0DAF60";
      sliderObj.bgIconColor = "#fff";
      console.log(789);
      break;
    case "theme-blue":
      sliderObj.sliderBg = variables.menuBlueBackground;
      sliderObj.textColor = variables.menuBlueColor;
      sliderObj.bgColor = "#fff";
      sliderObj.iconColor = "#409EFF";
      sliderObj.bgIconColor = "#fff";
      console.log(10);
  }
  return sliderObj;
});
onMounted(() => {
 
  let roleId = getStorage("roleId");
  if (
    roleId == "118" ||
    roleId == "102" ||
    roleId == "5e3b8094ce7b46239891828f34049a72" ||
    roleId == "b4576ce601564116bf91d67a0c6fe775"
  ) {
    open1.value = true;
  } else {
    open1.value = false;
  }
});
const checkOrginfo=()=>{
  let arr= usePermissionStore().addRoutes
  // 遍历数组
  for (let i = 0; i < arr.length; i++) {
    // 检查当前对象的name是否为"Orginfo"
    if (arr[i].name === "Orginfo") {
      // 如果有children属性且是数组
      if (Array.isArray(arr[i].children)) {
        // 遍历children数组
        for (let j = 0; j < arr[i].children.length; j++) {
          // 检查children中的对象的name是否为"Orginfo"
          if (arr[i].children[j].name === "Orginfo") {
            return false; // 找到符合条件的对象
          }
        }
      }
    }
  }
  return true; // 未找到符合条件的对象
}
function chatClick() {
  chatVisible.value = true;
}
// 通知

const changeShowMsg = (val) => {
  if (val.length > 0) {
    showMsgIcon.value = true;
  } else {
    showMsgIcon.value = false;
  }
};
const noteMsg = () => {
  showMsg.value = !showMsg.value;
};

function toggleSideBar() {
  appStore.toggleSideBar();
}

function handleCommandOrg(command) {
  switch (command) {
    case "a":
      jumpOrgInfo();
      break;
    case "b":
      jump();
      break;
  }
}

function toNav() {
  if(checkOrginfo()){
    proxy.$modal.msgError("当前管理员暂未配置【单位信息】模块的相关权限");
    return
  }
  if (getStorage("guiding")) {
  } else {
    if (sidebarSo.value.opened) {
      toggleSideBar();
    }
    // if()
    const roleData = {
      orgId: getStorage("orgId"),
      roleId: getStorage("roleId"),
      menuId: "e19d72a4a667436f99bcf850ed05714c",
    };
    if (getStorage("menuId") == "e19d72a4a667436f99bcf850ed05714c") {
      proxy.$router.push({
        path: "/orginfo/orginfo",
      });
      return false;
    }
    usePermissionStore().getRoutersParamFun(roleData);
    proxy.$router.push({
      path: "/orginfo/orginfo",
    });
  }

  function junporg() {
    const roleData = {
      orgId: getStorage("orgId"),
      roleId: getStorage("roleId"),
      menuId: "B",
    };
    usePermissionStore().getRoutersParamFun(roleData);
    proxy.$router.push({
      path: "/users/profile",
    });
  }
}

function jumpOrgInfo() {
  const roleData = {
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
    menuId: "e19d72a4a667436f99bcf850ed05714c",
  };
  if (getStorage("menuId") == "e19d72a4a667436f99bcf850ed05714c") {
    proxy.$router.push({
      path: "/orginfo/orginfo",
    });
    return false;
  }
  usePermissionStore().getRoutersParamFun(roleData);
  proxy.$router.push({
    path: "/orginfo/orginfo",
  });
}

function handleCommand(command) {
  switch (command) {
    case "userCenter":
      jump();
      break;
    case "setLayout":
      setLayout();
      break;
    case "logout":
      logout();
      break;
    default:
      break;
  }
}

function jump() {
  const roleData = {
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
    menuId: "A",
  };
  usePermissionStore().getRoutersParamFun(roleData);
  proxy.$router.push({
    path: "/users/profile",
  });
}

function logout() {
  ElMessageBox.confirm("确定退出系统吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      userStore.logOut().then(() => {
        removeMenuRoute("menuRoute");
        removeMenuStatus("MenuStatus");
        removeStorage("menuId");
        removeStorage("taskId");
        removeStorage("taskIds");
        removeStorage("persontaskIds");
        removeStorage("adtaskIds");
        removeStorage('unittaskIds');
        removeStorage("persontaskId");
        removeStorage("adtaskId");
        removeStorage('unittaskId');
        location.href = "/index";
      });
    })
    .catch(() => {});
}

const emits = defineEmits(["setLayout"]);

function setLayout() {
  emits("setLayout");
}
const OrgEquipmentMailbox = () => {
  const roleData = {
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
    menuId: "A",
  };
  usePermissionStore().getRoutersParamFun(roleData);
  proxy.$router.push("/orginfo/OrgEquipmentMailbox");
};
const setDirver = () => {
  ElMessageBox.confirm(
    "是否要进行新手指引，确认后系统将加载指引流程",
    "系统提示",
    {
      confirmButtonText: "开始引导",
      cancelButtonText: "取消",
      type: "warning",
    }
  )
    .then(() => {
      // 引导开启
      emits("setDirver");
    })
    .catch(() => {});
};
const setBigScreen = () => {
  console.log(isSameDay(userStore.userDetail.createTime));
  if (getStorage("guiding")) {
  } else {
    if (isSameDay(userStore.userDetail.createTime)) {
      ElMessage({
        message: "新创建账号请次日查看大屏数据分析",
        type: "warning",
      });
    } else   if (getStorage("perfectInfoFlag") == "0") {
      ElMessageBox.confirm(
          "当前单位有未完善的系统基础设置，请先在单位信息中进行完善!",
          "系统提示",
          {
            confirmButtonText: "前往完善",
            cancelButtonText: "取消",
          }
        )
          .then(() => {
            proxy.$router.push({
              path: "/orginfo/orginfo",
            });
          })
    }else{
      const url = proxy.$router.resolve({
        path: "/BigScreen",
      });
      window.open(url.href, "_blank");
    }
  }
};
const isSameDay = (currentDate) => {
  let time = new Date(currentDate);
  return (
    time.getFullYear() === new Date().getFullYear() &&
    time.getMonth() === new Date().getMonth() &&
    time.getDate() === new Date().getDate()
  );
};
</script>

<style lang="scss" scoped>
.msgIcon {
  width: 8px;
  height: 8px;
  background-color: red;
  border-radius: 50%;
  position: absolute;
  top: 16%;
  right: -10%;
}

.unreadnum {
  position: absolute;
  top: -10px;
  right: 28px;
  font-size: 20px;
}

.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  display: flex;
  justify-content: space-between;

  .hamburger-container {
    // line-height: 46px;
    // height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      //   background: rgba(0, 0, 0, 0.025);
    }
  }

  .breadcrumb-container {
    float: left;
  }

  .topmenu-container {
    position: absolute;
    left: 50px;
  }

  .errLog-container {
    display: inline-block;
    vertical-align: top;
  }

  .left-menu {
    display: flex;
    align-items: center;
    padding-left: 10px;

    .orgModel {
      display: flex;
    }
  }

  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;
    display: flex;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
          background: rgba(0, 0, 0, 0.025);
        }
      }
    }

    .avatar-container {
      margin-right: 40px;

      .avatar-wrapper {
        margin-top: 5px;
        position: relative;

        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }

        i {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}

.dataBigScreen {
  width: 120px;
  padding: 0 15px;
  height: 35px;
  background: #fff;
  border-radius: 20px;
  margin: 0 5px;
  text-align: center;
  margin-top: 7.5px;
  line-height: 35px;
  display: flex;
  justify-content: space-around;
  color: #333;
  cursor: pointer;

  .icon {
    margin-top: 3px;
    position: relative;
  }
}
</style>
