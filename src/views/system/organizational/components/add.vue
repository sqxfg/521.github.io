<template>
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    size="25%"
    class="el-drawer-pr"
    @open="openDrawer"
  >
    <template #header>
      <span class="_title">{{
        type == "0" || type == "2" ? "添加单位" : "编辑单位"
      }}</span>
    </template>

    <el-form
      label-width="160px"
      class="el-form-height"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <UniversalTitle :Title="'账号信息'"></UniversalTitle>
      <el-form-item prop="userName" label="登录账号 : "  v-if="type == '0'" >
        <el-input
          class="el-drawer-input-width"
          v-model="formVal.userName"
          :disabled="isDisabled"
          placeholder="请输入登录账号"
          onkeyup="value=value.replace(/[^\x00-\xff]/g, '')"
        />
      </el-form-item>
      <el-form-item  label="登录账号 : " v-else >
        <el-input
          class="el-drawer-input-width  title"
          v-model="formVal.userName"
          :disabled="isDisabled"
          placeholder="请输入登录账号"
        />
      </el-form-item>
      <el-form-item prop="nickName" label="使用人姓名 : ">
        <el-input
          class="el-drawer-input-width"
          v-model="formVal.nickName"
          placeholder="请输入使用人姓名"
          maxlength="50"
        />
      </el-form-item>
      <span style="color: #aaa; font-size: 12px; margin-left: 155px">
        手机号可作为登录账号登录该系统
      </span>
      <el-form-item prop="phonenumber" label="手机号 : ">
        <el-input
          class="el-drawer-input-width"
          v-model="formVal.phonenumber"
          placeholder="请输入手机号"
        />
      </el-form-item>

      <el-form-item prop="specification" label="人员账号生成规则 : ">
        <el-select
          placeholder="请选择生成规则"
          v-model="formVal.specification"
          class="m-2 el-drawer-input-width"
          @change="changeRule"
        >
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of ruleList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        prop="namePrefix"
        label="人员账号前缀 : "
        v-if="showRuleInput"
      >
        <el-input
          class="el-drawer-input-width"
          v-model="formVal.namePrefix"
          placeholder="请输入人员账号前缀"
        />
      </el-form-item>
      <UniversalTitle :Title="'单位信息'"></UniversalTitle>
      <el-form-item prop="ParentId" label="上级单位 : ">
        <el-cascader
          class="m-2 el-drawer-input-width"
          :options="parentIdList"
          @change="onSelectPMenu"
          :props="{
            checkStrictly: true,
            value: 'orgId',
            label: 'orgName',
            emitPath: false,
          }"
          clearable
          :disabled="isDisabled2"
          placeholder="请选择上级单位"
          v-model="formVal.ParentId"
          ref="cascader"
        ></el-cascader>
      </el-form-item>
      <el-form-item prop="orgNature" label="单位性质 : ">
        <el-select
          class="m-2 el-drawer-input-width"
          placeholder="请选择单位性质"
          v-model="formVal.orgNature"
          @change="changeOrgNature"
          :disabled="isDisabled"
        >
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of natureList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="教育阶段 : " v-if="orgNatureVal">
        <el-select
          class="m-2 el-drawer-input-width"
          placeholder="请选择教育阶段"
          v-model="formVal.stage"
          :disabled="isDisabled"
          @change="changeStage"
        >
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of stageList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="教育学制 : " v-if="stageVal">
        <el-select
          class="m-2 el-drawer-input-width"
          placeholder="请选择教育学制"
          v-model="formVal.educational"
          :disabled="isDisabled"
        >
          <el-option
            :label="item.label"
            :value="item.value"
            v-for="(item, index) of educationalList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="orgName" label="单位名称 : ">
        <el-input
          class="el-drawer-input-width"
          v-model="formVal.orgName"
          placeholder="请输入单位名称"
        />
      </el-form-item>
      <el-form-item prop="AreaCode" label="单位地址 : ">
        <el-cascader
          class="m-2 el-drawer-input-width"
          placeholder="请选择单位地址"
          v-model="formVal.AreaCode"
          :options="options"
          @change="handleChange"
        >
        </el-cascader>
      </el-form-item>
      <el-form-item prop="areaAddress" label="详细地址 : ">
        <el-input
          class="el-drawer-input-width"
          v-model="formVal.areaAddress"
          placeholder="请输入详细地址"
          type="textarea"
          maxlength="50"
        />
      </el-form-item>

      <el-form-item prop="introduce" label="单位简介 : ">
        <el-input
          class="el-drawer-input-width"
          v-model="formVal.introduce"
          placeholder="请大概描述您单位的简介"
          type="textarea"
          maxlength="50"
        />
      </el-form-item>
      <el-form-item prop="actionTime" label="合同开始日期 : ">
        <div style="width: 250px">
          <el-date-picker
            class="el-drawer-input-width"
            v-model="formVal.actionTime"
            type="date"
            range-separator="~"
            format="YYYY/MM/DD"
            value-format="YYYY-MM-DD"
            start-placeholder="开始时间"
            placeholder="请选择合同开始时间"
            style="width: 100%"
          />
        </div>
      </el-form-item>
      <el-form-item prop="endTime" label="合同结束日期 : ">
        <div style="width: 250px">
          <el-date-picker
            class="el-drawer-input-width"
            v-model="formVal.endTime"
            type="date"
            range-separator="~"
            format="YYYY/MM/DD"
            value-format="YYYY-MM-DD"
            start-placeholder="结束时间"
            placeholder="请选择合同结束时间"
            style="width: 100%"
          />
        </div>
      </el-form-item>
      <el-form-item
        prop="isOpen"
        label="是否开启附属单位管理 : "
        v-if="disabledswitch"
      >
        <el-switch
          v-model="formVal.isOpen"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
        />
      </el-form-item>
    </el-form>
    <div slot="footer" class="el-drawer-btns">
      <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('formVal')" class=""
        >保存</el-button
      >
    </div>
  </el-drawer>
</template>

<script>
import {
  validateNickName,
  validateTelNum,
  validateSuperiorOrg,
  validateNature,
  validateStage,
  validateEducational,
  validateOrgName,
  validateAddress,
  validateContracrDate,
  validateSelectRegular,
  validateInputRegular,
  validateNamePrefix,
  validateUserName,
} from "@/utils/reg.js";
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import city from "@/assets/city/code.json";
import {
  editOrgAnizational,
  getOrganizationalDetail,
  orgAnizational,
} from "@/api/system/orgAnizational";

import { getData, getDatabase } from "@/api/dictionaryTable";

// 小学 教育学制
const educationalList0 = ref([
  { value: "六年制", label: "六年制" },
  { value: "五年制", label: "五年制" },
]);
// 初中 教育学制
const educationalList1 = ref([
  { value: "三年制", label: "三年制" },
  { value: "四年制", label: "四年制" },
]);
// 高中 教育学制
const educationalList2 = ref([{ value: "三年制", label: "三年制" }]);
// 大学教育学制
const educationalList3 = ref([
  { value: "三年制", label: "三年制" },
  { value: "四年制", label: "四年制" },
  { value: "五年制", label: "五年制" },
]);
// 中职教育学制
const educationalList4 = ref([
  { value: "三年制", label: "三年制" },
  { value: "五年制", label: "五年制" },
]);
// 高职教育学制
const educationalList5 = ref([
  { value: "三年制", label: "三年制" },
  { value: "五年制", label: "五年制" },
]);
// 小学 + 初中 教育学制
const educationalList6 = ref([
  { value: "六三制", label: "六三制" },
  { value: "五四制", label: "五四制" },
]);
// 初中 + 高中 教育学制
const educationalList7 = ref([
  { value: "三三制", label: "三三制" },
  { value: "四三制", label: "四三制" },
]);
// 小学 + 初中 + 高中教育学制
const educationalList8 = ref([
  { value: "六三三制", label: "六三三制" },
  { value: "五四三制", label: "五四三制" },
]);

export default {
  data() {
    return {
      options: city,
      disabledswitch: true,
      isShow: false, //添加是否弹出
      formVal: {
        userName: "",
        nickName: "",
        phonenumber: "",
        parentId: "",
        ParentId: "",
        orgNature: "",
        orgName: "",
        stage: "",
        educational: "",
        specification: "",
        namePrefix: "",
        AreaCode: "",
        areaRegion: "",
        areaAddress: "",
        introduce: "",
        actionTime: "",
        endTime: "",
        isOpen: false,
        orgId: "",
      },
      orgNatureVal: false, //教育阶段是否展示
      ruleList: "",
      showRuleInput: false,
      stageVal: false,
      stageList: "",
      educationalList: "",
      isDisabled: false, //是否禁用上级单位选项框
      isDisabled2: false,
      rules: {
        userName: [
          {
            required: true,
            validator: validateNickName,
            trigger: "blur",
          },
        ],
        nickName: [
          {
            required: true,
            validator: validateUserName,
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
        ParentId: [
          {
            required: true,
            validator: validateSuperiorOrg,
            trigger: "change",
          },
        ],
        orgNature: [
          {
            required: true,
            validator: validateNature,
            trigger: "change",
          },
        ],
        stage: [
          {
            required: true,
            validator: validateStage,
            trigger: "change",
          },
        ],
        // specification: [{
        //   required: true,
        //   validator: validateSelectRegular,
        //   trigger: 'blur',
        //   regName: "生成规则"
        // }],
        namePrefix: [
          {
            required: true,
            validator: validateNamePrefix,
            trigger: "blur",
            regName: "账号前缀",
            oldNamePrefix: "",
          },
        ],
        educational: [
          {
            required: true,
            validator: validateEducational,
            trigger: "change",
          },
        ],
        orgName: [
          {
            required: true,
            validator: validateOrgName,
            trigger: "change",
          },
        ],
        AreaCode: [
          {
            required: true,
            validator: validateAddress,
            trigger: "change",
          },
        ],
        actionTime: [
          {
            required: true,
            validator: validateContracrDate,
            trigger: "change",
          },
        ],
        endTime: [
          {
            required: true,
            validator: validateContracrDate,
            trigger: "change",
          },
        ],
      },
    };
  },
  props: [
    "rightDrawer",
    "type",
    "row",
    "natureList",
    "parentIdList",
    "subordinateLevel",
  ],
  components: {
    UniversalTitle,
  },
  methods: {
    changeRule(e) {
      if (e == 1 || e == 0 || e == 5) {
        this.showRuleInput = true;
      } else {
        this.showRuleInput = false;
      }
    },

    onSelectPMenu(e) {
      this.$refs.cascader.togglePopperVisible(false);
      getOrganizationalDetail(e).then((res) => {
        if (
          this.subordinateLevel > 0 &&
          res.data.level >= this.subordinateLevel - 1
        ) {
          this.disabledswitch = false;
        } else {
          this.disabledswitch = true;
        }
      });
    },
    changeOrgNature(e) {
      let obj = this.changeVal(this.natureList, e);
      if (obj.dictValue == 0) {
        this.orgNatureVal = true;
      } else {
        this.orgNatureVal = false;
        this.stageVal = false;
      }
      this.formVal.stage = "";
    },
    changeStage(e) {
      if (e === "0") {
        this.stageVal = true;
        this.educationalList = educationalList0.value;
        this.formVal.educational = "";
      } else if (e === "1") {
        this.stageVal = true;
        this.educationalList = educationalList1.value;
        this.formVal.educational = "";
      } else if (e === "2") {
        this.stageVal = true;
        this.educationalList = educationalList2.value;
        this.formVal.educational = "";
      } else if (e === "3") {
        this.stageVal = true;
        this.educationalList = educationalList3.value;
        this.formVal.educational = "";
      } else if (e === "4") {
        this.stageVal = true;
        this.educationalList = educationalList4.value;
        this.formVal.educational = "";
      } else if (e === "5") {
        this.stageVal = true;
        this.educationalList = educationalList5.value;
        this.formVal.educational = "";
      } else if (e === "6") {
        this.stageVal = true;
        this.educationalList = educationalList6.value;
        this.formVal.educational = "";
      } else if (e === "7") {
        this.stageVal = true;
        this.educationalList = educationalList7.value;
        this.formVal.educational = "";
      } else if (e === "8") {
        this.stageVal = true;
        this.educationalList = educationalList8.value;
        this.formVal.educational = "";
      } else {
        this.stageVal = false;
      }
    },
    handleChange(value) {
      let areaRegion = [];
      this.options.forEach((item) => {
        if (value[0] == item.value) {
          areaRegion.push(item.label);
        }
        if (value[1]) {
          item.children.forEach((ITEM) => {
            if (value[1] == ITEM.value) {
              areaRegion.push(ITEM.label);
            }
            if (value[2]) {
              ITEM.children.forEach((P) => {
                if (value[2] == P.value) {
                  areaRegion.push(P.label);
                }
              });
            }
          });
        }
      });
      this.formVal.areaRegion = areaRegion.join("-");
    },
    beforeClose() {
      this.$refs.formVal.resetFields();
      this.$parent.rightDrawer = false;
      this.isDisabled = false;
      this.isDisabled2 = false;
      this.orgNatureVal = false;
      this.stageVal = false;
    },
    // 添加/编辑框
    submitForm(formName) {
   console.log(123)
      if (this.formVal.namePrefix) {
        if (!/^[a-zA-Z]+$/.test(this.formVal.namePrefix)) {
          this.$message({
            message: "账号前缀必须纯字母",
            type: "warning",
          });
          return false;
        }
      }
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log(1234)
          this.formVal.areaCode = this.formVal.AreaCode.join("-");
          if (this.formVal.isOpen) {
            this.formVal.subordinateLimitation = 0;
          } else {
            this.formVal.subordinateLimitation = 1;
          }
          let user = {};
          user.userName = this.formVal.userName;
          user.nickName = this.formVal.nickName;
          user.phonenumber = this.formVal.phonenumber;
          user.roleIds = this.$route.query.roleId
            ? [this.$route.query.roleId.replace(/,/g, "")]
            : [localStorage.getItem("roleIds")];
          this.formVal.user = user;
          if (Array.isArray(this.formVal.ParentId)) {
            this.formVal.parentId = this.formVal.ParentId.slice(-1).join(",");
          } else {
            this.formVal.parentId = this.formVal.ParentId;
          }
          if (this.type == 1) {
            console.log(this.formVal.actionTime,this.formVal.endTime,this.formVal)
            if (this.formVal.actionTime && this.formVal.endTime) {
              this.formVal.contractPeriod = this.formVal.actionTime + "~" +this.formVal.endTime;
            }
         
            editOrgAnizational(this.formVal).then((res) => {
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
            this.formVal.contractPeriod = this.formVal.actionTime + "~" + this.formVal.endTime;

            orgAnizational(this.formVal).then((res) => {
              if (res.code == "200") {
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

    cancel(formName) {
      this.$refs[formName].resetFields();
      this.$parent.rightDrawer = false;
      this.isDisabled = false;
      this.isDisabled2 = false;
    },
    changeVal(list, e) {
      var obj = {};
      obj = list.find(function (i) {
        return i.dictValue === e;
      });
      return obj;
    },
    openDrawer() {
      this.$nextTick(() => {
        if (this.type == "0" || this.type == 2) {
          this.$refs.formVal.resetFields();
          this.formVal.educational = "";
          this.formVal.stage = "";
          this.formVal.namePrefix = "";
          this.showRuleInput = false;
        }
      });
      this.getDatas();
      this.getRow(this.row);
    },
    getRow(val) {
      this.$nextTick(() => {
        if (val && this.type == "1") {
          // 编辑时，当前单位是最低层级，编辑页面不显示是否开启附属单位
          if (
            this.subordinateLevel > 0 && val.level > this.subordinateLevel - 1
          ) {
            this.disabledswitch = false;
          } else {
            this.disabledswitch = true;
          }
          this.formVal = JSON.parse(JSON.stringify(val));
          if (
            this.formVal.specification == "1" ||
            this.formVal.specification == "0" ||
            this.formVal.specification == "5"
          ) {
            this.showRuleInput = true;
          } else {
            this.showRuleInput = false;
          }

          this.formVal.AreaCode =this.formVal.areaCode?this.formVal.areaCode.split("-"):'';
          this.formVal.actionTime = this.formVal.contractPeriod.split("~")[0];
          this.formVal.endTime = this.formVal.contractPeriod.split("~")[1];
          if (this.formVal.subordinateLimitation == "0") {
            this.formVal.isOpen = true;
          } else {
            this.formVal.isOpen = false;
          }
          if (this.formVal.orgNature == "0") {
            this.orgNatureVal = true;
            this.stageVal = true;
          }
          this.formVal.ParentId = val.parentId;
          this.isDisabled = true;
          this.isDisabled2 = true;
          if (this.formVal.namePrefix) {
            this.rules.namePrefix[0].oldNamePrefix = this.formVal.namePrefix;
          } else {
            this.rules.namePrefix[0].oldNamePrefix = "";
          }
        } else if (val && this.type == "2") {
          // 添加下级时，当前单位是最低层级的上一级，添加页面不显示是否开启附属单位
          if (
            this.subordinateLevel > 0 &&
            val.level > this.subordinateLevel - 2
          ) {
            this.disabledswitch = false;
          } else {
            this.disabledswitch = true;
          }
          // 添加下级
          this.formVal.ParentId = val.orgId;
          this.isDisabled2 = true;
        }
      });
    },
    getDatas() {
      //教育阶段
      getData("org_stage").then((res) => {
        this.stageList = res.data;
      });
      // //学制
      // getData("org_educational").then(res => {
      // 	this.educationalList = res.data
      //
      // })

      getData("num_rule").then((res) => {
        this.ruleList = res.data;
      });
    },
  },
  watch: {
    rightDrawer(val) {
      this.isShow = val;
    },
  },
};
</script>

<style scoped>
/* --------添加弹出框--------------- */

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
  /* height: 40px; */
}

/* :deep(.el-form-item__label) {
  width: 162px !important;
} */

._title {
  color: #000;
  font-weight: bolder;
}

._btn {
  background-color: rgba(0, 191, 191, 1);
  color: white;
  width: 110px;
  height: 40px;
  border-radius: 8%;
}

._btns {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}
.title::before {
    position: absolute;
    /* left: -4.3vw; */
    left:-85px;
    color: #F56C6C;
    font-size: 14px;
    content: '*';
}
/* :deep(.el-tooltip__trigger) {
  width: 250px !important;
} */
</style>
