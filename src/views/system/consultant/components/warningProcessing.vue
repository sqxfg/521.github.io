<template>
  <el-drawer
    class="custom-drawer-modal el-drawer-pr"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    @open="openDrawer"
  >
    <template #header>
      <span class="_title">{{
        type == "1" ? "批量处理" : "新增干预记录"
      }}</span>
    </template>
    <div class="el-drawer-line"></div>
    <div style="font-size: 13px; margin-top: 10px">
      <!-- type 0个体 1团体 -->
      <div class="personNum" v-if="type == '1'">
        <div>您已选择{{ tableCheckedVal.length }}人进行心理预警处理</div>
        <el-button size="small" type="primary" link @click="openPersonList">
          {{ showPerson ? "折叠" : "展开" }}
        </el-button>
      </div>
      <div v-if="showPerson" class="_personList">
        <el-tooltip
          class="item"
          effect="dark"
          :content="personList.toString()"
          placement="top-start"
        >
          {{ personList.toString() }}
        </el-tooltip>
      </div>
    </div>
    <el-form
      label-width="160px"
      class="_addInputs"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-form-item prop="interveneWay" label="干预方式 : ">
        <div class="_radios">
          <div class="_margin_0_auto">
            <el-radio v-model="formVal.interveneWay" label="1"
              >团体干预</el-radio
            >
            <el-radio v-model="formVal.interveneWay" label="0"
              >个体干预</el-radio
            >
          </div>
        </div>
      </el-form-item>
      <el-form-item prop="userId" label="干预人 : ">
        <el-select
          placeholder="请选择干预人"
          v-model="formVal.userId"
          filterable
        >
          <el-option
            :label="item.nickName"
            :value="item.userId"
            v-for="(item, index) of contactNameList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="interveneContent" label="干预记录 : ">
        <el-input
          v-model="formVal.interveneContent"
          placeholder="请输入干预内容"
          class="_textarea"
          maxlength="200"
          type="textarea"
        />
      </el-form-item>
      <el-form-item prop="interveneType" label="预警情况 : ">
        <div class="_radios">
          <div class="_margin_0_auto">
            <el-radio v-model="formVal.interveneType" label="1"
              >干预中</el-radio
            >
            <el-radio v-model="formVal.interveneType" label="2"
              >已解除</el-radio
            >
          </div>
        </div>
      </el-form-item>
      <el-form-item prop="interveneDate" label="干预日期 : ">
        <el-date-picker
          v-model="formVal.interveneDate"
          :disabled-date="disabledDate"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          type="date"
          placeholder="请选择干预日期"
        />
      </el-form-item>
      <el-form-item prop="rason" label="总结/原因 : ">
        <el-input
          v-model="formVal.rason"
          placeholder="请输入..."
          class="_textarea"
          maxlength="200"
          type="textarea"
        />
      </el-form-item>
      <el-form-item label="添加附件 : " v-if="type == '0'">
        <el-upload
          :action="uploadUrl"
          accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
          :before-upload="handleUploadFileBefore"
          class="avatar-uploader"
          :headers="headers"
          :limit="3"
          :on-success="handleUploadSuccess"
          :on-exceed="on_exceed"
          :on-remove="handleRemove"
          :show-file-list="true"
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
    <div class="_btns">
      <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('formVal')">确定</el-button>
    </div>
  </el-drawer>
</template>

<script>
import { getStorage, getTenantName, getToken } from "@/utils/auth";
import { validateInputRegular, validateSelectRegular } from "@/utils/reg.js";
import { getContactName } from "@/api/system/orgTesttask";
import { addIntervene } from "@/api/system/orgWarning";
export default {
  data() {
    return {
      isShow: false, //添加是否弹出
      headers: {
        Authorization: "Bearer " + getToken(),
        Tenantname: getTenantName(),
      },
      contactNameList: "", //负责人
      formVal: {
        interveneWay: "0",
        userId: "",
        interveneDate: "",
        interveneType: "1",
        interveneContent: "",
      },
      fileList: [],
      uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
      showPerson: false,
      rules: {
        userId: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "干预人",
          },
        ],
        interveneDate: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "干预日期",
          },
        ],
        interveneContent: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "干预内容",
          },
        ],
        rason: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "总结/原因",
          },
        ],
      },
      personList: "",
      dataJson: "",
    };
  },
    props: ["rightDrawer", "type", "tab", "row", "tableCheckedVal"],
  methods: {
    openPersonList() {
      this.showPerson = !this.showPerson;
    },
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
    on_exceed() {
      this.$message.error("附件最多可上传3个!");
    },

    //文件上传前
    handleUploadFileBefore(file) {
      const is10M = file.size / 1024 / 1024 < 10;
      if (!is10M) {
        this.$message.error("上传附件大小不能超过 10MB!");
        return false;
      }
    },

    openDrawer() {
      this.$refs["formVal"].resetFields();
      this.fileList = [];
      let personList = [];
      let ids = [];
      if (this.tableCheckedVal) {
        this.tableCheckedVal.forEach((item) => {
          personList.push(item.split("&")[2]);
          ids.push(
            item.split("&")[0] +
              "&" +
              item.split("&")[1] +
              "&" +
              item.split("&")[3]
          );
        });
      }
      this.dataJson = ids;
      this.personList = personList;

      if (this.type == "1") {
        this.formVal.interveneWay = "1";
      }
    },

    beforeClose() {
      this.$parent.rightDrawer = false;
      this.$refs.formVal.resetFields();
    },
    disabledDate(time) {
      return time.getTime() > Date.now();
    },

    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((val) => {
        this.formVal.orgId = getStorage("orgId");
        if (val) {
          // 批量不传
          if (this.type == "1") {
            this.formVal.dataJson = this.dataJson;
          } else {
            this.formVal.visId = this.row.visId;
            this.formVal.taskId = this.row.taskId;
            this.formVal.tenantName = this.row.tenantName;
            this.formVal.templateId = this.row.templateId;
          }
          this.formVal.warnType = "0";

          let enclosure = [];
          let enclosureName = [];
          if (this.fileList.length > 0) {
            this.fileList.forEach((item) => {
              enclosure.push(item.url);
              enclosureName.push(item.fileName);
            });
          }
          this.formVal.enclosure = enclosure.join(",");
          this.formVal.enclosureName = enclosureName.join(",");
          this.formVal.orgId = localStorage.getItem("orgId");

          if (this.tab == 1) {
            this.formVal.remark = "tab1";
          }
          addIntervene(this.formVal).then((res) => {
            if (res.code == "200") {
              this.$message({
                message: "添加成功",
                type: "success",
              });

              this.$parent.rightDrawer = false;
              this.$parent.getList();
            }
          });
        }
      });
    },

    cancel(formName) {
      this.$parent.rightDrawer = false;
      this.$refs[formName].resetFields();
    },
  },
  watch: {
    rightDrawer(val) {
      this.isShow = val;
      console.log(this.isShow);
    },
  },

  mounted() {
    if (this.type == "1") {
      this.formVal.interveneWay = "1";
    }

    let data = {
      pageNum: 1,
      pageSize: 1000,
      orgId: localStorage.getItem("orgId"),
    };
    getContactName(data).then((res) => {
      this.contactNameList = res.rows;
    });
  },
};
</script>

<style lang="scss" scoped>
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
  width: 100%;
}

._textarea {
  width: 100%;
}

::v-deep .el-tree__empty-text {
  width: 100px;
  margin-left: 50px;
  text-align: center;
  display: inline-block;
}

._title {
  color: #333;
  font-weight: 400;
  font-size: 18px;
}

._radios {
  display: flex;
  justify-content: center;
  flex-direction: column;
}
:deep(.el-select) {
  width: 100% !important;
}
:deep(.el-tooltip__trigger) {
  width: 100% !important;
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
