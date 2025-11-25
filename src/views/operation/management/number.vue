<template>
  <div class="app-container">
    <el-form ref="queryFormRef" :inline="true" :model="queryParams" label-width="68px" @submit.native.prevent>
      <el-form-item prop="time">
        <el-date-picker
            v-model="time"
            end-placeholder="结束时间"
            start-placeholder="开始时间"
            type="daterange"
            value-format="YYYY-MM-DD"
            @change="timeSearch"
        />
      </el-form-item>
      <el-form-item>
        <el-button icon="Search" type="primary"  @click="getAllTaskLength">查询报告数量</el-button>
        <el-button icon="refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <div style="display: flex;align-items: center">
      <div style="width: 4px;height: 20px;background-color: #3794FE;border-radius: 3px;margin-right: 6px">
      </div>
      <p style="margin-right: 20px">基础数据预览</p>
    </div>
    <div style="margin-left: 10px;margin-top: 10px">
      数据源：
      <el-select @change="changeTenant" v-model="tenant" clearable @clear="clearTenant">
        <el-option label="daotucloud0" value="daotucloud0"></el-option>
        <el-option label="daotucloud1" value="daotucloud1"></el-option>
        <el-option label="daotucloud2" value="daotucloud2"></el-option>
        <el-option label="daotucloud3" value="daotucloud3"></el-option>
        <el-option label="daotucloud4" value="daotucloud4"></el-option>
      </el-select>
    </div>
    <div style="display: flex;width: 80vw;margin-top: 27px">
      <div style="height: 80px;display: flex;align-items: center">
        <img src="@/assets/images/xzdw.png" style="width: 60px;height: 60px;margin-right: 28px">
        <div style="display: flex;flex-direction: column">
          <p style="font-size: 16px">测评数量</p>
          <p><span style="font-family: 'Alibaba PuHuiTi';font-weight: 600;font-size: 27px;margin-right: 5px">{{ xzryNumber }}</span>个</p>
        </div>
                <el-divider direction="vertical" style="height: 60px;margin-left: 49px;margin-right: 51px"></el-divider>
      </div>
      <div style="height: 80px;display: flex;align-items: center">
        <img src="@/assets/images/cpdw.png" style="width: 60px;height: 60px;margin-right: 28px">
        <div style="display: flex;flex-direction: column">
          <p style="font-size: 16px">单位数量</p>
          <p><span style="font-family: 'Alibaba PuHuiTi';font-weight: 600;font-size: 27px;margin-right: 5px">{{ cpdwNumber }}</span>个</p>
        </div>
        <el-divider direction="vertical" style="height: 60px;margin-left: 49px;margin-right: 51px"></el-divider>
      </div>
      <div style="height: 80px;display: flex;align-items: center">
        <img src="@/assets/images/xzry.png" style="width: 60px;height: 60px;margin-right: 28px">
        <div style="display: flex;flex-direction: column">
          <p style="font-size: 16px">人员数量</p>
          <p><span style="font-family: 'Alibaba PuHuiTi';font-weight: 600;font-size: 27px;margin-right: 5px">{{ xzdwNumber }}</span>人</p>
        </div>
        <el-divider direction="vertical" style="height: 60px;margin-left: 49px;margin-right: 51px"></el-divider>
      </div>
      <div style="height: 80px;display: flex;align-items: center">
        <img src="@/assets/images/ycprs.png" style="width: 60px;height: 60px;margin-right: 28px">
        <div style="display: flex;flex-direction: column">
          <p style="font-size: 16px">已测评人数</p>
          <p><span style="font-family: 'Alibaba PuHuiTi';font-weight: 600;font-size: 27px;margin-right: 5px">{{ ycprsNumber }}</span>人</p>
        </div>
        <el-divider direction="vertical" style="height: 60px;margin-left: 49px;margin-right: 51px"></el-divider>
      </div>
      <div style="height: 80px;display: flex;align-items: center">
        <img src="@/assets/images/dcprs.png" style="width: 60px;height: 60px;margin-right: 28px">
        <div style="display: flex;flex-direction: column">
          <p style="font-size: 16px">待测评人数</p>
          <p><span style="font-family: 'Alibaba PuHuiTi';font-weight: 600;font-size: 27px;margin-right: 5px">{{ dcprsNumber }}</span>人</p>
        </div>
<!--        <el-divider direction="vertical" style="height: 60px;margin-left: 49px;margin-right: 51px"></el-divider>-->
      </div>

    </div>
  </div>
</template>

<script setup>
import {getPearation, getTaskList} from "@/api/system/pearations"
import {
   getTaskListLength,
  getTenantName,
} from "../../../api/system/pearations";
import {onMounted} from "vue";
import {ElMessage} from "element-plus";

const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  userName: '',//名称
})
const queryTimes = ref({
  beginTime:'',
  endTime:'',
})
const cpdwNumber = ref('')
const ycprsNumber = ref('')
const dcprsNumber = ref('')
const xzdwNumber = ref('')
const xzryNumber = ref('')

const tenant = ref('')
const orgId = ref('')
const showTaskList = ref(false)
const time = ref('')
const tenantName = ref('')
const rowIds = ref('')
const handleSelectionChange = (selection) => {
  rowIds.value = selection.map(item => item.id);
}
const tableList = ref([])
const userList = ref([])
const total = ref(0)
const lookTask = (row) => {
  showTaskList.value = true
  getTask(row)
}
const back = (row) => {
  showTaskList.value = false
  tableList.value = [];
}
const getList = () => {
  getPearation(queryParams.value).then(res => {
    userList.value = res.rows;

  })
}
//获取全部报告数量
const getAllTaskLength = () => {
  getTaskListLength(queryTimes.value).then(res => {
    console.log(res)
    ElMessage({
      message: res.msg,
      duration: 5000,
      type: "success",
    });
  })
}
const changeTenant = (e) =>{
  console.log(e)
  tenantName.value = e
  getTenant()
}
const clearTenant = (e) =>{
  console.log(e)
  tenantName.value = ''
  getTenant()
}
//根据数据源获取基础信息
const getTenant = () => {
  getTenantName({tenantName:tenantName.value}).then(res => {
    console.log(res)
     cpdwNumber.value = res.orgNum
     ycprsNumber.value = res.completeNum
     dcprsNumber.value = res.unfinishedNum
     xzdwNumber.value = res.visNum
     xzryNumber.value = res.taskNum
  })
}
//获取全部报告数量
const timeSearch = (res) => {
  console.log(res)
  queryTimes.value.beginTime = res[0]
  queryTimes.value.endTime = res[1]
}
const getTask = (obj) => {
  let data = {
    orgId: obj.orgId,
    tenantName: obj.tenantName,
  }
  orgId.value = obj.orgId;
  tenantName.value = obj.tenantName;
  getTaskList(data).then(res => {
    tableList.value = res.rows;
    total.value = res.total;
  })
}
//搜索
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
}
//重置
const resetQuery = () => {
  queryParams.value.userName = ''
  queryParams.value.pageNum = 1;
  getList();
}
getList()
onMounted(()=>{
  getTenant()
})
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