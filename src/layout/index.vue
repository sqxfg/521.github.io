<template>
	<div :class="classObj" class="app-wrapper" :style="{ '--current-color': theme }">
		<div v-if="device === 'mobile' && sidebar.opened" class="drawer-bg" @click="handleClickOutside" />
		<div class="sidebar-div">
			<leader-menus v-if="sidebar.opened" class="sidebar-container1" @firstFunClick="fistFunClick"> </leader-menus><!--v-if="!sidebar.hide" -->
		</div>


		<div :class="{ hasTagsView: needTagsView, sidebarHide: sidebar.hide }" class="main-container">
			<div :class="{ 'fixed-header': fixedHeader }">
				<navbar @setLayout="setLayout" />
				 <!-- <tags-view v-if="needTagsView" /> -->
			</div>
			<div style="display: flex;">
				<!-- <div v-if="statusSlide=='true'" class="man-silderBar" style="background-color: #fff;" >
					 <sidebar-main v-model:sendRouteData="MenuRoute"  class="sidebar-container2" ></sidebar-main>
				</div> -->
				<app-main  v-model:roleData="roleDatas"></app-main>
			</div>
			<settings ref="settingRef" />
		</div>
	</div>
</template>

<script setup>
	import {
		useWindowSize
	} from '@vueuse/core'
	import leaderMenus from './components/Sidebar/LeaderMenu'
	import {
		AppMain,
		Navbar,
		Settings,
		TagsView
	} from './components'
	import SidebarMain from './components/Sidebar/index'
	import defaultSettings from '@/settings'
	import useAppStore from '@/store/modules/app'
	import useSettingsStore from '@/store/modules/settings'
	import {getMenuStatus,setStorage,getStorage,setMenuRoute,setMenuStatus, getMenuRoute} from "@/utils/auth"
	import usePermissionStore from '@/store/modules/permission'
	import {getRoutersParam } from '@/api/menu'
	import { computed } from 'vue'
	
	//let statusSlide= ref(false)
	//let routeData=sidebarSo.value.MenuRoute;
	const settingsStore = useSettingsStore()
	const theme = computed(() => settingsStore.theme);
	const sidebar = computed(() => useAppStore().sidebar);
	const device = computed(() => useAppStore().device);
	const needTagsView = computed(() => settingsStore.tagsView);
	const fixedHeader = computed(() => settingsStore.fixedHeader);
	const classObj = computed(() => ({
		hideSidebar: !sidebar.value.opened,
		openSidebar: sidebar.value.opened,
		withoutAnimation: sidebar.value.withoutAnimation,
		mobile: device.value === 'mobile'
	}))
	const {
		width,
		height
	} = useWindowSize();
	const roleDatas=ref({})
	const WIDTH = 992; // refer to Bootstrap's responsive design
	watchEffect(() => {
		if (device.value === 'mobile' && sidebar.value.opened) {
			useAppStore().closeSideBar({
				withoutAnimation: false
			})
		}
		if (width.value - 1 < WIDTH) {
			useAppStore().toggleDevice('mobile')
			useAppStore().closeSideBar({
				withoutAnimation: true
			})
		} else {
			useAppStore().toggleDevice('desktop')
		}
	})
	function fistFunClick(val){
		roleDatas.value=val;
		console.log("99999999999999999999999",val)
	}
	const clickStatus=ref(false)
	function handleClickOutside() {
		useAppStore().closeSideBar({
			withoutAnimation: false
		})
	}

	const settingRef = ref(null);

	function setLayout() {
		settingRef.value.openSetting();
	}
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