<template>
  <div class="app-container">
    <div>
      <el-form
        :model="queryParams"
        ref="queryForm"
        :inline="true"
        class="_form"
        label-width="68px"
      >
        <el-form-item prop="searchValue">
          <el-input
            v-model="queryParams.searchValue"
            placeholder="请输入账人员名称/账号"
            class="_input"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="Search" @click="search"
            >搜索</el-button
          >
          <el-button icon="refresh" @click="reset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table
        :data="tableData"
        v-loading="loading"
        style="margin-bottom: 20px"
        border
        stripe
        row-key="userId"
      >
      <template #empty>
      <div  class="empty-box">
        <img  class="noDataImage" src="@/assets/images/noData.png" alt="">
                <p class='noData'>暂无数据~</p>
      </div>   
    </template>
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          width="80"
        />
        <el-table-column
          prop="visOrgName"
          label="单位名称"
          show-overflow-tooltip
        />
        <el-table-column
          prop="nickName"
          label="人员账号"
          show-overflow-tooltip
        />
        <el-table-column prop="visName" label="人员姓名" />
        <el-table-column prop="visType" label="人员类型" />
        <el-table-column
          prop="dateStart"
          label="测评活动起止时间"
          show-overflow-tooltip
          width="200"
        >
          <template #default="scope">
            <div>{{ scope.row.dateStart }}~{{ scope.row.dateEnd }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="scaleNames" label="量表" />
        <el-table-column
          prop="createTime"
          label="提交时间"
          show-overflow-tooltip
        />
        <el-table-column prop="taskStatus" label="报告状态">
          <template #default="scope">
            <div v-if="scope.row.status !== '1'">未完成</div>
            <div v-else>已完成</div>
          </template>
        </el-table-column>
        <el-table-column prop="warnLevel" label="预警状态">
          <template #default="scope">
            <div v-if="scope.row.warnLevel == '0'">正常</div>
            <div v-if="scope.row.warnLevel == '1'">轻度</div>
            <div v-if="scope.row.warnLevel == '2'">中度</div>
            <div v-if="scope.row.warnLevel == '3'">重度</div>
          </template>
        </el-table-column>
        <el-table-column prop="interveneType" label="干预状态">
          <template #default="scope">
            <div v-if="scope.row.interveneType == '0'">未处理</div>
            <div v-if="scope.row.interveneType == '1'">干预中</div>
            <div v-if="scope.row.interveneType == '2'">已解除</div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="260">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="process('0', scope.row)"
              v-if="scope.row.interveneType !== '2'"
            >
              预警处理
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              @click="lookReport(scope.row, this.tab)"
            >
              查看报告
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              @click="goRecord(scope.row, this.tab)"
            >
              查看干预记录
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
      <warningProcessing
        :rightDrawer="rightDrawer"
        :row="row"
        :type="type"
        :tab="tab"
        :tableCheckedVal="tableCheckedVal"
        ref="warningProcessing"
      ></warningProcessing>
    </div>
  </div>
</template>

<script>
import warningProcessing from "./warningProcessing";
import { getConsultantTaskList } from "@/api/system/consultant";
import { getStorage } from "@/utils/auth";

export default {
  components: {
    warningProcessing,
  },
  data() {
    return {
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        searchValue: "",
        orgId: getStorage("orgId"),
      },
      total: 0, //列表条数
      tableData: [],
      rightDrawer: false, //右侧抽屉
      row: "", //编辑回显对象
      type: "", //类型 0个体1团体
      loading: false,
      tableCheckedVal: [],
      tab: 2,
    };
  },

  methods: {
    getList() {
      this.loading = true;
      this.queryParams.visType = "!18";
      this.queryParams.taskStatus = "2";
      this.queryParams.iswarning = "1";
      if ("02" === getStorage("userType")) {
        this.queryParams.consultantId = getStorage("userId");
      }
      getConsultantTaskList(this.queryParams).then((res) => {
        this.tableData = res.rows;
        this.total = res.total;
        setTimeout(() => {
          this.loading = false;
        }, 800);
      });
    },

    search() {
      this.getList();
    },
    // 表格序号
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },
    goRecord(row, tab) {
      this.$router.push({
        path: "interveneRecord",
        query: {
          taskId: row.taskId,
          visId: row.visId,
          tenantName: row.tenantName,
          visitorName: row.visName,
          tab: tab,
        },
      });
    },
    lookReport(row, tab) {
      this.$router.push({
        path: "individualReport2",
        query: {
          taskId: row.taskId,
          visitorId: row.visId,
          templateId: row.templateId,
          scaleIds: row.scaleId,
          tab: tab,
        },
      });
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },
    process(type, row) {
      // type 0个体1团体
      if (type == "1" && this.tableCheckedVal.length < 1) {
        this.$message.error("请选择数据后再进行批量操作");
        return false;
      }

      this.type = type;
      this.row = row;
      this.rightDrawer = true;
    },
  },
  mounted() {
    this.getList();
  },
};
</script>
<style scoped></style>
