<template>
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
          placeholder="请输入上报人/谈话对象"
          class="_input"
        />
      </el-form-item>
      <el-form-item prop="dateRange">
        <el-date-picker
          v-model="queryParams.dateRange"
          type="daterange"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          range-separator="至"
          start-placeholder="上报时间"
          end-placeholder="上报时间"
          align="right"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item prop="communicateDate">
        <el-date-picker
          v-model="queryParams.communicateDate"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          align="right"
          placeholder="请选择谈话时间"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item prop="mentalityStatus">
        <el-select
          placeholder="请选择心理状态"
          v-model="queryParams.mentalityStatus"
        >
          <el-option label="正常" value="0" />
          <el-option label="关注" value="1" />
          <el-option label="风险" value="2" />
          <el-option label="高危" value="3" />
          <el-option label="管控" value="4" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5" v-hasPermi="['system:communicatePerson:addTalk']">
        <el-button class="_btn" plain type="primary" @click="AddTalk('')"
          >添加谈话记录</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button class="_btn" plain type="warning" @click="exportTalk('')"
          >导出负责人谈话记录</el-button
        >
      </el-col>
    </el-row>
    <div>
      <el-table
        :data="tableData"
        v-loading="loading"
        style="width: 100%; margin-bottom: 20px"
        row-key="id"
        border
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        stripe
        ref="TABLE"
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
          width="100"
        />
        <el-table-column
          prop="visName"
          label="谈话对象"
          show-overflow-tooltip
        />
        <el-table-column
          prop="createTime"
          label="上报时间"
          show-overflow-tooltip
        />
        <el-table-column prop="createBy" label="上报人" show-overflow-tooltip />
        <el-table-column
          prop="communicateDate"
          label="谈话时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="mentalityStatusStr"
          label="人员心理状态"
          show-overflow-tooltip
        >
          <!-- （0正常1异常） -->
          <!-- <template #default="scope">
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
          </template> -->
        </el-table-column>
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
          prop="workflowStatus"
          label="审核状态"
          show-overflow-tooltip
        >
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
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
    </div>

    <!-- 上报 -->
    <el-dialog
      class="custom-dialog-modal"
      v-model="showDialog"
      width="45%"
      @closed="beforeClose"
      @open="beforeOpen"
    >
      <template #header>
        <span class="_title">数据调整</span>
      </template>
      <el-form
        label-width="220px"
        class="_addInputs"
        :model="formVal"
        ref="formVal"
        :rules="rules"
      >
        <el-form-item prop="mentalityStatus" label="请标记该人员的心理状态 : ">
          <el-radio-group
            v-model="formVal.mentalityStatus"
            @change="changeStatus"
          >
            <el-radio-button label="0">正常</el-radio-button>
            <el-radio-button label="1">异常</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          prop="mentalityWarn"
          label="请选择预警程度 : "
          v-if="showInput"
        >
          <el-select
            placeholder="请选择预警程度"
            v-model="formVal.mentalityWarn"
            class="_inputWidth"
          >
            <el-option label="轻度" value="1" />
            <el-option label="中度" value="2" />
            <el-option label="重度" value="3" />
          </el-select>
        </el-form-item>
      </el-form>
      <div class="_btns" style="margin-top: 50px">
        <el-button type="primary" @click="cancel('formVal')" class="cancel"
          >取消</el-button
        >
        <el-button type="primary" @click="submitForm('formVal')"
          >确定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getData } from "@/api/dictionaryTable";
import {
  getCommunicateList,
  editCommunicate,
} from "@/api/system/psychologicalWork";
import { getTenantName, getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      queryParams: {
        searchValue: "",
        pageNum: 1,
        pageSize: 10,
        communicateDate: "",
        mentalityStatus: "",
        dateRange: "",
      }, //列表接口数据
      total: 0, //列表条数
      tableData: [],

      loading: true,

      commissioner: "", //提交人Id
      showDialog: false,
      formVal: {
        mentalityStatus: "",
        mentalityWarn: "",
      },
      showInput: false,
      rules: {
        mentalityWarn: [
          {
            required: true,
            message: "请选择预警程度",
            trigger: "change",
          },
        ],
      },
      rows: "",
    };
  },

  methods: {
    beforeClose() {
      this.$refs["formVal"].resetFields();
      this.showInput = false;
    },
    beforeOpen() {},
    cancel(e) {
      this.beforeClose();
      this.showDialog = false;
    },
    operateBtn(item) {
      if (item.updateTime) {
        this.formVal.id = item.id;
        this.formVal.orgId = getStorage("orgId");
        this.formVal.strId = item.strId;
        this.formVal.flowId = item.flowId;
        this.formVal.level = item.level;
        this.formVal.mentalityStatus = item.mentalityStatus;
        this.formVal.mentalityWarn = item.mentalityWarn;
        this.formVal.tenantName = getTenantName();
        this.formVal.visId = item.visId;
        this.formVal.personnelType = item.personnelType;

        editCommunicate(this.formVal).then((res) => {
          this.$message({
            message: "上报成功",
            type: "success",
          });
          this.getList();
        });
      } else {
        this.showDialog = true;
        this.rows = item;
      }
    },
    submitForm(e) {
      this.$refs[e].validate((val) => {
        if (val) {
          this.formVal.id = this.rows.id;
          this.formVal.orgId = getStorage("orgId");
          this.formVal.strId = this.rows.strId;
          this.formVal.flowId = this.rows.flowId;
          this.formVal.level = this.rows.level;
          this.formVal.tenantName = getTenantName();
          this.formVal.visId = this.rows.visId;
          editCommunicate(this.formVal).then((res) => {
            this.$message({
              message: "上报成功",
              type: "success",
            });
            this.cancel();
            this.getList();
          });
        }
      });
    },
    changeStatus(e) {
      if (e == "1") {
        this.showInput = true;
        // 禁止隐私 显示状态
      } else {
        this.showInput = false;
        this.formVal.mentalityWarn = "";
      }
    },
    // **************

    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();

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
        path: "talkDetail",
        query: {
          id: row.id,
        },
      });
    },
    AddTalk() {
      this.$router.push({
        path: "addTalk",
        name: "",
      });
    },

    //点击导出
    exportTalk() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      let data = {
        orgId: getStorage("orgId"),
        tenantName: getTenantName(),
        personnelType: "0",
      };
      this.download(
        "/testtask/communicate/export",
        {
          ...data,
        },
        `负责人谈心谈话${str}.xlsx`
      ).then((res) => {
        this.$refs.TABLE.clearSelection();
      });
    },
    getList() {
      this.loading = true;
      this.queryParams.tenantName = getTenantName();
      this.queryParams.orgId = getStorage("orgId");
      this.queryParams.personnelType = "0";

      getCommunicateList(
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
    this.commissioner = getStorage("userId");
  },
};
</script>
<style></style>
<style scoped></style>
