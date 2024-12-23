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
        prop="factor"
        label="因子名称"
        align="center"
      ></el-table-column>
      <el-table-column prop="result" label="结果" align="center">
        <template #default="scope">
          <el-popover
            effect="light"
            trigger="hover"
            placement="top"
            width="300"
          >
            <template #default>
              <div>{{ scope.row.result }}</div>
            </template>
            <template #reference>
              <div class="hiddenDiv">{{ scope.row.result }}</div>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column prop="analyse" label="分析" align="center">
        <template #default="scope">
          <el-popover
            effect="light"
            trigger="hover"
            placement="top"
            width="300"
          >
            <template #default>
              <div class="77">{{ scope.row.analyse }}</div>
            </template>
            <template #reference>
              <div class="hiddenDiv">{{ scope.row.analyse }}</div>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column prop="proposal" label="建议" align="center">
        <template #default="scope">
          <el-popover
            effect="light"
            trigger="hover"
            placement="top"
            width="300"
          >
            <template #default>
              <div>{{ scope.row.proposal }}</div>
            </template>
            <template #reference>
              <div class="hiddenDiv">{{ scope.row.proposal }}</div>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column prop="expression" label="表达式" align="center">
      </el-table-column>
      <el-table-column label="操作" align="center">
        <template #default="scope" v-if="props.isCreateTask != '1'">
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
        style="margin-top: 20px"
        class="addScaleForm"
        :rules="rules"
        :model="addForm"
        label-width="100px"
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
        <el-form-item label="结果" prop="result" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.result"
            placeholder="请输入因子结果"
          />
        </el-form-item>
        <el-form-item label="分析" prop="analyse">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.analyse"
            placeholder="请输入因子分析"
          />
        </el-form-item>
        <el-form-item label="建议" prop="proposal">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.proposal"
            placeholder="请输入因子建议"
          />
        </el-form-item>
        <el-form-item label="表达式" prop="expression">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.expression"
            placeholder="请输入因子表达式"
          />
        </el-form-item>
        <el-form-item label="学生因子建议" prop="proposalStudent">
          <el-input
            class="el-drawer-input-width"
            v-model="addForm.proposalStudent"
            placeholder="请输入学生因子建议"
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
  getExpressionList,
  addExpression,
  expressionUpdate,
  expressionDelete,
  selectFactorList,
} from "@/api/system/scale";
import { computed } from "vue";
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
  factor: "",
  scaleid: "",
});
const addForm = ref({
  id: undefined,
  scaleid: undefined,
  factorid: undefined,
  analyse: undefined,
  result: undefined,
  proposal: undefined,
  expression: undefined,
  proposalStudent: undefined,
});
const rules = {
  factorid: [
    {
      required: true,
      message: "因子名称不能为空",
      trigger: "blur",
    },
  ],
  result: [
    {
      required: true,
      message: "因子结果不能为空",
      trigger: "blur",
    },
  ],
  analyse: [
    {
      required: true,
      message: "因子分析不能为空",
      trigger: "blur",
    },
  ],
  proposal: [
    {
      required: true,
      message: "因子建议不能为空",
      trigger: "blur",
    },
  ],
  expression: [
    {
      required: true,
      message: "因子表达式不能为空",
      trigger: "blur",
    },
  ],
};
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const tableData = ref([]);
function openDrawer() {
  selectFactorListFun();
}

//watchEffect(() => {
function getList() {
  searchForm.value.scaleid = props.rowId;
  getExpressionList(searchForm.value).then((res) => {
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
    proposalStudent: undefined,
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
  proxy.resetForm("searchFormRef");
  getList();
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
        return expressionDelete(ids_);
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
      return expressionDelete(id);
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
  proxy.$refs["formRef"].validate((valid) => {
    if (valid) {
      if (
        addForm.value.expression !== null &&
        addForm.value.expression !== undefined
      ) {
        addForm.value.expression = encodeURIComponent(addForm.value.expression);
      }
      if (addForm.value.id) {
        expressionUpdate(addForm.value).then((res) => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addExpression(addForm.value).then((res) => {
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
