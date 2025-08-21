<template>
  <div>
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      class="_form"
      label-width="68px"
    >
      <el-form-item prop="workflowStatus">
        <el-select
          placeholder="请选择状态"
          v-model="queryParams.workflowStatus"
        >
          <!-- （1=待上级确认，2待确认，3已完成） -->
          <el-option label="待上报" value="0" />
          <el-option label="已上报" value="1" />
        </el-select>
      </el-form-item>
      <el-form-item prop="escalationTime">
        <el-date-picker
          v-model="queryParams.escalationTime"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          align="right"
          placeholder="请选择提交时间"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button class="_btn" plain type="warning" @click="exportList('')"
          >导出心理周报</el-button
        >
      </el-col>
    </el-row>
    <div>
      <el-table
        :data="tableData"
        v-loading="loading"
        row-key="orgId"
        border
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        stripe
      >
        <template #empty>
          <div class="empty-box">
            <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
            <p class="noData">暂无数据~</p>
          </div>
        </template>
        <el-table-column type="selection" width="55" />
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          show-overflow-tooltip
          width="80"
        />
        <el-table-column
          prop="reportCode"
          label="周报名称"
          show-overflow-tooltip
        />
        <el-table-column prop="createBy" label="提交人" show-overflow-tooltip />
        <el-table-column
          prop="escalationTime"
          label="提交时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="studentTrends"
          label="学生情况汇总"
          show-overflow-tooltip
        />
        <el-table-column prop="reportStatus" label="状态" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.workflowStatus == 0">
              {{ scope.row.level == "0" ? "待确认" : "待上报" }}
            </div>
            <div v-if="scope.row.workflowStatus == 1">
              {{ scope.row.level == "0" ? "已确认" : "已上报" }}
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="reviewedBy"
          label="审核人"
          show-overflow-tooltip
        />
        <el-table-column label="操作" width="250">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="goDetail(scope.row)"
            >
              查看
            </el-button>

            <el-button
              size="small"
              type="primary"
              v-if="scope.row.workflowStatus == '0'"
              link
              @click="operateBtn(scope.row)"
              >{{ scope.row.level == "0" ? "确认" : "上报" }}
            </el-button>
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
    <checkDetail
      :checkDetail="checkDetail"
      ref="checkDetail"
      :detailRow="detailRow"
      isStu="1"
    >
    </checkDetail>
  </div>
</template>

<script>
import { getStorage, getTenantName } from "@/utils/auth";

import { getData } from "@/api/dictionaryTable";
import {
  getSummaryReportList,
  editSummaryReport,
} from "@/api/system/psychologicalWork";
export default {
  data() {
    return {
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        workflowStatus: "",
        escalationTime: "",
      }, //列表接口数据
      createTime: "",
      total: 0, //列表条数
      tableData: [],
      loading: true,
      dateRange: [], //日期筛选
    };
  },

  methods: {
    operateBtn(item) {
      let data = {};
      data.id = item.id;
      data.reportType = "0";
      data.orgId = getStorage("orgId");
      data.strId = item.strId;
      data.flowId = item.flowId;
      data.level = item.level;
      data.tenantName = getTenantName();
      editSummaryReport(data).then((res) => {
        this.$message({
          message: "上报成功",
          type: "success",
        });
        this.getList();
      });
    },
    search() {
      if (this.createTime) {
        this.dateRange[0] = this.createTime[0];
        this.dateRange[1] = this.createTime[1];
      }
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.dateRange = [];
      this.createTime = "";
      this.getList();
    },
    // 表格序号
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },
    goDetail(row) {
      this.$router.push({
        path: "weekMonthDetail",
        query: {
          detailRow: JSON.stringify(row),
          isStu: "1",
          isWeek: "1",
          id:row.id,
        },
      });
    },

    //点击导出
    exportList() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      let data = {
        orgId: getStorage("orgId"),
        tenantName: getTenantName(),
        reportType: "0",
        personnelType: "1",
      };
      this.download(
        "/testtask/summaryReport/export",
        {
          ...data,
        },
        `心理委员周报${str}.xlsx`
      ).then((res) => {
        this.$refs.TABLE.clearSelection();
      });
    },
    getList() {
      this.loading = true;
      this.queryParams.tenantName = getTenantName();
      this.queryParams.orgId = getStorage("orgId");
      this.queryParams.personnelType = "1";
      getSummaryReportList(this.queryParams).then((res) => {
        this.tableData = res.rows;
        this.total = res.total;
        setTimeout(() => {
          this.loading = false;
        }, 800);
      });
    },
  },
  mounted() {
    this.getList();
  },
};
</script>
