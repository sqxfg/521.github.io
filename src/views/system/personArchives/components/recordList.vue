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
      <el-table-column
        prop="createTime"
        label="添加时间"
        show-overflow-tooltip
        width="300"
      />
      <el-table-column prop="userName" label="咨询师" show-overflow-tooltip />
      <el-table-column
        prop="handleTypeVal"
        label="咨询维度"
        show-overflow-tooltip
      />
      <el-table-column
        prop="handleText"
        label="咨询内容"
        show-overflow-tooltip
      />
      <el-table-column prop="handleSource" label="来源" show-overflow-tooltip>
        <template #default="scope">
          <div v-for="(p, index) in consultingSource">
            <div v-if="p.value == scope.row.handleSource">
              {{ p.label }}
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        prop="handleStatus"
        label="是否上报"
        show-overflow-tooltip
      >
        <template #default="scope">
          <div v-if="scope.row.handleStatus == 1">是</div>
          <div v-else>否</div>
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
import { getRecordDetailsList } from "@/api/system/psychologicalWork";
import { getLabelList } from "@/api/system/scale";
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
      consultingSource: [
        {
          label: "服务站咨询",
          value: "0",
        },
        {
          label: "线下咨询",
          value: "1",
        },
        {
          label: "预约咨询",
          value: "2",
        },
      ],
      labelList: "",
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
    getList() {
      let data = {
        pageNum: 1,
        orgId: getStorage("orgId"),
      };
      getLabelList(data).then((res) => {
        this.labelList = res.rows;
        this.queryParams.visId = this.visId;
        //任务列表
        getRecordDetailsList(this.queryParams).then((res) => {
          this.tableData = res.rows;
          this.tableData.forEach((item) => {
            let arr = [];
            item.handleType = item.handleType.split(",");
            item.handleType.forEach((Item) => {
              this.labelList.forEach((p) => {
                if (Item == p.id) {
                  arr.push(p.name);
                }
              });
            });
            item.handleTypeVal = arr.join(",");
          });
          this.total = res.total;
        });
      });
    },
  },
};
</script>

<style></style>
