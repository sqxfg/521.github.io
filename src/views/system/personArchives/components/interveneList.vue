<template>
  <div class="app-container">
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
      <el-table-column type="selection" width="55" reserve-selection />
      <el-table-column
        label="序号"
        type="index"
        prop="num"
        :index="indexMethod"
        show-overflow-tooltip
        width="100"
      />
      <el-table-column prop="taskName" label="测评名称" show-overflow-tooltip />
      <el-table-column
        prop="interveneDate"
        label="干预时间"
        show-overflow-tooltip
      />

      <el-table-column prop="createBy" label="干预人" show-overflow-tooltip />

      <el-table-column
        prop="interveneType"
        label="干预状态"
        show-overflow-tooltip
      >
        <template #default="scope">
          <div v-if="scope.row.interveneType == 0">未处理</div>
          <div v-else-if="scope.row.interveneType == 1">干预中</div>
          <div v-else-if="scope.row.interveneType == 2">已解除</div>
        </template>
      </el-table-column>
      <!-- 0，未处理 1，干预中 2，已解除 -->
      <el-table-column
        prop="interveneContent"
        label="干预内容"
        show-overflow-tooltip
      />
      <el-table-column prop="remark" label="原因/说明" show-overflow-tooltip />
      <el-table-column
        prop="enclosureName"
        label="附件名称"
        show-overflow-tooltip
        width="250"
      >
        <template #default="scope">
          <div v-for="item of scope.row.enclosureName">
            <div style="border-bottom: 1px solid #aaa">{{ item }}</div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150">
        <template #default="scope">
          <div v-for="(item, index) of scope.row.enclosureName">
            <el-button
              size="small"
              type="primary"
              link
              @click="download(scope.row, index)"
              >下载
            </el-button>
          </div>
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
</template>

<script>
import { getInterveneList } from "@/api/system/orgWarning";
import { getTenantName } from "@/utils/auth";

export default {
  data() {
    return {
      tableData: [],
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        taskId: "",
        visId: "",
        tenantName: getTenantName(),
      }, //列表接口数据
      contactNameList: "",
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
    download(item, index) {
      window.open(item.enclosure[index], "_personArchives");
    },
    getList() {
      this.queryParams.visId = this.visId;
      getInterveneList(this.queryParams).then((res) => {
        this.tableData = res.rows;
        this.tableData.forEach((item) => {
          if (item.enclosureName) {
            item.enclosureName = item.enclosureName.split(",");
            item.enclosure = item.enclosure.split(",");
          }
        });
      });
    },
  },
};
</script>

<style></style>
