<template>
	<div>
		<div>学生版报告建议</div>
		<p class="tip">学生建议内容仅限在学生端生成的报告进行展示和查看；若此模块配置内容为空则不展示该内容</p>
		<el-form :model="addform" :rules="rules" ref="addformRef" class="myform" label-width="90px">
			<el-form-item prop="warnLevel">
				<el-radio-group @change="handleRadioChange" v-model="addform.warnLevel" style="margin-bottom: 30px">
					 <el-radio-button v-for="(item,i) in radioList" :label="item.value">{{item.label}}</el-radio-button>
				</el-radio-group>
			</el-form-item>
			<el-form-item prop="warnLevel" label="引导文案">
				<el-input class="input" type="textarea" v-model="addform.analysiHead" />
			</el-form-item>
			<el-form-item prop="warnLevel" label="结尾文案">
				<el-input class="input" type="textarea" v-model="addform.analysisEnd" />
			</el-form-item>
			<div slot="footer" class="dialog-footer" style="margin-top: 50px;margin-left: 90px;">
				<el-button type="primary" @click="submitForm">确 定</el-button>
				<el-button @click="cancelfun">取 消</el-button>
			</div>
		</el-form>
	</div>
</template>

<script setup>
	import { getToken } from "@/utils/auth";
	import {studenAdvice,getStudenAdvice,editStudenAdvice} from "@/api/system/scale";
import { toRefs, watchEffect } from "vue";
	const { proxy } = getCurrentInstance();
	const props = defineProps({
	   rowId: {
	     type: String,
	     default: null
	   },
	   isCreateTask:{
		   type: String,
		   default: null
	   }
	});
	const {rowId,isCreateTask}=toRefs(props)
	const radioList=ref([
		{value:'0',label:'正常状态'},
		{value:'1',label:'轻度预警状态'},
		{value:'2',label:'中度预警状态'},
		{value:'3',label:'重度预警状态'}
	])
	
	const addform=ref({
		scaleId:rowId.value,
		warnLevel:'0',
		analysiHead:null,
		analysisEnd:null
	})
	const queryData=ref({
		scaleId:rowId.value,
		warnLevel:addform.value.warnLevel
	})
		
	const rules={
		factorid: [{ required: true, message: "因子名称不能为空", trigger: "blur" }],
		fascoperegular: [{ required: true, message: "因子预警临界值不能为空", trigger: "blur" }],
		fascopeyellow: [{ required: true, message: "黄色因子预警范围值不能为空", trigger: "blur" }]
	}
	function handleRadioChange(val){
		queryData.value.warnLevel=val;
		getData()
	}
	/** 取消按钮 */
	function cancelfun() {
	}
	/* 提交事件 */
	function submitForm(){
		proxy.$refs['addformRef'].validate(valid=>{
			if(valid){
				if(addform.value.id){
					studenAdvice(addform.value).then(res=>{
						proxy.$modal.msgSuccess("添加成功")
					})
				}
			}
		})
	}
	function getData(){
		getStudenAdvice(queryData.value).then(res=>{
			if(res.data){
				addform.value=res.data
			}else{
				addform.value={
					scaleId:rowId.value,
					warnLevel:'3',
					analysiHead:null,
					analysisEnd:null
				}
			}
			
		})
	}
	getData()
	/* watchEffect(()=>{
		if(rowId.value){
			getData()
		}
	}) */
</script>

<style>
	.hiddenDiv{
		width: 200px;overflow: hidden;white-space: nowrap;text-overflow:ellipsis;
	}
	.tip{
		padding: 15px 0;
		color: #999;
		font-size: 14px;
	}
	.myform{
		width: 90%;
		.input{
			width: 60%;
			.el-textarea__inner{
				height:15vh;
			}
		}
		
	}
</style>