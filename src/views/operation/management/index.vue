<template>
  <div class="app-container">
    <el-form ref="queryFormRef" :inline="true" :model="queryParams" label-width="68px" @submit.native.prevent>
      <el-form-item prop="bannerName">
        <el-input v-model="queryParams.userName" placeholder="请输入登录账号或者手机号"
                  style="width: 200px" @keyup.enter="handleQuery"/>
      </el-form-item>
<!--      <el-form-item prop="time">-->
<!--        <el-date-picker-->
<!--            v-model="time"-->
<!--            end-placeholder="结束时间"-->
<!--            start-placeholder="开始时间"-->
<!--            type="daterange"-->
<!--            value-format="YYYY-MM-DD"-->
<!--            @change="timeSearch"-->
<!--        />-->
<!--      </el-form-item>-->
      <el-form-item>
        <el-button icon="Search" type="primary" @click="handleQuery">搜索</el-button>
        <el-button icon="refresh" @click="resetQuery">重置</el-button>
<!--        <el-button icon="Search" type="primary"  @click="getAllTaskLength">查询昨日报告数量</el-button>-->
      </el-form-item>
    </el-form>
    <el-button icon="back" type="text" v-if="showTaskList == true" @click="back">返回</el-button>
    <el-table :data="userList" style="width: 100%" v-if="showTaskList == false">
      <el-table-column align="center" type="selection" width="50"/>
      <el-table-column align="center" label="序号" type="index" width="50"/>
      <el-table-column align="center" label="用户名" prop="nickName"/>
      <el-table-column align="center" label="账户名" prop="userName"/>
      <el-table-column align="center" label="联系方式" prop="phonenumber"/>
      <el-table-column align="center" label="数据源" prop="tenantName"/>
      <el-table-column align="center" label="操作" width="230">
        <template #default="scope">
          <div style="display: flex;flex-direction: column">
            <el-button type="text" @click="lookTask(scope.row)">查看</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <el-table :data="tableList" style="width: 100%"  v-if="showTaskList == true">
      <el-table-column align="center" type="selection" width="50"/>
      <el-table-column align="center" label="序号" type="index" width="50"/>
      <el-table-column align="center" label="任务id" prop="taskId"/>
      <el-table-column align="center" label="测评名称" prop="taskName"/>
      <el-table-column align="center" label="负责人" prop="contactName"/>
      <el-table-column align="center" label="测评人数" prop="testNum"/>
      <el-table-column align="center" label="实测人数" prop="endNum"/>
      <el-table-column align="center" label="量表名称" prop="scaleName"/>
      <el-table-column align="center" label="量表数量" prop="scaleCount"/>
      <el-table-column align="center" label="操作" width="230">
        <template #default="scope">
          <div style="display: flex;flex-direction: column">
            <el-button type="text" @click="handleWarningMismatch(scope.row)">人员预警状态与报告不一致</el-button>
            <el-button type="text" @click="handleDataLengthError(scope.row)">导出原始数据结果长度异常</el-button>
            <el-button type="text" @click="handleGenerateReport(scope.row)">根据提交记录生成报告</el-button>
            <el-button type="text" @click="handleAssessmentError(scope.row)">人员测评状态异常</el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        v-show="total > 0"
        v-model:limit="queryParams.pageSize"
        v-model:page="queryParams.pageNum"
        :total="total"
        @pagination="getList"
    />
  </div>
</template>

<script setup>
import {getPearation, getTaskList} from "@/api/system/pearations"
import useUserStore from '@/store/modules/user'
import {ElMessageBox, ElMessage} from "element-plus";
import {
  getAssessmentErrorTaskList,
  getLengthErrorTaskList,
  getReportTaskList, getTaskListLength,
  getWarningMismatchTaskList
} from "../../../api/system/pearations";

const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  userName: '',//名称
})
const queryTimes = ref({
  beginTime:'',
  endTime:'',
})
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
  showTaskList.value = false
  getList();
}
//重置
const resetQuery = () => {
  queryParams.value.userName = ''
  queryParams.value.pageNum = 1;
  getList();
}
getList()

// 处理预警状态不一致
const handleWarningMismatch = (obj) => {
  console.log(obj)
  let data = {
    taskId: obj.taskId,
    orgId: orgId.value,
    tenantName: tenantName.value,
  }
  ElMessageBox.confirm(
      "测评关联数据预警等级与报告预警不一致问题",
      "异常处理",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
      }
  )
      .then(() => {
        getWarningMismatchTaskList(data).then(res => {
          console.log(res)
          if (res.code == 200) {
            ElMessage({
              message: res.msg,
              type: "success",
            });
          } else {
            ElMessage({
              message: res.msg,
              type: "warning",
            });
          }
        })
      })
};

// 处理数据长度异常
const handleDataLengthError = (obj) => {
  let data = {
    taskId: obj.taskId,
    orgId: orgId.value,
    tenantName: tenantName.value,
  }
  ElMessageBox.confirm(
      "题目选项与得分结果长度不同，导致无法生成报告/导出原始测评结果长度异常",
      "异常处理",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
      }
  )
      .then(() => {
        getLengthErrorTaskList(data).then(res => {
          if (res.code == 200) {
            ElMessage({
              message: res.msg,
              type: "success",
            });
          } else {
            ElMessage({
              message: res.msg,
              type: "warning",
            });
          }
        })
      })
};

// 生成报告
const handleGenerateReport = (obj) => {
  let data = {
    taskId: obj.taskId,
    orgId: orgId.value,
    tenantName: tenantName.value,
  }
  ElMessageBox.confirm(
      "提交测评之后，有测评记录，有完成标识，但未生成报告",
      "异常处理",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
      }
  )
      .then(() => {
        getReportTaskList(data).then(res => {
          if (res.code == 200) {
            ElMessage({
              message: res.msg,
              type: "success",
            });
          } else {
            ElMessage({
              message: res.msg,
              type: "warning",
            });
          }
        })
      })
};

// 处理测评状态异常
const handleAssessmentError = (obj) => {
  let data = {
    taskId: obj.taskId,
    orgId: orgId.value,
    tenantName: tenantName.value,
  }
  ElMessageBox.confirm(
      "测评报告已生成，但是完成状态不对；测评报告未生成，但是完成状态已完成",
      "异常处理",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
      }
  )
      .then(() => {
        getAssessmentErrorTaskList(data).then(res => {
          if (res.code == 200) {
            ElMessage({
              message: res.msg,
              type: "success",
            });
          } else {
            ElMessage({
              message: res.msg,
              type: "warning",
            });
          }
        })
      })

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