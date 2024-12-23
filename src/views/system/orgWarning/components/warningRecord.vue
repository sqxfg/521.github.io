<template>
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    @open="openDrawer"
    title="新增干预记录"
    class="el-drawer-pr"
    size="25%"
  >
    <div class="el-drawer-line"></div>
    <!-- <div style="font-size: 13px;">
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
		</div> -->
    <el-form
      label-width="160px"
      class="el-form-height"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <div style="margin-bottom: 10px" v-if="type == 0">
        <div class="personNum">
          <div>您已选择{{ tableCheckedVal.length }}人进行心理预警处理</div>
          <el-button size="small" type="primary" link @click="openPersonList">
            {{ showPerson ? "折叠" : "展开" }}
          </el-button>
        </div>
        <div v-if="showPerson" class="_personList">
          {{ personList.toString() }}
        </div>
      </div>
      <el-form-item prop="interveneWay" label="干预方式 : ">
        <div class="_radios">
          <div class="_margin_0_auto">
            <el-radio-group v-model="formVal.interveneWay">
              <el-radio-button label="0">团体干预</el-radio-button>
              <el-radio-button label="1">个体干预</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </el-form-item>
      <el-form-item prop="userId" label="干预人 : ">
        <el-select
          placeholder="请选择干预人"
          v-model="formVal.userId"
          filterable
          class="el-drawer-input-width"
        >
          <el-option
            :label="item.nickName"
            :value="item.userId"
            v-for="(item, index) of contactNameList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="interveneContent" label="干预内容 : ">
        <el-input
          v-model="formVal.interveneContent"
          placeholder="请输入..."
          class="el-drawer-input-width"
          maxlength="200"
          type="textarea"
        />
      </el-form-item>
      <el-form-item prop="interveneType" label="预警情况 : ">
        <div class="_radios">
          <div class="_margin_0_auto">
            <el-radio-group v-model="formVal.interveneType">
              <el-radio-button label="1">干预中</el-radio-button>
              <el-radio-button label="2">已解除</el-radio-button>
            </el-radio-group>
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
          class="el-drawer-input-width"
        />
      </el-form-item>
      <el-form-item prop="remark" label="总结/原因 : ">
        <el-input
          v-model="formVal.remark"
          placeholder="请输入..."
          class="el-drawer-input-width"
          maxlength="200"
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
import { validateSelectRegular, validateInputRegular } from "@/utils/reg.js";

import { addRecord } from "@/api/system/orgWarning";
import { getContactName } from "@/api/system/orgTesttask";
import { getToken, getTenantName } from "@/utils/auth";
export default {
  data() {
    return {
      isShow: false, //添加是否弹出
      headers: {
        Authorization: "Bearer " + getToken(),
        Tenantname: getTenantName(),
      },
      nationList: "",
      contactNameList: "", //负责人
      formVal: {
        interveneWay: "0",
        userId: "",
        interveneDate: "",
        interveneType: "1",
        interveneContent: "",
      },
      ImageUrl: "",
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
        remark: [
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
  props: ["showWarning", "type", "tableCheckedVal", "taskObj", "warnType"],

  methods: {
    openPersonList() {
      this.showPerson = !this.showPerson;
    },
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
    openDrawer() {
      this.$refs["formVal"].resetFields();
      this.fileList = [];
      let personList = [];
      let ids = [];
      console.log(this.tableCheckedVal, "tableCheckedValtableCheckedVal");
      if (this.tableCheckedVal) {
        this.tableCheckedVal.forEach((item) => {
          personList.push(item.split("&")[1]);
          ids.push(item.split("&")[0]);
        });
      }
      this.dataJson = ids;
      this.personList = personList;
    },

    beforeClose() {
      this.$parent.showWarning = false;
      this.$refs.formVal.resetFields();
    },
    disabledDate(time) {
      return time.getTime() > Date.now();
    },
    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 批量不传
          if (this.type == 0) {
            this.formVal.dataJson = this.dataJson;
          } else {
            this.formVal.visId = this.taskObj.visId;
            this.formVal.taskId = this.taskObj.taskId;
          }
          if (this.warnType) {
            this.formVal.warnType = this.warnType;
          } else {
            this.formVal.warnType = "0";
          }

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
          this.formVal.orgId = localStorage.getItem("orgId");

          addRecord(this.formVal).then((res) => {
            if (res.code == "200") {
              this.$message({
                message: "添加成功",
                type: "success",
              });

              this.$parent.showWarning = false;
              this.$parent.getList();
            }
          });
        }
      });
    },

    cancel(formName) {
      this.$parent.showWarning = false;
      this.$refs[formName].resetFields();
    },
  },
  watch: {
    showWarning(val) {
      this.isShow = val;
    },
  },
  mounted() {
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

<style scoped>
:deep(.el-form-item) {
  align-items: flex-start;
}

.personNum {
  display: flex;
  justify-content: space-between;
  margin-left: 85px;
  font-size: 14px;
  color: #333;
  width: 325px;
}

._personList {
  width: 325px;
  margin: 20px 0 0 85px;
  font-size: 13px;
  color: #606266;
  letter-spacing: 1px;
}

._radios {
  display: flex;
  justify-content: center;
  flex-direction: column;
}
</style>
