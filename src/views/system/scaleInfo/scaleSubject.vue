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
          v-model="searchForm.content"
          placeholder="请输入题目内容"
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
        prop="questionnumber"
        label="题号"
        width="100"
        align="center"
      />
      <el-table-column
        prop="content"
        label="题目内容"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="ownoption"
        label="选项#隔开"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="ownvalue"
        label="分值#隔开"
        align="center"
      ></el-table-column>
      <el-table-column
        label="操作"
        align="center"
        v-if="props.isCreateTask != '1'"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="handleUpdate(scope.row)"
            v-if="addtag == '1'"
            >编辑</el-button
          >
          <el-button
            link
            type="primary"
            @click="handleDelete(scope.row)"
            v-if="addtag == '1'"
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
    >
      <div class="el-drawer-line"></div>
      <el-form
        ref="formRef"
        style="margin-top: 20px"
        class="addScaleForm"
        :rules="rules"
        :model="addSubjectForm"
        label-width="100px"
      >
        <el-form-item label="量表题号" required prop="questionnumber">
          <el-input
            class="el-drawer-input-width"
            v-model="addSubjectForm.questionnumber"
            type="number"
            placeholder="请输入量表题号"
          />
        </el-form-item>
        <el-form-item label="题号内容" prop="content" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addSubjectForm.content"
            placeholder="请输入题目内容"
          />
        </el-form-item>
        <el-form-item label="选项#隔开" prop="ownoption" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addSubjectForm.ownoption"
            placeholder="请输入量表选项#隔开"
          />
        </el-form-item>
        <el-form-item label="分值#隔开" prop="ownvalue" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addSubjectForm.ownvalue"
            placeholder="请输入分值#隔开"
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
import {
  addSubject,
  getSubjectList,
  subjectUpdate,
  subjectDelete,
} from "@/api/system/scale";
import { watchEffect } from "vue";
const { proxy } = getCurrentInstance();
const props = defineProps({
  rowId: {
    type: String,
    default: null,
  },
  addtag: {
    type: String,
    default: null,
  },
  isCreateTask: {
    type: String,
    default: null,
  },
});
const title = ref("");
const open = ref(false);
const total = ref(0);
const searchForm = ref({
  pageNum: 1,
  pageSize: 10,
  content: "",
  scaleid: "",
});
const addSubjectForm = ref({
  id: undefined,
  scaleid: undefined,
  questionnumber: undefined,
  content: undefined,
  ownoption: undefined,
  ownvalue: undefined,
});
const rules = {
  questionnumber: [
    {
      required: true,
      message: "量表题号不能为空",
      trigger: "blur",
    },
  ],
  content: [
    {
      required: true,
      message: "量表题目不能为空",
      trigger: "blur",
    },
  ],
  ownoption: [
    {
      required: true,
      message: "量表选项#隔开不能为空",
      trigger: "blur",
    },
  ],
  ownvalue: [
    {
      required: true,
      message: "量表分值#隔开不能为空",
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
  getSubjectList(searchForm.value).then((res) => {
    tableData.value = res.rows;
    total.value = res.total;
  });
}
getList();
//})
//获取列表数据
/** 表单重置 */
function reset() {
  addSubjectForm.value = {
    id: undefined,
    scaleid: undefined,
    questionnumber: undefined,
    content: undefined,
    ownoption: undefined,
    ownvalue: "",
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
  searchForm.value.content = "";
  proxy.resetForm("searchFormRef");
  handleQuery();
}
//添加事件
function addFun() {
  reset();
  title.value = "添加量表题目";
  open.value = true;
}
//批量删除事件
function BatchDeleteFun() {
  const ids_ = ids.value;
  if (!ids.value.length) {
    proxy.$modal.msgError("请选择删除项");
  } else {
    proxy.$modal
      .confirm("是否确认删除选择的量表题目？")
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
  open.value = true;
  addSubjectForm.value = e;
}
/* 表格删除事件 */
function handleDelete(e) {
  const id = e.id;
  proxy.$modal
    .confirm("是否确认删除该量表题目？")
    .then(function () {
      return subjectDelete(id);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {});
}
/* 提交事件 */
function submitForm() {
  addSubjectForm.value.scaleid = props.rowId;
  proxy.$refs["formRef"].validate((valid) => {
    if (valid) {
      if (addSubjectForm.value.id) {
        subjectUpdate(addSubjectForm.value).then((res) => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addSubject(addSubjectForm.value).then((res) => {
          proxy.$modal.msgSuccess("新增成功");
          open.value = false;
          getList();
        });
      }
    }
  });
}
</script>

<style></style>
