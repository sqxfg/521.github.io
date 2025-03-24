<template>
	<router-view :key="key" />
</template>
<!-- <script
async
defer
src="">
</script> -->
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
  const script = document.createElement('script');
  script.src = 'http://120.27.18.198:8080/api/application/embed?protocol=http&host=120.27.18.198:8080&token=cafb361cba2a3175';
  document.body.appendChild(script);
		nextTick(() => {
			// ��ʼ��������ʽ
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

	/* ɸѡ����������붥���߶� */
	._drawer {
		position: absolute !important;
		top: 10% !important;
	}

	.el-form--inline .el-form-item {
		margin-right: 15px !important;
	}
</style>
<style lang="scss">
	/* ���ఴť��ʽ */
	.custom-btn-more {
		font-size: 22px !important;
		letter-spacing: 2px;
	}

	.custom-btn-more-div {
		padding: 5px 0;
	}
</style>