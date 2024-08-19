<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
      @submit.native.prevent
    >
      <el-form-item prop="subject ">
        <el-input
          v-model="queryParams.subject"
          placeholder="请输入问题标题"
          @keyup.enter="handleQuery"
          style="width: 200px"
        />
      </el-form-item>
      <el-form-item prop="pickerVal">
        <el-date-picker
          @change="pickerChange"
          v-model="pickerVal"
          type="daterange"
          value-format="YYYY-MM-DD"
          start-placeholder="添加开始时间"
          end-placeholder="添加结束时间"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row class="mb8">
      <el-button
        type="primary"
        plain
        @click="handleAddFun"
        v-hasPermi="['system:issueManage:add']"
        >添加</el-button
      >
      <el-button
        type="danger"
        plain
        @click="handleDelete"
        v-hasPermi="['system:issueManage:remove']"
        >批量删除</el-button
      >
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>
    <el-table
      :data="tableList"
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column type="index" width="50" align="center" label="序号" />
      <el-table-column prop="subject" align="center" label="问题名称" />
      <el-table-column
        prop="cname"
        align="center"
        label="分类名称"
      ></el-table-column>
      <el-table-column prop="softwarebrand" align="center" label="终端名称">
        <template #default="scope">
          <p v-for="(item, index) in sys_software_brand">
            {{ item.value == scope.row.softwarebrand ? item.label : "" }}
          </p>
        </template>
      </el-table-column>
      <el-table-column prop="enable " align="center" label="是否启用">
        <template #default="scope">
          <p v-for="(item, index) in sys_tag_enable">
            {{ item.value == scope.row.enable ? item.label : "" }}
          </p>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" align="center" label="添加时间" />
      <el-table-column
        label="操作"
        align="center"
        width="150"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button link type="primary" @click="handleLook(scope.row)"
            >查看</el-button
          >
          <el-button
            link
            type="primary"
            v-hasPermi="['system:issueManage:remove']"
            @click="handleDelete(scope.row)"
            >删除</el-button
          >
          <el-button
            link
            type="primary"
            v-hasPermi="['system:issueManage:edit']"
            @click="handleUpdate(scope.row)"
            >编辑</el-button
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
    <el-drawer
      :title="title"
      v-model="open"
      @close="handleClose"
      size="50vw"
      modal-class="custom-drawer-modal"
    >
      <el-form
        ref="addformRef"
        :model="addform"
        :rules="addrules"
        class="el-form"
        label-width="100px"
        style="width: 95%"
      >
        <el-form-item prop="softwarebrand" label="终端名称:">
          <el-select
            v-model="addform.softwarebrand"
            style="width: 100%"
            placeholder="请选择终端名称"
            @change="softSelectChange"
          >
            <el-option
              v-for="item in sys_software_brand"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="分类名称:" prop="growtagId" required>
          <el-select
            v-model="addform.growtagId"
            style="width: 100%"
            placeholder="请选择分类名称"
          >
            <el-option
              v-for="item in tagList"
              :key="item.growTagId"
              :label="item.cname"
              :value="item.growTagId"
            />
          </el-select>
        </el-form-item>

        <el-form-item prop="subject" label="题目:">
          <el-input v-model="addform.subject" placeholder="请输入问题标题" />
        </el-form-item>
        <el-form-item label="图片上传:" prop="icon">
          <el-upload
            :action="upload.url"
            accept="image/#"
            :before-upload="handleUploadImgBefore"
            :on-preview="handlePictureCardPreview"
            :on-remove="handleRemove"
            v-model:file-list="coverSrcList"
            class="avatar-uploader"
            list-type="picture-card"
            :headers="upload.headers"
            :on-success="handleUploadSuccess1"
          >
            <!-- <el-image v-if="addform.coverSrc" :src="addform.coverSrc" class="avatar" fit="cover" /> -->
            <el-icon
              class="avatar-uploader-icon"
              style="display: flex; flex-direction: column"
            >
              <p><Plus /></p>
              <p style="font-size: 12px; color: #eb6100; line-height: 14px">
                图片最多上传12张图片，图片最少上传4张
              </p>
            </el-icon>
          </el-upload>
          <el-dialog v-model="dialogVisible">
            <img
              w-full
              :src="dialogImageUrl"
              alt="Preview Image"
              style="width: 90%"
            />
          </el-dialog>
        </el-form-item>
        <el-form-item label="封面:" prop="coverSrc">
          <el-upload
            :action="upload.url"
            accept="image/#"
            :before-upload="handleUploadImgBefore"
            class="avatar-uploader"
            :headers="upload.headers"
            :on-success="handleUploadSuccess"
            :show-file-list="false"
          >
            <el-image
              v-if="addform.coverSrc"
              :src="addform.coverSrc"
              class="avatar"
              fit="cover"
            />
            <el-icon v-else class="avatar-uploader-icon">
              <Plus />
            </el-icon>
          </el-upload>
        </el-form-item>
        <el-form-item label="视频文件:" prop="fileName">
          <uploadALY
            ref="uploadALYRef"
            v-model:ImageUrl="addform.coverSrc"
            v-model:btntitle="btnTitle"
            v-model:FileName="addform.fileName"
            @sendVideoId="getVideoId"
            v-model:videoIds="videoId"
            v-model:typeVal="typeValue"
            v-model:filename="addform.fileName"
            v-model:Title="addform.title"
            v-model:positiveGrowth="positiveGrowth"
          >
          </uploadALY>
        </el-form-item>
        <div class="addtipDiv">心理阻力问题及解决办法</div>
        <template v-for="(item, index) in optionsList">
          <el-form-item prop="options" :label="'问题' + (index + 1) + ':'">
            <el-input
              v-model="item.question"
              placeholder="请输入问题描述"
              maxlength="100"
              show-word-limit
            />
          </el-form-item>
          <el-form-item prop="solution" label="解决办法:">
            <el-input
              v-model="item.solution"
              type="textarea"
              placeholder="请输入解决办法"
              maxlength="500"
              show-word-limit
            />
          </el-form-item>
        </template>
        <el-form-item required>
          <el-button type="primary" plain @click="addOptionsFun"
            >添加选项</el-button
          >
          <el-button type="danger" plain @click="deleteOptonFun"
            >删除选项</el-button
          >
        </el-form-item>
        <el-form-item prop="learnMore " label="了解更多:">
          <el-input
            v-model="addform.learnMore"
            type="textarea"
            placeholder="请输入"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
        <el-form-item prop="enable" label="是否启用:">
          <el-radio-group v-model="addform.enable">
            <el-radio
              v-for="(item, index) in sys_tag_enable"
              size="large"
              :label="item.value"
              >{{ item.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer" style="margin-top: 100px">
        <el-button :loading="loading" type="primary" @click="submitForm">
          <span v-if="!loading">提交</span>
          <span v-else>提交中...</span>
        </el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-drawer>
    <el-drawer
      title="查看详情"
      v-model="openInfo"
      @close="handleCloseInfo"
      size="92vw"
      modal-class="custom-drawer-modal"
    >
      <el-descriptions
        :column="1"
        :size="size"
        label-align="right"
        direction="horizontal"
        :style="blockMargin"
      >
        <el-descriptions-item label="分类名称:">{{
          dataInfo.cname
        }}</el-descriptions-item>
        <el-descriptions-item label="终端名称:">
          <span v-for="item in sys_software_brand">{{
            item.value == dataInfo.softwarebrand ? item.label : ""
          }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="问题标题:">{{
          dataInfo.subject
        }}</el-descriptions-item>
        <el-descriptions-item label="是否启用:"
          ><span v-for="item in sys_tag_enable">{{
            item.value == dataInfo.enable ? item.label : ""
          }}</span></el-descriptions-item
        >
        <el-descriptions-item label="问题类型:">
          <span v-for="item in sys_issue_choice_type">{{
            item.value == dataInfo.choiceType ? item.label : ""
          }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="选项描述:">
          <div v-for="(item, index) in dataInfo.optionList">
            {{ index + 1 }} 、 {{ item }}
          </div>
        </el-descriptions-item>
      </el-descriptions>
    </el-drawer>
  </div>
</template>

<script setup>
import {
  getTagLists,
  addPositiveGrowth,
  getPositiveGrowthList,
  PositiveGrowthEdit,
  PositiveGrowthInfo,
  PositiveGrowthDelete,
  getPGrowthDictList,
  getModuleLists,
} from "@/api/system/growTitle";
import { onMounted } from "vue";
import uploadALY from "@/components/uploadALY";
import { getStorage, getToken } from "@/utils/auth";
const size = ref("");
const blockMargin = computed(() => {
  const marginMap = {
    large: "32px",
    default: "28px",
    small: "24px",
  };
  return {
    marginTop: marginMap[size.value] || marginMap.default,
    fontSize: marginMap[size.value] || marginMap.default,
  };
});
const { proxy } = getCurrentInstance();
const positiveGrowth = ref("1");
const {
  sys_file_type,
  sys_software_brand,
  sys_tag_enable,
  sys_issue_choice_type,
} = proxy.useDict(
  "sys_file_type",
  "sys_software_brand",
  "sys_tag_enable",
  "sys_issue_choice_type"
);
const btnTitle = ref("选择视频文件");
const uploadALYRef = ref();
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  subject: undefined, //标题分类名称
  params: {
    beginTime: undefined, //发布开始时间
    endTime: undefined, //发布结束时间
  },
});
const tagList = ref([]);
const dataInfo = ref({});
const srcList = ref([]);
const rowIds = ref("");
const moduleList = ref([]);
const softwareVal = ref("");
const open = ref(false);
const videoId = ref();
const getVideoId = (val) => {
  sys_file_type.value.forEach((item) => {
    if (item.value == "0") {
      videoId.value = val;
    } else {
      addform.url = val;
    }
  });
};
const upload = reactive({
  // 设置上传的请求头部
  headers: { Authorization: "Bearer " + getToken() },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
});
const optionsList = ref([{ question: "", solution: "" }]);
const optionTypeList = ref([
  { label: "多选", value: "0" },
  { label: "单选", value: "1" },
]);
const total = ref(0);
const showSearch = ref(true);
const tableList = ref([]);
const title = ref("新增问题");
const addform = ref({
  softwarebrand: undefined, // 软件名称值
  growtagId: undefined, // 分类ID
  subject: undefined, // 题目
  coverSrc: undefined, // 封面图片
  pictures: [], // 【】 图片
  questAndAnsList: [], // {question solution} 题目和答案列表
  learnMore: undefined, // 了解更多
  fileName: undefined, //文件名（只有上传音视频的时候才有）
  enable: undefined, // 是否启用 0启用 1 关闭 默认启用
  id: undefined,
  url: undefined, // 文件地址（只有上传音视频的时候才有）
  type: undefined,
});
const typeValue = ref("2");

const openInfo = ref(false);
const pickerVal = ref("");
const loading = ref(false);
const addrules = ref({
  softwarebrand: [
    { required: true, message: "软件名称不能为空", trigger: "blur" },
  ],
  cname: [{ required: true, message: "分类名称不能为空", trigger: "blur" }],
  //module: [{ required: true, message: "模块不能为空", trigger: "blur" }],
  enable: [{ required: true, message: "是否启用不能为空", trigger: "blur" }],
});
const coverSrcList = ref([]);
const dialogVisible = ref(false);
const dialogImageUrl = ref("");
/* 方法区域================================ */
const handleRemove = (uploadFile, uploadFiles) => {
  console.log(uploadFile, uploadFiles, "888");
};

const handlePictureCardPreview = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url;
  dialogVisible.value = true;
};
const addOptionsFun = () => {
  if (optionsList.value.length >= 6) {
    proxy.$modal.msgError("最多添加6个问题");
    return false;
  }
  optionsList.value.push({ question: "", solution: "" });
};
const deleteOptonFun = () => {
  if (optionsList.value.length <= 1) {
    return false;
  }
  optionsList.value.splice(optionsList.value.length - 1, 1);
};
const handleSelectionChange = (selection) => {
  rowIds.value = selection.map((item) => item.id);
};
const softSelectChange = (val, el) => {
  if (val) {
    console.log(val, el, "val");
    softwareVal.value = val;
    getTagList(val);
  }
};
//时间选择监听
const pickerChange = (val) => {
  queryParams.value.params = {
    beginTime: val[0],
    endTime: val[1],
  };
};
const reset = () => {
  addform.value = {
    softwarebrand: undefined, // 软件名称值
    growtagId: undefined, // 分类ID
    subject: undefined, // 题目
    coverSrc: undefined, // 封面图片
    pictures: [], // 【】 图片
    questAndAnsList: [], // {question solution} 题目和答案列表
    learnMore: undefined, // 了解更多
    fileName: undefined, //文件名（只有上传音视频的时候才有）
    enable: undefined, // 是否启用 0启用 1 关闭 默认启用
    id: undefined,
  };
  optionsList.value = [{ question: "", solution: "" }];
  proxy.resetForm("addformRef");
};
//搜索
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};
//重置
const resetQuery = () => {
  pickerVal.value = "";
  queryParams.value.subject = "";
  queryParams.value.params.beginTime = undefined;
  queryParams.value.params.endTime = undefined;
  proxy.resetForm("queryFormRef");
  queryParams.value.pageNum = 1;
  getList();
};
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
const handleUploadSuccess1 = (res, file) => {
  if (res.code === 200) {
    // addform.value.coverSrc = res.data.url;
    //coverSrcList.value.push(res.data.url)
  }
};
const handleUploadSuccess = (res, file) => {
  if (res.code === 200) {
    addform.value.coverSrc = res.data.url;
    //coverSrcList.value.push(res.data.url)
  }
};
const handleLook = (e) => {
  openInfo.value = true;
  srcList.value = [];
  PositiveGrowthInfo(e.id).then((res) => {
    dataInfo.value = res.data;
    srcList.value.push(res.data.icon);
  });
};
//shanchu
const handleDelete = (e) => {
  const Ids = e.id || rowIds.value;
  console.log(Ids, "00");
  if (!Ids) {
    proxy.$modal.msgError("请选择要删除的数据");
    return false;
  }
  proxy.$modal
    .confirm("是否确认删除？")
    .then(function () {
      return PositiveGrowthDelete(Ids);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {});
};
//xiugai
const handleUpdate = (e) => {
  reset();
  let id = e.id;
  open.value = true;
  title.value = "修改问题";
  PositiveGrowthInfo(id).then((res) => {
    //optionsList
    addform.value = res.data;
    optionsList.value = [];
    coverSrcList.value = [];
    res.data.pictures.forEach((item) => {
      coverSrcList.value.push({ url: item });
    });
    optionsList.value = res.data.questAndAnsList;

    /* res.data.optionList.forEach(item=>{
				optionsList.value.push({
					option:item
				})
			}) */
    getList();
  });
};
const handleAddFun = () => {
  addform.value.fileName = "";
  reset();
  open.value = true;
};
const handleCloseInfo = () => {
  dataInfo.value = [];
  srcList.value = [];
  openInfo.value = false;
};
const handleClose = () => {
  coverSrcList.value = [];
  open.value = false;
  reset();
};
//提交
const submitForm = () => {
  addform.value.pictures = [];
  if (coverSrcList.value.length < 4) {
    proxy.$modal.msgError("图片最少上传四张");
    return false;
  }
  coverSrcList.value.forEach((item, index) => {
    if (item.response) {
      addform.value.pictures.push(item.response.data.url);
    } else {
      addform.value.pictures.push(item.url);
    }
  });
  let selectOptions = [];
  console.log(optionsList.value, "999");
  optionsList.value.forEach((item, index) => {
    if (!item.question) {
      proxy.$modal.msgError("问题不能为空");
      return false;
    }
  });
  addform.value.questAndAnsList = optionsList.value;
  proxy.$refs["addformRef"].validate((valid) => {
    if (valid) {
      console.log(addform.value, "addform");
      if (addform.value.id) {
        PositiveGrowthEdit(addform.value).then((res) => {
          proxy.$modal.msgSuccess("修改成功");
          addform.fileName = "";
          getList();
          handleClose();
        });
      } else {
        addPositiveGrowth(addform.value).then((res) => {
          proxy.$modal.msgSuccess("添加成功");
          addform.fileName = "";
          getList();
          handleClose();
        });
      }
    }
  });
};
//取消
const cancel = () => {
  handleClose();
};
const ModuleLists = () => {
  getModuleLists(softwareVal.value).then((res) => {
    moduleList.value = res.data;
  });
};
const getList = () => {
  getPositiveGrowthList(queryParams.value).then((res) => {
    tableList.value = res.rows;
    total.value = res.total;
  });
};
getList();
const getTagList = (val) => {
  getTagLists(val, "1").then((res) => {
    tagList.value = res.data;
  });
};
</script>

<style>
.app-container {
  .el-descriptions__cell {
    display: flex;
  }
}
</style>
<style scoped>
.app-container {
  .el-form-item {
    align-items: center;
  }
  .el-descriptions__cell {
    display: flex;
  }
}
.addtipDiv {
  width: 98%;
  height: 40px;
  background: #e1e1e1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 15px;
}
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
