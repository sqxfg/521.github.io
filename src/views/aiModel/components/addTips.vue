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
        <div class="_title">{{ !row? "添加提示词":'编辑提示词'  }}</div>
          </template>
          <div class="el-drawer-line"></div>
      <el-form label-width="120px"    style="max-width: 600px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
        <el-form-item prop="aiName" label="AI应用 : ">
          <el-input
            class="input"
            v-model="formVal.aiName"
        
          />

        </el-form-item>
        <el-form-item prop="temperature" label="采样温度 : ">
          <el-input-number      v-model="formVal.temperature" :precision="1" :step="0.1" :max="2" :min="0" />
        </el-form-item>
   
        <div class="_inputTit">采样温度：介于 0 和 2 之间。更高的值，如 0.8，使输出更随机，而更低的值，如 0.2，会使其更加集中和确定。</div>
        <el-form-item prop="model" label="推理模型 : ">
          <el-select placeholder="请选择推理模型" :disabled="disabled"  v-model="formVal.model">
            <el-option
            :label="item.dictLabel"
                :value="item.dictValue"
                v-for="(item, index) of deepseekModelList"
                :key="index"
               
            />
          </el-select>

        </el-form-item>
        <el-form-item prop="code" label="code : ">
          <el-input
            class="input"
            :disabled="type"
            v-model="formVal.code"
        
          />

        </el-form-item>

        <div  class="inputTitle">&nbsp;&nbsp;提示词：</div>
        <el-form-item prop="tips" >
          <el-input
            class="_input"
            v-model="formVal.tips"
            placeholder="请输入提示词"
            :autosize="{ minRows: 25, maxRows: 33 }"
            type="textarea"
          />
        </el-form-item>





      </el-form>
      <div class="_btns">
        <el-button type="primary" @click="cancel('formVal')" class="cancel">取消</el-button>
        <el-button type="primary" @click="submitForm('formVal')">保存</el-button>
      </div>
    </el-drawer>
  </template>
  
  <script>

import { getData } from "@/api/dictionaryTable";
import { createDeepSeekApp} from "@/api/aiModel/index";
  export default {
    data() {
      return {
        props: {
          multiple: true,
        
        },
        isShow: false, //添加是否弹出
        isShowInterView: true,
        aiList:[],
        formVal: {
            aiName: "",
            tips:'',
            code:'',
            module:'',
        },
        rules: {
          model: [
                {
                required: true,
                trigger: "blur",
                message: "推理模型不能为空",
                },
            ],
            aiName: [
                {
                required: true,
                trigger: "blur",
                message: "AI应用不能为空",
                },
            ],
            code: [
                {
                required: true,
                trigger: "blur",
                message: "AI应用不能为空",
                },
            ],
            tips: [
                {
                required: true,
                trigger: "change",
                message: "提示词不能为空",
                },
            ],
            temperature:[
                {
                required: true,
                trigger: "blur",
                message: "采样温度不能为空",
                },
            ],
        },
      };
    },
    props: ["rightDrawer",'deepseekModelList',"type", "row", "sexList", "maxKbList","aiList"],

    
    methods: {     
      beforeClose() {
        this.$parent.rightDrawer = false;
        this.$refs.formVal.resetFields();
      },
  
      openDrawer() {
        console.log(this.type)
      if(this.row){
        this.getRow(this.row);
      }else{
        this.formVal = {
          aiName: "",
          tips:'',
          code:'',
        }
      
      }
   
    
       
      },
  
      // 添加/编辑框
      submitForm(formName) {
        this.$refs[formName].validate((val) => {

          if (val) {
            createDeepSeekApp(this.formVal).then(res=>{
                if(res.data){
                    this.$message({
                        message: "操作成功",
                        type: "success",
                    });
                    this.$parent.rightDrawer = false;
                    this.$parent.getList();
                }else{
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
          this.$parent.rightDrawer = false;
        });
      },
  
      getRow(val) {
        this.$nextTick(() => {
          if (val) {
        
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
  
  .inputTitle{
    font-weight: 550;
    font-size: 14px;
    color: rgb(96, 98, 102);
    padding-left: 11%;
  }
  .input{
    width: 94%;
  }
  ._input {
    padding-left: 12%;
    width: 95%;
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
      .inputTitle::before {
        position: absolute;
    left: 14%;
    color: #F56C6C;
    font-size: 14px;
    content: "*";
}
._inputTit{
    padding-left: 12%;
    color: #999;
    font-size: 12px;
    margin: 10px 0;
}
  </style>
  
  