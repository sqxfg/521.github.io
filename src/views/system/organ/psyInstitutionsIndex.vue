<!-- 心理机构的单位信息 -->

<template>
  <div class="app-containers">
    <div class="allTitle">
      <UniversalTitle :Title="'机构信息'"></UniversalTitle>
    </div>
    <el-form
      :model="data.info"
      ref="queryFormRef"
      label-width="108px"
      :rules="data.rules"
    >
      <el-form-item label="机构名片：">
        <el-upload
          :action="upload.url"
          :before-upload="handleUploadImgBefore"
          class="avatar-uploader"
          accept=".jpg,.jpeg,.png,"
          :disabled="data.show"
          :headers="upload.headers"
          :on-success="handleUploadSuccess"
          :show-file-list="false"
        >
          <el-image
            v-if="data.callingCard"
            :src="data.callingCard"
            class="avatar"
            fit="cover"
          />
          <div class="buUpload" v-if="!data.show">重新上传</div>
          <!-- <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>  -->
        </el-upload>
      </el-form-item>
      <div class="prompt">
        机构名片用于在客户详情中进行宣传展示，有利于维护自己良好形象!
      </div>
      <div v-if="!data.show">
        <div class="edit" v-if="data.disabled" @click="setData">
          编辑单位信息
        </div>
        <div class="setD" v-else>
          <div class="cancels" @click="cancel()">取消</div>
          <div @click="submit('queryFormRef')">确定</div>
        </div>
      </div>

      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="单位名称：">
            <el-input
              v-model="data.info.orgName"
              placeholder="请输入单位名称"
              disabled
              size="large"
            /> </el-form-item
        ></el-col>
        <el-col :span="12">
          <el-form-item label="联系人：" prop="linkMan">
            <el-input
              v-model="data.info.linkMan"
              placeholder="请输入联系人"
              :disabled="data.disabled"
              size="large"
            /> </el-form-item
        ></el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="单位性质：">
            <el-input
              v-model="data.info.orgNature"
              disabled
              size="large"
            /> </el-form-item
        ></el-col>
        <el-col :span="12">
          <el-form-item label="联系电话：" prop="linkMobile">
            <el-input
              onkeyup="value=value.replace(/[^\d]/g,'')"
              v-model="data.info.linkMobile"
              placeholder="请输入联系电话"
              :disabled="data.disabled"
              size="large"
            /> </el-form-item
        ></el-col> </el-row
      ><el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="单位地址：" prop="areaRegion">
            <el-input
              v-model="data.info.areaRegion"
              disabled
              size="large"
              @keyup.enter="handleQuery"
            /> </el-form-item
        ></el-col>
        <el-col :span="12">
          <el-form-item label="邮箱：" prop="email">
            <el-input
              v-model="data.info.email"
              placeholder="请输入邮箱"
              :disabled="data.disabled"
              size="large"
              @keyup.enter="handleQuery"
            /> </el-form-item
        ></el-col> </el-row
      ><el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="详细地址：" prop="areaAddress">
            <el-input
              v-model="data.info.areaAddress"
              placeholder="请输入详细地址"
              disabled
              size="large"
              @keyup.enter="handleQuery"
            /> </el-form-item
        ></el-col>
        <el-col :span="12">
          <el-form-item label="官方网址：">
            <el-input
              v-model="data.info.website"
              placeholder="请输入官方网址"
              :disabled="data.disabled"
              size="large"
              @keyup.enter="handleQuery"
            /> </el-form-item
        ></el-col>
      </el-row>
      <el-row :gutter="24" v-if="data.type == 1">
        <el-col :span="12">
          <el-form-item label="合作状态：">
            <el-input
              v-model="data.info.status"
              disabled
              size="large"
            /> </el-form-item
        ></el-col>
        <el-col v-if="data.type == 1" :span="12">
          <el-form-item label="合作期限：">
            <el-input
              v-model="data.info.termCooperation"
              disabled
              size="large"
            /> </el-form-item
        ></el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <el-form-item label="单位简介：" prop="introduce">
            <el-input
              v-model="data.info.introduce"
              placeholder="请输入单位简介"
              :disabled="data.disabled"
              style="height: 150px"
              :autosize="{ minRows: 12, maxRows: 24 }"
              type="textarea"
              size="large"
              @keyup.enter="handleQuery"
            /> </el-form-item
        ></el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script setup>
import {
  getMindOrgInfos,
  updateMindOrg,
  getBindingOrgInfo,
} from "@/api/cooperate";

import { getStorage, getToken } from "@/utils/auth";
import { getCurrentInstance, onMounted, reactive, ref } from "vue";
const { proxy } = getCurrentInstance();
const upload = reactive({
  // 设置上传的请求头部
  headers: { Authorization: "Bearer " + getToken() },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
});

const data = reactive({
  type: "0", //1客户查看已合作单位  0其他
  show: false,
  disabled: true,
  info: {},
  callingCard: new URL("@/assets/bigScreen/mapImage.png", import.meta.url).href,
  rules: {
    linkMan: [
      {
        required: true,
        message: "联系人不能为空",
        trigger: "blur",
      },
    ],
    linkMobile: [
      {
        required: true,
        message: "联系电话不能为空",
        trigger: "blur",
      },
    ],
    email: [
      {
        required: true,
        message: "邮箱不能为空",
        trigger: "blur",
      },

      { type: "email", message: "请输入正确的邮箱地址", trigger: "blur" },
    ],
    website: [
      {
        required: true,
        message: "官网地址不能为空",
        trigger: "blur",
      },
    ],
    introduce: [
      {
        required: true,
        message: "单位简介不能为空",
        trigger: "blur",
      },
    ],
  },
});

onMounted(() => {
  getDetail();
});
const fileType = ref(["png", "jpg", "jpeg", "JPG"]);
const handleUploadImgBefore = (file) => {
  const fileName = file.name.split(".");
  const fileExt = fileName[fileName.length - 1];
  const isTypeOk = fileType.value.indexOf(fileExt) >= 0;
  if (!isTypeOk) {
    proxy.$modal.msgError(
      `文件格式不正确, 请上传${fileType.value.join("/")}格式文件!`
    );
    return false;
  }
};
const handleUploadSuccess = (res, file) => {
  if (res.code === 200) {
    data.callingCard = res.data.url;
    let list = {
      orgId: data.info.id,
      callingCard: data.callingCard,
    };
    updateMindOrg(list).then((res) => {
      if (res.data) {
        proxy.$modal.msgSuccess("上传成功");
        getDetail();
      } else {
        proxy.$modal.msgError(res.msg);
      }
    });
  }
};
const cancel = () => {
  getDetail();
  data.disabled = true;
};
const setData = () => {
  data.disabled = false;
};
const queryFormRef = ref();
const submit = async (roleRef) => {
  await proxy.$refs[roleRef].validate((valid, fields) => {
    if (valid) {
      let list = {
        orgId: data.info.orgId,
        introduce: data.info.introduce,
        website: data.info.website,
        email: data.info.email,
        linkMobile: data.info.linkMobile,
        linkMan: data.info.linkMan,
      };
      updateMindOrg(list).then((res) => {
        if (res.data) {
          proxy.$modal.msgSuccess("操作成功");
          getDetail();
        } else {
          proxy.$modal.msgError(res.msg);
        }
        data.disabled = true;
      });
    } else {
      return;
    }
  });
};
const getDetail = () => {
  let orgId = proxy.$route.query.orgId;
  data.type = proxy.$route.query.type;
  if (data.type == "1") {
    data.show = true;
    getBindingOrgInfo(orgId).then((res) => {
      data.info = res.data;
      data.info.orgNature = "心理机构";

      data.info.status =
        data.info.status == 0
          ? "待审核"
          : data.info.status == 1
          ? "未开始"
          : data.info.status == 2
          ? "服务中"
          : data.info.status == 3
          ? "已到期"
          : data.info.status == 4
          ? "已终止"
          : data.info.status == 5
          ? "已驳回"
          : "";
    });
  } else {
    if (orgId) {
      data.show = true;
      getMindOrgInfos(orgId).then((res) => {
        data.info = res.data;
        data.info.status =
          data.info.status == 0
            ? "待审核"
            : data.info.status == 1
            ? "未开始"
            : data.info.status == 2
            ? "服务中"
            : data.info.status == 3
            ? "已到期"
            : data.info.status == 4
            ? "已终止"
            : data.info.status == 5
            ? "已驳回"
            : "";
        data.info.orgNature = "心理机构";
        console.log(data.info);
      });
    } else {
      data.show = false;
      getMindOrgInfos("").then((res) => {
        data.info = res.data;
        data.info.orgNature = "心理机构";
      });
    }
  }
};
</script>

<style lang="scss">
.app-containers {
  width: 88vw;
  min-height: 91vh;
  margin: 20px;
  padding: 20px;
  background-color: #fff;
  .allTitle {
    display: flex;
    margin-bottom: 24px;
    .line {
      width: 3px;
      height: 15px;
      background-color: #3794fe;
      margin: 0.75vh 5px 0 0;
    }
    .title {
      font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
      font-weight: normal;
      font-size: 16px;
      color: #282d30;
      line-height: 28px;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
  }
  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
  }
  .buUpload {
    margin: -2% 0 0 2%;
    width: 50vw;
    color: #3794fe;
    cursor: pointer;
  }
  .prompt {
    margin: -3% 0 3% 12%;
    color: #999999;
  }
  .edit {
    width: 100%;
    text-align: right;
    color: #3794fe;
    cursor: pointer;
    margin-bottom: 1%;
  }
}
:deep(.el-input) {
  width: 80% !important;
}
.setD {
  display: flex;
  color: #3794fe;
  cursor: pointer;

  justify-content: flex-end;
  margin-bottom: 1%;
  .cancels {
    color: #3794fe;
    margin-right: 1vw;
  }
}
</style>
