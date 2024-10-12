<template>
  <div>
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      class="_form"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item prop="searchValue">
        <el-input
          v-model="queryParams.searchValue"
          placeholder="请输入人员名称/账号"
          class="_input"
        />
      </el-form-item>
      <el-form-item prop="interveneStatus">
        <el-select
          placeholder="请选择干预状态"
          v-model="queryParams.interveneStatus"
        >
          <!-- 0未干预，1干预中，2已解除 -->
          <el-option label="未干预" value="0" />
          <el-option label="干预中" value="1" />
          <el-option label="已解除" value="2" />
        </el-select>
      </el-form-item>
      <el-form-item prop="warnStatus">
        <el-select
          placeholder="请选择预警状态"
          v-model="queryParams.warnStatus"
        >
          <el-option label="轻度" value="1" />
          <el-option label="中度" value="2" />
          <el-option label="重度" value="3" />
        </el-select>
      </el-form-item>

      <el-form-item prop="createTime">
        <el-date-picker
          v-model="createTime"
          type="daterange"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          align="right"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8" style="margin-top: 10px">
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>
    <div>
      <el-table
        :data="tableData"
        v-loading="loading"
        style="width: 100%; margin-bottom: 20px"
        row-key="orgId"
        border
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        stripe
      >
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          show-overflow-tooltip
          width="100"
        />
        <el-table-column
          prop="nickName"
          label="人员账号"
          show-overflow-tooltip
        />
        <el-table-column
          prop="visName"
          label="预警人员"
          show-overflow-tooltip
        />
        <el-table-column prop="visType" label="人员类型" show-overflow-tooltip>
          <template #default="scope">
            <div v-for="item of typeNameList">
              <div v-if="scope.row.visType === item.typeValue">
                {{ item.typeName }}
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="提交时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="warnSource"
          label="预警来源"
          show-overflow-tooltip
        >
          <template #default="scope">
            <!-- 0自主测评，1咨询记录 2谈话 -->
            <div v-if="scope.row.warnSource == 0">自主测评</div>
            <div v-else-if="scope.row.warnSource == 1">咨询记录</div>
            <div v-else-if="scope.row.warnSource == 2">谈心谈话</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="warnStatus"
          label="预警状态"
          show-overflow-tooltip
        >
          <template #default="scope">
            <!-- !-- 1轻度，2中度，3重度） -->
            <div v-if="scope.row.warnStatus == 1">轻度</div>
            <div v-else-if="scope.row.warnStatus == 2">中度</div>
            <div v-else-if="scope.row.warnStatus == 3">重度</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="interveneStatus"
          label="干预状态"
          show-overflow-tooltip
          width="100"
        >
          <template #default="scope">
            <div v-if="scope.row.interveneStatus == 0">未干预</div>
            <div v-else-if="scope.row.interveneStatus == 1">干预中</div>
            <div v-else>已解除</div>
          </template>
        </el-table-column>
        <!-- <el-table-column prop="referStatus" label="转介状态" show-overflow-tooltip>
					<template #default="scope">
						0未转介，1已转介，2已解除）
						<div v-if="scope.row.referStatus==0">
							未转介
						</div>
						<div v-else-if="scope.row.referStatus==1">
							已转介
						</div>

					</template>
				</el-table-column> -->
        <el-table-column label="操作" width="300">
          <template #default="scope">
            <el-button
              size="small"
              v-hasPermi="['system:orgWarning:warningProcessing']"
              v-if="scope.row.interveneStatus != 2"
              type="primary"
              link
              @click="goWarningProcessing(scope.row, '0', '2')"
            >
              预警处理
            </el-button>
            <el-button
              size="small"
              v-else
              type="primary"
              link
              @click="goWarningProcessing(scope.row, '1', '2')"
            >
              查看干预记录
            </el-button>
            <el-button
              size="small"
              v-if="scope.row.warnSource == 0"
              v-hasPermi="['system:report:individualReport']"
              type="primary"
              link
              @click="lookReport(scope.row, '2')"
              >查看报告
            </el-button>
            <!-- 来自哪里跳哪里的详情 -->
            <el-button
              size="small"
              type="primary"
              link
              v-if="scope.row.warnSource != 0"
              @click="
                goDetail(
                  scope.row.visId,
                  scope.row.warnSource,
                  scope.row.sourceId
                )
              "
              >查看详情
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
    </div>
  </div>
</template>
<script>
import { getMultipleWarnList } from "@/api/system/orgWarning";
import { getStorage, getTenantName } from "@/utils/auth";
import { getPersonneTypeList } from "@/api/system/orgVisitor";
export default {
  data() {
    return {
      showSearch: true,
      queryParams: {
        pageNum: 1,
        interveneStatus: "",
        pageSize: 10,
        warnStatus: "",
        searchValue: "",
        orgId: getStorage("orgId"),
      }, //列表接口数据
      createTime: "",
      total: 0, //列表条数
      tableData: [],
      loading: false,
      dateRange: [], //日期筛选
      detailRow: "",
      typeNameList: "",
    };
  },
  props: ["activeName"],

  methods: {
    lookReport(row, status) {
      this.$router.push({
        path: "individualReport",
        query: {
          status: status,
          visitorId: row.visId,
          scaleId: row.scaleId,
          id: row.sourceId,
        },
      });
    },
    goWarningProcessing(row, type, status) {
      // type 0 预警处理 1查看记录
      this.$router.push({
        path: "warningProcessing",
        // status: status,
        //   visitorId: row.visId,
        //   scaleId: row.scaleId,
        //   id: row.sourceId,
        query: {
          scaleId: row.scaleId,
          id: row.sourceId,
          type: "0",
          status: status,
          interveneStatus: row.interveneStatus,
          visId: row.visId,
          taskId: row.id,
          warnType: "1",
        },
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

    goDetail(id, warnSource, sourceId) {
      if (warnSource != 0) {
        let index = "";
        if (warnSource == 1) {
          index = 0;
        } else if (warnSource == 2) {
          index = 2;
        }

        this.$router.push({
          path: "/testTask/consult_talk_detail",
          query: {
            detailType: index,
            visId: id,
            sourceId: sourceId,
          },
        });
      }
    },
    getList() {
      this.loading = true;
      this.queryParams.tenantName = getTenantName();
      getMultipleWarnList(
        this.addDateRange(this.queryParams, this.dateRange)
      ).then((res) => {
        this.tableData = res.rows;
        this.total = res.total;
        setTimeout(() => {
          this.loading = false;
        }, 800);
      });
      // 人员类型
      let data2 = {
        typeKey: "org_members",
        pageNum: 1,
        pageSize: 1000,
        orgId: localStorage.getItem("orgId"),
      };
      getPersonneTypeList(data2).then((res) => {
        this.typeNameList = res.rows;
      });
    },
  },
  mounted() {
    this.getList();
  },
};
</script>
<style></style>
<style scoped>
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
  color: #aaaaaa;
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
