<template>
  <div class="drawer-div" style="position: relative; overflow: hidden">
    <el-drawer v-model="showLeader" :append-to-body="false"
               :modal-append-to-body="false"
               :visible.sync="visible"
               :show-close="false"
                :wrapperClosable="false" direction="ltr" size="1920"
               style="position: absolute;background: linear-gradient( 180deg, #5DA9FF 0%, #F2F3F7 100%);">
      <template #header="{ close }">
        <div class="topSearch">
          <div class="topSearch_left" @click="goIndex"><img src="@/assets/indexImg/home.png"
                                                            style="width: 22px;height: 22px;margin-right: 10px">首页
          </div>
          <div v-if="orgNature !== '5'" class="topSearch_right">
            <el-input v-model="moduleValue" placeholder="请输入想要搜索的功能" style="height: 100%;border-radius: 14px;overflow: hidden"
            >
            </el-input>
          </div>
          <div class="input-search" @click="inputModule">
            <img src="@/assets/indexImg/search.png" style="width: 20px;height: 20px">搜索
          </div>
          <div @click="closeShowLeader">
            <img class="back-img1" src="@/assets/indexImg/back.png"  @click="close">
          </div>

        </div>
      </template>
      <div v-if="orgNature !== '5'" class="manipulate">
        <!--				<div class="manipulate-lf"></div>-->
        <div class="manipulate-rg">
          <div v-for="(p, index) of moduleList" :id="p.title" class="manipulate-module"
               @click="toRouter(index)">
            <app-link :to="p.router" >{{ p.title }}</app-link>
          </div>
        </div>
      </div>
      <!--			<div class="area-title">基础功能区</div>-->
      <div v-if="basicsRouters.length > 0" :class="{ 'has-logo': showLogo }" class="leader-menu"
           style="">
        <div :class="sideTheme.class" style="background-color: rgba(255,255,255,0)" wrap-class="scrollbar-wrapper">
          <div class="leader-menu-box">
            <template v-for="(route, index) in basicsRouters" :key="route.path + index">
              <template v-if="!route.hidden">
                <div class="leader-list">
                  <!--									<div class="leader-list-lf">-->
                  <!--										&lt;!&ndash; 登陆单位没有附属单位菜单权限的判断 &ndash;&gt;-->
                  <!--										&lt;!&ndash; <app-link-->
                  <!--                      @click="firstFun(route)"-->
                  <!--                      :to="-->
                  <!--                        route.name == 'OrgAuthority' && route.children[0].hidden-->
                  <!--                          ? route.children[1].pathTo-->
                  <!--                          : route.path + route.redirect-->
                  <!--                      "-->
                  <!--                    >-->
                  <!--                      <div v-if="route.meta" :id="[route.meta.title]">-->
                  <!--                        {{ route.meta.title }}-->
                  <!--                      </div>-->
                  <!--                    </app-link> &ndash;&gt;-->
                  <!--										<div style="cursor: pointer" @click="firstFun(route, '1')">-->
                  <!--											<div v-if="route.meta" :id="[route.meta.title]">-->
                  <!--												{{ route.meta.title }}-->
                  <!--											</div>-->
                  <!--										</div>-->
                  <!--									</div>-->

                  <div class="leader-list-rt">
                    <div style="cursor: pointer;width: 90%;height: 50px;margin: 14px 14px 0px 14px;"
                         @click="firstFun(route, '1')">
                      <div v-if="route.meta" :id="[route.meta.title]" style="display:flex;align-items: center;">
                        <img :src="route.meta.icon" style="width: 40px;height: 40px" v-if="getStorage('userName') != 'admin'">
                        <p style="font-size: 20px;margin-left: 10px">{{ route.meta.title }}</p>
                        <p style="margin-left: 10px;margin-top: 5px"><img src="@/assets/images/you.png" style="width: 9px;height: 17px"></p>
                      </div>
                    </div>
                    <div class="leader-list-rt2" v-if="route.meta.title != '物联数据'">
                      <template v-for="(child, i) in route.children" :key="i">
                        <div v-if="!child.hidden && child.meta.title.length < 5" class="leader-item-div"
                             style="width: 88px">
                          <template v-if="route.alwaysShow">
                            <app-link v-if="child.meta && child.pathTo"
                                      :to="child.pathTo" @click="firstnextFun(route, '1', child)">
                              <!-- <a :href="child.pathTo" v-if="child.meta && child.pathTo" @click="firstFun(route)" target="_top"> -->
                              <div class="class111">
                                <!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> -->
                                <p>{{ child.meta.title }}</p>
                              </div>
                              <!-- </a> -->
                            </app-link>
                          </template>
                        </div>
                        <div v-if="!child.hidden && child.meta.title.length == 5" class="leader-item-div"
                             style="width: 100px">
                          <template v-if="route.alwaysShow">
                            <app-link v-if="child.meta && child.pathTo"
                                      :to="child.pathTo" @click="firstnextFun(route, '1', child)">
                              <!-- <a :href="child.pathTo" v-if="child.meta && child.pathTo" @click="firstFun(route)" target="_top"> -->
                              <div class="class111">
                                <!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> -->
                                <p>{{ child.meta.title }}</p>
                              </div>
                              <!-- </a> -->
                            </app-link>
                          </template>
                        </div>
                        <div v-if="!child.hidden &&  5 < child.meta.title.length &&  child.meta.title.length < 8"
                             class="leader-item-div"
                             style="width: 130px">
                          <template v-if="route.alwaysShow">
                            <app-link v-if="child.meta && child.pathTo"
                                      :to="child.pathTo" @click="firstnextFun(route, '1', child)">
                              <!-- <a :href="child.pathTo" v-if="child.meta && child.pathTo" @click="firstFun(route)" target="_top"> -->
                              <div class="class111">
                                <!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> -->
                                <p>{{ child.meta.title }}</p>
                              </div>
                              <!-- </a> -->
                            </app-link>
                          </template>
                        </div>
                        <div v-if="!child.hidden &&  8 <= child.meta.title.length " class="leader-item-div">
                          <template v-if="route.alwaysShow">
                            <app-link v-if="child.meta && child.pathTo"
                                      :to="child.pathTo" @click="firstnextFun(route, '1', child)">
                              <!-- <a :href="child.pathTo" v-if="child.meta && child.pathTo" @click="firstFun(route)" target="_top"> -->
                              <div class="class111">
                                <!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> -->
                                <p>{{ child.meta.title }}</p>
                              </div>
                              <!-- </a> -->
                            </app-link>
                          </template>
                        </div>
                        <div  class="leader-item-div" v-if="i == route.children.length-1 && route.meta.title == '物联数据'" style="cursor: pointer;color: #666666">
                          .....
                        </div>
                      </template>
                    </div>
                    <div class="leader-list-rt2" v-if="route.meta.title == '物联数据'">
                      <template v-for="(child, i) in route.children" :key="i">
                        <div v-if="(!child.hidden &&  5 < child.meta.title.length &&  child.meta.title.length < 8) && i<5"
                             class="leader-item-div"
                             style="width: 130px">
                          <template v-if="route.alwaysShow">
                            <app-link v-if="child.meta && child.pathTo"
                                      :to="child.pathTo" @click="firstnextFun(route, '1', child)">
                              <!-- <a :href="child.pathTo" v-if="child.meta && child.pathTo" @click="firstFun(route)" target="_top"> -->
                              <div class="class111">
                                <!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> -->
                                <p>{{ child.meta.title }}</p>
                              </div>
                              <!-- </a> -->
                            </app-link>
                          </template>
                        </div>
                        <div v-if="(!child.hidden &&  8 <= child.meta.title.length)  && i<5" class="leader-item-div">
                          <template v-if="route.alwaysShow">
                            <app-link v-if="child.meta && child.pathTo"
                                      :to="child.pathTo" @click="firstnextFun(route, '1', child)">
                              <!-- <a :href="child.pathTo" v-if="child.meta && child.pathTo" @click="firstFun(route)" target="_top"> -->
                              <div class="class111">
                                <!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> -->
                                <p>{{ child.meta.title }}</p>
                              </div>
                              <!-- </a> -->
                            </app-link>
                          </template>
                        </div>
                        <div  class="leader-item-div" v-if="i == route.children.length-1 && route.meta.title == '物联数据'" style="cursor: pointer;color: #666666" @click="firstFun(route, '1')">
                          .....
                        </div>
                      </template>
                    </div>
                  </div>
                </div>
              </template>
            </template>
          </div>
        </div>
      </div>
      <div v-else class="logo-zanwu">
        <img alt="" class="logoimg" src="@/assets/logo/11.png"/>
        <div>暂无数据~</div>
      </div>
      <!--			<div class="area-title">可拓展功能区</div>-->
      <!--			<div :class="{ 'has-logo': showLogo }" style="" class="leader-menu"-->
      <!--				v-if="extendRouters.length > 0">-->
      <!--				<el-scrollbar :class="sideTheme.class" wrap-class="scrollbar-wrapper">-->
      <!--					<div class="leader-menu-box">-->
      <!--						<template v-for="(route, index) in extendRouters" :key="route.path + index">-->
      <!--							<template v-if="!route.hidden">-->
      <!--								<div class="leader-list">-->
      <!--&lt;!&ndash;									<div class="leader-list-lf">&ndash;&gt;-->
      <!--&lt;!&ndash;										&lt;!&ndash; 登陆单位没有附属单位菜单权限的判断 &ndash;&gt;&ndash;&gt;-->
      <!--&lt;!&ndash;										&lt;!&ndash; <app-link&ndash;&gt;-->
      <!--&lt;!&ndash;                      @click="firstFun(route)"&ndash;&gt;-->
      <!--&lt;!&ndash;                      :to="&ndash;&gt;-->
      <!--&lt;!&ndash;                        route.name == 'OrgAuthority' && route.children[0].hidden&ndash;&gt;-->
      <!--&lt;!&ndash;                          ? route.children[1].pathTo&ndash;&gt;-->
      <!--&lt;!&ndash;                          : route.path + route.redirect&ndash;&gt;-->
      <!--&lt;!&ndash;                      "&ndash;&gt;-->
      <!--&lt;!&ndash;                    >&ndash;&gt;-->
      <!--&lt;!&ndash;                      <div v-if="route.meta" :id="[route.meta.title]">&ndash;&gt;-->
      <!--&lt;!&ndash;                        {{ route.meta.title }}&ndash;&gt;-->
      <!--&lt;!&ndash;                      </div>&ndash;&gt;-->
      <!--&lt;!&ndash;                    </app-link> &ndash;&gt;&ndash;&gt;-->
      <!--&lt;!&ndash;										<div style="cursor: pointer" @click="firstFun(route, '2')">&ndash;&gt;-->
      <!--&lt;!&ndash;											<div v-if="route.meta" :id="[route.meta.title]">&ndash;&gt;-->
      <!--&lt;!&ndash;												{{ route.meta.title }}&ndash;&gt;-->
      <!--&lt;!&ndash;											</div>&ndash;&gt;-->
      <!--&lt;!&ndash;										</div>&ndash;&gt;-->
      <!--&lt;!&ndash;									</div>&ndash;&gt;-->

      <!--									<div class="leader-list-rt">-->
      <!--										<template v-for="(child, i) in route.children" :key="i">-->
      <!--											<div class="leader-item-div" v-if="!child.hidden">-->
      <!--												<template v-if="route.alwaysShow">-->
      <!--													&lt;!&ndash; <app-link-->
      <!--                            v-if="child.meta && child.pathTo"-->
      <!--                            @click="firstnextFun(route)"-->
      <!--                            :to="child.pathTo"-->
      <!--                          >-->
      <!--                            <div class="class111">-->
      <!--                              <p>{{ child.meta.title }}</p>-->
      <!--                            </div>-->
      <!--                          </app-link> &ndash;&gt;-->
      <!--													<div style="cursor: pointer" v-if="child.meta && child.pathTo"-->
      <!--														@click="firstnextFun(child, '2')">-->
      <!--														<div>-->
      <!--															{{ child.meta.title }}-->
      <!--														</div>-->
      <!--													</div>-->
      <!--												</template>-->
      <!--											</div>-->
      <!--										</template>-->
      <!--									</div>-->
      <!--								</div>-->
      <!--							</template>-->
      <!--						</template>-->
      <!--					</div>-->
      <!--				</el-scrollbar>-->
      <!--			</div>-->
      <!--			<div v-else class="logo-zanwu">-->
      <!--				<img class="logoimg" src="@/assets/logo/11.png" alt="" />-->
      <!--				<div>暂无数据~</div>-->
      <!--			</div>-->
    </el-drawer>
  </div>
</template>

<script setup>
import Logo from "./Logo";
import {
  isExternal
} from "@/utils/validate";
import {
  getNormalPath
} from "@/utils/ruoyi";
//import SidebarItem from './SidebarItem'
import variables from "@/assets/styles/variables.module.scss";
import useAppStore from "@/store/modules/app";
import useSettingsStore from "@/store/modules/settings";
import usePermissionStore from "@/store/modules/permission";
import {
  getRoutersParam
} from "@/api/menu";

import {
  setStorage,
  getStorage,
  getMenuStatus,
  removeStorage,
} from "@/utils/auth";
import AppLink from "./Link";
import {
  ref
} from "vue";
import icon1 from "@/assets/indexImg/navigation/1.png"
import icon2 from "@/assets/indexImg/navigation/2.png"
import icon3 from "@/assets/indexImg/navigation/3.png"
import icon4 from "@/assets/indexImg/navigation/4.png"
import icon5 from "@/assets/indexImg/navigation/5.png"
import icon6 from "@/assets/indexImg/navigation/6.png"
import icon7 from "@/assets/indexImg/navigation/7.png"
import icon8 from "@/assets/indexImg/navigation/8.png"
import icon9 from "@/assets/indexImg/navigation/9.png"
import icon10 from "@/assets/indexImg/navigation/10.png"
import icon11 from "@/assets/indexImg/navigation/11.png"
import icon12 from "@/assets/indexImg/navigation/12.png"
import icon13 from "@/assets/indexImg/navigation/13.png"
import icon14 from "@/assets/indexImg/navigation/14.png"
import icon15 from "@/assets/indexImg/navigation/15.png"

let sliderObj = {
  sliderBg: "",
  textColor: "",
  class: "",
};
const {
  proxy
} = getCurrentInstance();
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
    console.log(item)
    switch (item.meta.title) {
      case "组织权限":
        item.meta.icon = icon1;
        break;
      case "人员管理":
        item.meta.icon = icon2;
        break;
      case "测评中心":
        item.meta.icon = icon3;
        break;
      case "预约管理":
        item.meta.icon = icon4;
        break;
      case "危机干预":
        item.meta.icon = icon5;
        break;
      case "心理工作":
        item.meta.icon = icon6;
        break;
      case "资源管理":
        item.meta.icon = icon7;
        break;
      case "量表管理":
        item.meta.icon = icon15;
        break;
      case "数据统计":
        item.meta.icon = icon8;
        break;
      case "AI监控中心":
        item.meta.icon = icon9;
        break;
      case "AI问答数据":
        item.meta.icon = icon9;
        break;
      case "活动中心":
        item.meta.icon = icon10;
        break;
      case "单位配置":
        item.meta.icon = icon11;
        break;
      case "单位信息":
        item.meta.icon = icon11;
        break;
      case "智能手表":
        item.meta.icon = icon12;
        break;
      case "通话中心":
        item.meta.icon = icon13;
        break;
      case "通话管理":
        item.meta.icon = icon13;
        break;
      case "物联数据":
        item.meta.icon = icon14;
        break;
        default:
          break;
    }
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

moduleList.value = [{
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
    title: "谈心谈话",
    router: "/PsychologicalWork/communicatePerson",
    menuId: "60014186da974c4089e1ba2c7d865e89",
  },
  {
    title: "人员档案",
    router: "visitor/personArchives",
    menuId: "e79f0415148d4698841d3be4ed37a037",
  },

  {
    title: "预约咨询",
    router: "reservation/counselor",
    menuId: "dac7c597da9d4b809028b5625d2d7833",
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
  console.log("moduleValue", moduleValue.value);
  basicsRouters.value = [];
  extendRouters.value = [];
  oldSidebarRouters.value.forEach((item) => {
    if (item.type == "1") {
      if (item.meta && item.meta.title.indexOf(moduleValue.value) > -1) {
        basicsRouters.value.push(item);
      }
    } else if (item.type == "2") {
      if (item.meta && item.meta.title.indexOf(moduleValue.value) > -1) {
        extendRouters.value.push(item);
      }
    }
  });
}
const closeShowLeader = () =>{
  console.log(showLeader.value)
  setTimeout(()=>{
    appStore.toggleSideBar();
  },1000)

}

const activeMenu = computed(() => {
  const {
    meta,
    path
  } = route;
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
    query: {
      displayflag: 1
    },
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
  console.log(routers, 6666)
  console.log(menuId)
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

function back() {
  appStore.sidebar.opened = !appStore.sidebar.opened;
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
<style >
.drawer-div .el-overlay {
  top: 50px !important;
  background: linear-gradient(180deg, #5DA9FF 0%, #F2F3F7 100%);
}
</style>
<style lang="scss" >
.el-drawer__body {
  padding-top: 0 !important;
  margin-top: 0px;
  //   overflow-y: hidden !important;
}

.topSearch {
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: center;
  padding-top: 10px;
  position: relative;

  .topSearch_left {
    width: 166px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #FFFFFF;
    color: #3794FE;
    padding: 10px 0;
    //color: #fff;
    border-radius: 14px;
    cursor: pointer;
  }

  .topSearch_right {
    width: 875px;
    height: 50px;
    margin-left: 19px;
    border-radius: 14px;
  }
}

.manipulate {
  display: flex;
  justify-content: center;
  align-items: center;

  .manipulate-lf {
    width: 120px;
    text-align: center;
    color: #3794fe;
    padding: 8px 14px;
  }

  .manipulate-rg {
    width: 1060px;
    display: flex;
    justify-content: space-between;

    .manipulate-module {
      //   background: rgba(55, 148, 254, 0.6);
      color: #3794FE;
      padding: 8px 14px;
      width: 152px;
      height: 50px;
      background-color: white;
      text-align: center;
      border-radius: 14px;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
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
  justify-content: start;
  padding: 10px 10px 10px 33px;

  .leader-list {
    width: 345px;
    height: 206px;
    display: flex;
    margin-top: 25px;
    margin-right: 20px;
    justify-content: space-between;
    overflow: hidden;

    .leader-list-lf {
      width: 120px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #d8eaff;
    }

    .leader-list-rt {
      width: 100%;
      //display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: center;
      padding: 0 8px;
      background-color: rgba(255, 255, 255, 0.6);
      margin-left: 10px;
      border-radius: 14px;


      .leader-item-div {
        box-sizing: border-box;
        padding: 5px;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 35px;
        //width: 80px;
        background-color: white;
        border-radius: 8px;
        margin-right: 10px;
        margin-bottom: 10px;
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

    .leader-list-rt2 {
      //width: 100%;
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: center;
      //padding: 0 8px;
      //background-color: #ecf4ff;
      margin-left: 10px;
      border-radius: 14px;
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

:deep(.el-input__wrapper) {
  border-radius: 14px !important;
}

::v-deep .el-drawer {
  background: linear-gradient(180deg, #5DA9FF 0%, #F2F3F7 100%) !important;
}

::v-deep .el-scrollbar {
  background-color: rgba(255, 255, 255, 0) !important;
}

.input-search {
  display: flex;
  width: 87px;
  height: 32px;
  background-color: #3794FE;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 420px;
  border-radius: 14px;
  color: white;
  cursor: pointer
}

.back-img1 {
  width: 63px;
  height: 63px;
  position: absolute;
  right: 43px;
  top: 10px;
  cursor: pointer
}
.class111{
  font-size: 14px;
  color: #666666;
}
</style>