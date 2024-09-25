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
            placeholder="请输入姓名/手机号"
            class="_input"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="Search" @click="search">搜索</el-button>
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
        <el-table-column label="序号" type="index" prop="num" :index="indexMethod" width="80"/>
        <el-table-column prop="userName" label="姓名" />
        <el-table-column prop="userName" label="手机号" />
        <el-table-column prop="userName" label="性别" />
        <el-table-column prop="userName" label="出生日期" />
        <el-table-column prop="userName" label="民族" />
        <el-table-column prop="userName" label="测评活动起止时间" />
        <el-table-column prop="scaleName" label="量表" />
        <el-table-column prop="userName" label="提交时间" />
        <el-table-column prop="userName" label="报告状态" />
        <el-table-column prop="userName" label="预警状态" />
        <el-table-column prop="userName" label="干预状态" />
        <el-table-column label="操作" width="260">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="process('0', scope.row)"
            >
              预警处理
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              @click="lookReport(scope.row, index)"
            >
              查看报告
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              @click="goRecord(scope.row)"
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
        :tableCheckedVal="tableCheckedVal"
        ref="warningProcessing"
      ></warningProcessing>
    </div>
  </div>
</template>

<script>
import warningProcessing from "./warningProcessing";
import {getConsultantTaskList} from "@/api/system/consultant";
import {getStorage} from "@/utils/auth";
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
        orgId: getStorage("orgId")
      },
      total: 0, //列表条数
      tableData: [],
      rightDrawer: false, //右侧抽屉
      row: "", //编辑回显对象
      type: "", //类型 0个体1团体
      loading: false,
      tableCheckedVal: [],
    };
  },

  methods: {
    getList() {
      this.loading = true
      this.queryParams.visType = '18';
      this.queryParams.taskStatus = '2';
      this.queryParams.iswarning = '1';
      getConsultantTaskList(this.queryParams).then(res => {
        this.tableData = res.rows
        this.total = res.total
        setTimeout(() => {
          this.loading = false
        }, 800)
      })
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
    goRecord(row) {
      this.$router.push({
        path: "interveneRecord",
        query: {
          taskId: row.taskId,
          visId: row.visId,
          tenantName: row.tenantName,
          visitorName: row.userName,
        },
      });
    },
    lookReport(row) {
      this.$router.push({
        path: "individualReport2",
        query: {
          taskId: row.taskId,
          visitorId: row.visId,
          templateId: row.templateId,
          scaleIds: row.scaleId
        }
      })
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },
    process(type, row) {
      // type 0个体1团体
      if (type == '1' && this.tableCheckedVal.length < 1) {
        this.$message.error('请选择数据后再进行批量操作');
        return false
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
