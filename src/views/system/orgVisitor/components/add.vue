<template>
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    @open="openDrawer"
  >
    <template #header>
      <span class="_title">{{ title }}</span>
    </template>
    <el-form
      label-width="120px"
      class="_addInputs"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-form-item prop="visitorName" label="姓名 : ">
        <el-input
          v-model="formVal.visitorName"
          placeholder="请输入姓名"
          class="_input"
          :readonly="isRead"
        />
      </el-form-item>
      <el-form-item
        prop="phonenumber"
        label="手机号 : "
        v-if="specification === '2'"
      >
        <el-input
          :disabled="this.type == 1"
          v-model="formVal.phonenumber"
          placeholder="请输入手机号"
          class="_input"
          type="number"
          :readonly="isRead"
        />
      </el-form-item>
      <el-form-item
        prop="identity"
        label="身份证号 : "
        v-if="specification === '3'"
      >
        <el-input
          :disabled="this.type == 1"
          v-model="formVal.identity"
          placeholder="请输入身份证号"
          class="_input"
          maxlength="50"
          :readonly="isRead"
        />
      </el-form-item>
      <el-form-item
        prop="nickName"
        label="人员账号 : "
        v-if="specification === '4' || specification === '5'"
      >
        <el-input
          :disabled="this.type == 1"
          v-model="formVal.nickName"
          placeholder="请输入人员账号"
          class="_input"
          maxlength="20"
          :readonly="isRead"
        />
      </el-form-item>
      <el-form-item prop="sex" label="性别 : ">
        <el-select
          placeholder="请选择性别"
          v-model="formVal.sex"
          :disabled="isRead"
        >
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of sexList"
            :key="index"
          />
        </el-select>
      </el-form-item>

      <el-form-item prop="birthday" label="出生日期 : ">
        <el-date-picker
          v-model="formVal.birthday"
          :disabled="isRead"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          type="date"
          placeholder="请选择出生日期"
        />
      </el-form-item>
      <el-form-item prop="nation" label="民族 : ">
        <el-select
          placeholder="请选择民族"
          v-model="formVal.nation"
          :disabled="isRead"
        >
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of nationList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="visType" label="人员类型 : ">
        <el-select
          placeholder="请选择人员类型"
          v-model="formVal.visType"
          :disabled="isRead"
        >
          <el-option
            :label="item.typeName"
            :value="item.typeValue"
            v-for="(item, index) of typeNameList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="health" label="健康状态 : ">
        <el-select
          placeholder="请选择健康状态"
          v-model="formVal.health"
          :disabled="isRead"
        >
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of healthList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="StrId" label="所属组织 : ">
        <el-cascader ref="cascader"
          :options="treeList"
          :props="{
            value: 'strId',
            label: 'strName',
            checkStrictly: 'true',
            disabled: 'isDisabled',
          }"
          clearable
          :disabled="isRead || this.type == 1"
          placeholder="请选择所属组织"
          v-model="formVal.StrId"
          @change="changeStr"
        ></el-cascader>
      </el-form-item>
      <el-form-item prop="joinTask" v-if="showJoin">
        <div class="_radios">
          <div class="_text _margin_0_auto">
            当前组织内有测评任务，新添加人员是否加入此次测评任务？
          </div>
          <div class="_margin_0_auto">
            <el-radio v-model="formVal.joinTask" label="0">加入</el-radio>
            <el-radio v-model="formVal.joinTask" label="1">不加入</el-radio>
          </div>
        </div>
      </el-form-item>
    </el-form>
    <div class="_btns" v-if="type != 2">
      <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('formVal')">保存</el-button>
    </div>
  </el-drawer>
</template>

<script>
import {
  validateUserName,
  validateTelNum,
  validateAffiliatedOrg,
  validateIdNumber,
  validateSelectRegular,
  validateNickName,
  validateNickNameOther,
} from "@/utils/reg.js";
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import { editorgVisitor, orgVisitor } from "@/api/system/orgVisitor";
import { getStorage, getTenantName } from "@/utils/auth";
import {
  getPersonneTypeList,
  getTaskTesterList,
  addTaskTesterList,
} from "@/api/system/orgVisitor";
import { getData } from "@/api/dictionaryTable";
export default {
  data() {
    return {
      isRead: false,
      isShow: false, //添加是否弹出
      specification: "", //账号类型是否设置为手机号/身份证
      tableData: [],
      nationList: "",
      title: "",
      formVal: {
        visitorName: "",
        phonenumber: "",
        sex: "",
        identity: "",
        nickName: "",
        birthday: "",
        nation: "",
        visType: "",
        health: "",
        StrId: "",
        joinTask: "",
      },
      healthList: "",
      structureTypeList: "",
      typeNameList: "",
      showJoin: false,
      rules: {
        visitorName: [
          {
            required: true,
            validator: validateUserName,
            trigger: "blur",
          },
        ],
        sex: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "性别",
          },
        ],
        visType: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "人员类型",
          },
        ],
        StrId: [
          {
            required: true,
            validator: validateAffiliatedOrg,
            trigger: "blur",
          },
        ],
        phonenumber: [
          {
            required: true,
            validator: validateTelNum,
            trigger: "blur",
          },
        ],
        identity: [
          {
            required: true,
            validator: validateIdNumber,
            trigger: "blur",
          },
        ],
        nickName: [
          {
            required: true,
            validator: validateNickName,
            trigger: "blur",
          },
        ],
      },
    };
  },
  props: ["rightDrawer", "type", "treeList", "row", "sexList"],
  components: {
    UniversalTitle,
  },
  
  methods: {

    changeStr(e) {
      let data = {};
      data.strId = e.join(",");
      data.orgId = getStorage("orgId");
      data.taskStatus = 1;
      data.taskType = 1;
      getTaskTesterList(data).then((res) => {
        if (res.rows.length == 0) {
          this.showJoin = false;
        } else {
          this.showJoin = true;
        }
      });
	  this.$refs.cascader.togglePopperVisible(false) 
    },
    openDrawer() {
      this.specification = getStorage("specification");
      this.isRead = false;
      this.showJoin = false;
      if (this.type == 0) {
        this.title = "添加人员";
      } else if (this.type == 1) {
        this.title = "编辑人员";
      } else {
        this.title = "查看";
        this.isRead = true;
      }
      if (!this.row) {
        this.$refs["formVal"].resetFields();
      }
      getData("sys_health").then((res) => {
        this.healthList = res.data;
      });
      //民族
      getData("org_nation").then((res) => {
        this.nationList = res.data;
      });
      let data = {
        typeKey: "org_members",
        pageNum: 1,
        pageSize: 1000,
        orgId: localStorage.getItem("orgId"),
      };
      getPersonneTypeList(data).then((res) => {
        this.typeNameList = res.rows;
      });
      this.getRow(this.row);
    },
    beforeClose() {
      this.$parent.rightDrawer = false;
      this.$refs.formVal.resetFields();
    },
    getRow(val) {
      this.$nextTick(() => {
        if (val) {
          if (this.type == "1" || this.type == "2") {
            this.formVal = JSON.parse(JSON.stringify(val));
            this.formVal.StrId = this.formVal.strId.split(",");
            if (!this.formVal.identity || this.formVal.identity == null) {
              this.formVal.identity = this.formVal.nickName;
            }
          }
        }
      });
    },
    // 添加/编辑框
    submitForm(formName) {
      console.log(this.formVal, "this.formVal");
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.formVal.orgId = localStorage.getItem("orgId");

          this.formVal.tenantName = getTenantName();
          this.formVal.strId = this.formVal.StrId.join(",");
          if (this.type == 1) {
            editorgVisitor(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: "编辑成功",
                  type: "success",
                });
                this.$parent.rightDrawer = false;
                this.$parent.getList();
              }
            });
          } else {
            orgVisitor(this.formVal).then((res) => {
              if (res.code == "200") {
                if (this.formVal.joinTask && this.formVal.joinTask == "0") {
                  // 走加入测评
                  let data = {};
                  data.strId = this.formVal.StrId.join(",");
                  data.orgId = getStorage("orgId");
                  data.taskStatus = 1;
                  data.taskType = 1;
                  data.tenantName = getTenantName();
                  data.visId = res.visId;
                  addTaskTesterList(data).then((res) => {});
                }
                this.$message({
                  message: "添加成功",
                  type: "success",
                });
                this.$refs.formVal.resetFields();
                this.$parent.rightDrawer = false;
                this.$parent.getList();
              }
            });
          }
        }
      });
    },
    settreeData(data) {
      data.forEach((item) => {
        if (item.unavailable == 1) {
          item.isDisabled = true;
        }
        if (item.children && item.children.length > 0) {
          this.settreeData(item.children);
        }
      });
    },
    cancel(formName) {
      this.$parent.rightDrawer = false;
      this.$refs[formName].resetFields();
    },
  },
  watch: {
    treeList: {
      handler: function (val) {
        if (val) {
          this.settreeData(val);
        }
      },
      deep: true,
    },
    rightDrawer(val) {
      this.isShow = val;
    },
  },
  
  mounted() {
   
 
    this.specification = getStorage("specification");
    if (this.specification == "2") {
      this.rules.phonenumber = [
        {
          required: true,
          validator: validateTelNum,
          trigger: "blur",
        },
      ];
    } else if (this.specification == "3") {
      this.rules.identity = [
        {
          required: true,
          validator: validateIdNumber,
          trigger: "blur",
        },
      ];
    } else if (this.specification == "4" || this.specification == "5") {
      this.rules.nickName = [
        {
          required: true,
          validator: validateNickNameOther,
          trigger: "blur",
        },
      ];
    }
  },
};
</script>

<style scoped>
/* --------添加弹出框--------------- */

._radios {
  width: 100%;
  display: flex;
  justify-content: center;
  flex-direction: column;
}

.cancel {
  background-color: rgba(242, 242, 242, 1) !important;
  color: #7f7f7f !important;
  border: none;
}

._addInputs {
  align-items: center;
}

._input {
  width: 250px;
}

:deep(.el-form-item__label) {
  width: 162px !important;
}

._title {
  color: #000;
  font-weight: bolder;
}

:deep(.el-tooltip__trigger) {
  width: 250px !important;
}

:deep(.el-input__wrapper) {
  width: 250px;
}
</style>
