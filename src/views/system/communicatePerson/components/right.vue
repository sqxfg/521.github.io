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
          placeholder="请选择危机等级"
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
      <el-col :span="1.5" v-hasPermi="['testtask:commissioner:list']">
        <el-button class="_btn" plain type="primary" @click="goList('')"
          >心理委员列表</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button class="_btn" plain type="warning" @click="exportTalk('')"
          >导出心理委员谈话记录</el-button
        >
      </el-col>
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
        <el-table-column prop="createBy" label="上报人" show-overflow-tooltip />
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
        <el-table-column
          prop="communicateDate"
          label="谈话时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="mentalityStatus"
          label="人员心理状态"
          show-overflow-tooltip
        >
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
        <el-table-column
          prop="communicateText"
          label="谈话内容"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div v-html="scope.row.communicateText"></div>
          </template>
        </el-table-column>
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
        label-width="120px"
        class="_addInputs"
        :model="formVal"
        ref="formVal"
        :rules="rules"
      >
        <!-- <el-form-item prop="mentalityStatus" label="请标记该人员的心理状态 : ">
          <el-radio-group
            v-model="formVal.mentalityStatus"
            @change="changeStatus"
          >
            <el-radio-button label="0">正常</el-radio-button>
            <el-radio-button label="1">异常</el-radio-button>
          </el-radio-group>
        </el-form-item> -->
        <!-- <el-form-item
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
        </el-form-item> -->
        <el-form-item prop="mentalityStatus" label="危机等级 : ">
            <div class="typeBtnBox">
                  <div @click="clickBtn('0')" :class="['typeBtn', 'baccGreen',degreeType == 0 && 'SelbaccGreen' ]">正常  
                  </div>
                  <div @click="clickBtn('1')" :class="['typeBtn', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
                  </div>
                  <div @click="clickBtn('2')" :class="['typeBtn', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
                  </div>
                  <div @click="clickBtn('3')" :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
                  </div>
                  <div @click="clickBtn('4')" :class="['typeBtn', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
                  </div>
            </div>
            <div style="color: #999;">非正常的等级将自动上报至危机库进行预审入库</div>
        </el-form-item>
        <el-form-item prop="communicateText" label="谈话内容 : ">
            <!-- <editor v-model="queryParams.communicateText" :min-height="192" /> -->
             <el-tooltip
                  class="box-item"
                  effect="dark"
                  content="预审入库时将作为入库原因展示"
                  placement="bottom-start"
                  >
                      <el-icon class="tipsBox"><QuestionFilled /></el-icon>
              </el-tooltip>
            <editor v-model="formVal.communicateText" :min-height="192" />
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
      createTime: "",
      total: 0, //列表条数
      tableData: [],
      dialogData: {},
      dialogVisible: false,

      loading: true,
      dateRange: [], //日期筛选
      showDialog: false,
      formVal: {
        mentalityStatus: "",
        // mentalityWarn: "",
        communicateText:''
      },
      showInput: false,
      rules: {
        // mentalityWarn: [
        //   {
        //     required: true,
        //     message: "请选择预警程度",
        //     trigger: "change",
        //   },
        // ],
        communicateText: [
          {
            required: true,
            message: "请输入谈话内容",
            trigger: "change",
          },
        ],
        mentalityStatus: [
          {
            required: true,
          },
        ],
      },
      rows: "",
      degreeType:'1'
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
    submitForm(e) {
      this.formVal.mentalityStatus = this.degreeType
      this.$refs[e].validate((val) => {
        if (val) {
          console.log(this.rows, "this.rows");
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
    exportTalk() {
      // this.dialogVisible = true
      // this.dialogData = {
      // 	dialogTitle: "数据导出",
      // 	dialogContent: "您是否要导出列表中的所有单位数据 ? ",
      // 	btnContent: "导出"
      // }
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      let data = {
        orgId: getStorage("orgId"),
        tenantName: getTenantName(),
        personnelType: "1",
      };
      this.download(
        "/testtask/communicate/export",
        {
          ...data,
        },
        `心理委员谈心谈话${str}.xlsx`
      ).then((res) => {
        this.$refs.TABLE.clearSelection();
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
        path: "talkDetail",
        query: {
          detailRow: JSON.stringify(row),
        },
      });
    },

    //点击导出
    exportList() {
      this.dialogVisible = true;
      this.dialogData = {
        dialogTitle: "数据导出",
        dialogContent: "您是否要导出列表中的所有单位数据 ? ",
        btnContent: "导出",
      };
    },
    goList() {
      this.$router.push({
        path: "psychologyStuList",
        name: "",
      });
    },
    getList() {
      this.loading = true;
      this.queryParams.tenantName = getTenantName();
      this.queryParams.orgId = getStorage("orgId");
      this.queryParams.personnelType = "1";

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
    clickBtn(type){
      this.degreeType = type
    },
  },
  mounted() {
    this.getList();
  },
};
</script>
<style>
.typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
}
.typeBtn{
    padding: 0 21px;
    border-radius: 5px;
    color: #fff;
    font-size: 14px;
    margin: 0 6px;
	  cursor: pointer;
}
.baccGreen{
    background-color: #B9FFD8;
    border: 1px solid #13CE66;
	  color: #13CE66;
}
.SelbaccGreen{
    background-color: #13CE66;
    border: 1px solid #13CE66;
	  color: #fff;
}
.baccyellow{
    background-color: #FFEFC8;
    border: 1px solid #FFC230;
	  color: #FFC230;
}
.Selbaccyellow{
    background-color: #FFC230;
    border: 1px solid #FFC230;
	  color: #FFF;
}
.baccOrgin{
    background-color: #FFCD9E;
    border: 1px solid #EE913A;
	  color: #EE913A;
}
.SelbaccOrgin{
    background-color: #EE913A;
    border: 1px solid #EE913A;
	  color: #FFF;
}
.baccRed{
    background-color: #FFBDBE;
    border: 1px solid #FB4D4F;
	  color: #FB4D4F;
}
.SelbaccRed{
    background-color: #FB4D4F;
    border: 1px solid #FB4D4F;
	  color: #FFF;
}
.normal{
    background-color: #CCE4FF;
    border: 1px solid #3794FE;
    color:#3794FE

}
.Selnormal{
    background-color: #3794FE;  
    border: 1px solid #3794FE;
    color:#fff
}
.tipsBox{
    margin-right: 10px;
}
</style>
