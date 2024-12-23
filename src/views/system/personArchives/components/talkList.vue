<template>
  <div class="app-container">
    <div class="exportTalk">
      <el-button type="warning" plain @click="exportTalk"
        >导出谈心谈话</el-button
      >
    </div>
    <el-table
      :data="tableData"
      style="width: 100%; margin-bottom: 20px"
      row-key="visitorId"
      border
      stripe
      ref="TABLE"
    >
      <template #empty>
        <div class="empty-box">
          <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
          <p class="noData">暂无数据~</p>
        </div>
      </template>
      <el-table-column
        label="序号"
        type="index"
        prop="num"
        :index="indexMethod"
        show-overflow-tooltip
        width="100"
      />
      <el-table-column
        prop="createBy"
        label="添加人"
        show-overflow-tooltip
        width="300"
      />
      <el-table-column
        prop="communicateDate"
        label="谈话时间"
        show-overflow-tooltip
      />
      <el-table-column prop="reason" label="谈话原因" show-overflow-tooltip />
      <el-table-column
        prop="communicateText"
        label="谈话内容"
        show-overflow-tooltip
      >
        <template #default="scope">
          <div v-html="scope.row.communicateText"></div>
        </template>
      </el-table-column>
      <el-table-column
        prop="mentalityStatus"
        label="人员心理状态"
        show-overflow-tooltip
      >
        <!-- （0正常1异常） -->
        <template #default="scope">
          <div v-if="scope.row.mentalityStatus == 0">正常</div>
          <div
            v-else-if="
              scope.row.mentalityStatus == 1 && scope.row.mentalityWarn == 1
            "
          >
            异常(轻度)
          </div>
          <div
            v-else-if="
              scope.row.mentalityStatus == 1 && scope.row.mentalityWarn == 2
            "
          >
            异常(中度)
          </div>
          <div
            v-else-if="
              scope.row.mentalityStatus == 1 && scope.row.mentalityWarn == 3
            "
          >
            异常(重度)
          </div>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
import { getCommunicateList } from "@/api/system/psychologicalWork";
import { getTenantName, getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      tableData: [],
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        visId: "",
        orgId: getStorage("orgId"),
        tenantName: getTenantName(),
      }, //列表接口数据
      total: 0,
    };
  },
  props: ["visId"],
  methods: {
    // 表格序号
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },

    exportTalk() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      let data = {
        orgId: getStorage("orgId"),
        tenantName: getTenantName(),
        visId: this.visId,
      };
      this.download(
        "/testtask/communicate/export",
        {
          ...data,
        },
        `谈心谈话${str}.xlsx`
      ).then((res) => {
        this.$refs.TABLE.clearSelection();
      });
    },
    getList() {
      this.queryParams.visId = this.visId;
      //任务列表
      getCommunicateList(this.queryParams).then((res) => {
        this.tableData = res.rows;
        this.total = res.total;
        console.log(this.tableData, "？？tableData");
      });
    },
  },
};
</script>

<style scoped>
.exportTalk {
  display: flex;
  justify-content: right;
  margin-bottom: 20px;
}
</style>
