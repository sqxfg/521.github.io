<template>
	<div class="navbar" :style="{ backgroundColor:sideTheme.sliderBg}">
		<div class="left-menu">
			<div class="orgModel" v-if="!adminStatus">
				<el-dropdown @command="handleCommandOrg" trigger="click">
					<span :style="{ color:sideTheme.bgColor}" style="font-size: 17px;">
						{{orgName}}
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
			<hamburger id="hamburger-container" :is-active="appStore.sidebar.opened" class="hamburger-container"
				@toggleClick="toggleSideBar" />
			<breadcrumb id="breadcrumb-container" class="breadcrumb-container" v-if="!settingsStore.topNav" />
			<top-nav id="topmenu-container" class="topmenu-container" v-if="settingsStore.topNav" />
		</div>
		<div class="right-menu">
			<template v-if="appStore.device !== 'mobile'">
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
			<div class="avatar-container">
				<el-dropdown @command="handleCommand" class="right-menu-item hover-effect" trigger="click">
					<div class="avatar-wrapper">
						<img :src="userStore.avatar" class="user-avatar" />
						<el-icon><caret-bottom :style="{ color:sideTheme.textColor}" /></el-icon>
					</div>
					<template #dropdown>
						<el-dropdown-menu >
							<!-- <router-link to="/user/profile"> -->
							<!-- <app-link to="/user/profile"> -->
							<el-dropdown-item command="userCenter">个人中心</el-dropdown-item>
							<!-- </app-link> -->

							<!-- </router-link> -->
							<el-dropdown-item command="setLayout">
								<span>布局设置</span>
							</el-dropdown-item>
							<el-dropdown-item divided command="logout">
								<span>退出登录</span>
							</el-dropdown-item>
						</el-dropdown-menu>
					</template>
				</el-dropdown>
			</div>
		</div>
	</div>
</template>

<script setup>
	import {
		ElMessageBox
	} from 'element-plus'
	import Breadcrumb from '@/components/Breadcrumb'
	import TopNav from '@/components/TopNav'
	import Hamburger from '@/components/Hamburger'
	import Screenfull from '@/components/Screenfull'
	import SizeSelect from '@/components/SizeSelect'
	import HeaderSearch from '@/components/HeaderSearch'
	import RuoYiGit from '@/components/RuoYi/Git'
	import RuoYiDoc from '@/components/RuoYi/Doc'
	import useAppStore from '@/store/modules/app'
	import useUserStore from '@/store/modules/user'
	import useSettingsStore from '@/store/modules/settings'
	import usePermissionStore from '@/store/modules/permission'
	import AppLink from './Sidebar/Link.vue'
	import variables from '@/assets/styles/variables.module.scss'
	import {
		getStorage,
		removeStorage,
		removeMenuRoute,
		removeMenuStatus
	} from "@/utils/auth.js"
	const {proxy}=getCurrentInstance()
	const appStore = useAppStore()
	const userStore = useUserStore()
	const settingsStore = useSettingsStore()
	const sidebarSo = computed(() => appStore.sidebar)
	let sliderObj = {
		sliderBg: '',
		textColor: '',
		bgColor: ''
	}
	const orgName = computed(() => {
		if (getStorage("orgName")) {
			return getStorage("orgName")
		}
	})
	const adminStatus = computed(() => userStore.adminStatus)
	const sideTheme = computed(() => {
		switch (settingsStore.sideTheme) {
			case "theme-dark":
				sliderObj.sliderBg = variables.menuBackground
				sliderObj.textColor = variables.menuColor
				sliderObj.bgColor = "#FFFFFF"
				break;
			case "theme-light":
				sliderObj.sliderBg = variables.menuLightBackground
				sliderObj.textColor = variables.menuLightColor
				sliderObj.bgColor = "#666666"
				break;
			case "theme-green":
				sliderObj.sliderBg = variables.menuGreenBackground
				sliderObj.textColor = variables.menuGreenColor
				sliderObj.bgColor = "#666666"
				break;
			case "theme-blue":
				sliderObj.sliderBg = variables.menuBlueBackground
				sliderObj.textColor = variables.menuBlueColor
				sliderObj.bgColor = "#666666"

		}
		return sliderObj
	});

	function toggleSideBar() {
		appStore.toggleSideBar()
	}

	function handleCommandOrg(command) {
		switch (command) {
			case "a":
				jumpOrgInfo()
				break;
			case "b":
				 jump()
				break;
		}
	}
	function junporg(){
		const roleData= {
			orgId: getStorage("orgId"),
			roleId: getStorage("roleId"),
			menuId:'B'
		}
		usePermissionStore().getRoutersParamFun(roleData)
		proxy.$router.push({ path: "/user/profile"});
	}
	function jumpOrgInfo(){
		const roleData= {
			orgId: getStorage("orgId"),
			roleId: getStorage("roleId"),
			menuId:'e19d72a4a667436f99bcf850ed05714c'
		}
		if(getStorage('menuId')=='e19d72a4a667436f99bcf850ed05714c'){
			proxy.$router.push({ path: "/orginfo/orginfo"});
			return false
		}
		usePermissionStore().getRoutersParamFun(roleData)
		proxy.$router.push({ path: "/orginfo/orginfo"});
	}
	function handleCommand(command) {
		switch (command) {
			case "userCenter":
				jump()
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
	function jump(){
		const roleData= {
			orgId: getStorage("orgId"),
			roleId: getStorage("roleId"),
			menuId:'A'
		}
		usePermissionStore().getRoutersParamFun(roleData)
		proxy.$router.push({ path: "/user/profile"});
		
	}
	function logout() {
		ElMessageBox.confirm('确定注销并退出系统吗？', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(() => {
			userStore.logOut().then(() => {
				removeMenuRoute("menuRoute")
				removeMenuStatus("MenuStatus")
				removeStorage("menuId")
				location.href = '/index';
			})
		}).catch(() => {});
	}

	const emits = defineEmits(['setLayout'])

	function setLayout() {
		emits('setLayout');
	}
</script>

<style lang='scss' scoped>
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
						border-radius: 10px;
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
</style>