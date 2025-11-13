<template>
  <div
    class="man-silderBar"
    style="background-color: #fff"
    :style="displaySidebar ? 'display:none' : 'display:block'"
  >
    <!-- v-if="statusSlide=='true'" -->
    <sidebar-main
      v-model:statusSlide="statusSlide"
      class="sidebar-container2"
    ></sidebar-main>
  </div>
  <section class="app-main app-main-bg">
    <router-view v-slot="{ Component, route }">
      <transition name="fade-transform" mode="out-in">
        <keep-alive :include="tagsViewStore.cachedViews">
          <component
            v-if="!route.meta.link"
            :is="Component"
            :key="route.path"
          />
        </keep-alive>
      </transition>
    </router-view>
    <iframe-toggle />
  </section>
</template>

<script setup>
import iframeToggle from "./IframeToggle/index";
import useTagsViewStore from "@/store/modules/tagsView";
import SidebarMain from "./Sidebar/index.vue";
import useAppStore from "@/store/modules/app";
import { getMenuStatus, setStorage, getStorage } from "@/utils/auth";
import { nextTick, onMounted, onUpdated, ref } from "vue";
import usePermissionStore from "@/store/modules/permission";
import { getRoutersParam } from "@/api/menu";
import { toRefs } from "@vueuse/core";

import { useRoute } from "vue-router";
const route = useRoute();
const props = defineProps({
  roleData: {
    type: Object,
    default: "",
  },
});
const { roleData } = toRefs(props);
const displaySidebar = ref(false);
const appStore = useAppStore();
const sidebarSo = computed(() => appStore.sidebar);
const tagsViewStore = useTagsViewStore();
const statusSlide = ref("true"); //localStorage.getItem("MenuStatus")
const emits = defineEmits();
const pageSidebarRouters = ref([]);
onMounted(() => {
  const query = route.query;
  if (route.path == '/index'){
    displaySidebar.value = true;
    return
  }
  if (query.displayflag) {
    displaySidebar.value = true;
  } else {
    displaySidebar.value = false;
  }
});
watchEffect(() => {
  // console.log(roleData.value,"roleDataroleDataroleDataroleData")

  if (roleData.value.menuId) {
    setTimeout(() => {
      /* usePermissionStore().getRoutersParamFun(roleData.value) */
      statusSlide.value = getMenuStatus("MenuStatus"); //localStorage.getItem("MenuStatus")
    }, 500);
    console.log(statusSlide.value, "appmain");
  }
});
</script>

<style lang="scss" scoped>
.app-main-bg {
  background-color: #f5f6fa;
  box-sizing: border-box;
}

.app-main {
  /* 50= navbar  50  */
  min-height: calc(100vh - 50px);
  width: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: flex;
}

/* 后期改动新添加的样式  2023/7/21 */
.nav-menu {
  width: 180px;
}

/* .app-container{
	width: calc(100% - 180px);
} */
/* 后期改动新添加的样式  2023/7/21 */
.fixed-header + .app-main {
  padding-top: 50px;
}

.hasTagsView {
  .app-main {
    /* 84 = navbar + tags-view = 50 + 34 */
    min-height: calc(100vh - 84px);
  }

  .fixed-header + .app-main {
    padding-top: 84px;
  }
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 6px;
  }
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background-color: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background-color: #c0c0c0;
  border-radius: 3px;
}
</style>
