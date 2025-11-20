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
          <template #header >
            <div class="_title">{{type=='1' ? "数据推送" : "数据推送" }}</div>
          </template>
          <div class="el-drawer-line"></div>

          <el-form label-width="120px"    style="max-width: 600px;margin-top: 10px;" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
        <el-form-item prop="orgId" label="orgId : ">
            <el-input
                class="_input"
                v-model="formVal.orgId"
                placeholder="请输入orgId"
                :disabled="disabled"
            />
        </el-form-item>
        <el-form-item prop="tenantName" label="tenantName : ">
            <el-input
                class="_input"
                v-model="formVal.tenantName"
                placeholder="请输入tenantName"
                :disabled="disabled"
            />
          <!-- <el-select placeholder="请选择大模型" :disabled="disabled"  v-model="formVal.maxkbAppId">
            <el-option
                :label="item.name"
                :value="item.id"
                v-for="(item, index) of maxKbList"
                :key="index"
               
            />
          </el-select> -->
        </el-form-item>
        

      </el-form>
      <div class="_btns">
        <el-button type="primary" :loading="loading"   @click="cancel('formVal')" class="cancel">取消</el-button>
        <el-button type="primary" :loading="loading"   @click="submitForm('formVal')">保存</el-button>
      </div>
    </el-drawer>
  </template>
  
  <script>

import { addLargeScreen } from '@/api/aiModel/screen'
import { createAi } from "@/api/aiModel/index";
  export default {
    data() {
      return {
        props: {
          multiple: true,
        },
        isShow: false, //添加是否弹出
        loading:false,

        isShowInterView: true,
        formVal: {
            maxkbAppId: "",
            aiName: "",
            code: "",
        },
        rules: {
            orgId: [
                {
                required: true,
                trigger: "change",
                message: "orgId不能为空",
                },
            ],
            tenantName: [
                {
                required: true,
                trigger: "change",
                message: "tenantName不能为空",
                },
            ],
         

            
        },
      };
    },
    props: ["rightDrawer", "type", "row", "sexList", "maxKbList","cooperativeUnitList","audioList"],

    methods: {     
      beforeClose() {
        this.$parent.rightDrawer = false;
        this.$refs.formVal.resetFields();
      },
  
      openDrawer() {
        if(this.row){
          if (this.type==1) {


this.getRow(this.row);
console.log(this.row)
this.disabled=false;

        }else{
          this.disabled=false; 
this.formVal= {
  maxkbAppId: "",
            aiName: "",
            code: "",
}

        }
 
      }else{
        this.formVal= {
          maxkbAppId: "",
            aiName: "",
            code: "",
}

      }
      },
  
      // 添加/编辑框
      submitForm(formName) {
        this.$refs[formName].validate((val) => {

          if (val) {
            this.loading=true
            addLargeScreen(this.formVal).then(res=>{
                if(res.data){
                    this.$message({
                        message: "操作成功",
                        type: "success",
                    });
                      this.loading=false
                    this.isShow = false;
                    this.$parent.getList();
                }else{
                            this.loading=false
                    this.$message({
                        message:res.message,
                        type: "error",
                    });
                }
            })
          }
        });
      },
  
      cancel(formName) {
        this.$nextTick(() => {
          this.$refs[formName].resetFields();
          this.isShow = false;
        });
      },
  
      getRow(val) {
        this.$nextTick(() => {
          if (val && this.type == "1") {
            
            this.formVal = JSON.parse(JSON.stringify(val));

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
  
  