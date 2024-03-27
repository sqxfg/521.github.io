<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName" stretch type="border-card">
			<el-tab-pane label="谈心谈话" name="left" class="tab_height">
				<left></left>
			</el-tab-pane>
			<el-tab-pane label="心理委员上报记录" name="right">
				<right :activeName="activeName"></right>

			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script>
	import left from "./components/left"
	import right from "./components/right"
	export default {
		data() {
			return {
				activeName: "left",
			}
		},
		components: {
			left,right
		},
	}
</script>
<style>
	
</style>
<style scoped>
	:deep(.el-tabs__content){
		height: 780px ;
	}
	.el-tabs {
		--el-tabs-header-height: 80px;
	}
	
</style>
