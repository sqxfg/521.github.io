<template>
  <div>
    <el-form
      :model="searchForm"
      ref="searchFormRef"
      :inline="true"
      label-width="68px"
    >
      <el-form-item size="large" prop="name">
        <el-input
          v-model="searchForm.factorname"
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
    </div>
    <el-table
      :data="tableData"
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column
        prop="factorname"
        label="因子名称"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="fascoperegular"
        label="因子预警临界值"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="fascopeyellow"
        label="因子黄色预警值"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="fascopeorange"
        label="因子橙色预警值"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="fascopered"
        label="因子红色预警值"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="redtime"
        label="时间预警范围值(秒)"
        align="center"
      ></el-table-column>
      <el-table-column
        label="操作"
        align="center"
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
      @open="openDrawer"
    >
      <div class="el-drawer-line"></div>
      <el-form
        ref="formRef"
        class="addScaleForm"
        style="margin-top: 20px"
        :rules="rules"
        :model="addForm"
        label-width="150px"
      >
        <el-form-item label="因子名称" required prop="factorid">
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
        <el-form-item label="因子预警临界值" prop="fascoperegular" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.fascoperegular"
            placeholder="请输入因子预警临界值"
          />
        </el-form-item>
        <el-form-item label="黄色因子预警范围值" prop="fascopeyellow">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.fascopeyellow"
            placeholder="请输入黄色因子预警范围值"
          />
        </el-form-item>
        <el-form-item label="橙色因子预警范围值" prop="fascopeorange">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.fascopeorange"
            placeholder="请输入橙色因子预警范围值"
          />
        </el-form-item>
        <el-form-item label="红色因子预警范围值" prop="fascopered">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.fascopered"
            placeholder="请输入红色因子预警范围值"
          />
        </el-form-item>
        <el-form-item label="红色时间预警范围值" prop="redtime">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.redtime"
            placeholder="请输入红色时间预警范围值"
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
  </div>
</template>

<script setup>
import { getToken } from "@/utils/auth";
import {
  getWarningList,
  addWarning,
  warningUpdate,
  warningDelete,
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
const outerVisible = ref(false);
const factorList = ref([]);
const title = ref("");
const open = ref(false);
const total = ref(0);
const searchForm = ref({
  pageNum: 1,
  pageSize: 10,
  factorname: "",
  scaleid: "",
});
const addForm = ref({
  id: undefined,
  scaleid: undefined,
  factorid: undefined,
  fascoperegular: undefined,
  fascopeyellow: undefined,
  fascopeorange: undefined,
  fascopered: undefined,
  redtime: undefined,
});
const rules = {
  factorid: [{ required: true, message: "因子名称不能为空", trigger: "blur" }],
  fascoperegular: [
    { required: false, message: "因子预警临界值不能为空", trigger: "blur" },
  ],
  fascopeyellow: [
    { required: false, message: "黄色因子预警范围值不能为空", trigger: "blur" },
  ],
  fascopeorange: [
    { required: false, message: "橙色因子预警范围值不能为空", trigger: "blur" },
  ],
  fascopered: [
    { required: false, message: "红色因子预警范围值不能为空", trigger: "blur" },
  ],
  redtime: [
    { required: false, message: "红色时间预警范围值不能为空", trigger: "blur" },
  ],
};
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const tableData = ref([]);
//watchEffect(() => {
function getList() {
  searchForm.value.scaleid = props.rowId;
  getWarningList(searchForm.value).then((res) => {
    tableData.value = res.rows;
    total.value = res.total;
  });
}
getList();
//})

//获取下拉框数据
function selectFactorListFun() {
  searchForm.value.scaleid = props.rowId;
  selectFactorList(searchForm.value).then((res) => {
    factorList.value = res.data;
  });
}
//获取列表数据
/** 表单重置 */
function reset() {
  addForm.value = {
    id: undefined,
    scaleid: undefined,
    analyse: undefined,
    factorid: undefined,
    includenumber: undefined,
    proposal: undefined,
    expression: undefined,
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
  searchForm.value.factorname = "";
  proxy.resetForm("searchFormRef");
  getList();
}
function openDrawer() {
  selectFactorListFun();
}
//添加事件
function addFun() {
  reset();
  title.value = "添加量表表达式";
  open.value = true;
}
//批量删除事件
function BatchDeleteFun() {
  const ids_ = ids.value;
  if (!ids.value.length) {
    proxy.$modal.msgError("请选择删除项");
  } else {
    proxy.$modal
      .confirm("是否确认删除选择的量表表达式？")
      .then(function () {
        return warningDelete(ids_);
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
  title.value = "修改量表表达式";
  open.value = true;
  addForm.value = e;
}
/* 表格删除事件 */
function handleDelete(e) {
  const id = e.id;
  proxy.$modal
    .confirm("是否确认删除该量表表达式？")
    .then(function () {
      return warningDelete(id);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {});
}
/* 提交事件 */
function submitForm() {
  addForm.value.scaleid = props.rowId;
  if (
    addForm.value.fascoperegular !== null &&
    addForm.value.fascoperegular !== undefined
  ) {
    addForm.value.fascoperegular = encodeURIComponent(
      addForm.value.fascoperegular
    );
  }
  if (
    addForm.value.fascopeyellow !== null &&
    addForm.value.fascopeyellow !== undefined
  ) {
    addForm.value.fascopeyellow = encodeURIComponent(
      addForm.value.fascopeyellow
    );
  }
  if (
    addForm.value.fascopeorange !== null &&
    addForm.value.fascopeorange !== undefined
  ) {
    addForm.value.fascopeorange = encodeURIComponent(
      addForm.value.fascopeorange
    );
  }
  if (
    addForm.value.fascopered !== null &&
    addForm.value.fascopered !== undefined
  ) {
    addForm.value.fascopered = encodeURIComponent(addForm.value.fascopered);
  }
  if (addForm.value.redtime !== null && addForm.value.redtime !== undefined) {
    addForm.value.redtime = encodeURIComponent(addForm.value.redtime);
  }

  proxy.$refs["formRef"].validate((valid) => {
    if (valid) {
      if (addForm.value.id) {
        warningUpdate(addForm.value).then((res) => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addWarning(addForm.value).then((res) => {
          proxy.$modal.msgSuccess("新增成功");
          open.value = false;
          getList();
        });
      }
    }
  });
}
</script>

<style>
.hiddenDiv {
  width: 200px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
