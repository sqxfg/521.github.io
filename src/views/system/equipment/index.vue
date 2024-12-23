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
      <el-form-item prop="orgName">
        <el-input
          v-model="queryParams.orgName"
          placeholder="请输入单位名称"
          clearable
          @keyup.enter="handleQuery"
          style="width: 200px"
        />
      </el-form-item>
      <el-form-item prop="equipmentCode">
        <el-input
          v-model="queryParams.equipmentCode"
          placeholder="请输入设备码"
          clearable
          @keyup.enter="handleQuery"
          style="width: 200px"
        />
      </el-form-item>
      <el-form-item prop="equipmentName">
        <el-input
          v-model="queryParams.equipmentName"
          placeholder="请输入设备名"
          clearable
          @keyup.enter="handleQuery"
          style="width: 200px"
        />
      </el-form-item>
      <el-form-item prop="randomcode">
        <el-input
          v-model="queryParams.randomcode"
          placeholder="请输入随机码"
          clearable
          @keyup.enter="handleQuery"
          style="width: 200px"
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
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>
    <el-table
      :data="tableList"
      style="width: 100%"
      @selection-change="handleSelectionChange"
      :row-key="getRowKeys"
    >
      <!-- <el-table-column type="selection" width="50" align="center" /> -->
      <el-table-column type="index" width="50" align="center" label="序号" />
      <el-table-column prop="equipmentCode" align="center" label="设备码" />
      <el-table-column
        prop="equipmentName"
        align="center"
        label="设备名称"
      ></el-table-column>
      <el-table-column
        prop="randomcode"
        align="center"
        label="随机码"
      ></el-table-column>
      <el-table-column
        prop="orgName"
        align="center"
        label="单位名称"
      ></el-table-column>
      <el-table-column
        label="操作"
        align="center"
        width="150"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            v-if="scope.row.equipmentName"
            link
            type="primary"
            v-hasPermi="['system:orgEquipment:remove']"
            @click="handleDel(scope.row)"
            >解除绑定</el-button
          >
          <el-button
          v-if="scope.row.softwarebrand==5"
            link
            type="primary"
            v-hasPermi="['system:orgEquipment:setAircondition']"
            @click="handleSetAircondition(scope.row)"
            >设置</el-button
          >

   
        </template>
      </el-table-column>
    </el-table>
    <formAircondition
    :rightDrawer=data.rightDrawer
      :list="data.row"
   :getList='getList'
      @setOpen="(msg) =>data.rightDrawer= msg"  
    >

      
    </formAircondition>
    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script setup>
import { getStorage } from "@/utils/auth";
import formAircondition from './components/formAircondition'
import { equipmentList, equipmentDel } from "@/api/system/equipment";
import { reactive } from "vue";
const { proxy } = getCurrentInstance();
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  equipmentCode: undefined, // 设备码
  equipmentName: undefined, // 设备名
  randomcode: undefined, // 随机码
  orgName: undefined, // 单位名称
});
const total = ref(0);
const showSearch = ref(true);
const tableList = ref([]);
const checkedList = ref([]);
const data=reactive({
  rightDrawer:false,
  row:{},
})
//搜索确认按钮
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList();
}
//搜索重置
function resetQuery() {
  proxy.resetForm("queryFormRef");
  queryParams.value.pageNum = 1;
  getList();
}
const getRowKeys = (row) => {
  return row.id;
};
const handleSetAircondition=(row)=>{
  data.row=row
  data.rightDrawer=true
}
const handleSelectionChange = (arr) => {
  checkedList.value = arr;
};
function handleDel(e) {
  let rowId = e.id || "";
  proxy.$modal
    .confirm("确认要解除绑定码？")
    .then(function () {
      return equipmentDel(rowId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("操作成功");
    })
    .catch(() => {});
}
function getList() {
  queryParams.value.orgId = getStorage("orgId");
  equipmentList(queryParams.value).then((res) => {
    console.log(res, "0000");
    tableList.value = res.rows;
    total.value = res.total;
  });
}
getList();
</script>

<style lang="scss" scoped>

</style>
