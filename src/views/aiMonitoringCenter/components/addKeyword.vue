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
        <div class="_title">{{type=='1' ? "编辑关键词" : "添加关键词" }}</div>
          </template>
          <div class="el-drawer-line"></div>
      <el-form label-width="120px"    style="max-width: 600px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">

        <!-- 关键词 -->

        <el-form-item prop="keyword"   label="关键词: ">
          <el-input
            v-model="formVal.keyword"
            placeholder="请输入关键词"
            class="_input"
          />
        </el-form-item>

        <el-form-item prop="type" label="类目 : ">
          <el-select placeholder="请选择类目" :disabled="disabled"  v-model="formVal.type">
            <el-option
            :label="item.dictLabel"
                :value="item.dictCode"
                v-for="(item, index) of keywordTypeList"
                :key="index"
               
            />
          </el-select>
        </el-form-item>
        <el-form-item prop="warning" label="对应预警程度 : ">
            <el-select placeholder="请选择对应预警程度"    v-model="formVal.warning">
            <el-option
                :label="item.lavel"
                :value="item.value"
                v-for="(item, index) of yj_options"
                :key="index"
               
            />
          </el-select>
        </el-form-item>
        <el-form-item prop="orgNature" label="单位性质 : "  v-if="adminShow">
            <el-select placeholder="请选择单位性质"     v-model="formVal.orgNature">
            <el-option
                :label="item.dictLabel"
                :value="item.dictCode"
                v-for="(item, index) of orgNatureList"
                :key="index"
               
            />
          </el-select>
        </el-form-item>
        <!-- <el-form-item prop="orgNature" label="是否推送 : ">
  
            <el-switch
  v-model="value"
  active-color="#13ce66"
  inactive-color="#ff4949">
</el-switch>
        </el-form-item>-->

      </el-form> 
      <div class="_btns">
        <el-button type="primary"             @click="cancel('formVal')" class="cancel">取消</el-button>
        <el-button type="primary"             :disabled="disabled" @click="submitForm('formVal')">保存</el-button>
      </div>
    </el-drawer>
  </template>
  
  <script>
import {
    setStorage,
    getStorage,
    removeStorage
} from "@/utils/auth"
import { getData } from "@/api/dictionaryTable";
import { saveKeyword,getMaxKbDtAiList,updateApp } from "@/api/aiModel/index";
  export default {
    data() {
      return {
        props: {
          multiple: true,
        },
        orgNatureList:[],
  yj_options:[
  {
    lavel: "轻度",
    value: "0",
  },
  {
    lavel: "中度",
    value: "1",
  },
  {
    lavel: "重度",
    value: "2",
  },
],
  adminShow:getStorage('userName')=='admin'?true:false,
        disabled:false,
        tableData:[],
        isShow: false, //添加是否弹出
        isShowInterView: true,
        formVal: {
            keyword:'',
            warning: "",
            orgNature: "",
        },
        rules: {
            keyword: [
                {
                required: true,
                trigger: "blur",
                message: "关键词不能为空",
                },
            ],

            type: [
            {
              required: true,
              trigger: "change",
              message: "类目不能为空",
      
            },
          ],

          warning: [
                {
                required: true,
                trigger: "blur",
                message: "预警程度不能为空",
                },
            ],

            
        },
      };
    },
    props: ["rightDrawer", "type", "row","keywordTypeList","orgNatureList"],

    methods: {    

      beforeClose() {
        this.$parent.rightDrawer = false;
        this.$refs.formVal.resetFields();
      },
  
      openDrawer() {
        if(this.row){
          if (this.type!=1) {
         
            this.getRow(this.row);
            this.disabled=true;
} else {

this.getRow(this.row);
console.log(this.row)
this.disabled=false;
}
        }else{
          this.disabled=false; 
this.formVal= {
  dtAiId: "",
maxkbAppId: "",
}

        }
 
      },
  
      // 添加/编辑框
      submitForm(formName) {
        this.$refs[formName].validate((val) => {
          if (val) {
            saveKeyword(this.formVal).then(res=>{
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
          if (val && this.type) {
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
        getMaxKbDtAiList({
              pageNum: 1,
          pageSize: 999,
        }).then((res) => {
          this.tableData = res.rows;

        });
   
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
      ._inputs{
        width: 93%;
      }
  </style>
  
  