<template>
	<div>
		<!-- 图片上传 -->
		<el-upload :action="uploadFileUrl" accept="image/#"
			:before-upload="handleUploadImgBefore" 
			class="avatar-uploader"
			:headers="headers"
			:on-error="handleUploadError"
			:on-success="handleUploadSuccess"
			 :on-preview="handlePictureCardPreview"
			:on-remove="handleRemove"
			:show-file-list="false">
			<el-image v-if="ImageUrl" :src="ImageUrl" class="avatar" fit="cover" />
			<el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
		</el-upload>
		<template v-for="item in sys_file_type">
		<div v-if="item.value=='0'">
			<el-upload action="#" accept="" :before-upload="handleUploadVideoBefore" class="avatar-uploader"  :show-file-list="false">
				<el-button>选择音频</el-button>
				<!-- <el-icon  class="avatar-uploader-icon"><Plus /></el-icon> -->
				<template #tip>
					<div> {{videoName}}</div>
				</template>
			</el-upload>
			
			<el-button @click="handleVideoUpload">开始上传</el-button>
			<div>
				 <el-progress :text-inside="true" :stroke-width="20" :percentage="uploadPercent" />
			</div>
		</div>
		<div v-else>
			<div>99999</div>
		</div>
		</template>
	</div>
</template>

<script setup>
	import {getVideoUploadAuth,locationFileUpload} from "@/api/system/ALYFileUpload"
	import { getToken } from "@/utils/auth";
	const { proxy } = getCurrentInstance();
	const  {sys_file_type}  = proxy.useDict("sys_file_type");
	const uploadFileUrl = ref(import.meta.env.VITE_APP_BASE_API + "/file/upload");
	const headers = ref({ Authorization: "Bearer " + getToken() });
	//图片上传成功后的地址
	const ImageUrl=ref()
	const uploadImageName=ref()
	const videoFile=ref();
	const videoName=ref()
	/* 获取阿里云 上传实例 */
	const initUploader = () => {
		return new AliyunUpload.Vod({
			// userID，必填，您可以使用阿里云账号访问账号中心（https://account.console.aliyun.com/），即可查看账号ID
			userId: "1562989147927298",
			// 上传到视频点播的地域，默认值为'cn-shanghai'，
			//eu-central-1，ap-southeast-1
			region: "",
			// 分片大小默认1 MB，不能小于100 KB（100*1024）
			partSize: 1048576,
			// 并行上传分片个数，默认5
			parallel: 5,
			// 网络原因失败时，重新上传次数，默认为3
			retryCount: 3,
			// 网络原因失败时，重新上传间隔时间，默认为2秒
			retryDuration: 2,
			// 开始上传
			'onUploadstarted': function(uploadInfo) {},
			// 文件上传成功
			'onUploadSucceed': function(uploadInfo) {},
			// 文件上传失败
			'onUploadFailed': function(uploadInfo, code, message) {},
			// 文件上传进度，单位：字节
			'onUploadProgress': function(uploadInfo, totalSize, loadedPercent) {},
			// 上传凭证或STS token超时
			'onUploadTokenExpired': function(uploadInfo) {},
			// 全部文件上传结束
			'onUploadEnd': function(uploadInfo) {}
		});
	}
	const handleUploadImgBefore=(file)=>{
		if (file.type.indexOf("image/") == -1) {
		  proxy.$modal.msgError("文件格式错误，请上传图片类型,如：JPG，PNG后缀的文件。");
		  return false
		}
	}
	//图片 上传失败
	function handleUploadError(err) {
	  proxy.$modal.msgError("上传文件失败");
	}
	
	// 图片 上传成功回调
	function handleUploadSuccess(res, file) {
		console.log(res,"ss")
	  if (res.code === 200) {
		  ImageUrl.value=res.data.url
	  } else {
	    number.value--;
	    proxy.$modal.closeLoading();
	    proxy.$modal.msgError(res.msg);
	    proxy.$refs.fileUpload.handleRemove(file);
	   // uploadedSuccessfully();
	  }
	}
	const handlePictureCardPreview=()=>{
		
	}
	const handleRemove=()=>{
		
	}
	//上传video 之前 获取video 信息
	const handleUploadVideoBefore=(file)=>{
		console.log(file,"000file")
		videoFile.value=file;
		videoName.value=file.name;
		getInputURL(file)
		return false
		//return false
	}
	function getInputURL(file) {
	  const url = null;
	
	  let URL=window||window.URL||window.webkitURL;
	   console.log(file,window,"ppppp")
	  url = URL.createOjcectURL(file);
	  console.log("12323")
	}
	const videoFileId=ref();
	const uploadPercent=ref()
//	开始上传视频
	const handleVideoUpload = (option) => {
		console.log(option,"00000")
		/* 1.获取上传实例 */
		const uploader=initUploader()
		console.log(uploader,"12")
		/* 2.添加上传文件 */
		uploader.addFile(videoFile.value)
		/* 3.获取上传凭证 */
		if(!ImageUrl.value){
			  proxy.$modal.msgError("请先选择封面图片");
			  return false
		}
		uploader.options.onUploadstarted= async (uploadInfo)=>{
			const sendData={
				name:videoFile.value.name,
				title:'tiantianxaingshang',
				coverUrl:ImageUrl.value
			}
			const {data}= await getVideoUploadAuth(sendData);
			const { uploadAuth,uploadAddress, videoId } = data;
			uploader.setUploadAuthAndAddress(uploadInfo,uploadAuth,uploadAddress,videoId)
			videoFileId.value = videoId
			console.log(data)
		}
		/* 4.开始上传 */
		uploader.startUpload()
		// 5.获取上传进度值
		uploader.options.onUploadProgress = (uploadInfo, totalSize, loadedPercent)=>{
			uploadPercent.value = loadedPercent * 100
		}
	}
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
<style>
	.avatar-uploader .el-upload {
	  border: 1px dashed var(--el-border-color);
	  border-radius: 6px;
	  cursor: pointer;
	  position: relative;
	  overflow: hidden;
	  transition: var(--el-transition-duration-fast);
	}
	.avatar-uploader .el-upload:hover {
	  border-color: var(--el-color-primary);
	}
	
	.el-icon.avatar-uploader-icon {
	  font-size: 28px;
	  color: #8c939d;
	  width: 178px;
	  height: 178px;
	  text-align: center;
	}
</style>