<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName" >
		    <el-tab-pane label="本单位量表" name="left" >
		    	<left></left>
		    </el-tab-pane>
		    <el-tab-pane label="关联单位量表" name="right">
		    	<right ></right>
		    </el-tab-pane>
		  </el-tabs>
	</div>
</template>

<script>
	import left from "./components/left"
	import right from "./components/right"
	export default {
		name: "Scale",
		components:{
			left,
			right
		},
		data() {
			return {
				activeName: "left",
			}
		},
		
	};
</script>
<style lang="scss">
	
</style>