<template>
  <div>
    <template v-for="item in sys_file_type">
      <div v-if="item.value == '0'" style="display: flex">
        <el-upload
          action="#"
          accept=""
          :before-upload="handleUploadVideoBefore"
          class="avatar-uploader"
          :show-file-list="false"
        >
          <el-button type="primary" plain>{{ btntitle }}</el-button>
          <template #tip>
            <span style="margin-left: 15px">
              {{ videoName ? videoName : FileName }}</span
            >
            <div class="progressBox">
              <el-progress v-if="showProgress" :percentage="uploadPercent"/>
            </div>
          </template>
        </el-upload>

      </div>
      <div v-else>
        <!-- 本地上传 -->
        <el-upload
          :action="upload.url"
          accept=""
          :before-upload="handleUploadBefore"
          class="avatar-uploader"
          :headers="upload.headers"
          :on-success="handleUploadSuccess"
          :show-file-list="false"
        >
          <el-button type="primary" plain :loading="loading">
            <span v-if="!loading">{{ btntitle }}</span>
            <span v-else>上传中</span>
          </el-button>
          <template #tip>
            <span style="margin-left: 15px">
              {{ videoName ? videoName : FileName }}</span
            >
          </template>
        </el-upload>
      </div>
    </template>
  </div>
</template>

<script setup>
import { Eleme } from "@element-plus/icons-vue";
import {
  getVideoUploadAuth,
  locationFileUpload,
} from "@/api/system/ALYFileUpload";
import { getToken } from "@/utils/auth";
const { proxy } = getCurrentInstance();
const { sys_file_type } = proxy.useDict("sys_file_type");
console.log(sys_file_type, "sys_file_type-----");
const uploadFileUrl = ref(import.meta.env.VITE_APP_BASE_API + "/file/upload");
const headers = ref({ Authorization: "Bearer " + getToken() });
//图片上传成功后的地址
//const ImageUrl=ref()
const uploadImageName = ref();
const videoFile = ref();
const videoName = ref();
const loading = ref(false);
const showProgress = ref(false)
const props = defineProps({
  btntitle: String,
  filename: String,
  ImageUrl: String,
  Title: String,
  videoIds: String,
  typeVal: String,
  FileName: String,
  positiveGrowth: String,
});
const upload = reactive({
  // 设置上传的请求头部
  headers: { Authorization: "Bearer " + getToken() },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
});
const emits = defineEmits();
const {
  btntitle,
  ImageUrl,
  Title,
  videoIds,
  typeVal,
  FileName,
  positiveGrowth,
} = toRefs(props);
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
    onUploadstarted: function (uploadInfo) {},
    // 文件上传成功
    onUploadSucceed: function (uploadInfo) {},
    // 文件上传失败
    onUploadFailed: function (uploadInfo, code, message) {},
    // 文件上传进度，单位：字节
    onUploadProgress: function (uploadInfo, totalSize, loadedPercent) {},
    // 上传凭证或STS token超时
    onUploadTokenExpired: function (uploadInfo) {},
    // 全部文件上传结束
    onUploadEnd: function (uploadInfo) {},
  });
};
const handleUploadImgBefore = (file) => {
  if (file.type.indexOf("image/") == -1) {
    proxy.$modal.msgError(
      "文件格式错误，请上传图片类型,如：JPG，PNG后缀的文件。"
    );
    return false;
  }
};
//图片 上传失败
function handleUploadError(err) {
  proxy.$modal.msgError("上传文件失败");
}
const videoType = ref([
  "AVI",
  "avi",
  "ASF",
  "asf",
  "WMV",
  "wmv",
  "AVS",
  "avs",
  "FLV",
  "flv",
  "MKV",
  "mkv",
  "MOV",
  "mov",
  "3GP",
  "3gp",
  "mp4",
  "MP4",
  "MPG",
  "mpg",
  "MPEG",
  "mpeg",
  "DAT",
  "dat",
  "OGM",
  "ogm",
  "VOB",
  "vob",
  "RM",
  "rm",
  "RMVB",
  "rmvb",
  "TS",
  "ts",
  "TP",
  "tp",
  "IFO",
  "ifo",
  "NSV",
  "nsv",
]);
const audioType = ref([
  "mp3",
  "MP3",
  "AAC",
  "aac",
  "WAV",
  "wav",
  "WMA",
  "wma",
  "CDA",
  "cda",
  "FLAC",
  "flac",
  "M4A",
  "m4a",
  "MID",
  "mid",
  "MKA",
  "mka",
  "MP2",
  "mp2",
  "MPA",
  "mpa",
  "MPC",
  "mpc",
  "APE",
  "ape",
  "OFR",
  "ofr",
  "OGG",
  "ogg",
  "RA",
  "ra",
  "WV",
  "wv",
  "TTA",
  "tta",
  "AC3",
  "ac3",
  "DTS",
  "dts",
]);
const handleUploadBefore = (file) => {
  console.log(file, "oooo");
  let fileType = [];
  if (typeVal.value == "1") {
    fileType = audioType.value;
  }
  if (typeVal.value == "2"||typeVal.value == "3") {
    fileType = videoType.value;
  }
  const fileName = file.name.split(".");
  const fileExt = fileName[fileName.length - 1];
  const isTypeOk = fileType.indexOf(fileExt) >= 0;

  if (!isTypeOk) {
    proxy.$modal.msgError(
      `文件格式不正确, 请上传${fileType.join("/")}格式文件!`
    );
    return false;
  } else {
    loading.value = true;
  }
};
//上传成功回调
function handleUploadSuccess(res, file) {
  console.log(res, "ss");
  if (res.code === 200) {
    loading.value = false;
    ImageUrl.value = res.data.url;
    videoName.value = res.data.name;
    emits("update:filename", res.data.name);
    emits("update:videoIds", res.data.url);
    emits("sendVideoId", res.data.url);
  } else {
    proxy.$modal.closeLoading();
    proxy.$modal.msgError(res.msg);
    proxy.$refs.fileUpload.handleRemove(file);
    // uploadedSuccessfully();
  }
}
const handlePictureCardPreview = () => {};
const handleRemove = () => {};
//上传video 之前 获取video 信息
const handleUploadVideoBefore = (file) => {
  console.log(file,'上传前');
  showProgress.value = false
  let fileType = [];
  if (typeVal.value == "1") {
    fileType = audioType.value;
  }
  if (typeVal.value == "2"||typeVal.value == "3") {
    fileType = videoType.value;
  }
  const fileName = file.name.split(".");
  const fileExt = fileName[fileName.length - 1];
  const isTypeOk = fileType.indexOf(fileExt) >= 0;
  const fileSize = file.size/(1024*1024)
  if (!ImageUrl.value && !positiveGrowth.value) {
    proxy.$modal.msgError("请先选择封面图片");
    return false;
  }
  if (!Title.value && !positiveGrowth.value) {
    proxy.$modal.msgError("请先填写标题");
    return false;
  }
  if(fileSize > 300){
    proxy.$modal.msgError(
      `该文件过大不能上传，请上传300M以内的文件`
    );
    return false;
  }
  if (!isTypeOk) {
    proxy.$modal.msgError(
      `文件格式不正确, 请上传${fileType.join("/")}格式文件!`
    );
    return false;
  } else {
    loading.value = true;
  }
  videoFile.value = file;
  videoName.value = file.name;
  emits("update:btntitle", "修改文件");
  emits("update:filename", file.name);
  handleVideoUpload();
  return false;
};
const videoFileId = ref();
const uploadPercent = ref();
//	开始上传视频
const handleVideoUpload = (option) => {
  console.log(option, "开始上传视频");
  showProgress.value = true
  /* 1.获取上传实例 */
  const uploader = initUploader();
  console.log(uploader, "12");
  /* 2.添加上传文件 */
  uploader.addFile(videoFile.value);
  /* 3.获取上传凭证 */
  uploader.options.onUploadstarted = async (uploadInfo) => {
    const sendData = {
      name: videoFile.value.name,
      title: Title.value,
      coverUrl: ImageUrl.value,
    };
    const { data } = await getVideoUploadAuth(sendData);
    const { uploadAuth, uploadAddress, videoId } = data;
    uploader.setUploadAuthAndAddress(
      uploadInfo,
      uploadAuth,
      uploadAddress,
      videoId
    );
    videoFileId.value = videoId;
    emits("update:videoIds", videoId);
    emits("sendVideoId", videoId);
    console.log(data);
  };
  /* 4.开始上传 */
  uploader.startUpload();
  // 5.获取上传进度值
  uploader.options.onUploadProgress = (
    uploadInfo,
    totalSize,
    loadedPercent
  ) => {
    uploadPercent.value = parseInt(loadedPercent * 100);
    console.log(uploadPercent.value);
  };
};
defineExpose({ handleVideoUpload });
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
<style scoped>
.avatar-uploader .el-upload {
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
.progressBox{

}
</style>
