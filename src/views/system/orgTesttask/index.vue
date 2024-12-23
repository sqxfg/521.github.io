<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName" >
		    <el-tab-pane label="团体测评" name="left" >
				<div>
					<team></team>
				</div>
		    </el-tab-pane>
		    <el-tab-pane label="个体测评" name="right">
				<div>
					<individual :activeName="activeName"></individual>
				</div>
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
		mounted() {
			
		}
	}
</script>
<style>
	
</style>
<style scoped>
	
	
	
</style>
