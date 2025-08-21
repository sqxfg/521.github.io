<template>
  <div class="app-container">
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :span="6">
        <el-button type="primary" icon="plus" @click="handleAdd('', '0')"
          >绑定设备</el-button
        >
        <el-button type="primary" icon="plus" @click="handleAll()"
          >批量绑定设备</el-button
        >
        <el-button type="primary" @click="deleteEquipment">批量删除</el-button>
      </el-col>
      <el-col :span="18"></el-col>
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
          v-model="queryParams.imei"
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
          v-model="queryParams.watchType"
          placeholder="请选择设备型号"
          clearable
        >
          <el-option label="T3" value="T3"></el-option>
          <el-option label="T6" value="T6"></el-option>
          <el-option label="H6" value="H6"></el-option>
          <el-option label="H8" value="H8"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="状态" prop="activationStatus">
        <el-select
          v-model="queryParams.activationStatus"
          placeholder="请选择状态"
          clearable
        >
          <el-option label="未激活" value="0"></el-option>
          <el-option label="已激活" value="1"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item style="float: right">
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
      <el-table-column label="IMEI" align="center" prop="imei" />
      <el-table-column label="ICCID" align="center" prop="iccid" />
      <el-table-column label="所属组织" align="center" prop="strName" />
      <el-table-column label="绑定人员" align="center" prop="userName" />
      <el-table-column label="绑定账号" align="center" prop="nickName" />
      <el-table-column label="添加时间" align="center" prop="createTime" />
      <el-table-column label="激活状态" align="center" prop="activationStatus">
        <template #default="scope">
          <el-tag v-if="scope.row.activationStatus == 0" type="success"
            >未激活</el-tag
          >
          <el-tag v-if="scope.row.activationStatus == 1" type="danger"
            >已激活</el-tag
          >
        </template>
      </el-table-column>
      <el-table-column label="激活时间" align="center" prop="activationTime" />
      <el-table-column label="操作" align="center" width="200">
        <template #default="scope">
          <el-button type="text" size="small" @click="handleUpdate(scope.row)"
            >查看</el-button
          >
          <el-button type="text" size="small" @click="handleAdd(scope.row, '1')"
            >编辑</el-button
          >
          <el-button
            v-if="scope.row.bindingStatus == 1"
            type="text"
            size="small"
            @click="handlejb(scope.row)"
            >解绑</el-button
          >
          <el-button
            v-if="scope.row.bindingStatus == 0"
            type="text"
            size="small"
            @click="handleDelete(scope.row)"
            >删除</el-button
          >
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
        <el-form-item label="人员姓名：" prop="userId">
          <el-select
            :disabled="addtype == '1'"
            v-model="addform.userId"
            class="el-drawer-input-width"
            placeholder="请选择人员姓名"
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
            disabled
            v-model="addform.usernumber"
            placeholder="请输入人员账号"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="设备IMEI：" prop="imei">
          <el-input
            :disabled="addtype == '1'"
            v-model="addform.imei"
            placeholder="请输入设备IMEI"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="紧急联系人：">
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
import {
  deviceList,
  binding,
  editlist,
  dellist,
  unbinding,
  deviceDetail,
} from "@/api/system/smartWatch";
import { getOrgVisitor } from "@/api/system/orgVisitor";
import useUserStore from "@/store/modules/user";
import { getStructure } from "@/api/system/structure";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "smartWatchEquipment",
  data() {
    return {
      sexList: [],
      addtype: "",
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
        imei: [
          { required: true, message: "设备IMEI不能为空", trigger: "blur" },
        ],
        contactPerson: [
          { required: true, message: "紧急联系人不能为空", trigger: "blur" },
        ],
        contactPhone: [
          {
            pattern: /^1[34578]\d{9}$/,
            message: "请输入正确的手机号码",
            trigger: "blur",
          },
        ],
      },
      adminStatus: "",
      addform: {},
      title1: "绑定设备",
      open1: false,
      //   批量删除数组
      delList: [],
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
  watch: {
    "addform.userId": function (newVal, oldVal) {
      this.changeVisitor(newVal);
    },
  },
  methods: {
    changeStr(str) {
      this.queryParams.strId = str.join(",");
    },
    deleteEquipment() {
      const unboundDevices = this.delList.filter(
        (item) => item.bindingStatus == 0
      );
      console.log(this.delList, unboundDevices, "unboundDevices");
      if (this.delList.length === 0 || unboundDevices.length == 0) {
        this.$message({
          message: "请选择要删除的设备,并先将设备解绑",
          type: "warning",
        });
        return;
      }
      //   if (unboundDevices.length > 0) {
      //     this.$message({
      //       message: "请先解绑未绑定的设备",
      //       type: "warning",
      //     });
      //     return false;
      //   }
      const ids = this.delList.map((item) => item.id);
      let data = {
        ids: ids,
      };
      dellist(data)
        .then((response) => {
          if (response.code === 200) {
            this.$message({
              message: "删除成功",
              type: "success",
            });
            this.getList();
          } else {
            this.$message({
              message: response.msg,
              type: "error",
            });
          }
        })
        .catch((error) => {
          this.$message({
            message: "删除设备时发生错误，请稍后再试",
            type: "error",
          });
        });
    },
    handleAll() {
      this.$router.push({
        path: "bindDevice",
      });
    },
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
    handlejb(row) {
      this.$confirm(
        "你是否要解除该设备与 " + row.userName + " 的绑定关系？?",
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      ).then(() => {
        let data = {
          id: row.id,
        };
        unbinding(data).then((response) => {
          this.$message({
            type: "success",
            message: response.msg || "解绑成功",
          });
          this.getList();
        });
      });
    },
    handleAdd(row, type) {
      this.open1 = true;
      this.addtype = type;
      if (type == "0") {
        // 添加
        this.addform = {};
      } else if (type == "1") {
        // 编辑
        this.addform = row;
        this.$refs.addformRef.clearValidate();
      }
    },

    showvalue(e) {
      getauthInfo(this.addform.userName).then((response) => {
        this.addform.orgName = response.data.orgInfo.orgName;
        this.orgId = response.data.orgInfo.orgId;
      });
    },
    handleDelete(row) {
      let data = {
        ids: [row.id],
      };
      this.$confirm("是否删除该条数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          dellist(data).then((response) => {
            this.$message({
              message: response.msg || "删除成功",
              type: "success",
            });
            this.getList();
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    submitForm() {
      this.$refs.addformRef.validate((valid) => {
        if (valid) {
          if (this.addtype == "0") {
            binding(this.addform).then((response) => {
              this.$message({
                message: response.msg || "保存成功",
                type: "success",
              });
              this.addform = {};
              this.open1 = false;
              this.getList();
            });
          } else if (this.addtype == "1") {
            let data = {
              id: this.addform.id,
              contactPerson: this.addform.contactPerson,
              contactPhone: this.addform.contactPhone,
            };
            editlist(this.addform).then((response) => {
              this.$message({
                message: response.msg || "编辑成功",
                type: "success",
              });
              this.addform = {};
              this.open1 = false;
              this.getList();
            });
          }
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
        this.total = response.data.total;
        this.loading = false;
        console.log(this.callRecordList, "this.callRecordList");
      });
    },

    handleUpdate(row) {
      let obj = {
        id: row.id,
      };
      let data = {};
      deviceDetail(obj).then((response) => {
        data = response.data;
        this.$router.push({
          path: "equipmentDetail",
          query: {
            detail: JSON.stringify(data),
          },
        });
      });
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
      this.delList = selection;
      //   this.ids = selection.map((item) => item.id);
      //   this.single = selection.length !== 1;
      //   this.multiple = !selection.length;
    },
  },
};
</script>
