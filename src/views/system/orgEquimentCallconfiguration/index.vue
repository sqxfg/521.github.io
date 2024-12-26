<template>
  <div class="app-container">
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
      <!-- <el-form-item prop="pickerVal">
        <el-date-picker
          @change="pickerChange"
          v-model="pickerVal"
          type="daterange"
          value-format="YYYY-MM-DD"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
        />
      </el-form-item> -->
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >查询</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
      <el-form-item style="float: right">
        <el-button type="primary" v-if="adminStatus" plain @click="openRecharge"
          >充值</el-button
        >
        <el-icon
          style="font-size: 24px; cursor: pointer"
          v-if="!adminStatus"
          @click="handleToHome"
          ><Question-Filled
        /></el-icon>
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
        v-if="adminStatus"
        label="设备类型"
        align="center"
        prop="softwareBrandLabel"
      />
      <el-table-column
        v-if="!adminStatus"
        label="设备名称"
        align="center"
        prop="softwareBrandLabel"
      />
      <el-table-column label="单位关系" align="center" prop="orgType" />
      <el-table-column label="设备数量" align="center" prop="equNum">
        <template #default="scope">
          <span
            style="color: #00bfbf; cursor: pointer"
            @click="Equipment(scope.row)"
            >{{ scope.row.equNum }}</span
          >
        </template>
      </el-table-column>
      <el-table-column label="剩余分钟数" align="center" prop="balanceTime" />
      <el-table-column label="使用分钟数" align="center" prop="usedTime" />
      <el-table-column
        v-if="adminStatus"
        label="总时长"
        align="center"
        prop="totalTime"
      />
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button link type="primary" @click="handleUpdate(scope.row, '1')">
            查看</el-button
          >
          <!-- <el-button link type="primary" @click="handleUpdate(scope.row, '2')">
            配置</el-button
          > -->
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page.sync="queryParams.pageNum"
      v-model:limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
    <!-- 通话说明弹窗 -->
    <el-dialog
      :title="title2"
      v-model="open2"
      width="800px"
      style="text-align: center"
      append-to-body
    >
      <div style="text-align: left; margin: 10px">
        1/单位剩余的的通话分钟数为主账号所剩余的通话分钟数，并非自己的通话分钟数。
      </div>
      <div style="text-align: left; margin: 10px">
        2/自己单位可联系系统提供平台进行通话时长的充值服务，充值后通话时长仅自己单位享用，不进行共享。
      </div>
      <div style="text-align: left; margin: 10px">
        3/单位通话分钟数优先使用主账号充值的分钟数，使用完毕后在使用自己充值的通话分钟数。
      </div>
      <div style="text-align: left; margin: 10px">
        4/主账号展示绑定的设备数量为自己单位和附属单位绑定的设备总和。
      </div>
    </el-dialog>
    <!-- 充值弹窗 -->
    <el-drawer
      :title="title1"
      v-model="open1"
      @close="handleClose"
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
    >
      <el-form
        ref="addformRef"
        :inline="true"
        :rules="rules"
        :model="addform"
        class="el-form-height"
        label-width="155px"
        @submit.native.prevent
      >
        <el-form-item label="充值账号：" prop="userName">
          <el-input
            v-model="addform.userName"
            @blur="showvalue"
            placeholder="请输入充值账号"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="充值单位：" prop="orgName">
          <el-input
            disabled
            v-model="addform.orgName"
            placeholder=""
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="充值类型：" prop="rechargeType">
          <el-select
            v-model="addform.rechargeType"
            placeholder="请选择充值类型"
            class="m-2 el-drawer-input-width"
            clearable
          >
            <el-option
              v-for="dict in rechargeList"
              :key="dict.dictValue"
              :label="dict.dictLabel"
              :value="dict.dictValue"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="充值分钟数：" prop="rechargeMinutes">
          <el-input
            v-model="addform.rechargeMinutes"
            placeholder="请输入充值分钟数"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="充值人：" prop="rechargePersonal">
          <el-input
            v-model="addform.rechargePersonal"
            placeholder="请输入充值人"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="充值金额：" prop="rechargeAmount">
          <el-input
            v-model="addform.rechargeAmount"
            placeholder="请输入充值金额"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="证明资料：" prop="evidentiaryMaterial">
          <image-upload v-model="addform.evidentiaryMaterial" />
        </el-form-item>
        <el-form-item label="备注：" prop="note">
          <el-input
            class="el-drawer-input-width"
            type="textarea"
            :rows="5"
            maxlength="250"
            show-word-limit
            v-model="addform.note"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="el-drawer-btns">
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">保 存</el-button>
      </div>
    </el-drawer>
    <!-- 设备数量弹窗 -->
    <el-dialog
      :title="title"
      v-model="open"
      width="800px"
      style="text-align: center"
      append-to-body
    >
      <el-table :data="equPopupList" border>
        <el-table-column
          v-if="!adminStatus"
          label="单位名称"
          align="center"
          prop="orgName"
        />
        <el-table-column
          v-if="!adminStatus"
          label="单位账号"
          align="center"
          prop="userName"
        />
        <el-table-column
          v-if="adminStatus"
          label="设备昵称"
          align="center"
          prop="equipmentName"
        />
        <el-table-column
          label="设备名称"
          align="center"
          prop="softwareBrandlabels"
        />
        <el-table-column label="机器标识" align="center" prop="equipmentCode" />
        <el-table-column label="识别码" align="center" prop="randomcode" />
        <el-table-column
          v-if="adminStatus"
          label="绑定时间"
          align="center"
          prop="createTime"
        />
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import {
  callconfigurationList,
  getequPopupList,
  getequPopupListTob,
  PostCallRecharge,
  getAuthentication,
  getauthInfo,
} from "@/api/system/callRecord";
import useUserStore from "@/store/modules/user";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "orgEquipmentCallRecord",
  data() {
    return {
      rules: {
        userName: [
          { required: true, message: "充值账号不能为空", trigger: "blur" },
        ],
        orgName: [
          { required: true, message: "充值单位不能为空", trigger: "blur" },
        ],
        rechargeType: [
          { required: true, message: "充值类型不能为空", trigger: "blur" },
        ],
        rechargeMinutes: [
          { required: true, message: "充值分钟数不能为空", trigger: "blur" },
        ],
        rechargePersonal: [
          { required: true, message: "充值人不能为空", trigger: "blur" },
        ],
        rechargeAmount: [
          { required: true, message: "充值金额不能为空", trigger: "blur" },
        ],
        evidentiaryMaterial: [
          { required: true, message: "证明资料不能为空", trigger: "blur" },
        ],
      },
      adminStatus: "",
      addform: {},
      title1: "通话充值",
      title2: "通话说明",
      open2: false,
      open1: false,
      open: false,
      title: "设备分布",
      rechargeList: [],
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      equPopupList: [],
      callRecordList: [],
      pickerVal: "",
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        keyWord: "",
        // orgId: getStorage("orgId"),
        params: { beginTime: undefined, endTime: undefined }, //{beginTime:发布开始时间，endTime：发布结束时间}
      },
      orgId: "",
    };
  },
  created() {
    this.adminStatus = computed(() => useUserStore().adminStatus).value;
    if (!this.adminStatus) {
      this.queryParams.orgId = getStorage("orgId");
    }
    this.getList();
  },
  methods: {
    showvalue(e) {
      getauthInfo(this.addform.userName).then((response) => {
        this.addform.orgName = response.data.orgInfo.orgName;
        this.orgId = response.data.orgInfo.orgId;
      });
    },
    submitForm() {
      let query = {
        orgId: this.orgId,
        rechargeType: this.addform.rechargeType,
        rechargeMinutes: this.addform.rechargeMinutes,
        rechargePersonal: this.addform.rechargePersonal,
        rechargeAmount: this.addform.rechargeAmount,
        evidentiaryMaterial: this.addform.evidentiaryMaterial,
        note: this.addform.note,
      };
      this.$refs.addformRef.validate((valid) => {
        if (valid) {
          PostCallRecharge(query).then((response) => {
            this.$message({
              message: response.msg || "保存成功",
              type: "success",
            });
            this.addform = {};
            this.open1 = false;
            this.getList();
          });
        } else {
          return false;
        }
      });
    },
    cancel() {
      this.open1 = false;
    },
    openRecharge() {
      this.open1 = true;
    },
    Equipment(row) {
      let data = {
        orgId: row.orgId,
      };
      if (this.adminStatus) {
        getequPopupList(row.orgId).then((response) => {
          this.equPopupList = response.rows;
        });
      } else {
        getequPopupListTob(row.orgId).then((response) => {
          this.equPopupList = response.rows;
        });
      }

      //   打开弹窗
      this.open = true;
    },
    handleToHome() {
      this.open2 = true;
    },
    getList() {
      getData("recharge_type").then((res) => {
        this.rechargeList = res.data;
      });
      let that = this;
      that.loading = true;
      console.log(that.queryParams, "that.queryParams");
      callconfigurationList(that.queryParams).then((response) => {
        that.callRecordList = response.rows;
        that.total = response.total;
        that.loading = false;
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
    handleUpdate(row, type) {
      if (type == 1) {
        this.$router.push({
          path: "orgEquimentCallconfigurationDetail",
          query: {
            type: type,
            detail: JSON.stringify(row),
          },
        });
      } else {
        this.$router.push({
          path: "orgEquimentCallconfigurationSet",
          query: {
            type: type,
            detail: JSON.stringify(row),
          },
        });
      }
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
      if (!this.adminStatus) {
        this.queryParams.orgId = getStorage("orgId");
      }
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
