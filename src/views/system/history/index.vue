<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName"  >
			<el-tab-pane label="团体测评" name="left" >
				<team></team>
			</el-tab-pane>
			<el-tab-pane label="个体测评" name="right">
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
	
	
	
</style>
