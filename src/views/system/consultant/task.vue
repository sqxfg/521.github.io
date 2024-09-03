<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
             label-width="68px">
      <el-form-item prop="taskRange">
        <el-input v-model="queryParams.taskRange" placeholder="请输入测评人员姓名" class="_input" />
      </el-form-item>
      <el-form-item prop="status">
        <el-select placeholder="请选择报告状态" v-model="queryParams.status">
          <el-option label="未完成" value="0" />
          <el-option label="已完成" value="1" />
        </el-select>
      </el-form-item>
      <el-form-item prop="taskStatus">
        <el-select placeholder="请选择活动状态" v-model="queryParams.taskStatus">
          <el-option label="未开始" value="0" />
          <el-option label="进行中" value="1" />
          <el-option label="已完成" value="2" />
          <el-option label="已停用" value="3" />
          <el-option label="已结束" value="4" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8" style="margin-top: 10px;">
      <el-col :span="1.5">
        <el-button class="_btn" plain type="primary" @click="addTask()">创建测评数据</el-button>
      </el-col>
    </el-row>
    <div>
      <el-table :data="tableData" v-loading="loading" style="margin-bottom: 20px" row-key="taskId" border stripe>
        <el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip width="100" />
        <el-table-column prop="taskRange" label="测评人" show-overflow-tooltip />
        <el-table-column prop="contactName" label="测评账号" show-overflow-tooltip />
        <el-table-column prop="contactName" label="所属单位" show-overflow-tooltip />
        <el-table-column prop="scaleName" label="测评量表" show-overflow-tooltip />
        <el-table-column prop="dateStart" label="测评开始时间" show-overflow-tooltip width="200" />
        <el-table-column prop="dateEnd" label="测评结束时间" show-overflow-tooltip width="200" />
        <el-table-column prop="status" label="报告状态" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.orgTaskTester[0].status==0">
              未完成
            </div>
            <div v-else>
              已完成
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="taskStatus" label="活动状态" show-overflow-tooltip>
          <template #default="scope">
            <!-- 1进行中 2已完成 3已停用（停用必传） -->
            <div v-if="scope.row.taskStatus==0">
              未开始
            </div>
            <div v-else-if="scope.row.taskStatus==1">
              进行中
            </div>
            <div v-else-if="scope.row.taskStatus==2">
              已完成
            </div>
            <div v-else-if="scope.row.taskStatus==3">
              已停用
            </div>
            <div v-else>已结束</div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250">
          <template #default="scope">
            <el-button size="small" type="primary" :disabled="scope.row.orgTaskTester[0].status==0" link @click="lookReport(scope.row,'2')">
              查看报告
            </el-button>
            <el-button size="small" type="primary" link @click="goDetail(scope.row)">
              测评信息
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize" @pagination="getList" />
    </div>
    <taskInformation :taskInformation="taskInformation" :detailRow="detailRow" ref="taskInformation">
    </taskInformation>
  </div>
</template>
<script>
import taskInformation from "./components/taskInformation.vue"
import {
  getTestTask
} from "@/api/system/orgTesttask";
import {
  getStorage
} from "@/utils/auth"
import {getConsultantTaskList} from "@/api/system/consultant";
export default {
  data() {
    return {
      showSearch: true,
      queryParams: {
        taskType: "0",
        taskRange: "",
        pageNum: 1,
        pageSize: 10,
        status: "",
        taskStatus: "",
        orgId: getStorage("orgId")
      }, //列表接口数据
      total: 0, //列表条数
      drawer: false, //筛选是否弹出
      tableData: [],
      taskInformation: false,
      loading: true,
      taskId: "",
      detailRow: "",
    };
  },
  props: ["activeName"],
  components: {
    taskInformation,
  },
  methods: {
    search() {
      this.getList()
    },
    reset() {
      this.$refs.queryForm.resetFields()
      this.getList()
    },
    // 表格序号
    indexMethod(index) {
      return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
    },
    searchVal() {
      this.getList()
    },
    lookReport(row) {
      this.$router.push({
        path: "individualReport",
        query: {
          taskId: row.taskId,
          visitorId: row.orgTaskTester[0].visId,
          templateId: row.templateId,
          scaleIds: row.scaleId
        }
      })
    },
    addTask() {
      this.$router.push({
        path: "addConsultantTask",
        query: {
          source: '0'
        }
      })
    },
    goDetail(row) {
      this.taskInformation = true
      this.detailRow = row
    },
    getList() {
      this.loading = true
      getConsultantTaskList(this.queryParams).then(res => {
        this.tableData = res.rows
        this.total = res.total
        setTimeout(() => {
          this.loading = false
        }, 800)
      })
    },
  },
  mounted() {
    this.getList()
  }
};
</script>

<style scoped>
.ellipsis {
  margin: 3px 0 0 12px;

}

.closeBtn {
  width: 15px;
  height: 15px;
  line-height: 15px;
  border: 1px solid #aaa;
  border-radius: 50%;
  margin-left: 8px;
  cursor: pointer;
  text-align: center;
  font-size: 12px;
}

.numColor {
  color: #eb6100;
}

.conditions {
  width: 170px;
  color: #AAAAAA;
  margin-left: 20px;
  height: 40px;
  line-height: 40px;
  display: flex;
  align-items: center;
  margin-top: 10px;
}

:deep(.el-drawer__header) {
  margin-bottom: 0px !important;
}

.btn_position {
  position: absolute;
  right: 4%;
  margin-top: 10px;
}

.el-form-item {
  margin-bottom: 0px !important;
  margin-top: 10px;
  align-items: center;
}

:deep(.el-form-item__content) {
  margin-left: 0px !important;
}
</style>