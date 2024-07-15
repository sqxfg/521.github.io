<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName"  >
			<el-tab-pane label="团体测评预警" name="0" >
				<team ></team>
			</el-tab-pane>
			<el-tab-pane label="个体测评预警" name="1">
				<middle ></middle>
			</el-tab-pane>
			<el-tab-pane label="综合预警" name="2">
				<right></right>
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
			

		}
	}
</script>
<style>

</style>
<style scoped>

	
</style>
