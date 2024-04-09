<template>
	<div :class="showLeader=='true'?'class150':'class0'">
		<!-- <logo v-if="showLogo" :collapse="isCollapse" /> -->
		<el-scrollbar   :class="sideTheme.class" class="el-scrollbar-div" wrap-class="scrollbar-wrapper">
			<el-menu 
				class="custom-el-menu"
				ref="menu"
				text-color="#333" 
				:unique-opened="true" 
				:active-text-color="theme"
				:collapse-transition="false" 
				:default-active="activeMenu"
				:default-openeds="defaultOpeneds"
				mode="vertical">
				<sidebar-item
					class="firstMenu" 
					v-for="(route, index) in pageSidebarRouters" 
					:key="route.path + index" 
					:item="route"
					:class="activeMenu"
					:base-path="route.path" />
			</el-menu>
		</el-scrollbar>
	</div>
</template>

<script setup>
	import Logo from './Logo'
	import variables from '@/assets/styles/variables.module.scss'
	import useAppStore from '@/store/modules/app'
	import useSettingsStore from '@/store/modules/settings'
	import usePermissionStore from '@/store/modules/permission'
	import sidebarItem from './SidebarItem'
	import { nextTick,watchEffect } from 'vue'
	import  { getMenuRoute,getMenuStatus } from "@/utils/auth.js"
	import { toRefs } from '@vueuse/core';
	let props = defineProps({
		sendRouteDatas: {
		  type: Array,
		  default: []
		},
		statusSlide:{
			type:String
		}
	})
	let sliderObj = {
		sliderBg: '',
		textColor: '',
		class:''
	}
	const {sendRouteDatas} = toRefs(props);
	const defaultOpeneds=['0']
	var visible=ref(false);
	let showLeader = ref(true);
	const emit = defineEmits()
	const sidebar = computed(() => useAppStore().sidebar);
	const route = useRoute();
	const appStore = useAppStore()
	const settingsStore = useSettingsStore()
	const permissionStore = usePermissionStore()
	const sidebarRouters = computed(() => permissionStore.sidebarRouters);
	const pageSidebarRouters = computed(() => permissionStore.pageSidebarRouters);
	
	const showLogo = computed(() => settingsStore.sidebarLogo);
	const sidebarSo = computed(() => appStore.sidebar)
	const routeDatas=ref([]);//Object.entries(numbers)
	routeDatas.value=JSON.parse(getMenuRoute("menuRoute"))
	console.log(pageSidebarRouters.value,"++++++++++")
	const sideTheme = computed(() => {
		switch (settingsStore.sideTheme) {
			case "theme-dark":
				sliderObj.sliderBg = variables.menuBackground
				sliderObj.textColor = variables.menuColor
				sliderObj.class="theme-dark"
				break;
			case "theme-light":
				sliderObj.sliderBg = variables.menuLightBackground
				sliderObj.textColor = variables.menuLightColor;
				sliderObj.class="theme-light"
				break;
			case "theme-green":
				sliderObj.sliderBg = variables.menuGreenBackground
				sliderObj.textColor = variables.menuGreenColor
				sliderObj.class="theme-green"
				break;
			case "theme-blue":
				sliderObj.sliderBg = variables.menuBlueBackground
				sliderObj.textColor = variables.menuBlueColor
				sliderObj.class="theme-blue"

		}
		return sliderObj
	})
	const theme = computed(() => settingsStore.theme);
	const isCollapse = computed(() => !appStore.sidebar.opened);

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
	})
	showLeader.value=getMenuStatus('MenuStatus')
	watchEffect(() => {
		console.log(sidebarSo.value.opened,"ccccc")
		if(!sidebarSo.value.opened){
			pageSidebarRouters.value=JSON.parse(getMenuRoute("menuRoute"))//sidebarSo.value.MenuRoute;
			showLeader.value=getMenuStatus('MenuStatus')//localStorage.getItem("MenuStatus")
			console.log(pageSidebarRouters.value,"000000000")
		}
		
	})
</script>
<style lang="scss">
	.el-scrollbar{
		background-color: #fff;
	}
	.class150{
		width: 180px;
	}
	.class0{
		width: 0px;
	}
	.el-scrollbar-div .custom-el-menu{
		height: calc(100vh - 60px);
	}
	.firstMenu{
		
	}
	.firstMenu> .custom-el-sub-menu>.el-sub-menu__title{
			display:flex;
			justify-content:center;
			margin: 8px;
			box-shadow: 2px 2px 15px 0px #E1E1E1;
			background: #3794FE;
			border-radius: 6px;
			height: 48px;
			 .c12{
				color: #fff;
			}
			
			
		}
		.firstMenu>.custom-el-sub-menu>.el-sub-menu__title>.el-sub-menu__icon-arrow{
			/* display: none; */
			color: #fff;
		}
</style>
<style lang="scss">
</style>
