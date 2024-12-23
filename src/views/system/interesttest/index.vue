<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      label-width="68px"
      @submit.native.prevent
    >
      <el-form-item prop="testName">
        <el-input
          v-model="queryParams.testName"
          placeholder="请输入量表名称"
          clearable
          @clear="handleClear"
          style="width: 200px"
          @keyup.enter="searchFun"
        />
      </el-form-item>
      <el-form-item prop="testOrder">
        <el-input
          v-model="queryParams.testOrder"
          placeholder="请输入量表字典"
          clearable
          @clear="handleClear"
          style="width: 200px"
          @keyup.enter="searchFun"
        />
      </el-form-item>
      <el-form-item>
        <div>
          <el-button type="primary" icon="Search" @click="searchFun"
            >搜索</el-button
          >
          <el-button icon="refresh" @click="resetQuery">重置</el-button>
        </div>
      </el-form-item>
      <el-row class="mb8">
        <el-button
          type="primary"
          plain
          @click="handleAdd"
          v-hasPermi="['system:interesttest:add']"
          >添加</el-button
        >
        <el-button
          type="danger"
          plain
          @click="handleDelete"
          v-hasPermi="['system:interesttest:remove']"
          >批量删除</el-button
        >
      </el-row>
    </el-form>
    <el-table
      :data="tableList"
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <template #empty>
        <div class="empty-box">
          <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
          <p class="noData">暂无数据~</p>
        </div>
      </template>
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column prop="testOrder" align="center" label="量表字典" />
      <el-table-column prop="testName" align="center" label="量表名称" />
      <el-table-column prop="testImage" align="center" label="量表缩略图">
        <template #default="scope">
          <div
            style="
              display: flex;
              align-items: center;
              height: 100%;
              justify-content: center;
            "
          >
            <img
              :src="scope.row.testImage"
              width="90"
              height="50"
              alt="封面图"
            />
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" align="center" label="创建时间" />
      <el-table-column prop="testType" align="center" label="量表类型">
        <template #default="scope">
          <p v-for="(item, index) in test_type">
            {{ item.value == scope.row.testType ? item.label : "" }}
          </p>
        </template>
      </el-table-column>

      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            v-hasPermi="['system:interesttest:remove']"
            @click="handleAddOption(scope.row)"
            >添加选项</el-button
          >
          <el-button
            link
            type="primary"
            v-hasPermi="['system:interesttest:edit']"
            @click="handleUpdate(scope.row)"
            >编辑</el-button
          >
          <el-button
            link
            type="primary"
            v-hasPermi="['system:interesttest:remove']"
            @click="handleDelete(scope.row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
    <!-- 趣味测评添加-->
    <el-drawer
      :title="title"
      v-model="open"
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
    >
      <div class="el-drawer-line"></div>
      <el-form
        ref="formAdd"
        style="margin-top: 20px"
        :model="addform"
        :rules="addrules"
        label-width="90px"
      >
        <el-form-item label="量表字典:" prop="testOrder" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addform.testOrder"
            placeholder="请输入量表名称"
            clearable
          />
        </el-form-item>
        <el-form-item label="量表名称:" prop="testName" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addform.testName"
            placeholder="请输入量表名称"
            clearable
          />
        </el-form-item>
        <el-form-item label="量表类型:" prop="testType" required>
          <el-radio-group
            class="el-drawer-input-width"
            v-model="addform.testType"
          >
            <el-radio v-for="(item, index) in test_type" :label="item.value">{{
              item.label
            }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="封面图片:" required prop="testImage">
          <el-upload
            :action="upload.url"
            accept="image/#"
            :before-upload="handleUploadImgBefore"
            class="avatar-uploader"
            :headers="upload.headers"
            :on-preview="handlePictureCardPreview"
            :on-remove="handleImgRemove"
            :on-success="handleUploadSuccess"
            :show-file-list="false"
          >
            <el-image
              v-if="addform.testImage"
              :src="addform.testImage"
              class="avatar"
              fit="cover"
            />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button :loading="loading" type="primary" @click="submitForm">
            <span v-if="!loading">提交</span>
            <span v-else>提交中...</span>
          </el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-drawer>
    <addoption
      v-if="testId"
      v-model:open="openChild"
      v-model:testType="testtype"
      v-model:testId="testId"
    ></addoption>
  </div>
</template>

<script setup>
import {
  interesttestList,
  addInteresttest,
  updateInteresttest,
  delInteresttest,
} from "@/api/system/scale";
import { getToken } from "@/utils/auth";
import { watchEffect, reactive } from "vue";
import addoption from "./addoption.vue";
const { proxy } = getCurrentInstance();
const { test_type } = proxy.useDict("test_type");
console.log(test_type);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  name: undefined,
});
const upload = reactive({
  // 设置上传的请求头部
  headers: { Authorization: "Bearer " + getToken() },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
});
const testtype = ref("");
const testId = ref("");
const openChild = ref(false);
const ids = ref("");
const tableList = ref([]);
const total = ref(0);
const title = ref("添加趣味量表");
const open = ref(false);
const addform = ref({
  testName: undefined,
  testOrder: undefined,
  testType: undefined,
  id: undefined,
  testImage: undefined,
});
const addrules = {
  testName: [{ required: true, message: "量表名称不能为空", trigger: "blur" }],
  testOrder: [{ required: true, message: "量表字典不能为空", trigger: "blur" }],
  testType: [{ required: true, message: "量表类型不能为空", trigger: "blur" }],
};
const fileType = ref(["png", "jpg", "jpeg", "JPG"]);
const handleAdd = () => {
  reset();
  open.value = true;
};
const handleDelete = (row) => {
  const rowIds = row.id || ids.value;
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      return delInteresttest(rowIds);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {});
};
const handleUploadImgBefore = (file) => {
  console.log(file, "000");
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
    addform.value.testImage = res.data.url;
  }
};
const searchFun = () => {
  queryParams.value.pageNum = 1;
  getList();
};
const resetQuery = () => {
  handleClear();
};
const cancel = () => {
  open.value = false;
};
const handleImgRemove = () => {};
const handleAddOption = (row) => {
  testId.value = "";
  openChild.value = true;
  testtype.value = row.testType;
  testId.value = row.id;
};
const handlePictureCardPreview = () => {};
const handleUpdate = (row) => {
  addform.value = JSON.parse(JSON.stringify(row));
  open.value = true;
};
const reset = () => {
  addform.value = {
    testName: undefined,
    testOrder: undefined,
    testType: undefined,
    id: undefined,
    testImage: undefined,
  };
  proxy.resetForm("formAdd");
};
const submitForm = () => {
  proxy.$refs["formAdd"].validate((valid) => {
    if (valid) {
      if (addform.value.id) {
        updateInteresttest(addform.value).then((response) => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addInteresttest(addform.value).then((res) => {
          proxy.$modal.msgSuccess("添加成功");
          open.value = false;
          getList();
        });
      }
    }
  });
};
const getList = async () => {
  await interesttestList(queryParams.value).then((res) => {
    total.value = res.total;
    tableList.value = res.rows;
  });
};
/** 选择条数  */
const handleSelectionChange = (selection) => {
  const rowIds = selection.map((item) => item.id);
  ids.value = rowIds.toString();
  console.log(ids.value);
};
const handleClear = () => {
  proxy.resetForm("queryForm");
  queryParams.value.pageNum = 1;
  getList();
};
getList();
</script>

<style>
.el-form--inline .el-form-item {
  margin-right: 15px;
}
</style>
<style scoped>
.avatar-uploader .avatar {
  width: 120px;
  height: 120px;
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
  width: 120px;
  height: 120px;
  text-align: center;
}
</style>
