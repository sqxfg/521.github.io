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
      isShow: false, //添加是否弹出
      formVal: {
        handleType: "",
        HandleType: "",
        visId: [],
        handleStatus: "0",
        warnStatus: "",
        handleSource: "",
        handleText: "",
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
        warnStatus: [
          {
            required: true,
            validator: validateWarning,
            trigger: "change",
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
        pageNum: 1,
        pageSize: 30,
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
    checkSituation(e) {
      let index = e.target._value;
      if (index == 0) {
        this.showWarning = false;
      } else {
        this.showWarning = true;
      }
    },
    beforeClose() {
      this.$refs.formVal.resetFields();
      this.$parent.rightDrawer = false;

      this.formVal.handleStatus = "0";
      this.showWarning = false; //预警程度是否展示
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
</style>
