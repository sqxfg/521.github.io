<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      label-width="68px"
      @submit.native.prevent
      class="_form"
    >
      <el-form-item prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入标签名称"
          clearable
          style="width: 200px"
          @keyup.enter="searchFun"
        />
      </el-form-item>
      <el-form-item prop="labelType">
        <el-select
          v-model="queryParams.labelType"
          placeholder="请选择标签类别"
          clearable
          style="width: 200px"
        >
          <el-option
            v-for="dict in label_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <div>
          <el-button type="primary" icon="Search" @click="searchFun"
            >搜索</el-button
          >
          <el-button icon="refresh" @click="resetQuery">重置</el-button>
        </div>
      </el-form-item>
    </el-form>
    <el-row class="mb8">
      <el-button
        type="primary"
        plain
        @click="addFun"
        v-hasPermi="['system:label:add']"
        >添加标签</el-button
      >
    </el-row>
    <el-table
      :data="labelList"
      style="width: 100%"
      @selection-change="handleSelectionChange"
      v-loading="loading"
    >
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column label="序号" type="index" width="50" align="center" />
      <el-table-column prop="name" align="center" label="标签名称" />
      <el-table-column prop="labelTypeName" align="center" label="引用类别" />
      <el-table-column prop="type" align="center" label="来源">
        <template #default="scope">
          <el-tag v-if="scope.row.type == '0'">平台</el-tag>
          <el-tag v-else-if="scope.row.type == '1'">自定义</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="remark" align="center" label="备注" />
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
            link
            type="primary"
            size="small"
            v-if="scope.row.type == '1' || adminStatus"
            v-hasPermi="['system:label:edit']"
            @click="handleUpdate(scope.row)"
            >修改</el-button
          >
          <el-button
            link
            type="primary"
            size="small"
            v-if="scope.row.type == '1' || adminStatus"
            v-hasPermi="['system:label:remove']"
            @click="handleDelete(scope.row)"
            >删除</el-button
          >
          <!-- <el-button
            link
            type="primary"
            size="small"
            v-hasRole="['admin']"
            v-hasPermi="['system:label:edit']"
            @click="handleUpdate(scope.row)"
            >修改</el-button
          >
          <el-button
            link
            type="primary"
            size="small"
            v-hasRole="['admin']"
            v-hasPermi="['system:label:remove']"
            @click="handleDelete(scope.row)"
            >删除</el-button
          > -->
          <!-- <el-button
            link
            type="primary"
            size="small"
            v-hasPermi="['system:label:bindScale']"
            @click="handleBindScale(scope.row)"
            >绑定量表</el-button
          > -->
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
      size="25%"
      class="el-drawer-pr"
      modal-class="custom-drawer-modal"
    >
      <div class="el-drawer-line"></div>
      <el-form
        ref="form"
        :model="addform"
        class="el-form-height"
        label-width="80px"
        :rules="rules"
      >
        <el-form-item label="标签名称" prop="name">
          <el-input
            v-model="addform.name"
            placeholder="请输入标签名称"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="标签类别" prop="labelType">
          <el-select
            v-model="addform.labelType"
            placeholder="请选择标签类别"
            multiple
            clearable
            class="el-drawer-input-width"
          >
            <el-option
              v-for="dict in label_type"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="addform.remark"
            placeholder="请输入备注"
            class="el-drawer-input-width"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="el-drawer-btns">
        <el-button @click="cancel()">取 消</el-button>
        <el-button type="primary" @click="submitForm()">确 定</el-button>
      </div>
    </el-drawer>
    <bind-scale
      v-if="opening.value"
      v-model:opening="opening.value"
      v-model:labelId="labelId"
    >
    </bind-scale>
  </div>
</template>

<script setup name="labels">
import useDictStore from "@/store/modules/dict";
import { getTenantName, getStorage } from "@/utils/auth";
import useUserStore from "@/store/modules/user";
import {
  addScaleLabel,
  getLabelList,
  getScaleList,
  labelTableDelete,
  labelTableUpdate,
} from "@/api/system/scale";
import { ElMessage } from "element-plus";
import bindScale from "./bindScale";
import { ref } from "vue";
const { proxy } = getCurrentInstance();
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  name: undefined,
  labelType: undefined,
});
const userStore = useUserStore();
const adminStatus = computed(() => userStore.adminStatus);
const rules = reactive({
  name: [
    {
      required: true,
      message: "标签名字不可为空",
      trigger: "blur",
    },
  ],
  labelType: [
    {
      required: true,
      message: "标签类别不可为空",
      trigger: "blur",
    },
  ],
});
const opening = reactive({
  value: false,
});
const { label_type } = proxy.useDict("label_type");
const labelId = ref("");
const total = ref(0);
const drawerNum = ref(0);
const addform = ref({
  name: "",
  labelType: "",
  remark: "",
});
const loading = ref(false);
const open = ref(false);
const title = ref("添加标签");
const labelList = ref([]);
const rowDdataId = ref("");

//获取列表数据
function getList() {
  loading.value = true;
  queryParams.value.orgId = getStorage("orgId");
  getScaleList(queryParams.value).then((res) => {
    labelList.value = res.rows;
    console.log(labelList.value, "labelList.value");
    total.value = res.total;
    setTimeout(() => {
      loading.value = false;
    }, 800);
  });
}
function handleSelectionChange(val) {}
function resetQuery() {
  queryParams.value.pageNum = 1;
  proxy.resetForm("queryForm");
  getList();
}

function searchFun() {
  queryParams.value.pageNum = 1;
  getList();
}
//添加label事件
function addFun() {
  drawerNum.value = 1;
  open.value = true;
  addform.value = {};
}

function submitForm() {
  proxy.$refs["form"].validate((valid) => {
    if (valid) {
      addform.value.orgId = getStorage("orgId");
      addform.value.labelType = addform.value.labelType.join(",");
      if (drawerNum.value == 1) {
        addScaleLabel(addform.value)
          .then((res) => {
            proxy.$modal.msgSuccess("添加成功");
            open.value = false;
            getList();
          })
          .catch(() => {
            proxy.resetForm("form");
          });
      }
      if (drawerNum.value == 2) {
        addform.value.labelType = addform.value.labelType.toString();
        labelTableUpdate(addform.value, rowDdataId.value).then((res) => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      }
    }
  });
}

function cancel() {
  open.value = false;
  proxy.resetForm("form");
}
//绑定量表
function handleBindScale(e) {
  proxy.$router.push({
    path: "/scale/bindScale",
    query: {
      labelId: e.id,
    },
  });
  labelId.value = e.id;
  opening.value = !opening.value;
}
//表格删除事件
function handleDelete(e) {
  // 提示是否删除
  proxy.$modal
    .confirm("是否确认删除 " + e.name + " 标签 ？")
    .then(function () {
      // 点击确定
      labelTableDelete(e.id).then((res) => {
        proxy.$modal.msgSuccess("删除成功");
        getList();
      });
    })
    .catch(() => {
      // 点击取消
    });
}
//表格事件-编辑
function handleUpdate(e) {
  console.log(e);
  drawerNum.value = 2;
  open.value = true;
  rowDdataId.value = e.id;
  addform.value.name = e.name;
  addform.value.labelType = e.labelType.split(",");
  addform.value.remark = e.remark;
}
getList();
</script>

<style></style>
