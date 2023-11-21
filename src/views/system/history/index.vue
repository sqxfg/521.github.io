<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName" stretch type="border-card">
			<el-tab-pane label="团体测评" name="left" class="tab_height">
				<el-alert title="团体测评将以组织架构为单位进行批量测评处理；数据统计也将以分组为单位进行统计和展示" type="success"  show-icon />
				<team></team>
			</el-tab-pane>
			<el-tab-pane label="个体测评" name="right">
				<el-alert title="个体测评是以平台中所有的人员为单位发起的测评，所有测评数据均在此列表中进行数据统计及展示" type="success"  show-icon />
				<individual :activeName="activeName"></individual>

			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script>
	import team from "./components/left"
	import individual from "./components/right"
	export default {
		data() {
			return {
				activeName: "left",
			}
		},
		components: {
			team,individual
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
