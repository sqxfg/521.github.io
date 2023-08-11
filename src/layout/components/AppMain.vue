<template>
  <section class="app-main">
	 <!-- <div v-if="statusSlide=='true'" class="man-silderBar" style="background-color: #fff;" >
	  	 <sidebar-main  class="sidebar-container2" ></sidebar-main>
	  </div> -->
    <router-view v-slot="{ Component, route }">
      <transition name="fade-transform" mode="out-in">
        <keep-alive :include="tagsViewStore.cachedViews">
          <component v-if="!route.meta.link" :is="Component" :key="route.path"/>
        </keep-alive>
      </transition>
    </router-view>
	
    <iframe-toggle />
  </section>
</template>

<script setup>
import iframeToggle from "./IframeToggle/index"
import useTagsViewStore from '@/store/modules/tagsView'
import SidebarMain from './Sidebar/index.vue'
import useAppStore from '@/store/modules/app'
import {getMenuStatus} from "@/utils/auth.js"
const appStore = useAppStore()
const sidebarSo = computed(() => appStore.sidebar)
const tagsViewStore = useTagsViewStore();
let routeData=sidebarSo.value.MenuRoute;
let statusSlide= ref(false) //localStorage.getItem("MenuStatus")
watchEffect(() => {
	routeData=sidebarSo.value.MenuRoute
	statusSlide.value=sidebarSo.value.MenuStatus
	statusSlide.value= getMenuStatus("MenuStatus")//localStorage.getItem("MenuStatus")
	console.log("appMain",routeData)
})
</script>

<style lang="scss" scoped>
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
.nav-menu{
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

