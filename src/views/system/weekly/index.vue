<template>
	<div class="app-container" style="position: relative;">
		<el-tabs v-model="activeName" stretch type="border-card">
			<el-tab-pane label="班主任周报" name="left" class="tab_height">
				<team></team>
			</el-tab-pane>
			<el-tab-pane label="心理委员周报" name="right">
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
		methods:{
			
		},
		mounted() {
			
		}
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
