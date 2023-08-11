<template>
	<div :class="showLeader=='true'?'class150':'class0'">
		<!-- <logo v-if="showLogo" :collapse="isCollapse" /> -->
		<el-scrollbar   :class="sideTheme.class" class="el-scrollbar-div" wrap-class="scrollbar-wrapper">
			<el-menu 
				ref="menu"
				text-color="#333" 
				:unique-opened="true" 
				:active-text-color="theme"
				:collapse-transition="false" 
				:default-active="activeMenu"
				mode="vertical">
				<sidebar-item 
					class="firstMenu" 
					v-for="(routes, index) in routeDatas" 
					:key="routes.path + index" 
					:item="routes"
					:class="routes.path"
					:base-path="routes.path" />
			</el-menu>
		</el-scrollbar>
	</div>
</template>

<script setup>
	// sideTheme === 'theme-dark' ? variables.menuBackground : variables.menuLightBackground 
	//sideTheme === 'theme-dark' ? variables.menuBackground : variables.menuLightBackground
	//sideTheme === 'theme-dark' ? variables.menuColor : variables.menuLightColor
	import Logo from './Logo'
	import variables from '@/assets/styles/variables.module.scss'
	import useAppStore from '@/store/modules/app'
	import useSettingsStore from '@/store/modules/settings'
	import usePermissionStore from '@/store/modules/permission'
	import SidebarItem from './SidebarItem'
	import { nextTick } from 'vue'
	import  { getMenuRoute,getMenuStatus } from "@/utils/auth.js"
	/* let routeDatas=ref([])
		routeDatas=JSON.parse(localStorage.getItem("menuRoute")); */
	let props = defineProps({
		sendRouteData: {
		  type: Array,
		  default: []
		}
	})
	let sliderObj = {
		sliderBg: '',
		textColor: '',
		class:''
	}
	var visible=ref(false);
	let showLeader = ref(false);
	const emit = defineEmits()
	const sidebar = computed(() => useAppStore().sidebar);
	const route = useRoute();
	const appStore = useAppStore()
	const settingsStore = useSettingsStore()
	const permissionStore = usePermissionStore()
	const sidebarRouters = computed(() => permissionStore.sidebarRouters);
	const showLogo = computed(() => settingsStore.sidebarLogo);
	const sidebarSo = computed(() => appStore.sidebar)
	let routeDatas=ref([]);//Object.entries(numbers)
	routeDatas.value=JSON.parse(getMenuRoute("menuRoute"))//JSON.parse(localStorage.getItem("menuRoute"));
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
		console.log(route,"routerouteroute",meta,path)
		// if set path, the sidebar will highlight the path you set
		if (meta.activeMenu) {
			return meta.activeMenu;
		}
		return path;
	})
	 watchEffect(() => {
		if(!sidebarSo.value.opened){
			routeDatas.value=JSON.parse(getMenuRoute("menuRoute"))//sidebarSo.value.MenuRoute;
			showLeader.value=getMenuStatus('MenuStatus')//localStorage.getItem("MenuStatus")
			//routeDatas=JSON.parse(localStorage.getItem("MenuRoute"))
			//console.log(sidebarSo.value.MenuRoute, routeDatas,"main============================")
			//console.log(showLeader,routeDatas,"routeDatas0000000000000000000000000000000000000000000000")
		}
		
	})
</script>
<style>
	 .el-overlay{
		top:50px !important;
	}
	.el-scrollbar{
		background-color: #fff;
	}
	.class150{
		width: 150px;
	}
	.class0{
		width: 0px;
	}
</style>
