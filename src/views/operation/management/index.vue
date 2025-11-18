<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryFormRef" :inline="true"  label-width="68px"  @submit.native.prevent>
      <el-form-item  prop="bannerName">
        <el-input v-model="queryParams.userName" placeholder="请输入登录账号或者手机号"
                  @keyup.enter="handleQuery"   style="width: 200px"/>
      </el-form-item>
      <el-form-item>
        <el-button type="primary"  icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="refresh"  @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="tableList" style="width: 100%" @selection-change="handleSelectionChange" >
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column type="index" width="50" align="center" label="序号"/>
      <el-table-column prop="userId" align="center" label="用户id" />
      <el-table-column prop="orgId" align="center" label="单位id" />
      <el-table-column prop="userName" align="center" label="登陆账号" />
      <el-table-column prop="nickName" align="center" label="用户昵称" />
      <el-table-column prop="phonenumber" align="center" label="手机号" />
      <el-table-column prop="tenantName" align="center" label="数据源" />
      <el-table-column prop="softwareBrand" align="center" label="帐号状态" >
        <template #default="scope">
          <p >{{scope.row.status == 1?'停用':'正常'}}</p>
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
  </div>
</template >

<script setup>
import {getPearation,getTaskList} from "@/api/system/pearations"
import useUserStore from '@/store/modules/user'
const queryParams=ref({
  pageNum: 1,
  pageSize: 10,
  userName:'',//名称
})
const rowIds=ref('')
const handleSelectionChange=(selection)=>{
  rowIds.value = selection.map(item => item.id);
}
const tableList=ref([])
const total=ref(0)
const getList=()=>{
  getPearation(queryParams.value).then(res=>{
    tableList.value=res.rows;
    total.value=res.total;
    if (res.rows.length != 0){
      getTask(res.rows[0])
    }
  })
}
const getTask=(obj)=>{
  let data = {
    orgId:obj.orgId,
    tenantName:obj.tenantName,
  }
  getTaskList(data).then(res=>{
    tableList.value=res.rows;
    total.value=res.total;
  })
}
//搜索
const handleQuery=()=>{
  queryParams.value.pageNum = 1;
  getList();
}
//重置
const resetQuery=()=>{
  queryParams.value.userName=''
  proxy.resetForm("queryFormRef");
  queryParams.value.pageNum = 1;
  getList();
}
getList()
</script>

<style>
.app-container{
  .el-descriptions__cell{
    display:flex;
  }
}
</style>
<style scoped>
.app-container{
  .el-form-item{
    align-items: center;
  }
  .el-descriptions__cell{
    display:flex;
  }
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