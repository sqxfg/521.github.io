<template>
	<div class="drawer-div" style="position: relative;overflow: hidden;">
		<el-drawer
			@close="handleClose" 
			v-model="showLeader" 
			style="position: absolute;"
			direction="ltr"
			:wrapperClosable="false"
			:modal-append-to-body="false"
			:append-to-body="false"
			 :visible.sync="visible"
			size="900">
			<div :class="{ 'has-logo': showLogo }" style="background-color: #fff;" class="leader-menu">
				<!-- <logo v-if="showLogo" :collapse="isCollapse" /> :style="{ backgroundColor:sideTheme.sliderBg}"-->
				<!--:background-color="sideTheme.sliderBg"  sideTheme.textColor-->
				<el-scrollbar :class="sideTheme.class" wrap-class="scrollbar-wrapper">
					<el-menu 
						:default-active="activeMenu" :collapse="isCollapse" 
						@open="openMenu"  
						@select="handleSelect" 
						@close="CloseEvent" 
						ref="menu" 
						:default-openeds='menuArr'
						text-color="#333" 
						:unique-opened="false" 
						:active-text-color="theme"
						:collapse-transition="false" 
						mode="vertical">
						<sidebar-item   
							:class="activeMenu"  
							class="first-menu" v-for="(route, index) in sidebarRouters" 
							:key="route.path + index" :item="route"
							:base-path="route.path" />
							
					</el-menu> 
					
				</el-scrollbar>
			</div>
		</el-drawer>
	</div>
	

</template>

<script setup>
	// sideTheme === 'theme-dark' ? variables.menuBackground : variables.menuLightBackground 
	//sideTheme === 'theme-dark' ? variables.menuBackground : variables.menuLightBackground
	//sideTheme === 'theme-dark' ? variables.menuColor : variables.menuLightColor
	import Logo from './Logo'
	import SidebarItem from './SidebarItem'
	import variables from '@/assets/styles/variables.module.scss'
	import useAppStore from '@/store/modules/app'
	import useSettingsStore from '@/store/modules/settings'
	import usePermissionStore from '@/store/modules/permission'
	let sliderObj = {
		sliderBg: '',
		textColor: '',
		class:''
	}
	const visible=ref(false);
	//let showLeader=ref(true);
	const sidebar = computed(() => useAppStore().sidebar);
	const route = useRoute();
	const appStore = useAppStore()
	const settingsStore = useSettingsStore()
	const permissionStore = usePermissionStore()
	const sidebarRouters = computed(() => permissionStore.sidebarRouters);
	const defaultRoutes = computed(() => permissionStore.defaultRoutes);
	console.log(sidebarRouters.value,"11111---sidebarRouters",defaultRoutes)
	const showLogo = computed(() => settingsStore.sidebarLogo);
	const sidebarSo = computed(() => appStore.sidebar)
	const emit = defineEmits()
	const showLeader = computed(() => {
		const barStatus = sidebarSo.value.opened
		return barStatus
	})
	let menuArr=[]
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
	const menu=ref(null);
	function CloseEvent(key, keyPath) {
		menu.value.open(keyPath)
		if(appStore.sidebar.opened){
			appStore.sidebar.opened= !appStore.sidebar.opened
		}
	}
	function handleSelect(key, keyPath){
		console.log(key, keyPath);
		//menuArr=keyPath
	}
	function firstFun(e){
		//emit("sendRoute")
		//let routeData=e.toString()
		useAppStore().sendRoute({MenuRoute:e});
		if(appStore.sidebar.opened){
			appStore.sidebar.opened= !appStore.sidebar.opened
		}
		//emit("sendRoute")
	}
	function openMenu(index){
		console.log( typeof(index),"sdsdsds   openMenu")
		menuArr=index.split(",")
		console.log(menuArr,"menuArr")
	}
	
	function handleClose() {
		if(appStore.sidebar.opened){
			appStore.sidebar.opened= !appStore.sidebar.opened
		}
	}
</script>
<style>
	 .el-overlay{
		top:50px !important;
	}
</style>
