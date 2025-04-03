<template>
  <div class="drawer-div" style="position: relative; overflow: hidden">
    <el-drawer
      @close="handleClose"
      v-model="showLeader"
      style="position: absolute"
      direction="ltr"
      :wrapperClosable="false"
      :modal-append-to-body="false"
      :append-to-body="false"
      :visible.sync="visible"
      size="1050"
    >
      <div class="topSearch">
        <div class="topSearch_left" @click="goIndex">首页</div>
        <div class="topSearch_right" v-if="orgNature !== '5'">
          <el-input
            placeholder="菜单搜索"
            v-model="moduleValue"
            @input="inputModule"
            style="height: 100%"
            clearable
          >
          </el-input>
        </div>
      </div>
      <div class="manipulate" v-if="orgNature !== '5'">
        <div class="manipulate-lf"></div>
        <div class="manipulate-rg">
          <div
            v-for="(p, index) of moduleList"
            @click="toRouter(index)"
            class="manipulate-module"
            :id="p.title"
          >
            {{ p.title }}
          </div>
        </div>
      </div>
      <div class="area-title">基础功能区</div>
      <div
        :class="{ 'has-logo': showLogo }"
        style="background-color: #fff"
        class="leader-menu"
        v-if="basicsRouters.length > 0"
      >
        <el-scrollbar :class="sideTheme.class" wrap-class="scrollbar-wrapper">
          <div class="leader-menu-box">
            <template
              v-for="(route, index) in basicsRouters"
              :key="route.path + index"
            >
              <template v-if="!route.hidden">
                <div class="leader-list">
                  <div class="leader-list-lf">
                    <!-- 登陆单位没有附属单位菜单权限的判断 -->
                    <!-- <app-link
                      @click="firstFun(route)"
                      :to="
                        route.name == 'OrgAuthority' && route.children[0].hidden
                          ? route.children[1].pathTo
                          : route.path + route.redirect
                      "
                    >
                      <div v-if="route.meta" :id="[route.meta.title]">
                        {{ route.meta.title }}
                      </div>
                    </app-link> -->
                    <div style="cursor: pointer" @click="firstFun(route, '1')">
                      <div v-if="route.meta" :id="[route.meta.title]">
                        {{ route.meta.title }}
                      </div>
                    </div>
                  </div>

                  <div class="leader-list-rt">
                    <template v-for="(child, i) in route.children" :key="i">
                      <div class="leader-item-div" v-if="!child.hidden">
                        <template v-if="route.alwaysShow">
                          <app-link
                            v-if="child.meta && child.pathTo"
                            @click="firstnextFun(route, '1', child)"
                            :to="child.pathTo"
                          >
                            <!-- <a :href="child.pathTo" v-if="child.meta && child.pathTo" @click="firstFun(route)" target="_top"> -->
                            <div class="class111">
                              <!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> -->
                              <p>{{ child.meta.title }}</p>
                            </div>
                            <!-- </a> -->
                          </app-link>
                        </template>
                      </div>
                    </template>
                  </div>
                </div>
              </template>
            </template>
          </div>
        </el-scrollbar>
      </div>
      <div v-else class="logo-zanwu">
        <img class="logoimg" src="@/assets/logo/11.png" alt="" />
        <div>暂无数据~</div>
      </div>
      <div class="area-title">可拓展功能区</div>
      <div
        :class="{ 'has-logo': showLogo }"
        style="background-color: #fff"
        class="leader-menu"
        v-if="extendRouters.length > 0"
      >
        <el-scrollbar :class="sideTheme.class" wrap-class="scrollbar-wrapper">
          <div class="leader-menu-box">
            <template
              v-for="(route, index) in extendRouters"
              :key="route.path + index"
            >
              <template v-if="!route.hidden">
                <div class="leader-list">
                  <div class="leader-list-lf">
                    <!-- 登陆单位没有附属单位菜单权限的判断 -->
                    <!-- <app-link
                      @click="firstFun(route)"
                      :to="
                        route.name == 'OrgAuthority' && route.children[0].hidden
                          ? route.children[1].pathTo
                          : route.path + route.redirect
                      "
                    >
                      <div v-if="route.meta" :id="[route.meta.title]">
                        {{ route.meta.title }}
                      </div>
                    </app-link> -->
                    <div style="cursor: pointer" @click="firstFun(route, '2')">
                      <div v-if="route.meta" :id="[route.meta.title]">
                        {{ route.meta.title }}
                      </div>
                    </div>
                  </div>

                  <div class="leader-list-rt">
                    <template v-for="(child, i) in route.children" :key="i">
                      <div class="leader-item-div" v-if="!child.hidden">
                        <template v-if="route.alwaysShow">
                          <!-- <app-link
                            v-if="child.meta && child.pathTo"
                            @click="firstnextFun(route)"
                            :to="child.pathTo"
                          >
                            <div class="class111">
                              <p>{{ child.meta.title }}</p>
                            </div>
                          </app-link> -->
                          <div
                            style="cursor: pointer"
                            v-if="child.meta && child.pathTo"
                            @click="firstnextFun(child, '2')"
                          >
                            <div>
                              {{ child.meta.title }}
                            </div>
                          </div>
                        </template>
                      </div>
                    </template>
                  </div>
                </div>
              </template>
            </template>
          </div>
        </el-scrollbar>
      </div>
      <div v-else class="logo-zanwu">
        <img class="logoimg" src="@/assets/logo/11.png" alt="" />
        <div>暂无数据~</div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import Logo from "./Logo";
import { isExternal } from "@/utils/validate";
import { getNormalPath } from "@/utils/ruoyi";
//import SidebarItem from './SidebarItem'
import variables from "@/assets/styles/variables.module.scss";
import useAppStore from "@/store/modules/app";
import useSettingsStore from "@/store/modules/settings";
import usePermissionStore from "@/store/modules/permission";
import { getRoutersParam } from "@/api/menu";

import {
  setStorage,
  getStorage,
  getMenuStatus,
  removeStorage,
} from "@/utils/auth";
import AppLink from "./Link";
import { ref } from "vue";
let sliderObj = {
  sliderBg: "",
  textColor: "",
  class: "",
};
const { proxy } = getCurrentInstance();
const visible = ref(false);
//let showLeader=ref(true);
const sidebar = computed(() => useAppStore().sidebar);
const route = useRoute();
const appStore = useAppStore();
const settingsStore = useSettingsStore();
const permissionStore = usePermissionStore();
//基础功能区
const basicsRouters = ref([]);
// 可拓展功能区
const extendRouters = ref([]);
// const sidebarRouters = computed(() => permissionStore.sidebarRouters);
// 可在前端筛选
const oldSidebarRouters = computed(() => permissionStore.sidebarRouters);
const sidebarRouters = ref("");
sidebarRouters.value = oldSidebarRouters.value;
sidebarRouters.value.forEach((item) => {
  if (item.type == "1") {
    basicsRouters.value.push(item);
  } else if (item.type == "2") {
    extendRouters.value.push(item);
  }
});
console.log(extendRouters.value, basicsRouters.value);
const showLogo = computed(() => settingsStore.sidebarLogo);
const sidebarSo = computed(() => appStore.sidebar);
const emit = defineEmits();
const showLeader = computed(() => {
  const barStatus = sidebarSo.value.opened;
  return barStatus;
});

const moduleList = ref([]);
const orgNature = getStorage("orgNature");

moduleList.value = [
  {
    title: "创建测评",
    router: "testTask/orgTesttask",
    menuId: "47af1701f58d442bbf8db1ba1eb1fdd6",
  },
  {
    title: "预警处理",
    router: "testTask/orgWarning",
    menuId: "47af1701f58d442bbf8db1ba1eb1fdd6",
  },
  {
    title: "添加人员",
    router: "visitor/orgVisitor",
    menuId: "e79f0415148d4698841d3be4ed37a037",
  },
  {
    title: "添加组织",
    router: "orgAuthority/structure",
    menuId: "e1b4f171ec8648ad827a23777d36d094",
  },

  {
    title: "预约咨询",
    router: "reservation/counselor",
    src: "../assets/images/bgImage/indexIocn5.png",
  },
];
let menuArr = [];
const sideTheme = computed(() => {
  switch (settingsStore.sideTheme) {
    case "theme-dark":
      sliderObj.sliderBg = variables.menuBackground;
      sliderObj.textColor = variables.menuColor;
      sliderObj.class = "theme-dark";
      break;
    case "theme-light":
      sliderObj.sliderBg = variables.menuLightBackground;
      sliderObj.textColor = variables.menuLightColor;
      sliderObj.class = "theme-light";
      break;
    case "theme-green":
      sliderObj.sliderBg = variables.menuGreenBackground;
      sliderObj.textColor = variables.menuGreenColor;
      sliderObj.class = "theme-green";
      break;
    case "theme-blue":
      sliderObj.sliderBg = variables.menuBlueBackground;
      sliderObj.textColor = variables.menuBlueColor;
      sliderObj.class = "theme-blue";
  }
  return sliderObj;
});
const theme = computed(() => settingsStore.theme);
const isCollapse = computed(() => !appStore.sidebar.opened);

const moduleValue = ref("");
function inputModule(e) {
  console.log("e", e);
  basicsRouters.value = [];
  extendRouters.value = [];
  oldSidebarRouters.value.forEach((item) => {
    if (item.type == "1") {
      if (item.meta && item.meta.title.indexOf(e) > -1) {
        basicsRouters.value.push(item);
      }
    } else if (item.type == "2") {
      if (item.meta && item.meta.title.indexOf(e) > -1) {
        extendRouters.value.push(item);
      }
    }
  });
}
const activeMenu = computed(() => {
  const { meta, path } = route;
  // if set path, the sidebar will highlight the path you set
  if (meta.activeMenu) {
    return meta.activeMenu;
  }
  return path;
});
const onlyOneChild = ref({});

function goIndex() {
  proxy.$router.push({
    path: "/index",
    query: { displayflag: 1 },
  });
  handleClose();
}

function toRouter(index) {
  //   if (index == "4") {
  //     proxy.$modal.msgWarning("暂未上线，敬请期待！");
  //     return false;
  //   }
  let url = moduleList.value[index].router;
  let menuId = moduleList.value[index].menuId;
  let routers = usePermissionStore().routes;
  let found = routers.find((item) => item.menuId === menuId);
  if (found) {
    let data = {
      orgId: getStorage("orgId"),
      roleId: getStorage("roleId"),
      menuId: menuId,
    };
    proxy.$router.push({
      path: "/index",
    });
    setTimeout((res) => {
      proxy.$router.push({
        path: url,
      });
      if (menuId == getStorage("menuId")) {
        return false;
      }
      usePermissionStore().getRoutersParamFun(data);
    }, 10);
  } else {
    proxy.$modal.msgWarning("您暂未开通此权限！");
    return false;
  }
  handleClose();
}

function hasOneShowingChild(children = [], parent) {
  if (!children) {
    children = [];
  }
  const showingChildren = children.filter((item) => {
    //弹出导航只显示到二级  的改动开始
    if (sidebarSo.value.opened) {
      if (item.children && item.children.length) {
        item.children.forEach((cld, index) => {
          cld.hidden = true;
        });
      }
    } else {
      if (item.children && item.children.length) {
        item.children.forEach((cld, index) => {
          cld.hidden = false;
        });
      }
    }
    //弹出导航只显示到二级  的改动结束
    if (item.hidden) {
      return false;
    } else {
      // Temp set(will be used if only has one showing child)
      onlyOneChild.value = item;
      return true;
    }
  });
  // When there is only one child router, the child router is displayed by default
  if (showingChildren.length === 1) {
    return true;
  }

  // Show parent if there are no child router to display
  if (showingChildren.length === 0) {
    onlyOneChild.value = {
      ...parent,
      path: "",
      noShowingChildren: true,
    };
    return true;
  }

  return false;
}

function resolvePath(basePath, routePath, routeQuery, redirect) {
  if (isExternal(routePath)) {
    return routePath;
  }
  if (isExternal(basePath)) {
    return basePath;
  }
  if (routeQuery) {
    let query = JSON.parse(routeQuery);
    return {
      path: getNormalPath(basePath + "/" + routePath),
      query: query,
    };
  }
  if (redirect) {
    return getNormalPath(basePath + "/" + redirect);
  } else {
    return getNormalPath(basePath + "/" + routePath);
  }
  //  return getNormalPath(props.basePath + '/' + routePath)
}

function hasTitle(title) {
  if (title.length > 5) {
    return title;
  } else {
    return "";
  }
}
const menu = ref(null);

function CloseEvent(key, keyPath) {
  menu.value.open(keyPath);
  if (appStore.sidebar.opened) {
    appStore.sidebar.opened = !appStore.sidebar.opened;
  }
}

function handleSelect(key, keyPath) {
  console.log(key, keyPath);
  //menuArr=keyPath
}
const roleData = ref({});
function firstnextFun(e, index, child) {
  if (index == 1) {
    roleData.value = {
      orgId: getStorage("orgId"),
      roleId: getStorage("roleId"),
      menuId: e.menuId,
    };
    if (e.menuId == getStorage("menuId")) {
      if (appStore.sidebar.opened) {
        appStore.sidebar.opened = !appStore.sidebar.opened;
      }
      return false;
    }
    if (e.name == "homePage") {
      roleData.value.menuId = "SY";
      removeStorage("menuId");
    }
    console.log("??zouma 2");
    usePermissionStore().getRoutersParamFun(roleData.value);
    emit("firstFunClick", roleData.value);

    if (appStore.sidebar.opened) {
      appStore.sidebar.opened = !appStore.sidebar.opened;
    }
  } else {
    let name = e.meta.title;
    proxy.$modal.msgWarning("您当前企业还未购买 " + name + "设备");
  }
}
function firstFun(e, index) {
  if (getStorage("guiding") || index == 2) {
  } else {
    if (e.name == "OrgAuthority" && e.children[0].hidden) {
      proxy.$router.push({
        path: e.children[1].pathTo,
      });
    } else {
      proxy.$router.push({
        path: e.path + e.redirect,
      });
    }
    roleData.value = {
      orgId: getStorage("orgId"),
      roleId: getStorage("roleId"),
      menuId: e.menuId,
    };
    if (e.menuId == getStorage("menuId")) {
      if (appStore.sidebar.opened) {
        appStore.sidebar.opened = !appStore.sidebar.opened;
      }
      return false;
    }
    if (e.name == "homePage") {
      roleData.value.menuId = "SY";
      removeStorage("menuId");
    }
    console.log("??zouma 2");
    usePermissionStore().getRoutersParamFun(roleData.value);
    emit("firstFunClick", roleData.value);

    if (appStore.sidebar.opened) {
      appStore.sidebar.opened = !appStore.sidebar.opened;
    }
  }
}

function openMenu(index) {
  console.log(typeof index, "sdsdsds   openMenu");
  menuArr = index.split(",");
  console.log(menuArr, "menuArr");
}

function handleClose() {
  if (appStore.sidebar.opened) {
    appStore.sidebar.opened = !appStore.sidebar.opened;
  }
}
</script>
<style>
.drawer-div .el-overlay {
  top: 50px !important;
}
</style>
<style lang="scss">
.el-drawer__body {
  padding-top: 0 !important;
  //   overflow-y: hidden !important;
}

.topSearch {
  display: flex;
  align-items: center;

  .topSearch_left {
    width: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #3794fe;
    padding: 10px 0;
    color: #fff;
    border-radius: 5px;
    cursor: pointer;
  }

  .topSearch_right {
    width: calc(100% - 130px);
    height: 42px;
    margin-left: 10px;
  }
}

.manipulate {
  display: flex;
  margin-top: 10px;
  .manipulate-lf {
    width: 120px;
    text-align: center;
    color: #3794fe;
    padding: 8px 14px;
  }

  .manipulate-rg {
    width: calc(100% - 130px);
    padding: 0 20px;
    display: flex;
    margin-left: 10px;
    justify-content: space-between;

    .manipulate-module {
      //   background: rgba(55, 148, 254, 0.6);
      color: #3794fe;
      padding: 8px 14px;
      width: 100px;
      text-align: center;
      border-radius: 8px;
      cursor: pointer;
    }
  }
}
.area-title {
  width: 100%;
  height: 45px;
  margin-top: 15px;
  line-height: 45px;
  padding: 0 20px;
  color: #333;
  font-weight: 500;
  background-color: #f3f3f3;
}

.leader-menu-box {
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  justify-content: space-between;

  .leader-list {
    width: calc(50% - 7.5px);
    display: flex;
    margin-top: 15px;
    min-height: 90px;
    //height: 110px;
    justify-content: space-between;

    .leader-list-lf {
      width: 120px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #d8eaff;
    }

    .leader-list-rt {
      width: calc(100% - 120px);
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: center;
      padding: 0 8px;
      background-color: #ecf4ff;
      margin-left: 10px;

      .leader-item-div {
        box-sizing: border-box;
        padding: 5px;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 35px;
      }

      .leader-item-div:hover {
        color: #3794fe;
      }
      //   .leader-item-div:hover::after {
      //     content: "";
      //     cursor: pointer;
      //     position: absolute;
      //     width: 6px;
      //     height: 6px;
      //     border-color: #3794fe;
      //     border-style: solid;
      //     border-width: 1px 1px 0 0;
      //     right: 0;
      //     bottom: 0;
      //     z-index: 999;
      //     position: relative;
      //     transform: rotate(45deg);
      //   }
    }
  }
}
.logo-zanwu {
  width: 100%;
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .logoimg {
    width: 200px;
    height: 180px;
  }
}
</style>
