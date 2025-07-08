<template>
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    size="25%"
    @open="open"
    class="el-drawer-pr"
    title="添加人员记录"
  >
    <div class="el-drawer-line"></div>
    <el-form
      label-width="120px"
      class="el-form-height"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-form-item prop="handleStatus" label="危机等级 : ">
          <div class="typeBtnBox">
              <div @click="clickBtn('0')" :class="['typeBtn', 'normal',degreeType == 0 && 'selectDegreeBtn' ]">正常  
              </div>
              <div @click="clickBtn('1')" :class="['typeBtn', 'baccGreen',degreeType == 1 && 'selectDegreeBtn' ]">关注  
              </div>
              <div @click="clickBtn('2')" :class="['typeBtn', 'baccyellow',degreeType == 2 && 'selectDegreeBtn']">风险
              </div>
              <div @click="clickBtn('3')" :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'selectDegreeBtn']">高危
              </div>
              <div @click="clickBtn('4')" :class="['typeBtn', 'baccRed',degreeType == 4 && 'selectDegreeBtn']">管控
              </div>
          </div>
          <div style="color: #999;">非正常的等级将自动上报至危机库进行预审入库</div>
      </el-form-item>
      <el-form-item prop="visId" label="选择人员 : " v-if="type == 0">
        <el-select
          placeholder="请选择人员"
          v-model="formVal.visId"
          filterable
          @input="serchVal"
          @clear="open"
          clearable
          class="el-drawer-input-width"
        >
          <el-option
            :label="item.visitorName"
            :value="item.visitorId"
            v-for="(item, index) of visitorList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="HandleType" label="咨询维度 : ">
        <el-select
          placeholder="请选择咨询维度"
          v-model="formVal.HandleType"
          multiple
          class="el-drawer-input-width"
        >
          <el-option
            :label="item.name"
            :value="item.id"
            v-for="(item, index) of labelList"
            :key="index"
          />
        </el-select>
      </el-form-item>
<<<<<<< HEAD
=======
      <el-form-item label="心理状况处理 : ">
        <el-radio-group v-model="formVal.handleStatus" @input="checkSituation">
          <el-radio-button label="0">正常</el-radio-button>
          <el-radio-button label="1">干预</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="warnStatus" label="预警程度 : " v-if="showWarning">
        <el-select
          placeholder="请选择预警程度"
          v-model="formVal.warnStatus"
          class="el-drawer-input-width"
        >
          <el-option label="轻度" value="1" />
          <el-option label="中度" value="2" />
          <el-option label="重度" value="3" />
        </el-select>
      </el-form-item>

>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
      <el-form-item prop="handleSource" label="数据来源 : ">
        <el-select
          placeholder="请选择数据来源"
          v-model="formVal.handleSource"
          class="el-drawer-input-width"
        >
          <el-option
            :label="item.label"
            :value="item.value"
            v-for="(item, index) of consultingSource"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="handleText" label="咨询内容 : ">
        <el-input
          v-model="formVal.handleText"
          placeholder="请输入..."
          class="el-drawer-input-width"
          maxlength="20000"
          type="textarea"
        />
      </el-form-item>
<<<<<<< HEAD
      <el-form-item label="隐私设置 : ">
         <el-tooltip
              class="box-item"
              effect="dark"
              content="打开后该模块添加的记录可设置隐私/公开状态；关闭后均为公开不可设置为隐私"
              placement="bottom-start"
              >
                <el-icon class="tipsBox"><QuestionFilled /></el-icon>
          </el-tooltip>
        <el-radio-group v-model="formVal.privacyStatus">
          <el-radio-button label="0">隐私</el-radio-button>
          <el-radio-button label="1">公开</el-radio-button>
        </el-radio-group>
      </el-form-item>
=======
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
      <el-form-item label="添加附件 : ">
        <el-upload
          :action="uploadUrl"
          accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
          :before-upload="handleUploadImgBefore"
          class="avatar-uploader"
          :headers="headers"
          :limit="3"
          :on-success="handleUploadSuccess"
          :on-exceed="on_exceed"
          :on-remove="handleRemove"
          :file-list="fileList"
        >
          <el-button size="default">点击上传</el-button>
          <template #tip>
            <div class="el-upload__tip">
              支持上传jpg/jpeg/png/pdf/xlsx/xls/doc上传文件大小不能超过10M
            </div>
          </template>
        </el-upload>
      </el-form-item>
    </el-form>
    <div slot="footer" class="el-drawer-btns">
      <el-button @click="cancel('formVal')">取 消</el-button>
      <el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
    </div>
  </el-drawer>
</template>

<script>
import {
  validateSource,
  validateWarning,
  validateDimension,
  validateInputRegular,
  validateMultipleRegular,
} from "@/utils/reg.js";
import { addConsultRecord } from "@/api/system/psychologicalWork";

import { getLabelList, getLabelListAll } from "@/api/system/scale";
import { getTenantName, getToken, getStorage } from "@/utils/auth";
import { getOrgVisitor } from "@/api/system/orgVisitor";
export default {
  data() {
    return {
      degreeType:'1',
      isShow: false, //添加是否弹出
      formVal: {
        handleType: "",
        HandleType: "",
        visId: [],
        handleStatus: "",
        // warnStatus: "",
        handleSource: "",
        handleText: "",
        privacyStatus:1
      },
      headers: {
        Authorization: "Bearer " + getToken(),
        Tenantname: getTenantName(),
      },
      uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
      labelList: "",
      showWarning: false, //预警程度是否展示
      fileList: [],
      rules: {
        visId: [
          {
            type: "array",
            required: true,
            validator: validateMultipleRegular,
            trigger: "blur",
            regName: "人员",
          },
        ],
        HandleType: [
          {
            type: "array",
            required: true,
            validator: validateDimension,
            trigger: "blur",
          },
        ],
        handleSource: [
          {
            required: true,
            validator: validateSource,
            trigger: "change",
          },
        ],
        handleText: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "change",
            regName: "咨询记录",
          },
        ],
      },
      visitorList: "",
    };
  },
  props: ["rightDrawer", "type", "rowId", "consultingSource"],
  methods: {
    handleRemove(file, fileList) {
      this.fileList = fileList;
    },

    handleUploadSuccess(res, file) {
      if (res.code === 200) {
        let data = {
          name: res.data.name,
          url: res.data.url,
        };

        this.fileList.push(data);
      }
    },
    on_exceed() {
      this.$message.error("附件最多可上传3个!");
    },

    //文件上传前
    handleUploadImgBefore(file) {
      const is10M = file.size / 1024 / 1024 < 10;
      if (!is10M) {
        this.$message.error("上传附件大小不能超过 10MB!");
        return false;
      }
    },
    getList(searchVal) {
      let Data = {
  
        userId: getStorage("userId"),
        orgId: getStorage("orgId"),
        roleId: getStorage("roleId"),
        searchValue: searchVal,
      };
      getOrgVisitor(Data).then((res) => {
        this.visitorList = res.rows;
      });
    },
    open() {
      let data = {
        labelType: "2",
        orgId: getStorage("orgId"),
      };
      getLabelListAll(data).then((res) => {
        this.labelList = res.rows;
        this.getList();
      });
    },
    serchVal(e) {
      this.getList(e.target.value);
    },
    beforeClose() {
      this.$refs.formVal.resetFields();
      this.$parent.rightDrawer = false;

    },
    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.type == 1) {
            this.formVal.visId = this.rowId;
          }
          this.formVal.handleType = this.formVal.HandleType.join(",");
          this.formVal.tenantName = getTenantName();
          let enclosure = [];
          let enclosureName = [];
          if (this.fileList.length > 0) {
            this.fileList.forEach((item) => {
              enclosure.push(item.url);
              enclosureName.push(item.name);
            });
          }
          this.formVal.enclosure = enclosure.join(",");
          this.formVal.enclosureName = enclosureName.join(",");
          this.formVal.handleStatus = this.degreeType
          console.log(this.formVal);
          addConsultRecord(this.formVal).then((res) => {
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
      });
    },

    cancel(formName) {
      this.$refs[formName].resetFields();
      this.$parent.rightDrawer = false;
    },
    clickBtn(type){
      this.degreeType = type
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
:deep(.el-form-item) {
  align-items: flex-start;
}
.typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
}
.typeBtn{
    padding: 0 10px;
    border-radius: 5px;
    color: #fff;
    font-size: 12px;
    margin: 0 5px;
    cursor: pointer;
}
.baccGreen{
    background-color: rgb(25, 179, 11);
    border: 2px solid rgb(25, 179, 11);

}
.baccyellow{
    background-color: rgb(212, 202, 9);
    border: 2px solid rgb(212, 202, 9);
}
.baccOrgin{
    background-color: rgb(234, 143, 7);
    border: 2px solid rgb(234, 143, 7);
}
.baccRed{
    background-color: rgb(156, 9, 9);
    border: 2px solid rgb(156, 9, 9);
}
.normal{
    background-color: rgb(14, 195, 223);
    border: 2px solid rgb(14, 195, 223)
}
.selectDegreeBtn{
    border-color: rgb(45, 80, 183);
    /* color: rgb(45, 80, 183); */
}
.tipsBox{
    margin-right: 10px;
}
</style>
