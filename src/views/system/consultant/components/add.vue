<template>
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    class="el-drawer-pr" size="25%"
    :modal="true"
    @closed="beforeClose"
		@open="beforeOpen"
    
  >

		<template #header>
      <div class="_title">{{ !type ? "添加咨询师" : "编辑咨询师" }}</div>
		</template>
		<div class="el-drawer-line"></div>
    <el-form label-width="120px"    style="max-width: 600px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
      <el-form-item prop="userName" label="咨询师账号 : ">
        <el-input
          class="_input"
          :disabled="type ? true : false"
          v-model="formVal.userName"
          placeholder="请输入账号"
          onkeyup="value=value.replace(/[^\x00-\xff]/g, '')"
        />
      </el-form-item>
      <el-form-item label=" " v-if="!type">
      <div style="color: #aaa; font-size: 12px">
        账号设置完成后不可更改，请谨慎设置！账号需包含字母和数字不小于6位字符
      </div>
      </el-form-item>
      <el-form-item prop="nickName" label="咨询师姓名 : ">
        <el-input
          v-model="formVal.nickName"
          placeholder="请输入姓名"
          class="_input"
        />
      </el-form-item>
      <el-form-item prop="phonenumber" label="手机号 : ">
        <el-input
            v-model="formVal.phonenumber"
            oninput="value=value.replace(/[^\d]/g,'')"
            placeholder="请输入手机号"
            class="_input"
        />
      </el-form-item>
      <el-form-item prop="sex" label="性别 : ">
        <el-select placeholder="请选择性别" v-model="formVal.sex">
          <el-option
              :label="item.dictLabel"
              :value="item.dictValue"
              v-for="(item, index) of sexList"
              :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="serviceOrgIds" label="关联单位 : ">
        <el-select placeholder="请选择关联单位"  @change="getValue"  multiple v-model="formVal.serviceOrgIds">
          <el-option
              :label="item.clientOrgName"
              :value="item.clientOrgId"
              v-for="(item, index) of cooperativeUnitList"
              :key="index"

          />
        </el-select>
      </el-form-item>
    </el-form>
    <div class="_btns">
      <el-button type="primary" @click="cancel('formVal')" class="cancel">取消</el-button>
      <el-button type="primary" @click="submitForm('formVal')">保存</el-button>
    </div>
  </el-drawer>
</template>

<script>
import { getStorage, getTenantName } from "@/utils/auth";
import {
  validateUserName,
  validateTelNum,
  validateNickName, validateSelectRegular,
} from "@/utils/reg.js";

import {addConsultant, updateConsultant} from "@/api/system/consultant";
export default {
  data() {
    return {
      props: {
        multiple: true,
      },
      oldClientOrgId:[],
      isShow: false, //添加是否弹出
      isShowInterView: true,
      formVal: {
        userName: "",
        phonenumber: "",
        nickName: "",
        sex: "",
        serviceOrgIds: [],
      },
      rules: {
        nickName: [
          {
            required: true,
            validator: validateUserName,
            trigger: "blur",
            name: "名字",
          },
        ],
        userName: [
          {
            required: true,
            validator: validateNickName,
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
        sex: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "性别",
          },
        ],
      },
    };
  },
  props: ["rightDrawer", "type", "row", "sexList", "cooperativeUnitList"],
  methods: {   
     getValue(val) {
    console.log(this.oldClientOrgId,val)
 if(this.oldClientOrgId&&this.oldClientOrgId.includes(val[val.length-1])){return}
        let list=this.cooperativeUnitList.filter(el=>el.bindingStatus==1)
  list.forEach(el => {
    if(val.length&&el.clientOrgId==val[val.length-1]){
      console.log(el)
      this.$message.error(el.clientOrgName+'已绑定咨询师，请先解绑再绑定')
      this.formVal.serviceOrgIds.pop();
  
    
    }
  });
},    
    beforeClose() {
      this.$parent.rightDrawer = false;
      this.$refs.formVal.resetFields();
    },

    openDrawer() {
      if (this.type!=1) {
        this.formVal= {
          userName: "",
          phonenumber: "",
          nickName: "",
          sex: "",
          serviceOrgIds: [],
        }
        console.log(  this.formVal,this.type)
      } else {
        this.getRow(this.row);
        console.log(this.row)
      }
    },

    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((val) => {
        this.formVal.tenantName = getTenantName();
        this.formVal.orgId = getStorage("orgId");
        if (val) {
          if (this.type == 1) {
            updateConsultant(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: "编辑成功",
                  type: "success",
                });
                this.$parent.rightDrawer = false;
                this.$parent.getList();
                this.$parent.setCounselorOrgList()
              }
            });
          } else {
            addConsultant(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message.success(res.msg);
                this.$parent.rightDrawer = false;
                this.$refs.formVal.resetFields();
                this.$parent.getList();
              } else {
                this.$message.error(res.msg);
              }
            });
          }
        }
      });
    },

    cancel(formName) {
      this.$nextTick(() => {
        this.$refs[formName].resetFields();
        this.$parent.rightDrawer = false;
      });
    },

    getRow(val) {
      this.$nextTick(() => {
        if (val && this.type == "1") {
          this.formVal = JSON.parse(JSON.stringify(val));
          this.oldClientOrgId= this.formVal.serviceOrgIds
          console.log(this.formVal)
        }
      });
    },
  },
  watch: {
    rightDrawer(val) {
      this.isShow = val;
      this.openDrawer()
    },
  },
  mounted() {
  },
};
</script>

<style lang="scss" scoped>
/* --------添加弹出框--------------- */
:deep(.el-input--suffix) {
  height: 100% !important;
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
  width: 93%;
}

.el-form-item {
  display: flex;
  align-items: center;
}




:deep(.el-select){
  width: 100%;
}
:deep(.el-input__wrapper) {
  /* width: 162px !important; */
  width: 93% !important;
}

._title {
  color: #333;
		font-weight: 400;
		font-size: 18px;
}

:deep(.el-tooltip__trigger) {
  width: 93% !important;
}
.line{
    width: 98%;
    height:15px;
    margin: 0 auto;
    border-top: 1px solid #E1E3E6;
  }
  ._btns {
		position: absolute;
		right: 5%;
		bottom: 2%;
		text-align: right;
		.cancel{
			background: #fff !important;
			border: 1px solid #C0C5CB !important;
		}
button{
	width: 80px;
	height: 38px;

}
	}
</style>

