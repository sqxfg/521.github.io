<template>
  <div class="app-container">
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :span="18"></el-col>
      <el-col :span="6">
        <el-button type="primary" icon="plus" @click="handleAdd"
          >绑定设备</el-button
        >
        <el-button type="primary" icon="plus" @click="handleAdd"
          >批量绑定设备</el-button
        >
        <el-button type="primary" @click="deleteEquipment">批量删除</el-button>
      </el-col>
    </el-row>
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="绑定账号" prop="userName">
        <el-input
          v-model="queryParams.userName"
          placeholder="请输入绑定人员/账号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="IMEI" prop="Birthday">
        <el-input
          v-model="queryParams.Imel"
          placeholder="请输入IMEI"
          clearable
          @keyup.enter.native="handleQuery"
        />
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
      <el-form-item label="设备型号" prop="watchType">
        <el-select
          v-model="addform.watchType"
          placeholder="请选择设备型号"
          clearable
        >
          <el-option
            v-for="dict in softwareBrandList"
            :key="dict.dictValue"
            :label="dict.dictLabel"
            :value="dict.dictValue"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="activationStatus">
        <el-select
          v-model="queryParams.activationStatus"
          placeholder="请选择状态"
          clearable
        >
          <el-option
            v-for="dict in statusOptions"
            :key="dict.dictValue"
            :label="dict.dictLabel"
            :value="dict.dictValue"
          />
        </el-select>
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
      <el-table-column label="型号" align="center" prop="type" />
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page.sync="queryParams.current"
      v-model:limit.sync="queryParams.Size"
      @pagination="getList"
    />
    <el-drawer
      :title="title1"
      v-model="open1"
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
        <el-form-item label="人员名称：" prop="userId">
          <el-select
            v-model="addform.userId"
            class="el-drawer-input-width"
            placeholder="请选择人员名称"
            @change="changeVisitor"
          >
            <el-option
              v-for="item in visList"
              :key="item.visitorId"
              :label="item.visitorName"
              :value="item.visitorId"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="登录账号：" prop="usernumber">
          <el-input
            v-model="addform.usernumber"
            placeholder="请输入人员账号"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="设备IMEI：" prop="imel">
          <el-input
            v-model="addform.imel"
            placeholder="请输入设备IMEI"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="紧急联系人：" prop="contactPerson">
          <el-input
            v-model="addform.contactPerson"
            placeholder="请输入紧急联系人"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="联系人电话：" prop="contactPhone">
          <el-input
            v-model="addform.contactPhone"
            placeholder="请输入联系人电话"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="el-drawer-btns">
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">保 存</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import { deviceList, binding } from "@/api/system/smartWatch";
import { getOrgVisitor } from "@/api/system/orgVisitor";
import useUserStore from "@/store/modules/user";
import { getStructure, getStructureTree } from "@/api/system/structure";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "smartWatchEquipment",
  data() {
    return {
      sexList: [],
      treeList: [],
      visList: [],
      valtype: "",
      rules: {
        userId: [
          { required: true, message: "人员姓名不能为空", trigger: "blur" },
        ],
        usernumber: [
          { required: true, message: "人员账号不能为空", trigger: "blur" },
        ],
        imel: [
          { required: true, message: "设备IMEI不能为空", trigger: "blur" },
        ],
        contactPerson: [
          { required: true, message: "紧急联系人不能为空", trigger: "blur" },
        ],
        contactPhone: [
          { required: true, message: "联系人电话不能为空", trigger: "blur" },
        ],
      },
      adminStatus: "",
      addform: {},
      title1: "绑定设备",
      open1: false,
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
        Imel: "",
        watchType: "",
        activationStatus: "",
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
    this.getVistorList();
    this.getList();
  },
  methods: {
    changeVisitor(e) {
      console.log(e);
      this.visList.forEach((item) => {
        if (item.visitorId == e) {
          this.addform.usernumber = item.nickName;
        }
      });
    },
    getVistorList() {
      let data = {
        pageNum: 1,
        pageSize: 100000,
        orgId: getStorage("orgId"),
        userId: getStorage("userId"),
        roleId: getStorage("roleId"),
      };
      getOrgVisitor(data).then((response) => {
        this.visList = response.rows;
      });
    },
    handleAdd() {
      this.open1 = true;
    },
    showvalue(e) {
      getauthInfo(this.addform.userName).then((response) => {
        this.addform.orgName = response.data.orgInfo.orgName;
        this.orgId = response.data.orgInfo.orgId;
      });
    },
    submitForm() {
      this.$refs.addformRef.validate((valid) => {
        if (valid) {
          binding(this.addform).then((response) => {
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
      deviceList(that.queryParams).then((response) => {
        this.callRecordList = response.data.records;
        console.log(this.callRecordList, "this.callRecordList");
      });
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
        Imel: "",
        watchType: "",
        activationStatus: "",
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
