<template>
	<el-breadcrumb class="app-breadcrumb" separator="/">
		<transition-group name="breadcrumb">
			<el-breadcrumb-item v-for="(item,index) in levelList" :key="item.path">
				<span :style="{ color:sideTheme.textColor}"
					v-if="item.redirect === 'noRedirect' || index == levelList.length - 1"
					class="no-redirect">{{ item.meta.title }}</span>
				<a v-else @click.prevent="handleLink(item)"
					:style="{ color:sideTheme.textColor}">{{ item.meta.title }}</a>
			</el-breadcrumb-item>
		</transition-group>
	</el-breadcrumb>
</template>

<script setup>
	import variables from '@/assets/styles/variables.module.scss'
	import useAppStore from '@/store/modules/app'
	import useSettingsStore from '@/store/modules/settings'
	const appStore = useAppStore()
	const settingsStore = useSettingsStore()
	const route = useRoute();
	const router = useRouter();
	const levelList = ref([])
	const inThrottle = ref(false);
	let sliderObj = {
		sliderBg: '',
		textColor: ''
	}
	const sideTheme = computed(() => {
		switch (settingsStore.sideTheme) {
			case "theme-dark":
				sliderObj.sliderBg = variables.menuBackground
				sliderObj.textColor = variables.menuColor
				break;
			case "theme-light":
				sliderObj.sliderBg = variables.menuLightBackground
				sliderObj.textColor = variables.menuLightColor
				break;
			case "theme-green":
				sliderObj.sliderBg = variables.menuGreenBackground
				sliderObj.textColor = variables.menuGreenColor
				break;
			case "theme-blue":
				sliderObj.sliderBg = variables.menuBlueBackground
				sliderObj.textColor = variables.menuBlueColor

		}
		return sliderObj
	});

	function getBreadcrumb() {
		// only show routes with meta.title
		let matched = route.matched.filter(item => item.meta && item.meta.title);
		const first = matched[0]
		// 判断是否为首页
		if (!isDashboard(first)) {
			matched = [{
				path: '/index',
				meta: {
					title: '首页'
				}
			}].concat(matched)
		}
		let matchedVal = matched.filter(item => item.meta && item.meta.title && item.meta.breadcrumb !== false)

		let allIndex = matchedVal.every(function(element) {
			return element.meta.title === "首页";
		});
		if (allIndex) {
			levelList.value = [{
				path: '/index',
				meta: {
					title: '首页'
				}
			}]
		} else {
			levelList.value = matchedVal
		}
	}

	function isDashboard(route) {
		const name = route && route.name
		if (!name) {
			return false
		}
		return name.trim() === 'Index'
	}

	function handleLink(item) {
		if (!inThrottle.value) {
			if (appStore.sidebar.opened) {
				appStore.sidebar.opened = !appStore.sidebar.opened
			}
			console.log("点击面包");
			const {
				redirect,
				path
			} = item
			if (redirect) {
				router.push(redirect)
				return
			}
			router.push(path)
			inThrottle.value = true;
			setTimeout(() => (inThrottle.value = false), 3000);
		}

	}

	watchEffect(() => {
		// if you go to the redirect page, do not update the breadcrumbs
		if (route.path.startsWith('/redirect/')) {
			return
		}
		// getBreadcrumb()
	})
	getBreadcrumb();
</script>

<style lang='scss' scoped>
	.app-breadcrumb.el-breadcrumb {
		display: inline-block;
		font-size: 14px;
		line-height: 50px;
		margin-left: 8px;
		color: #fff !important;

		.no-redirect {
			color: #fff !important;
			cursor: text;
		}

		.el-breadcrumb__item {
			.el-breadcrumb__inner {
				a {
					color: #fff !important;
				}

			}
		}


	}
</style>