<template>
	<router-view :key="key" />
</template>

<script setup>
	import useSettingsStore from '@/store/modules/settings'
	import {
		handleThemeStyle
	} from '@/utils/theme'
	const route = useRoute();
	const key = computed(() => {
		return route.path + Math.random();
	});
	onMounted(() => {
		nextTick(() => {
			// 初始化主题样式
			handleThemeStyle(useSettingsStore().theme)
		})
	})
</script>
<style>
	body,
	html,
	div,
	dl,
	dt,
	dd,
	ul,
	ol,
	li,
	i,
	span,
	h1,
	h2,
	h3,
	h4,
	h5,
	h6,
	pre,
	code,
	form,
	label,
	fieldset,
	legend,
	input,
	cite,
	textarea,
	p,
	blockquote,
	th,
	td,
	hr,
	button,
	article,
	aside,
	details,
	figcaption,
	figure,
	footer,
	header,
	hgroup,
	menu,
	nav,
	section {
		font-family: "DTFont";
		margin: 0;
		padding: 0;
	}

	/* 11月优化 */
	.el-drawer-input-width {
		width: 284px !important;
	}

	.el-form .el-form-item__label {
		font-weight: 100 !important;
	}

	.el-form-height {
		height: 750px;
		overflow-y: auto;
	}

	.el-drawer-pr .el-drawer__body {
		padding-right: 0 !important;
	}
	.el-drawer-pr .el-drawer__header {
		margin-bottom: 20px;
	}
	.el-drawer-line {
		width: 96%;
		height: 1px;
		background-color: rgba(151, 151, 151, 0.3) ;
		display: flex;
		justify-content: center;
		margin: 0 0px 20px 0;
	}
	.el-drawer-pr .el-drawer__title {
		font-weight: bold;
		color: #333;
	}

	.el-drawer-btns {
		display: flex;
		/* justify-content: start; */
		justify-content: end;
		margin: 10px 28px 0 0;
	}

	/* 11月优化 */

	.el-table {
		--el-table-row-hover-bg-color: #EBF4FF !important;
	}

	.el-drawer.ltr,
	.el-drawer.rtl {
		height: calc(100% - 50px) !important;
	}

	.custom-drawer-modal {
		top: 50px !important;

		/* position: absolute !important; */
	}

	.el_tab_search {
		position: absolute !important;
	}

	.custom-drawer-footer {
		display: flex;
		justify-content: start;
	}

	.custom-dialog-modal {
		top: 20vh;
	}

	/* 筛选下拉抽屉距离顶部高度 */
	._drawer {
		position: absolute !important;
		top: 10% !important;
	}

	.el-form--inline .el-form-item {
		margin-right: 15px !important;
	}
</style>
<style lang="scss">
	/* 更多按钮样式 */
	.custom-btn-more {
		font-size: 22px !important;
		letter-spacing: 2px;
	}

	.custom-btn-more-div {
		padding: 5px 0;
	}
</style>