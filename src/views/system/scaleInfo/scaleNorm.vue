<template>
  <div style="padding-bottom: 10px">
    <el-form
      :model="searchForm"
      ref="searchFormRef"
      :inline="true"
      label-width="68px"
    >
      <el-form-item size="large" prop="name">
        <el-input
          v-model="searchForm.factor"
          placeholder="请输入因子名称"
          clearable
          style="width: 200px"
          @keyup.enter="handleQuery"
        />
        <el-input
          v-model="searchForm.scaleid"
          placeholder=""
          clearable
          style="width: 200px; display: none"
        />
        <el-select
          v-model="searchForm.sex"
          placeholder="请选择性别"
          style="margin-left: 15px"
        >
          <el-option
            v-for="item in sys_user_sex"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <div>
          <el-button
            type="primary"
            size="large"
            icon="Search"
            @click="handleQuery"
            >搜索</el-button
          >
          <el-button icon="refresh" size="large" @click="resetQuery"
            >重置</el-button
          >
        </div>
      </el-form-item>
    </el-form>
    <div v-if="props.isCreateTask != '1'">
      <el-button type="primary" size="default" @click="addFun">添加</el-button>
      <el-button type="primary" size="default" @click="BatchDeleteFun"
        >批量删除</el-button
      >
      <el-button type="primary" size="default" @click="BatchImportFun"
        >批量导入</el-button
      >
    </div>
    <el-table
      :data="tableData"
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column
        prop="factor"
        label="维度"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="minage"
        label="最小年龄"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="maxage"
        label="最大年龄"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="minscore"
        label="最小粗分"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="maxscore"
        label="最大粗分"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="standardscore"
        label="标准T分"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="average"
        label="平均分"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="standarddeviation"
        label="标准差"
        align="center"
      ></el-table-column>
      <el-table-column prop="sex" label="性别" align="center">
        <template #default="scope">
          <dict-tag :options="sys_user_sex" :value="scope.row.sex" />
        </template>
      </el-table-column>
      <el-table-column
        prop="scalevalue"
        label="量表常量值"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="divergescore"
        label="偏离值"
        align="center"
      ></el-table-column>
      <el-table-column
        label="操作"
        align="center"
        width="200px"
        v-if="props.isCreateTask != '1'"
      >
        <template #default="scope">
          <el-button link type="primary" @click="handleUpdate(scope.row)"
            >编辑</el-button
          >
          <el-button link type="primary" @click="handleDelete(scope.row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page="searchForm.pageNum"
      v-model:limit="searchForm.pageSize"
      @pagination="getList"
    />
    <el-drawer
      :title="title"
      v-model="open"
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
      top="50px"
      @open="openDrawer"
    >
      <div class="el-drawer-line"></div>
      <el-form
        ref="formRef"
        class="addScaleForm"
        style="margin-top: 20px"
        :rules="rules"
        :model="addForm"
        label-width="100px"
      >
        <el-form-item label="维度名称" required prop="factorid">
          <el-select
            class="el-drawer-input-width"
            v-model="addForm.factorid"
            placeholder="请输入因子名称"
          >
            <el-option
              v-for="item in factorList"
              :key="item.id"
              :label="item.factor"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="维度标识" prop="factor" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.factor"
            placeholder="请输入因子包含计算题目"
          />
        </el-form-item>
        <el-form-item label="标准T分" prop="standardscore" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.standardscore"
            placeholder="请输入展示排序序号"
          />
        </el-form-item>
        <el-form-item label="性别" required prop="sex">
          <el-select
            class="el-drawer-input-width"
            v-model="addForm.sex"
            placeholder="请输入因子名称"
          >
            <el-option
              v-for="item in sys_user_sex"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="偏离分"
          prop="divergescore"
          required
          maxlength="10"
        >
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.divergescore"
            placeholder="请输入展示排序序号"
          />
        </el-form-item>
        <el-form-item label="最大年龄" prop="maxage" required maxlength="3">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.maxage"
            placeholder="请输入展示排序序号"
          />
        </el-form-item>
        <el-form-item label="最小年龄" prop="minage" required maxlength="3">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.minage"
            placeholder="请输入展示排序序号"
          />
        </el-form-item>
        <el-form-item label="最大粗分" prop="maxscore" required maxlength="3">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.maxscore"
            placeholder="请输入展示排序序号"
          />
        </el-form-item>
        <el-form-item label="最小粗分" prop="minscore" required maxlength="3">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.minscore"
            placeholder="请输入展示排序序号"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancelfun">取 消</el-button>
        </div>
      </template>
    </el-drawer>
    <!-- 导入弹出框 -->
    <el-dialog
      v-model="outerVisible"
      title="导入常模数据"
      style="margin-top: 20vh !important; width: 550px"
    >
      <template #default>
        <div>导入说明：</div>
        <p>1.先下载模板文档</p>
        <p>2.编辑填写量表因子信息后再导入模板</p>
        <el-upload
          ref="uploadRef"
          class="upload-demo"
          :headers="upload.headers"
          :action="upload.url + '?scaleid=' + props.rowId"
          :disabled="upload.isUploading"
          :on-progress="handleFileUploadProgress"
          :on-success="handleFileSuccess"
          :auto-upload="false"
        >
          <el-button type="primary">选择文件</el-button>
          <div class="el-upload__tip">
            <span>仅允许导入xls、xlsx格式文件。</span>
          </div>
        </el-upload>
      </template>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="downLoadFun">下载模板</el-button>
          <el-button type="primary" @click="importFun"> 导入常模数据</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { getToken, getTenantName } from "@/utils/auth";
import {
  getNormList,
  normDelete,
  addNorm,
  normUpdate,
  selectFactorList,
} from "@/api/system/scale";
const { proxy } = getCurrentInstance();
const props = defineProps({
  rowId: {
    type: String,
    default: null,
  },
  isCreateTask: {
    type: String,
    default: null,
  },
});
const { sys_user_sex } = proxy.useDict("sys_user_sex");
const upload = reactive({
  // 是否显示弹出层（用户导入）
  open: false,
  // 弹出层标题（用户导入）
  title: "",
  // 是否禁用上传
  isUploading: false,
  // 是否更新已经存在的用户数据
  updateSupport: 0,
  // 设置上传的请求头部
  headers: {
    Authorization: "Bearer " + getToken(),
    Tenantname: getTenantName(),
  },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/system/norm/importScaleNorm",
});
const outerVisible = ref(false);
const fileList = ref([]);
const title = ref("");
const open = ref(false);
const total = ref(0);
const searchForm = ref({
  pageNum: 1,
  pageSize: 10,
  factor: "",
  scaleid: "",
  sex: "",
});
const addForm = ref({
  id: undefined,
  scaleid: undefined,
  factorid: undefined,
  factor: undefined,
  standardscore: undefined,
  sex: undefined,
  divergescore: undefined,
  maxage: undefined,
  minage: undefined,
  maxscore: undefined,
  minscore: undefined,
});
const rules = {
  factor: [
    {
      required: true,
      message: "因子名称不能为空",
      trigger: "blur",
    },
  ],
  includenumber: [
    {
      required: true,
      message: "包含题目不能为空",
      trigger: "blur",
    },
  ],
};
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const tableData = ref([]);
//watchEffect(() => {
function getList() {
  searchForm.value.scaleid = props.rowId;
  getNormList(searchForm.value).then((res) => {
    tableData.value = res.rows;
    total.value = res.total;
  });
}
getList();
//})
//获取列表数据
const factorList = ref([]);
//获取下拉框数据
function selectFactorListFun() {
  searchForm.value.scaleid = props.rowId;
  selectFactorList(searchForm.value).then((res) => {
    factorList.value = res.data;
  });
}

function openDrawer() {
  selectFactorListFun();
}
/** 表单重置 */
function reset() {
  addForm.value = {
    id: undefined,
    scaleid: undefined,
    factor: undefined,
    includenumber: undefined,
    sort: undefined,
    istotalscore: undefined,
  };
  proxy.resetForm("formRef");
}
//条件搜索
function handleQuery() {
  searchForm.value.pageNum = 1;
  getList();
}
//重置事件
function resetQuery() {
  searchForm.value.factor = "";
  searchForm.value.sex = "";
  proxy.resetForm("searchFormRef");
  getList();
}
//添加事件
function addFun() {
  reset();
  title.value = "添加量表常模信息";
  open.value = true;
}
//批量删除事件
function BatchDeleteFun() {
  const ids_ = ids.value;
  if (!ids.value.length) {
    proxy.$modal.msgError("请选择删除项");
  } else {
    proxy.$modal
      .confirm("是否确认删除选择的量表常模信息？")
      .then(function () {
        return subjectDelete(ids_);
      })
      .then(() => {
        getList();
        proxy.$modal.msgSuccess("删除成功");
      })
      .catch(() => {});
  }
}
/** 选择条数  */
function handleSelectionChange(selection) {
  ids.value = selection.map((item) => item.id);
  single.value = selection.length != 1;
  multiple.value = !selection.length;
}
/** 取消按钮 */
function cancelfun() {
  open.value = false;
  reset();
  getList();
}
/* 表格修改事件 */
function handleUpdate(e) {
  title.value = "修改量表常模信息";
  open.value = true;
  addForm.value = e;
}
/* 表格删除事件 */
function handleDelete(e) {
  const id = e.id;
  proxy.$modal
    .confirm("是否确认删除该量表常模信息？")
    .then(function () {
      return normDelete(id);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {});
}
/* 批量导入事件 */
function BatchImportFun() {
  outerVisible.value = true;
}
/* 下载模板 */
function downLoadFun() {
  proxy.download(
    "system/norm/importTemplate",
    {},
    `量表常模上传模板-${new Date().getTime()}.xlsx`
  );
}
/* 导入因子事件 */
function importFun() {
  proxy.$refs["uploadRef"].submit();
  outerVisible.value = false;
}
/* 提交事件 */
function submitForm() {
  addForm.value.scaleid = props.rowId;
  proxy.$refs["formRef"].validate((valid) => {
    if (valid) {
      if (addForm.value.id) {
        normUpdat(addForm.value).then((res) => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addNorm(addForm.value).then((res) => {
          proxy.$modal.msgSuccess("新增成功");
          open.value = false;
          getList();
        });
      }
    }
  });
}
/**文件上传中处理 */
const handleFileUploadProgress = (event, file, fileList) => {
  upload.isUploading = true;
};
/** 文件上传成功处理 */
const handleFileSuccess = (response, file, fileList) => {
  upload.open = false;
  upload.isUploading = false;
  proxy.$refs["uploadRef"].handleRemove(file);
  proxy.$alert(
    "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" +
      response.msg +
      "</div>",
    "导入结果",
    {
      dangerouslyUseHTMLString: true,
    }
  );
  getList();
};
</script>

<style></style>
