<template>
  <div class="navbar" :style="{ backgroundColor: sideTheme.sliderBg }">
    <div class="left-menu">
      <div class="orgModel" v-if="!adminStatus" :id="'orgModel'">
        <el-dropdown @command="handleCommandOrg" trigger="click">
          <span :style="{ color: sideTheme.bgColor }" style="font-size: 16px">
            {{ orgName }}
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <!-- <router-link to="/orginfo/orginfo"> -->
              <el-dropdown-item command="a">单位信息</el-dropdown-item>
              <!-- </router-link> -->
              <!-- <app-link to="/user/profile"> -->
              <el-dropdown-item command="b">切换账号</el-dropdown-item>
              <!-- </app-link> -->
              <!-- <app-link to="/user/profile"> -->
              <el-dropdown-item command="b">切换角色</el-dropdown-item>
              <!-- </app-link> -->
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
      <hamburger
        id="hamburger-container"
        :is-active="appStore.sidebar.opened"
        class="hamburger-container"
        @toggleClick="toggleSideBar"
      />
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
        v-if="open1"
        class="dataBigScreen"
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

      <template v-if="false">
        <!-- 	<el-tooltip content="消息" effect="dark" placement="bottom">
					<div @click="chatClick" style="
              padding: 0 30px;
              height: 100%;
              display: flex;
              align-items: center;
              position: relative;
            ">
						<el-icon :size="22">
							<Bell :style="{ color: sideTheme.textColor }" />
						</el-icon>
						<text class="unreadnum" v-if="unreadNum > 0" style="color: red">•</text>
					</div>
				</el-tooltip> -->
        <!-- <header-search id="header-search" class="right-menu-item" :style="{ color:sideTheme.textColor}" /> -->

        <!-- <el-tooltip content="源码地址" effect="dark" placement="bottom">
          <ruo-yi-git id="ruoyi-git" class="right-menu-item hover-effect" />
        </el-tooltip> -->

        <!-- <el-tooltip content="文档地址" effect="dark" placement="bottom">
          <ruo-yi-doc id="ruoyi-doc" class="right-menu-item hover-effect" />
        </el-tooltip> -->

        <!-- <screenfull id="screenfull" class="right-menu-item hover-effect" :style="{ color:sideTheme.textColor}"/> -->

        <!-- <el-tooltip content="布局大小" effect="dark" placement="bottom">
          <size-select id="size-select" class="right-menu-item hover-effect" />
        </el-tooltip> -->
      </template>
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

    <!-- <iframe
      style="width: 100%; height: 70vh"
      ref="iframeRef"
      :src="iframeUrl"
      v-show="false"
    ></iframe>
    <el-dialog
      v-model="chatVisible"
      title="聊天"
      width="60vw"
      draggable
      overflow
    >
      <iframe
        style="width: 100%; height: 70vh"
        ref="iframeRef"
        :src="iframeUrl"
      ></iframe>
     <div>
				 <chatHome style="height: 50vh;"></chatHome>
			 </div> 

		<template #footer>
			<div class="dialog-footer">
				<el-button @click="chatVisible = false">Cancel</el-button>
				<el-button type="primary" @click="chatVisible = false">
					Confirm
				</el-button>
			</div>
		</template>
		</el-dialog> -->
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
/* import chatHome from "@/views/system/chat/chatHome" */
import {
  getToken,
  getStorage,
  removeStorage,
  removeMenuRoute,
  removeMenuStatus,
} from "@/utils/auth.js";
import { number } from "echarts/core";
const { proxy } = getCurrentInstance();
console.log(proxy.$wsApi);
let wsUrl = "ws://192.168.10.157:8878/im";
let token = getToken();
/* proxy.$wsApi.connect(wsUrl,token);
		proxy.$wsApi.onConnect(() => {
		    // 连接打开
		    console.log("连接成功111111");
		});
		proxy.$wsApi.onMessage((cmd,msgInfo) => {
		    if (cmd == 2) {
		    	// 异地登录，强制下线
		    	console.log("您已在其他地方登陆，将被强制下线");
		    } else if (cmd == 3) {
		    	// 私聊消息
		    	console.log(cmd,msgInfo,"12322222");
		    } else if (cmd == 4) {
		    	// 群聊消息
		    	console.log(msgInfo);
		    }
		})
		proxy.$wsApi.onClose((e) => {
			if (e.code != 3000) {
				console.log("意外断开，进行重连");
				proxy.$wsApi.reconnect(wsUrl,token);
			}else{
					console.log("主动断开");
			}
		}); */
const iframeRef = ref();
const appStore = useAppStore();
const userStore = useUserStore();
const open1 = ref(false);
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
// 一直调用 生产环境会报错原因是链接的本地地址
// const iframeUrl=computed(()=>{
// 	return `http://192.168.10.156:8081/?param=${param.value}`
// })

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
  window.addEventListener("message", payEvent);
  console.log(userStore.userDetail.orgNature, orgNature, "orgNature");
  useUserStore()
    .getInfo()
    .then((res) => {
      let roleId = res.user.roleId;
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
});

function payEvent(e) {
  unreadNum.value = e.data;
  if (unreadNum.value > 99) {
    unreadNum.value = "99+";
  }
  if (e.data == 0) {
    unreadNum.value = "";
  }
}

function chatClick() {
  console.log(proxy.$modal);
  //proxy.$modal.openTab('title', 'homePage', true);
  chatVisible.value = true;
}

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

function junporg() {
  const roleData = {
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
    menuId: "B",
  };
  usePermissionStore().getRoutersParamFun(roleData);
  proxy.$router.push({
    path: "/user/profile",
  });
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
    path: "/user/profile",
  });
}

function logout() {
  ElMessageBox.confirm("确定注销并退出系统吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      userStore.logOut().then(() => {
        removeMenuRoute("menuRoute");
        removeMenuStatus("MenuStatus");
        removeStorage("menuId");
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
  if (isSameDay(userStore.userDetail.createTime)) {
    ElMessage({
      message: "新创建账号请次日查看大屏数据分析",
      type: "warning",
    });
  } else {
    const url = proxy.$router.resolve({
      path: "/BigScreen",
    });
    window.open(url.href, "_blank");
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
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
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
    padding-left: 20px;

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
  }
}
</style>
