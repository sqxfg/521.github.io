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
        <el-form-item prop="interveneType">
        <el-select placeholder="请选择干预状态" v-model="queryParams.interveneType">
          <el-option label="未处理" value="0" />
          <el-option label="干预中" value="1" />
          <el-option label="已解除" value="2" />
        </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="Search" @click="search"
            >搜索</el-button
          >
          <el-button icon="refresh" @click="reset">重置</el-button>
        </el-form-item>
      </el-form>
      <el-row :gutter="10" class="mb8" style="margin-bottom: 20px">
        <el-col :span="1.5">
          <el-button class="_btn" type="primary" plain @click="exportWarningName()">
            导出预警名单
          </el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button class="_btn" type="primary" plain @click="process('1')">
            批量预警处理
          </el-button>
        </el-col>
      </el-row>
      <el-table
        :data="tableData"
        v-loading="loading"
        style="margin-bottom: 20px"
        border
        stripe
        row-key="userId"
        @selection-change="handleSelectionChange"
      >
      <template #empty>
      <div  class="empty-box">
        <img  class="noDataImage" src="@/assets/images/noData.png" alt="">
                <p class='noData'>暂无数据~</p>
      </div>   
    </template>
        <el-table-column type="selection" width="55" />
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          width="80"
        />
        <el-table-column prop="visOrgName" label="单位名称" />
        <el-table-column
          prop="nickName"
          label="人员账号"
          show-overflow-tooltip
        />
        <el-table-column prop="visName" label="人员姓名" />
        <el-table-column prop="visType" label="人员类型" />

        <el-table-column prop="createTime" label="提交时间" show-overflow-tooltip />

        <el-table-column prop="interveneType" label="干预状态" width="120">
          <template #default="scope">
            <div v-if="scope.row.interveneType == '0'">未处理</div>
            <div v-if="scope.row.interveneType == '1'">干预中</div>
            <div v-if="scope.row.interveneType == '2'">已解除</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="scaleName"
          label="量表名称"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div
              class="border_t spanRowView"
              v-for="item of scope.row.scaleInfoList"  :key="item.scaleId"
            >
              {{ item.scaleName }}
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="warnStatus"
          label="轻度预警"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div
              class="border_t spanRowView"
              v-for="item of scope.row.scaleInfoList" :key="item.scaleId"
            >
              <div v-if="item.warnLevel == 1">
                <el-icon color="#E6A23C" size="18">
                  <WarningFilled />
                </el-icon>
              </div>
              <div v-else></div>
            </div>
            <!-- <div
              class="border_t spanRowView"
              v-for="item of scope.row.scaleName.split(',').length -
              scope.row.orgTaskReportList.length"
            ></div> -->
          </template>
        </el-table-column>
        <el-table-column
          prop="warnStatus"
          label="中度预警"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div
              class="border_t spanRowView"
              v-for="item of scope.row.scaleInfoList"  :key="item.scaleId"
            >
              <div v-if="item.warnLevel == 2">
                <el-icon color="#eb6100" size="18">
                  <WarningFilled />
                </el-icon>
              </div>
              <div v-else></div>
            </div>
            <!-- <div
              class="border_t spanRowView"
              v-for="item of scope.row.scaleName.split(',').length -
              scope.row.orgTaskReportList.length"
            ></div> -->
          </template>
        </el-table-column>
        <el-table-column
          prop="warnStatus"
          label="重度预警"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div
              class="border_t spanRowView"
              v-for="item of scope.row.scaleInfoList"  :key="item.scaleId"
            >
              <div v-if="item.warnLevel == 3">
                <el-icon color="red" size="18">
                  <WarningFilled />
                </el-icon>
              </div>
              <div v-else></div>
            </div>
            <!-- <div
              class="border_t spanRowView"
              v-for="item of scope.row.scaleName.split(',').length -
              scope.row.orgTaskReportList.length"
            ></div> -->
          </template>
        </el-table-column>
        <el-table-column label="操作" width="260">
          <template #default="scope">
            <div style="display: flex">
            <div
                style="
                  display: flex;
                  flex-direction: column;
                  margin-right: 12px;
                "
              >
              <!--           v-hasPermi="['system:report:individualReport']" -->
                <div
                  class="border_t spanRowView"
                  v-for="(item, index) of scope.row.scaleInfoList"  :key="item.scaleId"
                >
                  <el-button
                    size="small"
                    type="primary"
          
                    link
                    @click="lookReport(scope.row, index)"
                  >
                    查看报告
                  </el-button>
                </div>
              </div>
            <el-button
              size="small"
              type="primary"
              link
              @click="process('0', scope.row)"
              v-if="scope.row.interveneType !== '2'"
            >
              预警处理
            </el-button>
            <!-- <el-button
              size="small"
              type="primary"
              link
              @click="lookReport(scope.row, this.tab)"
            >
              查看报告
            </el-button> -->
            <el-button
              size="small"
              type="primary"
              link
              @click="goRecord(scope.row, this.tab)"
            >
              查看干预记录
            </el-button>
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
import { getStorage } from "@/utils/auth";
import warningProcessing from "./warningProcessing";
import { getPersonneTypeList } from "@/api/system/orgVisitor";
import {getWarnReferralList} from "@/api/system/consultant";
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
        interveneType:'',
        orgId: getStorage("orgId"),
      },
      total: 0, //列表条数
      tableData: [],
      rightDrawer: false, //右侧抽屉
      row: "", //编辑回显对象
      type: "", //类型 0个体1团体
      tab: 1,
      loading: false,
      tableCheckedVal: [],
    };
  },

  methods: {
    getList() {
      this.loading = true;
      if ("02" === getStorage("userType")) {
        this.queryParams.consultantId = getStorage("userId");
      }
      getWarnReferralList(this.queryParams).then((res) => {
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
          taskId: row.templateId,
          visId: row.visId,
          tenantName: row.tenantName,
          visitorName: row.visName,
          tab: tab,
        },
      });
    },
    lookReport(row, index) {
      let scaleId = row.scaleInfoList[index].scaleId;
      this.$router.push({
        path: "/referInstitution/report",
        query: {
          taskId: row.taskId,
          visitorId: row.visId,
          scaleId:scaleId,
          templateId: row.templateId,
        },
      });

    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },
    process(type, row) {
      console.log(row)
      // type 0个体1团体
   
      if (type == "1" && this.tableCheckedVal.length < 1) {
        this.$message.error("请选择数据后再进行批量操作");
        return false;
      }else if(!row){
        console.log(this.selectionList)
        if(this.selectionList.filter(el=>el.interveneType=='2').length>0){
        this.$message.error("所选数据中包含已解除数据");
        return false;
      }

      }

      this.type = type;
      this.row = row;
      this.rightDrawer = true;
    },

    // 多选框选中数据
    handleSelectionChange(selection) {
      this.tableCheckedVal = selection.map(
        (item) => item.templateId + "&" + item.visId + "&" + item.visName
      );
      this.selectionList=selection
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },

    exportWarningName() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      if ("02" === getStorage("userType")) {
        this.queryParams.consultantId = getStorage("userId");
      }
      this.download(
          "/testtask/consultantTask/export",
          {
            ...this.queryParams,
          },
          `预警名单${str}.xlsx`
      ).then((res) => {
        this.$refs.TABLE.clearSelection();
      });
    },
  },
  mounted() {
    if (this.$route.query.tab) {
      this.$emit("tab", this.$route.query.tab);
    }
    this.getList();
  },
};
</script>
<style scoped>


.spanRowView {
  width: 100%;
  height: 40px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 7.5px 0;
}

.border_t {
  border-bottom: 1px solid #ebeef5;
}
:deep(.el-tooltip) :last-child{
  border: none;
}
</style>
