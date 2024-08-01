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
      <el-form-item prop="scaleName">
        <el-input
          v-model="queryParams.scaleName"
          placeholder="请输入量表名称"
          class="_input"
        />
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

      <el-form-item prop="dateRange">
        <el-date-picker
          v-model="queryParams.dateRange"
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
        <el-table-column prop="userName" label="人员账号" show-overflow-tooltip>
          <template #default="scope">
            <div>
              {{ scope.row.orgTaskTester[0].nickName }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="orgName" label="测评人员" show-overflow-tooltip>
          <template #default="scope">
            <div>
              {{ scope.row.orgTaskTester[0].visName }}
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="visType"
          label="人员类型"
          show-overflow-tooltip
        />
        <el-table-column
          prop="contactName"
          label="测评师"
          show-overflow-tooltip
        />
        <el-table-column prop="scaleName" label="量表" show-overflow-tooltip />
        <el-table-column
          prop="createBy"
          label="测评活动起止时间"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div>{{ scope.row.dateStart }}~{{ scope.row.dateEnd }}</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="提交时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="warnsName"
          label="预警状态"
          show-overflow-tooltip
        >
          <template #default="scope">
            <!-- 1轻度，2中度，3重度） -->
            <div v-if="scope.row.warnsName == 1">轻度</div>
            <div v-else-if="scope.row.warnsName == 2">中度</div>
            <div v-else-if="scope.row.warnsName == 3">重度</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="interveneStatus"
          label="干预状态"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div v-if="scope.row.orgTaskTester[0].interveneStatus == 0">
              未处理
            </div>
            <div v-else-if="scope.row.orgTaskTester[0].interveneStatus == 1">
              干预中
            </div>
            <div v-else>已解除</div>
          </template>
        </el-table-column>
        <!-- 	<el-table-column prop="referStatus" label="转介状态" show-overflow-tooltip>
					<template #default="scope">
						0未转介，1已转介，2已解除）
						<div v-if="scope.row.orgTaskTester[0].referStatus==0">
							未转介
						</div>
						<div v-else-if="scope.row.orgTaskTester[0].referStatus==1">
							已转介
						</div>
				
					</template>
				</el-table-column> -->
        <el-table-column label="操作" width="250">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              v-hasPermi="['system:orgWarning:warningProcessing']"
              link
              @click="goWarningProcessing('0', scope.row)"
            >
              预警处理
            </el-button>
            <el-button
              size="small"
              v-if="scope.row.orgTaskTester[0].interveneStatus == 2"
              type="primary"
              link
              @click="goWarningProcessing('1')"
            >
              查看干预记录
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              @click="lookReport(scope.row, '')"
              >查看报告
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

    <!-- 点击导出 -->
    <Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>
    <Extension :Extension="Extension"></Extension>
  </div>
</template>
<script>
import Dialog from "./Dialog";
import Extension from "./Extension";
import { getStorage } from "@/utils/auth";
import { getData } from "@/api/dictionaryTable";
import { getWarnList } from "@/api/system/orgWarning";

export default {
  data() {
    return {
      showSearch: true,
      queryParams: {
        warnStatus: "",
        scaleName: "",
        pageNum: 1,
        pageSize: 10,
        searchValue: "",
        orgId: getStorage("orgId"),
        dateRange: [], //日期筛选
      }, //列表接口数据

      total: 0, //列表条数
      isNo: false,
      dialogVisible: false,
      tableData: [],
      dialogData: {}, //对话框内容
      loading: true,
      detailRow: "",

      Extension: false,
    };
  },
  components: {
    Dialog,
    Extension,
  },
  methods: {
    // 表格序号
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },
    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.createTime = "";
      this.getList();
    },
    changeExtension(val) {
      this.Extension = true;
    },
    goWarningProcessing(type, row) {
      this.$router.push({
        path: "warningProcessing",
        query: {
          type: "0",
          interveneStatus: row.orgTaskTester[0].interveneStatus,
          visId: row.orgTaskTester[0].visId,
          taskId: row.orgTaskTester[0].id,
        },
      });
    },
    lookReport(row) {
      this.$router.push({
        path: "individualReport",
        query: {
          taskId: row.taskId,
          visitorId: row.orgTaskTester[0].visId,
          templateId: row.templateId,
        },
      });
    },
    getList() {
      this.loading = true;
      this.queryParams.taskType = 0;
      getWarnList(
        this.addDateRange(this.queryParams, this.queryParams.dateRange)
      ).then((res) => {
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
