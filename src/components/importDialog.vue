<template>
	<!-- 导入弹出框 -->
	<el-dialog v-model="outerVisible" :title="BtnText" @close="handleClose" style="margin-top: 20vh!important;width: 400px;">
	    <template #default>
			<div class="tipsTitle">导入说明：</div>
			<p class="tipsText">1.先下载模板文档</p>
      <el-button type="primary" plain @click="downLoadFun" :loading="loading">下载模板</el-button>

			<p class="tipsText">2.基于模版文档填入数据，并选择编辑后的文档</p>
			<el-upload
				ref="uploadRef"
			    class="upload-demo"
			   :headers="upload.headers"
			   :action="action"
			   :disabled="upload.isUploading"
			   :on-progress="handleFileUploadProgress"
			   :on-success="handleFileSuccess"
			   :auto-upload="false"
			  >
			  <el-button class="btnItem" plain type="primary">选择文件</el-button>
        <div class="el-upload__tip">
          <span>仅允许导入xls、xlsx格式文件。</span>
        </div>
      </el-upload>

      <p class="tipsText">3.点击导入按钮</p>
      <el-button type="primary" plain @click="importFun"> {{BtnText}}</el-button>
	    </template>
	  </el-dialog>
</template>

<script setup>
import {getToken} from "@/utils/auth"
import { getCurrentInstance, toRefs } from 'vue';
const {proxy} =getCurrentInstance()
	const  props=defineProps({
		outerVisible:{
			type:Boolean
		},
		upload:{
			type:Object
		},
		BtnText:{
			type:String
		},
		rowId:{
			type:String
		},
		action:String,
		downLoadUrl:String 
	})
	const loading=ref(false)
	const emits=defineEmits()
	const { outerVisible,upload,BtnText,action,downLoadUrl} =toRefs(props);
	const downLoadFun=()=>{
		loading.value=true;
		// proxy.download(downLoadUrl.value, {}, `${BtnText.value}-${new Date().getTime()}.xlsx`)
    if (BtnText.value === "导入组织") {
      window.open("https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E5%AF%BC%E5%85%A5%E7%BB%84%E7%BB%87%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%88.xlsx", '_self')
    } else if (BtnText.value === "人员导入") {
      window.open("https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E4%BA%BA%E5%91%98%E5%AF%BC%E5%85%A5%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%88.xlsx", '_self')
    }
    loading.value=false;
	}
	const importFun=()=>{
		 proxy.$refs["uploadRef"].submit();
	}
	/**文件上传中处理 */
	const handleFileUploadProgress = (event, file, fileList) => {
	  upload.value.isUploading = true;
	};
	/** 文件上传成功处理 */
	const handleFileSuccess = (response, file, fileList) => {
	  upload.value.open = false;
	  upload.value.isUploading = false;
	  proxy.$refs["uploadRef"].handleRemove(file);
	  proxy.$alert("<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" + response.msg + "</div>", "导入结果", { dangerouslyUseHTMLString: true }).then(()=>{
		 handleClose();
	  });
	  //handleClose();
	};
	const handleClose=()=>{
		emits('update:outerVisible',!outerVisible)
		emits('childEvent',!outerVisible)
	}
</script>

<style scoped>
	.tipsTitle{
		font-size: 18px;
	}
	.tipsText{
		font-size: 16px;
		padding: 10px 0;
	}
	.btnItem{
		margin: 10px 0;
	}
</style>