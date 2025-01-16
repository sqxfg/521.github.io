<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="姓名" prop="userName">
        <el-input
          v-model="queryParams.userName"
          placeholder="请输入用户姓名/账号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="生日" prop="Birthday">
        <el-date-picker
          v-model="queryParams.Birthday"
          type="date"
          placeholder="选择日期"
          value-format="YYYY-MM-DD"
          clearable
        ></el-date-picker>
      </el-form-item>
      <el-form-item prop="Sex" label="性别 : ">
        <el-select placeholder="请选择性别" v-model="queryParams.Sex">
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of sexList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="所属组织 :" prop="strId">
        <el-cascader
          :options="treeList"
          :props="{ checkStrictly: true, value: 'strId', label: 'strName' }"
          clearable
          placeholder="请选择所属组织"
          v-model="queryParams.strId"
          @change="changeStr"
        ></el-cascader>
      </el-form-item>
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
      v-model:page.sync="queryParams.current"
      v-model:limit.sync="queryParams.Size"
      @pagination="getList"
    />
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
import { personList } from "@/api/system/smartWatch";
import useUserStore from "@/store/modules/user";
import { getStructure, getStructureTree } from "@/api/system/structure";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "smartWatchPersonnel",
  data() {
    return {
      sexList: [],
      treeList: [],
      valtype: "",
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
        userName: "",
        Birthday: "",
        Sex: "",
        strId: "",
        current: 1,
        Size: 10,
        // orgId: getStorage("orgId"),
      },
      orgId: "",
    };
  },
  created() {
    if (useUserStore().userDetail.userType == "00") {
      this.valtype = "3";
    } else if (useUserStore().userDetail.userType == "02") {
      this.valtype = "2";
    }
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

    getList() {
      let data = {};
      data.orgId = getStorage("orgId");
      if ("02" === getStorage("userType")) {
        data.userId = getStorage("userId");
        data.roleId = getStorage("roleId");
      }
      getStructure(data).then((res) => {
        this.treeList = res.data;
      });
      getData("recharge_type").then((res) => {
        this.rechargeList = res.data;
      });
      //性别
      getData("sys_user_sex").then((res) => {
        this.sexList = res.data;
      });
      let that = this;
      that.loading = true;
      console.log(that.queryParams, "that.queryParams");
      that.queryParams.type = that.valtype;
      personList(that.queryParams).then((response) => {
        console.log(response.data, "response.data");
      });
      //   callconfigurationList(that.queryParams).then((response) => {
      //     that.callRecordList = response.rows;
      //     that.total = response.total;
      //     that.loading = false;
      //   });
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
      this.queryParams.current = 1;
      this.queryParams.Size = 10;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = {
        userName: "",
        Birthday: "",
        Sex: "",
        strId: "",
      };
      if (!this.adminStatus) {
        this.queryParams.orgId = getStorage("orgId");
      }
      this.pickerVal = "";
      this.queryParams.current = 1;
      this.queryParams.Size = 10;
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
