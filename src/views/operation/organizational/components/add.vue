<template>
  <div class="app-container">
    <div>
      <el-descriptions title="基本信息"></el-descriptions>
      <el-form
        label-width="120px"
        :model="formVal"
        class="_addInputs"
        ref="formVal"
        :rules="rules"
      >
        <el-form-item prop="orgName" label="单位名称 : ">
          <el-input
            class="_inputWidth"
            v-model="formVal.orgName"
            placeholder="请输入单位名称"
          />
        </el-form-item>
        <el-form-item prop="customerAttribution" label="客户归属 : ">
          <el-select
            class="_inputWidth"
            placeholder="请选择客户归属"
            v-model="formVal.customerAttribution"
          >
            <el-option label="道图心理" value="0" />
            <el-option label="心悦灵" value="1" />
          </el-select>
        </el-form-item>
        <el-form-item prop="orgNature" label="单位性质 : ">
          <el-select
            placeholder="请选择单位性质"
            v-model="formVal.orgNature"
            @change="changeOrgNature"
            class="_inputWidth"
          >
            <el-option
              :label="item.dictLabel"
              :value="item.dictValue"
              v-for="(item, index) of natureList"
              :key="index"
            />
          </el-select>
        </el-form-item>
        <!-- <el-form-item prop="stage" label="教育阶段 : " v-if="orgNatureVal"> -->
          <!--  prop="stage"  -->
        <el-form-item label="教育阶段 : " v-if="orgNatureVal">
          <el-select
            placeholder="请选择教育阶段"
            v-model="formVal.stage"
            @change="changeStage"
            class="_inputWidth"
          >
            <el-option
              :label="item.dictLabel"
              :value="item.dictValue"
              v-for="(item, index) of stageList"
              :key="index"
            />
          </el-select>
        </el-form-item>
        <!-- <el-form-item prop="educational" label="教育学制 : " v-if="stageVal"> -->
        <el-form-item label="教育学制 : " v-if="stageVal">
          <el-select
            placeholder="请选择教育学制"
            v-model="formVal.educational"
            class="_inputWidth"
          >
            <el-option
              :label="item.label"
              :value="item.value"
              v-for="(item, index) of educationalList"
              :key="index"
            />
          </el-select>
        </el-form-item>
        <el-form-item prop="areaRegion" label="单位地址 : ">
          <!-- <el-form-item label="单位地址 : "> -->
          <el-cascader
            placeholder="请选择单位地址"
            v-model="formVal.AreaCode"
            :options="options"
            class="_inputWidth"
            @change="handleChange"
          >
          </el-cascader>
        </el-form-item>
        <el-form-item prop="areaAddress" label="详细地址 : ">
          <el-input
            class="_inputWidth"
            v-model="formVal.areaAddress"
            placeholder="请输入详细地址"
            type="textarea"
            maxlength="500"
          />
        </el-form-item>
        <el-form-item prop="introduce" label="单位简介 : ">
          <el-input
            class="_inputWidth"
            v-model="formVal.introduce"
            placeholder="请大概描述您单位的简介"
            type="textarea"
            maxlength="5000"
          />
        </el-form-item>
      </el-form>
    </div>
    <div>
      <el-descriptions title="账号设置"></el-descriptions>
      <el-form
        label-width="200px"
        :model="formVal"
        ref="formVal1"
        :rules="rules"
      >
        <el-form-item prop="phonenumber" label="登录手机号 : ">
          <el-input
            class="_inputWidth"
            v-model="formVal.phonenumber"
            placeholder="请输入手机号"
            type="number"
          />
        </el-form-item>
        <div class="textStyle">
          登录手机号用于登录平台系统，请确认后谨慎操作
        </div>
        <el-form-item prop="userName" label="登录账号 : ">
          <el-input
            class="_inputWidth"
            v-model="formVal.userName"
            placeholder="请输入登录账号"
            onkeyup="value=value.replace(/[^\x00-\xff]/g, '')"
          />
        </el-form-item>
        <div class="textStyle">
          登录账号也可用于登录平台系统，请确认后谨慎操作
        </div>
        <el-form-item prop="nickName" label="账号归属人 : ">
          <el-input
            class="_inputWidth"
            v-model="formVal.nickName"
            placeholder="请输入账号归属人"
          />
        </el-form-item>
        <el-form-item prop="roleIds" label="功能角色 : " label-width="200px">
          <el-select
            placeholder="请选择功能角色"
            v-model="formVal.roleIds"
            class="_inputWidth"
          >
            <el-option
              :label="item.roleName"
              :value="item.roleId"
              v-for="(item, index) of roleList"
              :key="index"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          prop="subordinateLimitation"
          label="是否允许创建下属单位 : "
          label-width="200px"
          v-if="formVal.orgNature !== '5'"
        >
          <el-switch
            v-model="formVal.subordinateLimitation"
            @change="changeSwitch"
            style="
              --el-switch-on-color: #13ce66;
              --el-switch-off-color: #ff4949;
            "
          />
        </el-form-item>

        <el-form-item
          prop="subordinateLevel"
          label="允许创建下属体系 : "
          label-width="200px"
          v-if="showInput && formVal.orgNature !== '5'"
        >
          <el-select
            placeholder="请下属层级数量"
            v-model="formVal.subordinateLevel"
            class="_inputWidth"
          >
            <el-option
              :label="item"
              :value="item"
              v-for="(item, index) of quantityLevelList"
              :key="index"
            />
          </el-select>
        </el-form-item>
        <div class="textStyle" v-if="showInput && formVal.orgNature !== '5'">
          下属单位拥有和主账号同等权利的功能，所以看数据仅限于自己单位内部数据
        </div>
        <el-form-item
          prop="subordinateNum"
          label="允许创建下属个数 : "
          label-width="200px"
          v-if="showInput && formVal.orgNature !== '5'"
        >
          <el-input
            class="_inputWidth"
            v-model="formVal.subordinateNum"
            placeholder="请输入下属个数"
            type="number"
          />
          <!-- <el-select
            placeholder="请下属个数"
            v-model="formVal.subordinateNum"
            class="_inputWidth"
          >
            <el-option
              :label="item"
              :value="item"
              v-for="(item, index) of quantityList"
              :key="index"
            />
          </el-select> -->
        </el-form-item>
        <div class="textStyle" v-if="showInput && formVal.orgNature !== '5'">
          单位个数与系统无关，每增加一个单位其总数+1。
        </div>
        <el-form-item
          label="人员账号生成规则 : "
          label-width="200px"
          v-if="formVal.orgNature !== '5'"
        >
          <el-select
            placeholder="请选择生成规则"
            v-model="formVal.specification"
            class="_inputWidth"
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
        <!--				<div class="textStyle">账号生成规则为：【SDDT+年月日+序列】例如：SDDT202305071</div>-->
        <el-form-item
          prop="namePrefix"
          label="人员账号前缀 : "
          v-if="showRuleInput && formVal.orgNature !== '5'"
        >
          <el-input
            class="_inputWidth"
            v-model="formVal.namePrefix"
            placeholder="请输入人员账号前缀"
            onkeyup="value=value.replace(/[^a-zA-Z0-9]/g, '')"
          />
        </el-form-item>
        <el-form-item
          prop="reportsLimitation"
          label="团体报告是否进行即时生成 : "
          label-width="200px"
          v-if="formVal.orgNature !== '5'"
        >
          <el-switch
            v-model="formVal.reportsLimitation"
            style="
              --el-switch-on-color: #13ce66;
              --el-switch-off-color: #ff4949;
            "
          />
        </el-form-item>
        <div class="textStyle" v-if="formVal.orgNature !== '5'">
          关闭后团体报告将在次日进行生成，开启后团体报告将实时生成
        </div>
        <el-form-item
          prop="answeringMode"
          label="接听方式 : "
          label-width="200px"
          v-if="formVal.orgNature !== '5'"
        >
          <el-select
            placeholder="请选择接听方式"
            v-model="formVal.answeringMode"
            class="_inputWidth"
          >
            <el-option
              :label="item.dictLabel"
              :value="item.dictValue"
              v-for="(item, index) of modeList"
              :key="index"
            />
          </el-select>
        </el-form-item>

        <!-- <el-form-item prop="isOpen" label="当前账号是否关联学校体系 : " label-width="200px" v-if="false">
					<el-switch v-model="formVal.isOpen"
						style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
				</el-form-item> 
				<div class="textStyle">学校产权报告需展示两份，后台存储一份，学生实时一份；其他单位产权这进行实时展示个体时的报告</div>-->
        <el-form-item
          prop="actionTime"
          label="合同开始期限 : "
          label-width="200px"
        >
          <div>
            <el-date-picker
              v-model="formVal.actionTime"
              type="date"
              range-separator="~"
              class="_inputWidth"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              start-placeholder="开始时间"
              placeholder="请选择合同开始期限"
            />
          </div>
        </el-form-item>
        <el-form-item
          prop="endTime"
          label="合同结束期限 : "
          label-width="200px"
        >
          <div>
            <el-date-picker
              v-model="formVal.endTime"
              type="date"
              range-separator="~"
              class="_inputWidth"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              end-placeholder="结束时间"
              placeholder="请选择合同结束期限"
            />
          </div>
        </el-form-item>
      </el-form>
    </div>

    <div class="_btns">
      <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('formVal')" class=""
        >保存</el-button
      >
    </div>
  </div>
</template>

<script>
import {
  validateInputRegular,
  validateSelectRegular,
  validateTelNum,
  validateContracrDate,
  validateNickName,
  validateNamePrefix,
} from "@/utils/reg.js";
import city from "@/assets/city/code.json";

import { addCustomer } from "@/api/system/operation_customer";
import { getStructure } from "@/api/system/structure";
import { getStorage, setStorage, getTenantName } from "@/utils/auth";
import { listRole, queryRoles } from "@/api/system/role";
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
      isShow: false, //添加是否弹出
      formVal: {
        userName: "",
        orgName: "",
        orgNature: "",
        areaCode: "",
        AreaCode: "",
        areaAddress: "",
        stage: "",
        introduce: "",
        phonenumber: "",
        nickName: "",
        subordinateLimitation: false,
        educational: "",
        subordinateNum: "",
        specification: "",
        namePrefix: "",
        reportsLimitation: false,
        roleIds: "",
        subordinateLevel: "",
        parentId: "",
        user: {},
        contractPeriod: "",
      },
      modeList: [],
      natureList: "",
      quantityLevelList: ["3", "4", "5", "6", "7", "8"],
      quantityList: [
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "15",
        "20",
        "25",
        "30",
        "40",
        "50",
        "60",
        "70",
        "80",
        "90",
        "100",
      ],
      ruleList: "",
      orgNatureVal: false, //教育阶段是否展示
      stageVal: false,
      stageList: "",
      educationalList: [],
      showInput: false,
      showRuleInput: false,
      roleList: [],
      allRoleList: "", // 所有的角色
      rules: {
        orgName: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "单位名称",
          },
        ],
        orgNature: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "单位性质",
          },
        ],
        areaRegion: [
          {
            required: true,
            message: "请输入单位地址",
            trigger: "blur",
            regName: "单位地址",
          },
        ],
        stage: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "教育阶段",
          },
        ],
        educational: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "教育学制",
          },
        ],
        subordinateNum: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "下属个数",
          },
        ],
        subordinateLevel: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "下属层级",
          },
        ],
        specification: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "生成规则",
          },
        ],
        namePrefix: [
          {
            required: true,
            validator: validateNamePrefix,
            trigger: "blur",
            regName: "账号前缀",
            oldNamePrefix: "",
          },
        ],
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
            validator: validateInputRegular,
            trigger: "blur",
            regName: "归属人",
          },
        ],
        phonenumber: [
          {
            required: true,
            validator: validateTelNum,
            trigger: "blur",
            regName: "登录手机号",
          },
        ],
        roleIds: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "功能角色",
          },
        ],
        actionTime: [
          {
            required: true,
            validator: validateContracrDate,
            trigger: "change",
            regName: "合同期限",
          },
        ],
        endTime: [
          {
            required: true,
            validator: validateContracrDate,
            trigger: "change",
            regName: "合同期限",
          },
        ],
        customerAttribution: [
          {
            required: true,
            message: "请选择客户归属",
            trigger: "blur",
            regName: "客户归属",
          },
        ],
      },
    };
  },

  methods: {
    changeRule(e) {
      if (e == 1 || e == 0 || e == 5) {
        this.showRuleInput = true;
      } else {
        this.showRuleInput = false;
      }
    },
    changeSwitch(e) {
      if (e) {
        this.showInput = true;
      } else {
        this.showInput = false;
      }
    },
    changeOrgNature(e) {
      if ("0" == e) {
        this.orgNatureVal = true;
        this.roleList = [];
        this.allRoleList.forEach((item) => {
          if ("心理机构管理员" !== item.roleName) {
            this.roleList.push(item);
          }
        });
      } else if ("5" == e) {
        // 单位性质为心理机构
        this.orgNatureVal = false;
        this.stageVal = false;
        this.roleList = [];
        this.allRoleList.forEach((item) => {
          if ("心理机构管理员" == item.roleName) {
            this.roleList.push(item);
          }
        });
      } else {
        this.orgNatureVal = false;
        this.stageVal = false;
        this.roleList = [];
        this.allRoleList.forEach((item) => {
          if ("心理机构管理员" !== item.roleName) {
            this.roleList.push(item);
          }
        });
      }
      this.formVal.stage = "";
      this.formVal.roleIds = "";
    },
    changeStage(e) {
      if (e === "0") {
        this.stageVal = true;
        this.educationalList = educationalList0.value;
      } else if (e === "1") {
        this.stageVal = true;
        this.educationalList = educationalList1.value;
      } else if (e === "2") {
        this.stageVal = true;
        this.educationalList = educationalList2.value;
      } else if (e === "3") {
        this.stageVal = true;
        this.educationalList = educationalList3.value;
      } else if (e === "4") {
        this.stageVal = true;
        this.educationalList = educationalList4.value;
      } else if (e === "5") {
        this.stageVal = true;
        this.educationalList = educationalList5.value;
      } else if (e === "6") {
        this.stageVal = true;
        this.educationalList = educationalList6.value;
      } else if (e === "7") {
        this.stageVal = true;
        this.educationalList = educationalList7.value;
      } else if (e === "8") {
        this.stageVal = true;
        this.educationalList = educationalList8.value;
      } else {
        this.stageVal = false;
      }
      this.formVal.educational = "";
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
      this.formVal.tenantName = getStorage("tenantName");
    },

    // 添加/编辑框
    submitForm() {
      if (
        this.formVal.namePrefix &&
        !/^[a-zA-Z]+$/.test(this.formVal.namePrefix)
      ) {
        this.$message({
          message: "账号前缀必须纯字母",
          type: "warning",
        });
        return false;
      } else {
        this.$refs["formVal"].validate((valid) => {
          if (valid) {
            this.$refs["formVal1"].validate((valid) => {
              if (valid) {
                console.log("123", this.formVal);
                if (this.formVal.reportsLimitation) {
                  this.formVal.reportsLimitation = "0";
                } else {
                  this.formVal.reportsLimitation = "1";
                }
                if (this.formVal.subordinateLimitation) {
                  this.formVal.subordinateLimitation = "0";
                } else {
                  this.formVal.subordinateLimitation = "1";
                }
                if (this.formVal.AreaCode.length > 0) {
                  this.formVal.areaCode = this.formVal.AreaCode.join("-");
                }
                this.formVal.user.nickName = this.formVal.nickName;
                this.formVal.user.userName = this.formVal.userName;
                this.formVal.user.phonenumber = this.formVal.phonenumber;
                let roleIds = [];
                roleIds.push(this.formVal.roleIds);
                this.formVal.user.roleIds = roleIds;

                if (this.formVal.actionTime && this.formVal.endTime) {
                  this.formVal.contractPeriod = this.formVal.actionTime + "~" + this.formVal.endTime;
                }
                console.log(this.formVal, "formVal");
                addCustomer(this.formVal)
                  .then((res) => {
                    if (res.code == "200") {
                      this.$message({
                        message: "添加成功",
                        type: "success",
                      });
                      setTimeout(() => {
                        this.cancel();
                      }, 500);
                    }
                  })
                  .catch((error) => {
                    if (this.formVal.reportsLimitation == 0) {
                      this.formVal.reportsLimitation = true;
                    } else {
                      this.formVal.reportsLimitation = false;
                    }
                    if (this.formVal.subordinateLimitation == 0) {
                      this.formVal.subordinateLimitation = true;
                    } else {
                      this.formVal.subordinateLimitation = false;
                    }
                  });
              }
            });
          }
        });
      }
    },

    cancel() {
      this.$router.go(-1);
    },

    getList() {
      let data = {
        pageNum: 1,
        pageSize: 100,
      };
      queryRoles("2").then((res) => {
        this.roleList = res.data;
        this.allRoleList = res.data;
      });
      getData("answering_mode").then((res) => {
        this.modeList = res.data;
      });
      getData("num_rule").then((res) => {
        this.ruleList = res.data;
      });
      getData("org_nature").then((res) => {
        this.natureList = res.data;
      });
      //教育阶段
      getData("org_stage").then((res) => {
        this.stageList = res.data;
      });
      // //学制
      // getData("org_educational").then(res => {
      // 	this.educationalList = res.data
      // })
    },
  },
  mounted() {
    // 默认接听方式 ： 心理专线
    this.formVal.answeringMode = "0";
    this.getList();
  },
};
</script>

<style scoped lang="scss">
.app-container {
  display: flex;
  flex-direction: column;
  justify-content: space-around;

  ._addInputs {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    width: 1200px;
  }

  .textStyle {
    color: #aaa;
    font-size: 12px;
    text-align: center;
    width: 650px;
  }
}
</style>
