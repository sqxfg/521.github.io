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
      <el-form-item prop="keyWord ">
        <el-input
          v-model="queryParams.keyWord"
          placeholder="请输入学校账号/注册账号"
          @keyup.enter="handleQuery"
          style="width: 200px"
        />
      </el-form-item>
      <el-form-item prop="proposer ">
        <el-input
          v-model="queryParams.proposer"
          placeholder="请输入申请人"
          @keyup.enter="handleQuery"
          style="width: 200px"
        />
      </el-form-item>
      <el-form-item prop="softwareBrand">
        <el-select
          v-model="queryParams.softwareBrand"
          style="width: 100%"
          placeholder="请先选择软件名称"
        >
          <el-option
            v-for="item in sys_software_brand"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="pickerVal">
        <el-date-picker
          @change="pickerChange"
          v-model="pickerVal"
          type="daterange"
          value-format="YYYY-MM-DD"
          start-placeholder="申请开始时间"
          end-placeholder="申请结束时间"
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
        v-hasPermi="['system:randomCode:add']"
        >申请</el-button
      >
      <el-button
        type="danger"
        plain
        @click="handleExport"
        v-hasPermi="['system:randomCode:export']"
        >批量导出</el-button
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
      <el-table-column prop="orgName" align="center" label="学校" />
      <el-table-column
        prop="userName"
        align="center"
        label="账号"
      ></el-table-column>
      <el-table-column prop="proposer" align="center" label="申请人" />
      <el-table-column prop="softwareBrandName" align="center" label="终端名称">
        <!-- 	<template #default="scope">
			   		<p v-for="(item,index) in sys_software_brand">{{item.value==scope.row.softwarebrand?item.label:''}}</p>
			   	</template> -->
      </el-table-column>
      <el-table-column prop="randomCode" align="center" label="随机码" />
      <el-table-column prop="equipmentCode" align="center" label="机器标识" />
      <el-table-column
        prop="isboundLabel"
        align="center"
        label="状态"
      ></el-table-column>
      <el-table-column prop="createTime" align="center" label="申请时间" />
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
        label-width="110px"
        style="width: 95%"
      >
        <el-form-item prop="proposer" label="申请人:" required>
          <el-input v-model="addform.proposer" placeholder="请输入申请人姓名" />
        </el-form-item>
        <el-form-item prop="phone" label="申请人手机号:" required>
          <el-input
            v-model="addform.phone"
            type="number"
            placeholder="请输入申请人手机号"
          />
        </el-form-item>
        <el-form-item prop="softwareBrand" label="软件名称:">
          <el-select
            v-model="addform.softwareBrand"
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

        <el-form-item prop="applicationNum" label="申请数量:" required>
          <el-input
            v-model="addform.applicationNum"
            type="number"
            placeholder="请输入申请数量"
          />
        </el-form-item>
        <el-form-item prop="reason" label="申请验证原因:">
          <el-input v-model="addform.reason" placeholder="请输入申请验证原因" />
        </el-form-item>
        <el-form-item prop="purpose" label="申请用途:" required>
          <el-select
            v-model="addform.purpose"
            style="width: 100%"
            placeholder="请选择申请用途"
            @change="softSelectChange"
          >
            <el-option
              v-for="item in purposeList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item prop="descr " label="申请备注:">
          <el-input
            v-model="addform.descr"
            placeholder="请输入申请备注"
            maxlength="500"
            show-word-limit
          />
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
        <el-descriptions-item label="学校名称:">{{
          dataInfo.orgName
        }}</el-descriptions-item>
        <el-descriptions-item label="账号:">{{
          dataInfo.userName
        }}</el-descriptions-item>
        <el-descriptions-item label="申请人:">{{
          dataInfo.proposer
        }}</el-descriptions-item>
        <el-descriptions-item label="软件名称:">
          <span v-for="item in sys_software_brand">{{
            item.value == dataInfo.softwareBrand ? item.label : ""
          }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="随机码:">{{
          dataInfo.randomCode
        }}</el-descriptions-item>
        <el-descriptions-item label="机器标识:">{{
          dataInfo.equipmentCode
        }}</el-descriptions-item>
        <el-descriptions-item label="状态:">{{
          dataInfo.isboundLabel
        }}</el-descriptions-item>
        <el-descriptions-item label="申请时间:">
          {{ dataInfo.createTime }}</el-descriptions-item
        >
      </el-descriptions>
    </el-drawer>
  </div>
</template>

<script setup>
import {
  addRandomCode,
  getRandomCodeList,
  RandomCodeEdit,
  RandomCodeInfo,
  RandomCodeDelete,
} from "@/api/system/randomCode";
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
const { sys_software_brand } = proxy.useDict("sys_software_brand");
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  proposer: undefined, // 申请人
  softwareBrand: undefined, //软件名称
  keyWord: undefined, //单位账号，单位名称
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
const upload = reactive({
  // 设置上传的请求头部
  headers: { Authorization: "Bearer " + getToken() },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
});
const optionsList = ref([{ question: "", solution: "" }]);
const purposeList = ref([
  { label: "备货", value: "0" },
  { label: "备货", value: "1" },
  { label: "测试", value: "2" },
]);
const total = ref(0);
const showSearch = ref(true);
const tableList = ref([]);
const title = ref("新增问题");
const addform = ref({
  proposer: undefined, //申请人
  phone: undefined, //申请人手机号
  softwareBrand: undefined, //软件名称
  applicationNum: undefined, //申请数量
  reason: undefined, //申请验证原因
  purpose: undefined, //申请用途 0备货1备货2测试
  descr: undefined, // 申请备注
  id: undefined,
});
const openInfo = ref(false);
const pickerVal = ref("");
const loading = ref(false);
const addrules = ref({
  softwarebrand: [
    { required: true, message: "软件名称不能为空", trigger: "blur" },
  ],
  proposer: [{ required: true, message: "申请人不能为空", trigger: "blur" }],
  phone: [{ required: true, message: "申请人手机号不能为空", trigger: "blur" }],
  applicationNum: [
    { required: true, message: "申请数量不能为空", trigger: "blur" },
  ],
  purpose: [{ required: true, message: "申请用途不能为空", trigger: "blur" }],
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
    softwareVal.value = val;
  }
};
/* 导出 */
const handleExport = () => {
  console.log(rowIds.value.toString(), "www");
  queryParams.value.ids = rowIds.value.toString();
  proxy.download(
    "system/randomCode/export",
    {
      ...queryParams.value,
    },
    `post_${new Date().getTime()}.xlsx`
  );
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
    proposer: undefined, //申请人
    phone: undefined, //申请人手机号
    softwareBrand: undefined, //软件名称
    applicationNum: undefined, //申请数量
    reason: undefined, //申请验证原因
    purpose: undefined, //申请用途 0备货1售后2测试
    descr: undefined, // 申请备注
    id: undefined,
  };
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
  queryParams.value = {
    proposer: undefined, // 申请人
    softwareBrand: undefined, //软件名称
    keyWord: undefined,
    params: {
      beginTime: undefined, // 发布开始时间
      endTime: undefined, // 发布结束时间
    },
    pageNum: 1,
    pageSize: 10,
  };
  // queryParams.value.params.beginTime=undefined
  // queryParams.value.params.endTime=undefined
  proxy.resetForm("queryFormRef");
  //   queryParams.value.pageNum = 1;
  getList();
};
const handleLook = (e) => {
  openInfo.value = true;
  srcList.value = [];
  RandomCodeInfo(e.id).then((res) => {
    dataInfo.value = res.data;
    srcList.value.push(res.data.icon);
  });
};
const handleAddFun = () => {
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
  let selectOptions = [];
  console.log(optionsList.value, "999");
  addform.value.questAndAnsList = optionsList.value;
  proxy.$refs["addformRef"].validate((valid) => {
    if (valid) {
      addRandomCode(addform.value).then((res) => {
        proxy.$modal.msgSuccess("添加成功");
        getList();
        handleClose();
      });
    }
  });
};
//取消
const cancel = () => {
  handleClose();
};
const getList = () => {
  getRandomCodeList(queryParams.value).then((res) => {
    tableList.value = res.rows;
    total.value = res.total;
  });
};
getList();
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
