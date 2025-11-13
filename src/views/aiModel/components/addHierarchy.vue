<template>
    <el-drawer
      modal-class="custom-drawer-modal"
      v-model="isShow"
      direction="rtl"
      class="el-drawer-pr"
      size="25%"
      :modal="true"
      @closed="beforeClose"
      @open="beforeOpen"
    >
      <template #header>
        <div class="_title">{{ type == "1" ? "编辑等级制度" : "添加等级制度" }}</div>
      </template>
      <div class="el-drawer-line"></div>
  
      <el-form
        label-width="135px"
        style="max-width: 600px"
        class="_addInputs"
        :model="formVal"
        ref="formVal"
        :rules="rules"
      >
        <el-form-item prop="level" label="等级编号 : ">
          <el-input
            class="_input"
            v-model="formVal.level"
            placeholder="请输入等级编号"
          />
        </el-form-item>
        <el-form-item prop="levelName" label="等级名称 : ">
  <el-input
    class="_input"
    v-model="formVal.levelName"
    placeholder="请输入等级名称"
  />
</el-form-item>

<el-form-item prop="startToken" label="星辉令牌 : ">
  <el-input
    class="_input"
    v-model="formVal.startToken"
    placeholder="请输入星辉令牌"
  />
</el-form-item>

<el-form-item prop="requiredLoginDuration" label="要求登录时长: ">
  <el-input
    class="_input"
    v-model="formVal.requiredLoginDuration"
    placeholder="请输入要求登录时长(分钟)"
  />
</el-form-item>

<el-form-item prop="requiredLoginDays" label="要求登录天数 : ">
  <el-input
    class="_input"
    v-model="formVal.requiredLoginDays"
    placeholder="请输入要求登录天数"
  />
</el-form-item>

<el-form-item prop="requiredArticlesRead" label="要求阅读文章数 : ">
  <el-input
    class="_input"
    v-model="formVal.requiredArticlesRead"
    placeholder="请输入要求阅读文章数"
  />
</el-form-item>

<el-form-item prop="requiredMeditationsDone" label="要求冥想完成次数 : ">
  <el-input
    class="_input"
    v-model="formVal.requiredMeditationsDone"
    placeholder="请输入要求冥想完成次数"
  />
</el-form-item>

<el-form-item prop="requiredAssessmentsDone" label="要求测评完成数 : ">
  <el-input
    class="_input"
    v-model="formVal.requiredAssessmentsDone"
    placeholder="请输入要求测评完成数"
  />
</el-form-item>

<el-form-item prop="requireChatWithHappy" label="与happy的对话要求 : ">
  <el-select
    v-model="formVal.requireChatWithHappy"
    placeholder="请选择是否完成"
    class="_input"
  >
    <el-option label="是" value="1" />
    <el-option label="否" value="0" />
  </el-select>
</el-form-item>

<el-form-item prop="requireFaceRecognition" label="面容识别要求: ">
  <el-select
    v-model="formVal.requireFaceRecognition"
    placeholder="请选择是否完成"
    class="_input"
  >
    <el-option label="是" value="1" />
    <el-option label="否" value="0" />
  </el-select>
</el-form-item>

<el-form-item prop="requireMeditation" label="第一次冥想完成要求 : ">
  <el-select
    v-model="formVal.requireMeditation"
    placeholder="请选择是否完成"
    class="_input"
  >
    <el-option label="是" value="1" />
    <el-option label="否" value="0" />
  </el-select>
</el-form-item>


<el-form-item prop="declaration" label="晋升宣言 : ">
  <el-input
    class="_input"
    type="textarea"
    v-model="formVal.declaration"
    placeholder="请输入晋升宣言"
  />
</el-form-item>

<el-form-item prop="appearance" label="外观描述 : ">
  <el-input
  type="textarea"
    class="_input"
    v-model="formVal.appearance"
    placeholder="请输入外观描述"
  />
</el-form-item>

<el-form-item prop="identity" label="身份描述 : ">
  <el-input
    class="_input"
    type="textarea"
    v-model="formVal.identity"
    placeholder="请输入身份描述"
  />
</el-form-item>

<el-form-item prop="moral" label="寓意 : ">
  <el-input
    class="_input"
    type="textarea"
    v-model="formVal.moral"
    placeholder="请输入寓意"
  />
</el-form-item>
      </el-form>
      <div class="_btns">
        <el-button type="primary" @click="cancel('formVal')" class="cancel"
          >取消</el-button
        >
        <el-button type="primary" @click="submitForm('formVal')">保存</el-button>
      </div>
    </el-drawer>
  </template>
    
    <script>
  import { saveLevelRequirements } from "@/api/aiModel/index";
  export default {
    data() {
      return {
        props: {
          multiple: true,
        },
        isShow: false, //添加是否弹出
        isShowInterView: true,
        formVal: {
          maxkbAppId: "",
          aiName: "",
          code: "",
        },
        rules: {
          maxkbAppId: [
            {
              required: true,
              trigger: "change",
              message: "AI名称不能为空",
            },
          ],
          aiName: [
            {
              required: true,
              trigger: "blur",
              message: "AI名称不能为空",
            },
          ],
          code: [
            {
              required: true,
              trigger: "blur",
              message: "code不能为空",
            },
          ],
        },
      };
    },
    props: [
      "rightDrawer",
      "type",
      "row",
      "sexList",
      "maxKbList",
      "cooperativeUnitList",
    ],
  
    methods: {
      beforeClose() {
        this.$parent.rightDrawer = false;
        this.$refs.formVal.resetFields();
      },
  
      openDrawer() {
        if (this.row) {
          if (this.type == 1) {
            this.getRow(this.row);
            console.log(this.row);
            this.disabled = false;
          } else {
            this.disabled = false;
            this.formVal = {
              maxkbAppId: "",
              aiName: "",
              code: "",
            };
          }
        } else {
          this.formVal = {
            maxkbAppId: "",
            aiName: "",
            code: "",
          };
        }
      },
  
      // 添加/编辑框
      submitForm(formName) {
        this.$refs[formName].validate((val) => {
          if (val) {
            saveLevelRequirements(this.formVal).then((res) => {
              if (res.data) {
                this.$message({
                  message: "操作成功",
                  type: "success",
                });
                this.$parent.rightDrawer = false;
                this.$parent.getList();
              } else {
                this.$message({
                  message: res.message,
                  type: "error",
                });
              }
            });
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
  
            console.log(this.formVal);
          }
        });
      },
    },
    watch: {
      rightDrawer(val) {
        this.isShow = val;
        this.openDrawer();
      },
    },
    mounted() {},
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
  
  :deep(.el-select) {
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
  .line {
    width: 98%;
    height: 15px;
    margin: 0 auto;
    border-top: 1px solid #e1e3e6;
  }
  ._btns {
    position: absolute;
    right: 5%;
    bottom: 2%;
    text-align: right;
    .cancel {
      background: #fff !important;
      border: 1px solid #c0c5cb !important;
    }
    button {
      width: 80px;
      height: 38px;
    }
  }
  </style>
    
    