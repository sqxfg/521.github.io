<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName" stretch type="border-card">
			<el-tab-pane label="团体测评预警" name="left" class="tab_height">
				<team></team>
			</el-tab-pane>
			<el-tab-pane label="个体测评预警" name="middle">
				<middle ></middle>

			</el-tab-pane>
			<el-tab-pane label="综合预警" name="right">
				<right ></right>

			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script>
	import team from "./components/left"
	import middle from "./components/middle"
	import right from "./components/right"
	export default {
		data() {
			return {
				activeName: "left",
			}
		},
		components: {
			team,
			middle,
			right
		},
	}
</script>
<style>

</style>
<style scoped>
	:deep(.el-tabs__content) {
		height: 780px;
	}

	.el-tabs {
		--el-tabs-header-height: 80px;
	}
</style>
