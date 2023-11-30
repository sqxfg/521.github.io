<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName" stretch type="border-card" @tab-click="tab_click">
			<el-tab-pane label="团体测评预警" name="0" class="tab_height">
				<team></team>
			</el-tab-pane>
			<el-tab-pane label="个体测评预警" name="1">
				<middle></middle>

			</el-tab-pane>
			<el-tab-pane label="综合预警" name="2">
				<!-- <right></right> -->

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
				activeName: "0",
			}
		},
		components: {
			team,
			middle,
			right
		},
		methods: {
			tab_click(e) {
				// 0 团体 1个体
				console.log("?", e.props.name);
			},
			

		}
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
