<template>
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    :show-close = "false"
    size="30%"
    @close="beforeClose"
    @open="openDrawer"
  >
    <template #header>
      <span class="_title">添加人员前，请设置人员账号生成规则</span>
    </template>
    <el-form
      label-width="120px"
      class="_addInputs"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-form-item prop="specification" label="人员账号生成规则 : " label-width="200px">
        <el-select placeholder="请选择生成规则" v-model="formVal.specification" class="_inputWidth" @change="changeRule">
          <el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of ruleList" :key="index" />
        </el-select>
      </el-form-item>
      <el-form-item prop="namePrefix" label="人员账号前缀 : " v-if="showRuleInput">
        <el-input class="_inputWidth" v-model="formVal.namePrefix" placeholder="请输入人员账号前缀" />
      </el-form-item>
    </el-form>
    <div class="_btns">
      <el-button type="primary" @click="submitForm('formVal')" class="">保存</el-button>
    </div>
  </el-drawer>
</template>

<script>
import {
  validateSelectRegular, validateNamePrefix,
} from "@/utils/reg.js";
import {
  setSpecification,
} from "@/api/system/orgAnizational";
import {
  getStorage,setStorage
} from "@/utils/auth";
import { getData } from "@/api/dictionaryTable";

export default {
  data() {
    return {
      isShow: false, //添加是否弹出
      formVal: {
        specification: "",
        namePrefix: "",
        orgId: "",
      },
      ruleList: "",
      showRuleInput: false,
      rules: {
        specification: [{
          required: true,
          validator: validateSelectRegular,
          trigger: 'blur',
          regName: "生成规则"
        }],
        namePrefix: [{
          required: true,
          validator: validateNamePrefix,
          trigger: 'blur',
          regName: "账号前缀",
          oldNamePrefix: ""
        }],
      },
    };
  },
  props: [
    "specificationShow",
  ],
  methods: {
    changeRule(e) {
      if (e == 1 || e == 0 || e == 5) {
        this.showRuleInput = true
      } else {
        this.showRuleInput = false
      }
    },

    beforeClose() {
      this.$refs.formVal.resetFields();
      this.$parent.specificationShow = false;
    },

    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.formVal.orgId = getStorage("orgId");
          setSpecification(this.formVal).then((res) => {
            if (res.code == "200") {
              setStorage("specification", this.formVal.specification)
              this.$message({
                message: "设置成功。",
                type: "success",
              });
              this.$parent.specificationShow = false;
            }
          });
        }
      });
    },

    openDrawer() {
      getData("num_rule").then(res => {
        this.ruleList = res.data;
      })
    },
  },
  watch: {
    specificationShow(val) {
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

:deep(.el-form-item__label) {
  width: 162px !important;
}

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

:deep(.el-tooltip__trigger) {
  width: 250px !important;
}
</style>
