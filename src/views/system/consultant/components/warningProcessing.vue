<template>
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    @open="openDrawer"
  >
    <template #header>
      <span class="_title">{{
        type == "0" ? "批量处理" : "新增干预记录"
      }}</span>
    </template>
    <div style="font-size: 13px;">
      <!-- type 0 批量 1单个 -->
      <div class="personNum" v-if="type==0">
        <div>您已选择{{tableCheckedVal.length}}人进行心理预警处理</div>
        <el-button size="small" type="primary" link @click="openPersonList">
          {{showPerson?'折叠':'展开'}}
        </el-button>
      </div>
      <div v-if="showPerson" class="_personList">
        <el-tooltip class="item" effect="dark" :content="personList.toString()" placement="top-start">
          {{personList.toString()}}
        </el-tooltip>
      </div>
    </div>
    <el-form
      label-width="180px"
      class="_addInputs"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-form-item prop="nickName" label="干预方式 : ">
        <el-radio-group v-model="formVal.interventionType">
          <el-radio label="1">团体干预</el-radio>
          <el-radio label="2">个体干预</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="userId" label="干预人 : ">
        <el-select placeholder="请选择干预人" v-model="formVal.userId" filterable>
          <el-option :label="item.nickName" :value="item.userId" v-for="(item, index) of contactNameList" :key="index"/>
        </el-select>
      </el-form-item>
      <el-form-item prop="interventionContent" label="干预记录 : ">
        <el-input
          v-model="formVal.interventionContent"
          placeholder="请输入干预内容"
          class="_input"
          type="textarea"
          :rows="5"
          maxlength="300"
        />
      </el-form-item>
      <el-form-item prop="nickName" label="预警情况 : ">
        <el-radio-group v-model="formVal.interventionType">
          <el-radio label="1">干预中</el-radio>
          <el-radio label="2">已解除</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="nickName" label="干预日期 : ">
        <el-date-picker
          v-model="formVal.interventionDate"
          type="date"
          clearable
          value-format="YYYY-MM-DD"
        ></el-date-picker>
      </el-form-item>
      <el-form-item prop="interventionContent" label="总结/原因 : ">
        <el-input
          v-model="formVal.interventionContent"
          placeholder="请输入"
          class="_input"
          type="textarea"
          :rows="5"
          maxlength="300"
        />
      </el-form-item>
      <el-form-item
        prop="interventionContent"
        label="添加附件 : "
        v-if="type == 1"
      >
        <el-upload
          :action="uploadUrl"
          :file-list="fileList"
          accept=".jpg,.jpeg,.png,.pdf,.excel,.doc,.docx"
          :before-upload="handleUploadFileBefore"
          class="avatar-uploader"
          :headers="headers"
          :limit="3"
          :on-success="handleUploadSuccess"
          :on-remove="handleRemove"
          :show-file-list="true"
        >
          <el-button size="small" type="primary">点击上传</el-button>
          <template #tip>
            <div class="el-upload__tip">
              支持上传jpg/jpeg/png/pdf/excel/doc上传文件大小不能超过10M
            </div>
          </template>
          <!-- <el-image
            v-if="addform.medal"
            :src="addform.medal"
            class="avatar"
            fit="cover"
          />
          <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon> -->
        </el-upload>
      </el-form-item>
    </el-form>
    <div class="_btns">
      <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('formVal')">新增</el-button>
    </div>
  </el-drawer>
</template>

<script>
import { getStorage, getTenantName, getToken } from "@/utils/auth";
import {
  validateUserName,
  validateTelNum,
  validateNickName,
  validateSelectRegular,
} from "@/utils/reg.js";

import { addConsultant, updateConsultant } from "@/api/system/consultant";
export default {
  data() {
    return {
      addform: {
        medal: "",
      },
      headers: {
        Authorization: "Bearer " + getToken(),
      },
      props: {
        multiple: true,
      },
      isShow: false, //添加是否弹出
      isShowInterView: true,
      formVal: {
        userName: "",
        phonenumber: "",
        nickName: "",
        userId: "",
        serviceOrgIds: [],
      },
      uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
      showPerson: false,
      fileList: [],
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
        userId: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "干预人",
          },
        ],
      },
    };
  },
  props: ["rightDrawer", "type", "row", "tableCheckedVal"],
  methods: {
    openPersonList() {
      this.showPerson = !this.showPerson
    },

    //文件上传前
    handleUploadFileBefore(file) {
      const is10M = file.size / 1024 / 1024 < 10;
      if (!is10M) {
        this.$message.error("上传附件大小不能超过 10MB!");
      }
    },
    handleUploadError(res, file) {},
    handleRemove(res, file) {
      this.fileList.forEach((item, index) => {
        if (item.uid == res.uid) {
          this.fileList.splice(index, 1);
        }
      });
    },
    handleUploadSuccess(res, file) {
      let data = {
        url: res.data.url,
        uid: file.uid,
        fileName: file.name,
      };
      if (res.code == 200) {
        this.fileList.push(data);
      }
    },
    beforeClose() {
      this.$parent.rightDrawer = false;
      this.$refs.formVal.resetFields();
    },
    openDrawer() {
      if (!this.type) {
        this.formVal = {
          userName: "",
          phonenumber: "",
          nickName: "",
          userId: "",
          serviceOrgIds: [],
        };
      } else {
        this.getRow(this.row);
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
        }
      });
    },
  },
  watch: {
    rightDrawer(val) {
      this.isShow = val;
    },
  },
  mounted() {},
};
</script>

<style scoped>
/* --------添加弹出框--------------- */
:deep(.el-input--suffix) {
  height: 100% !important;
}

._personList {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 20px auto;
}

.personNum {
  display: flex;
  justify-content: space-around;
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
  width: 250px;
}

.el-form-item {
  display: flex;
  align-items: center;
}

._textarea {
  width: 250px;
}

::v-deep .el-tree__empty-text {
  width: 100px;
  margin-left: 50px;
  text-align: center;
  display: inline-block;
}

:deep(.el-form-item__label) {
  /* width: 162px !important; */
}

._title {
  color: #000;
  font-weight: bolder;
}

:deep(.el-tooltip__trigger) {
  width: 250px !important;
}
.avatar-uploader .avatar {
  width: 120px;
  height: 120px;
  display: block;
}
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 120px;
  text-align: center;
}
</style>
