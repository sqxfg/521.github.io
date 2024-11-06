<template>
  <div class="app-container">
    <div class="top-box">
      <el-row :gutter="24" v-if="adminStatus">
        <el-col :span="12">
          <div class="top-item">
            <div class="text">
              <div>本月通话分钟数</div>
              <div class="text-num">{{ monthDuration }}</div>
            </div>
            <div class="date-box">
              <el-date-picker
                v-model="yearMonth"
                type="month"
                placeholder="选择年月"
                format="YYYY-MM"
                value-format="YYYY-MM"
                @change="changedate"
              >
              </el-date-picker>
            </div>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="top-item">
            <div class="text">
              <div>累计收入金额</div>
              <div class="text-num">{{ rechargeAmount }}</div>
            </div>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="24" v-if="!adminStatus">
        <el-col :span="8">
          <div class="top-item">
            <div class="text">
              <div>总通话分钟数</div>
              <div class="text-num">{{ totalTime }}</div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="top-item">
            <div class="text">
              <div>已用通话分钟数</div>
              <div class="text-num">{{ usedTime }}</div>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="top-item">
            <div class="text">
              <div>未用通话分钟数</div>
              <div class="text-num">{{ timeBalance }}</div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="账号" prop="keyWord ">
        <el-input
          v-model="queryParams.keyWord"
          placeholder="请输入单位名称/单位账号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item prop="pickerVal">
        <el-date-picker
          @change="pickerChange"
          v-model="pickerVal"
          type="daterange"
          value-format="YYYY-MM-DD"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >查询</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-table
      v-loading="loading"
      :data="callRecordList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column type="index" width="50" align="center" label="序号" />
      <el-table-column label="单位名称" align="center" prop="orgName" />
      <el-table-column label="单位账号" align="center" prop="userName" />
      <el-table-column
        label="设备名称"
        align="center"
        prop="softwareBrandLabel"
      />
      <el-table-column label="充值时间" align="center" prop="createTime" />
      <el-table-column
        label="充值分钟数"
        align="center"
        prop="rechargeMinutes"
      />
      <el-table-column
        v-if="adminStatus"
        label="充值类型"
        align="center"
        prop="rechargeTypeLabel"
      />
      <el-table-column
        v-if="adminStatus"
        label="操作账号"
        align="center"
        prop="userName"
      />
      <el-table-column
        v-if="adminStatus"
        label="充值金额(元)"
        align="center"
        prop="rechargeAmount"
      />
      <el-table-column
        v-if="adminStatus"
        label="充值人"
        align="center"
        prop="rechargePersonal"
      />
      <el-table-column
        v-if="adminStatus"
        label="备注"
        align="center"
        prop="note"
      />
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page.sync="queryParams.pageNum"
      v-model:limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
import {
  getAllDuration,
  getCallRechargeList,
  getCallRechargeListTob,
  getOrgEquimentCallUseByOrgId,
} from "@/api/system/callRecord";
import useUserStore from "@/store/modules/user";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "orgEquipmentCallRecord",
  data() {
    return {
      adminStatus: "",
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 本月通话分钟数
      monthDuration: "",
      // 累计收入金额
      rechargeAmount: "",
      callRecordList: [],
      pickerVal: "",
      yearMonth: "",
      timeBalance: "",
      usedTime: "",
      totalTime: "",
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        keyWord: "",
        // orgId: getStorage("orgId"),
        params: { beginTime: undefined, endTime: undefined }, //{beginTime:发布开始时间，endTime：发布结束时间}
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  mounted() {
    this.adminStatus = computed(() => useUserStore().adminStatus).value;
    this.getAllDuration();
    this.getList();
    this.getOrgEquimentCallUseByOrgId();
  },
  methods: {
    getOrgEquimentCallUseByOrgId() {
      const orgId = getStorage("orgId");
      getOrgEquimentCallUseByOrgId(orgId).then((response) => {
        console.log(response.data, "response");
        this.timeBalance = response.data.orgEquimentCallUse.timeBalance;
        this.usedTime = response.data.orgEquimentCallUse.usedTime;
        this.totalTime = response.data.orgEquimentCallUse.totalTime;
      });
    },
    getList() {
      let that = this;
      if (that.adminStatus) {
        getCallRechargeList(that.queryParams).then((response) => {
          that.callRecordList = response.rows;
          that.total = response.total;
          that.loading = false;
        });
      } else {
        that.queryParams.orgId = getStorage("orgId");
        getCallRechargeListTob(that.queryParams).then((response) => {
          that.callRecordList = response.rows;
          that.total = response.total;
          that.loading = false;
        });
      }
    },
    getAllDuration() {
      let that = this;
      let params = {
        yearMonth: that.yearMonth,
      };
      getAllDuration(params).then((response) => {
        that.rechargeAmount = response.data.rechargeAmount;
        that.monthDuration = response.data.monthDuration;
      });
    },
    pickerChange(val) {
      if (val) {
        this.queryParams.params = {
          beginTime: val[0],
          endTime: val[1],
        };
      } else {
        this.queryParams.params = {
          beginTime: undefined,
          endTime: undefined,
        };
      }
    },
    changedate(val) {
      console.log(val, "val");
      if (val == null) {
        this.yearMonth = "";
      } else {
        this.yearMonth = val + "-01";
      }
      this.getAllDuration();
    },
    handleUpdate(row, type) {
      console.log(row, type);
      this.$router.push({
        path: "orgEquimentCallconfigurationDetail",
        query: {
          type: type,
          detail: JSON.stringify(row),
        },
      });
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = {
        keyWord: "",
        params: { beginTime: undefined, endTime: undefined },
      };
      this.pickerVal = "";
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
      this.getList();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      //   this.ids = selection.map((item) => item.id);
      //   this.single = selection.length !== 1;
      //   this.multiple = !selection.length;
    },
  },
};
</script>
<style scoped>
.top-box {
  min-height: 200px;
  padding: 40px;
}
.top-item {
  background: linear-gradient(to bottom, #e3f0ff, #fdfeff);
  border: 1px solid #3794fe;
  border-radius: 10px;
  min-height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  .text-num {
    font-weight: bold;
    font-size: 24px;
    color: #3794fe;
  }
}
.text {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.date-box {
  position: absolute;
  top: 10px;
  right: 10px;
}
</style>
