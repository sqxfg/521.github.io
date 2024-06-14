<template>
	<div>
		<el-form :model="addform" class="myform" ref="addformRef" :rules="rules" label-width="150px" style="width: 90%;">
			<el-form-item label="无效测评处理意见" prop="invalidSuggestion" required >
				<el-input v-model="addform.invalidSuggestion"  maxlength="1500" show-word-limit type="textarea" placeholder="请输入无效测评处理意见" style="min-height:30vh;height: 30vh;"/>
			</el-form-item>
			<div slot="footer" class="dialog-footer" style="margin-top: 50px;margin-left: 150px;">
				<el-button type="primary" @click="submitForm">确 定</el-button>
				<el-button @click="cancelfun">取 消</el-button>
			</div>
		</el-form>
	</div>
		
</template>

<script setup>
	import { getToken } from "@/utils/auth";
	import {addIvalidAdvice} from "@/api/system/scale";
import { toRefs } from "@vueuse/core";
import { watchEffect } from "vue";
	const { proxy } = getCurrentInstance();
	const props = defineProps({
	   rowId: {
	     type: String,
	     default: null
	   },
	   isCreateTask:{
	   		type: String,
	   		default: null
	   },
	   invalidSuggestion:{
		   type: String,
		   default: null
	   }
	});
	const rules={
		invalidSuggestion: [{ required: true, message: "无效测评处理意见不能为空", trigger: "blur" }],
	}
	const {rowId,isCreateTask,invalidSuggestion}= toRefs(props)
	
	const addform=ref({
		invalidSuggestion:'',
		id:''
	})
	function cancelfun(){
		addform.value.invalidSuggestion=''
	}
	/* 提交事件 */
	function submitForm(){
		proxy.$refs['addformRef'].validate(valid=>{
			if(valid){
				addIvalidAdvice(addform.value).then(res=>{
					proxy.$modal.msgSuccess("新增成功")
				})
			}
		})
	}
	watchEffect(()=>{
		addform.value={
			invalidSuggestion:invalidSuggestion.value,
			id:rowId.value
		}
	})
</script>

<style lang="scss">
	.hiddenDiv{
		width: 200px;overflow: hidden;white-space: nowrap;text-overflow:ellipsis;
	}
	.myform{
		.el-textarea__inner{
			height:30vh;
		}
	}
</style>