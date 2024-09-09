<template>
  <!-- 导入弹出框 -->
  <el-dialog
    v-model="outerVisible"
    :title="BtnText"
    @close="handleClose"
    style="margin-top: 20vh !important; width: 400px"
  >
    <template #default>
      <div class="tipsTitle">导入说明：</div>
      <p class="tipsText">1.先下载模板文档</p>
      <el-button type="primary" plain @click="downLoadFun" :loading="loading"
        >下载模板</el-button
      >
      <div
        style="color: #d88208"
        class="tipsText"
        v-if="BtnText === '人员导入'"
      >
        <p v-if="specification == '0'">
          说明：人员账号生成规则是[自定义前缀+序列]，人员账号不需要填写，手机号、身份证号选填。
        </p>
        <p v-if="specification == '1'">
          说明：人员账号生成规则是[自定义前缀+年月日+序列]，人员账号不需要填写，手机号、身份证号选填。
        </p>
        <p v-if="specification == '2'">
          说明：人员账号生成规则是[手机号]，手机号必填。
        </p>
        <p v-if="specification == '3'">
          说明：人员账号生成规则是[身份证号]，身份证号必填。
        </p>
        <p v-if="specification == '4'">
          说明：人员账号生成规则是[自定义人员账号]，人员账号必填。
        </p>
        <p v-if="specification == '5'">
          说明：人员账号生成规则是[自定义前缀+自定义人员账号]，人员账号必填。
        </p>
      </div>
      <p class="tipsText">2.基于模板文档填入数据，并选择编辑后的文档</p>
      <el-upload
        ref="uploadRef"
        class="upload-demo"
        :headers="upload.headers"
        :action="action"
        :disabled="upload.isUploading"
        :on-progress="handleFileUploadProgress"
        :on-success="handleFileSuccess"
        :auto-upload="false"
        :limit="1"
      >
        <el-button class="btnItem" plain type="primary">选择文件</el-button>

        <div class="el-upload__tip">
          <span>仅允许导入xls、xlsx格式文件。</span>
        </div>
      </el-upload>
      <el-progress :percentage="progress"></el-progress>
      <p class="tipsText">3.点击导入按钮</p>
      <el-button type="primary" plain @click="importFun">
        {{ BtnText }}</el-button
      >
    </template>
  </el-dialog>
  <el-dialog
    v-model="centerDialogVisible"
    title="导入中...."
    width="500"
    align-center
  >
    <span>请不要切换到别的页面，等待导入完成。</span>
    <p v-if="BtnText === '人员导入'" > （说明：1000条人员记录导入耗时约四分钟。）</p>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="centerDialogVisible = false">
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { getToken } from "@/utils/auth";
import { getCurrentInstance, toRefs } from "vue";
const { proxy } = getCurrentInstance();
const props = defineProps({
  outerVisible: {
    type: Boolean,
  },
  upload: {
    type: Object,
  },
  specification: {
    type: String,
  },
  BtnText: {
    type: String,
  },
  rowId: {
    type: String,
  },
  action: String,
  downLoadUrl: String,
});
const centerDialogVisible = ref(false);
const progress = ref(0);
const loading = ref(false);
const emits = defineEmits();
const { outerVisible, upload, BtnText, action, downLoadUrl, specification } =
  toRefs(props);
const downLoadFun = () => {
  loading.value = true;
  if (BtnText.value === "导入组织") {
    window.open(
      "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E5%AF%BC%E5%85%A5%E7%BB%84%E7%BB%87%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%88.xlsx",
      "_self"
    );
  } else if (BtnText.value === "人员导入") {
    window.open(
      "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E4%BA%BA%E5%91%98%E5%AF%BC%E5%85%A5%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%88.xlsx",
      "_self"
    );
  } else {
    proxy.download(downLoadUrl.value, {}, `${BtnText.value}-${new Date().getTime()}.xlsx`)
  }
  loading.value = false;
};
const importFun = () => {
  proxy.$refs["uploadRef"].submit();
};
/**文件上传中处理 */
const handleFileUploadProgress = (event, file, fileList) => {
  // 更新进度条
  progress.value = (event.loaded / event.total) * 100;
  upload.value.isUploading = true;
  centerDialogVisible.value = true;
  //   proxy.$alert(
  //     "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>请不要切换到别的页面，等待导入完成。</div>",
  //     "导入中",
  //     { dangerouslyUseHTMLString: true }
  //   );
};
/** 文件上传成功处理 */
const handleFileSuccess = (response, file, fileList) => {
  upload.value.open = false;
  upload.value.isUploading = false;
  proxy.$refs["uploadRef"].handleRemove(file);
  proxy
    .$alert(
      "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" +
        response.msg +
        "</div>",
      "导入结果",
      { dangerouslyUseHTMLString: true }
    )
    .then(() => {
      handleClose();
    });
  centerDialogVisible.value = false;
  //handleClose();
};
const handleClose = () => {
  emits("update:outerVisible", !outerVisible);
  emits("childEvent", !outerVisible);
  progress.value = 0;
};
</script>

<style scoped>
.tipsTitle {
  font-size: 18px;
}
.tipsText {
  font-size: 16px;
  padding: 10px 0;
}
.btnItem {
  margin: 10px 0;
}
.upload-demo /deep/ .el-upload-list .el-progress {
  display: none !important;
}
.upload-demo /deep/ .el-upload-list .el-icon {
  display: none !important;
}
</style>
