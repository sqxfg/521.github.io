<template>
	<div class="drawer-div" style="position: relative;overflow: hidden;">
		<el-drawer @close="handleClose" v-model="showLeader" style="position: absolute;" direction="ltr"
			:wrapperClosable="false" :modal-append-to-body="false" :append-to-body="false" :visible.sync="visible"
			size="900">
			<div :class="{ 'has-logo': showLogo }" style="background-color: #fff;" class="leader-menu">
				<el-scrollbar :class="sideTheme.class" wrap-class="scrollbar-wrapper">
					<div class="leader-menu-box">
						<template v-for="(route, index) in sidebarRouters" :key="route.path + index">
							<template v-if="!route.hidden">
								<div class="leader-list">
									<div class="leader-list-lf">
										<!-- 登陆单位没有附属单位菜单权限的判断 -->
										
										<app-link @click="firstFun(route)"
											:to=" route.name=='OrgAuthority'&&route.children[0].hidden?route.children[1].pathTo:route.path+route.redirect">
											<div v-if="route.meta">{{route.meta.title}}</div>
										</app-link>
									</div>

									<div class="leader-list-rt">
										<template v-for="(child,i) in route.children" :key="i">
											<div class="leader-item-div" v-if="!child.hidden">
												<template v-if="route.alwaysShow">
													<app-link v-if="child.meta && child.pathTo" @click="firstFun(route)"
														:to="child.pathTo">
														<!-- <a :href="child.pathTo" v-if="child.meta && child.pathTo" @click="firstFun(route)" target="_top"> -->
														<div class="class111">
															<!-- <svg-icon :icon-class="onlyOneChild.meta.icon || (item.meta && item.meta.icon)"/> -->
															<p>{{child.meta.title}}</p>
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
		</el-drawer>
	</div>
</template>

<script setup>
	import Logo from './Logo'
	import {
		isExternal
	} from '@/utils/validate'
	import {
		getNormalPath
	} from '@/utils/ruoyi'
	//import SidebarItem from './SidebarItem'
	import variables from '@/assets/styles/variables.module.scss'
	import useAppStore from '@/store/modules/app'
	import useSettingsStore from '@/store/modules/settings'
	import usePermissionStore from '@/store/modules/permission'
	import {
		getRoutersParam
	} from '@/api/menu'
	import {
		setStorage,
		getStorage,
		getMenuStatus,
		removeStorage
	} from "@/utils/auth"
	import AppLink from './Link'
	let sliderObj = {
		sliderBg: '',
		textColor: '',
		class: ''
	}
	const visible = ref(false);
	//let showLeader=ref(true);
	const sidebar = computed(() => useAppStore().sidebar);
	const route = useRoute();
	const appStore = useAppStore()
	const settingsStore = useSettingsStore()
	const permissionStore = usePermissionStore()
	const sidebarRouters = computed(() => permissionStore.sidebarRouters);
	const showLogo = computed(() => settingsStore.sidebarLogo);
	const sidebarSo = computed(() => appStore.sidebar)
	const emit = defineEmits()
	const showLeader = computed(() => {
		const barStatus = sidebarSo.value.opened
		return barStatus
	})
	console.log(showLeader.value, "showLeader-----------", sidebarRouters.value)
	let menuArr = []
	const sideTheme = computed(() => {
		switch (settingsStore.sideTheme) {
			case "theme-dark":
				sliderObj.sliderBg = variables.menuBackground
				sliderObj.textColor = variables.menuColor
				sliderObj.class = "theme-dark"
				break;
			case "theme-light":
				sliderObj.sliderBg = variables.menuLightBackground
				sliderObj.textColor = variables.menuLightColor;
				sliderObj.class = "theme-light"
				break;
			case "theme-green":
				sliderObj.sliderBg = variables.menuGreenBackground
				sliderObj.textColor = variables.menuGreenColor
				sliderObj.class = "theme-green"
				break;
			case "theme-blue":
				sliderObj.sliderBg = variables.menuBlueBackground
				sliderObj.textColor = variables.menuBlueColor
				sliderObj.class = "theme-blue"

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
	const onlyOneChild = ref({});

	function hasOneShowingChild(children = [], parent) {
		if (!children) {
			children = [];
		}
		const showingChildren = children.filter(item => {
			//弹出导航只显示到二级  的改动开始
			if (sidebarSo.value.opened) {
				if (item.children && item.children.length) {
					item.children.forEach((cld, index) => {
						cld.hidden = true;
					})
				}
			} else {
				if (item.children && item.children.length) {
					item.children.forEach((cld, index) => {
						cld.hidden = false;
					})
				}
			}
			//弹出导航只显示到二级  的改动结束
			if (item.hidden) {
				return false
			} else {
				// Temp set(will be used if only has one showing child)
				onlyOneChild.value = item;
				return true
			}
		})
		// When there is only one child router, the child router is displayed by default
		if (showingChildren.length === 1) {
			return true
		}

		// Show parent if there are no child router to display
		if (showingChildren.length === 0) {
			onlyOneChild.value = {
				...parent,
				path: '',
				noShowingChildren: true
			}
			return true
		}

		return false
	};

	function resolvePath(basePath, routePath, routeQuery, redirect) {
		if (isExternal(routePath)) {
			return routePath
		}
		if (isExternal(basePath)) {
			return basePath
		}
		if (routeQuery) {
			let query = JSON.parse(routeQuery);
			return {
				path: getNormalPath(basePath + '/' + routePath),
				query: query
			}
		}
		if (redirect) {
			return getNormalPath(basePath + '/' + redirect)
		} else {
			return getNormalPath(basePath + '/' + routePath)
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
		menu.value.open(keyPath)
		if (appStore.sidebar.opened) {
			appStore.sidebar.opened = !appStore.sidebar.opened
		}
	}

	function handleSelect(key, keyPath) {
		console.log(key, keyPath);
		//menuArr=keyPath
	}
	const roleData = ref({})

	function firstFun(e) {
		roleData.value = {
			orgId: getStorage("orgId"),
			roleId: getStorage("roleId"),
			menuId: e.menuId
		}
		console.log(e,"??",getStorage("menuId"));
		// e1b4f171ec8648ad827a23777d36d094
		if (e.menuId == getStorage("menuId")) {
			if (appStore.sidebar.opened) {
				appStore.sidebar.opened = !appStore.sidebar.opened
			}
			return false
		}
		console.log("??zouma ");
		if(e.name=="homePage"){
			roleData.value.menuId='SY';
			removeStorage("menuId")
		}
		console.log("??zouma 2");
		usePermissionStore().getRoutersParamFun(roleData.value)
		emit('firstFunClick', roleData.value);

		if (appStore.sidebar.opened) {
			appStore.sidebar.opened = !appStore.sidebar.opened
		}
	}

	function openMenu(index) {
		console.log(typeof(index), "sdsdsds   openMenu")
		menuArr = index.split(",")
		console.log(menuArr, "menuArr")
	}

	function handleClose() {

		if (appStore.sidebar.opened) {
			appStore.sidebar.opened = !appStore.sidebar.opened
		}
	}
</script>
<style>
	.drawer-div .el-overlay {
		top: 50px !important;
	}
</style>
<style lang="scss">
	.leader-menu-box {
		display: flex;
		width: 100%;
		flex-wrap: wrap;
		justify-content: space-between;

		.leader-list {
			width: calc(50% - 7.5px);
			display: flex;
			background-color: #ECF4FF;
			margin-top: 15px;
			min-height: 90px;
			//height: 110px;
			justify-content: space-between;

			.leader-list-lf {
				width: 120px;
				display: flex;
				align-items: center;
				justify-content: center;
				background-color: #D8EAFF;
			}

			.leader-list-rt {
				width: calc(100% - 120px);
				display: flex;
				flex-wrap: wrap;
				justify-content: flex-start;
				align-items: center;
				padding: 8px 0;

				.leader-item-div {
					padding: 5px;
					display: flex;
					align-items: center;
					justify-content: center;
					height: 35px;
				}

				.leader-item-div:hover {
					color: #666;

				}
			}

		}
	}
</style>