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
      <el-form-item label="生日" prop="birthday">
        <el-date-picker
          v-model="queryParams.birthday"
          type="date"
          placeholder="选择日期"
          value-format="YYYY-MM-DD"
          clearable
        ></el-date-picker>
      </el-form-item>
      <el-form-item prop="sex" label="性别 : ">
        <el-select placeholder="请选择性别" v-model="queryParams.sex">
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
      <el-table-column label="账号" align="center" prop="nickName" />
      <el-table-column label="姓名" align="center" prop="userName" />

      <el-table-column label="手机号" align="center" prop="contactPhone" />
      <el-table-column label="性别" align="center" prop="sex">
        <template #default="scope">
          <el-tag
            :type="scope.row.sex == 0 ? 'success' : 'danger'"
            disable-transitions
          >
            {{ scope.row.sex == 0 ? "男" : "女" }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="生日" align="center" prop="birthday">
      </el-table-column>
      <el-table-column label="所属组织" align="center" prop="strName" />
      <el-table-column label="佩戴设备" align="center" prop="name" />
      <el-table-column label="激活时间" align="center" prop="activationTime" />
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button link type="primary" @click="handleUpdate(scope.row)">
            查看</el-button
          >
          <el-button link type="primary" @click="handleEdit(scope.row)">
            编辑</el-button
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
        <div style="color: #999; font-size: 14px; margin-bottom: 20px">
          当前你只可对健康档案信息进行编辑，如需修改个人基本信息请前往人员名册进行修改！
        </div>
        <el-form-item label="体重（kg）：" prop="weight">
          <el-input
            v-model="addform.weight"
            placeholder="请输入您的体重"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="身高（cm）：" prop="height">
          <el-input
            v-model="addform.height"
            placeholder="请输入您的身高"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="腰围（cm）：" prop="waistline">
          <el-input
            v-model="addform.waistline"
            placeholder="请输入您的腰围"
            clearable
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="请选择您的血型：" prop="bloodType">
          <el-select
            v-model="addform.bloodType"
            placeholder="请选择您的血型"
            class="m-2 el-drawer-input-width"
            clearable
          >
            <el-option label="A" value="A"></el-option>
            <el-option label="B" value="B"></el-option>
            <el-option label="AB" value="AB"></el-option>
            <el-option label="O" value="O"></el-option>
          </el-select>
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
import { personList, personDetail, editlist } from "@/api/system/smartWatch";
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
      rules: {},
      adminStatus: "",
      addform: {},
      title1: "信息编辑",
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
        birthday: "",
        sex: "",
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
    changeStr(str) {
      this.queryParams.strId = str.join(",");
    },
    handleEdit(row) {
      this.open1 = true;
      this.addform = row;
    },

    submitForm() {
      let query = {
        id: this.addform.id,
        weight: this.addform.weight,
        height: this.addform.height,
        waistline: this.addform.waistline,
        bloodType: this.addform.bloodType,
      };
      this.$refs.addformRef.validate((valid) => {
        if (valid) {
          editlist(query).then((response) => {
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
        that.callRecordList = response.data.records;
        that.loading = false;
        that.total = response.data.total;
      });
    },

    handleUpdate(row) {
      let obj = {
        id: row.id,
      };
      let data = {};
      personDetail(obj).then((response) => {
        data = response.data;
        this.$router.push({
          path: "personnelDetail",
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
        birthday: "",
        sex: "",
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
