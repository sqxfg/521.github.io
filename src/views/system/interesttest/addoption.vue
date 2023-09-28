<template>
	<div class="pageaddoption">
		<el-drawer title="添加子选项"  :model-value="open" size="calc( 100% - 150px )" @close="handleClose"  modal-class="custom-drawer-modal">
			<el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
			    <el-tab-pane label="子题目管理"  name="first">
					<testoptionList v-if="testId"  v-model:testId="testId" :testType="testType"></testoptionList>
				</el-tab-pane>
			    <el-tab-pane label="分值统计" v-if="testType=='0'||testType=='2'" name="second">
					<!-- <scoreStatistics  v-if="testId"  v-model:testId="testId" :testType="testType"></scoreStatistics> -->
					<ResultsManager  v-if="testId"  v-model:testId="testId" :testType="testType"></ResultsManager>
				</el-tab-pane>
			    <el-tab-pane label="结果管理" v-if="testType=='1'" name="third"><!--testType: 0分值 1跳题 2其他 -->
					<ResultsManager  v-if="testId"  v-model:testId="testId" :testType="testType"></ResultsManager>
				</el-tab-pane>
			</el-tabs>
		</el-drawer>
	</div>
	
	
</template>

<script setup>
	import {getTestTopicList} from "@/api/system/scale.js"
	import testoptionList from"./testoptionsList.vue"
	import ResultsManager from "./ResultsManager"
	import scoreStatistics from "./scoreStatistics"
	const { proxy } = getCurrentInstance();
	const props=defineProps({
		open:{
			type:Boolean
		},
		testType:String,//0分值 1跳题 2其他
		testId:String
	})
	const queryParams=ref({
		pageNum: 1,
		pageSize: 10,
		testId:undefined
	})
	const emits=defineEmits()
	const activeName = ref('first')
	const {open,testType,testId}=toRefs(props)
	const tableList=ref([])
	const handleClick = (tab, event) => {
	  console.log(tab.props, event)
	}
	const handleClose=()=>{
		emits('update:open',!open)
	}
	watchEffect(()=>{
		if(open.value){
			activeName.value="first"
		}
		
	})
	
	
</script>

<style lang="scss">
	.pageaddoption{
		.el-drawer__header {margin-bottom: 0;}
		.el-tab-pane{
			padding: 0  0 10px;
		}
	}
</style>