<template>
  <div class="backView">
    <backTop backTitle="添加谈话"></backTop>
    <div class="app-container backfroundNone">
      <div style="width: 72%">
        <el-form
          label-width="120px"
          class="queryForm"
          :model="queryParams"
          ref="formVal"
          :rules="rules"
        >
          <el-form-item prop="visId" label="姓名 :">
            <el-select
              class="_inputWidth"
              placeholder="请选择姓名"
              v-model="queryParams.visId"
              filterable
            >
              <el-option
                :label="item.visitorName"
                :value="item.visitorId"
                v-for="(item, index) of personList"
                :key="index"
              />
            </el-select>
          </el-form-item>
          <el-form-item prop="mentalityStatus" label="危机等级 : ">
              <div class="typeBtnBox">
                  <div @click="clickBtn('0')" :class="['typeBtn', 'baccGreen',degreeType == 0 && 'SelbaccGreen' ]">正常  
                  </div>
                  <div @click="clickBtn('1')" :class="['typeBtn', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
                  </div>
                  <div @click="clickBtn('2')" :class="['typeBtn', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
                  </div>
                  <div @click="clickBtn('3')" :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
                  </div>
                  <div @click="clickBtn('4')" :class="['typeBtn', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
                  </div>
              </div>
          </el-form-item>
          <!-- <el-form-item prop="sex" label="性别 :">
            <el-select
              placeholder="请选择性别"
              v-model="queryParams.sex"
              class="_inputWidth"
              disabled
            >
              <el-option
                :label="item.dictLabel"
                :value="item.dictValue"
                v-for="(item, index) of sexList"
                :key="index"
              />
            </el-select>
          </el-form-item> -->
          <UniversalTitle :Title="'谈话内容'"></UniversalTitle>
          <el-form-item prop="place" label="谈话地点 :">
          <el-input
            v-model="queryParams.place"
            placeholder="请输入谈话地点"
            class="_inputWidth"
          />
          </el-form-item>
          <el-form-item prop="reason" label="谈话原因 :">
            <el-input
              v-model="queryParams.reason"
              placeholder="请输入谈话原因"
              class="_inputWidth"
            />
          </el-form-item>
          <el-form-item prop="communicateDate" label="谈话时间 :">
            <el-date-picker
              v-model="queryParams.communicateDate"
              type="datetime"
              placeholder="请选择谈话时间"
              align="right"
              class="_inputWidth"
              value-format="YYYY-MM-DD HH:mm:ss"
            >
            </el-date-picker>
          </el-form-item>
          <!-- <el-form-item prop="mentalityStatus" label="心理状况处理 : ">
            <el-radio-group
              v-model="queryParams.mentalityStatus"
              @change="changeStatus"
            >
              <el-radio-button label="0">正常</el-radio-button>
              <el-radio-button label="1">异常</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <div
            v-if="queryParams.mentalityStatus == '1'"
            style="margin-left: 20px"
          >
            <el-radio-group v-model="queryParams.mentalityWarn">
              <el-radio-button label="1">轻度</el-radio-button>
              <el-radio-button label="2">中度</el-radio-button>
              <el-radio-button label="3">重度</el-radio-button>
            </el-radio-group>
          </div> -->
          <el-form-item prop="privacyFlag" label="隐私设置 : " v-if="crisisData.heartToHeartTalkFlag == 1">
            <el-radio-group
              v-model="queryParams.privacyFlag"
              :disabled="isDisabled"
            >
              <el-radio-button label="1">隐私</el-radio-button>
              <el-radio-button label="0">公开</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item prop="communicateText" label="谈话内容 : ">
            <editor v-model="queryParams.communicateText" :min-height="192" />
          </el-form-item>
        </el-form>
        <div class="_display _Dis">
          <div class="_span">上传附件 :</div>
          <el-upload
            :action="action"
            :file-list="fileList"
            accept=".jpg,.jpeg,.png,.pdf,.excel,.doc,.docx"
            :before-upload="handleUploadFileBefore"
            class="avatar-uploader"
            :headers="headers"
            :on-error="handleUploadError"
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
          </el-upload>
        </div>
      </div>

      <div class="btnBox">
        <el-button @click="cancel('formVal')">取消</el-button>
        <el-button
          type="primary"
          @click="submitForm('formVal')"
          class="margin_f_20"
          >保存</el-button
        >
      </div>
    </div>
  </div>
</template>

<script>
import { validateInputRegular, validateSelectRegular } from "@/utils/reg.js";
import { getData } from "@/api/dictionaryTable";
import { getOrgTree } from "@/api/system/orgAnizational";
import { getStructure } from "@/api/system/structure";
import { getStorage, getTenantName, getToken } from "@/utils/auth";
import { getOrgVisitor } from "@/api/system/orgVisitor";
import { addCommunicate } from "@/api/system/psychologicalWork";

import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import { onMounted } from "vue";
export default {
  data() {
    let text = "<p>&nbsp; &nbsp;学生目前的个人情况自述:</p>";
    text += "<p><br /></p><p><br /></p><p><br /></p>";
    text += "<p>&nbsp; &nbsp;老师了解的情况: </p><p>";
    text += "&nbsp; &nbsp;(1) 是否校外住宿 :</p><p>";
    text += "&nbsp; &nbsp;(2) 宿舍关系是否融洽 :</p>";
    text +=
      "<p>&nbsp; &nbsp;<span>(3) 目前对个人达学位要求的条件是否了解 :</span>";
    text += "</p><p><span>&nbsp; &nbsp;<span>(4) 考研还是就业 :</span></span>";
    text +=
      "</p><p><span>&nbsp; &nbsp;<span>(5) 身边是否存在校园欺凌现象 :</span></span>";
    text += "</p><p><span><span>&nbsp; &nbsp;(6) 心理健康状况 :</span></span>";
    text +=
      "</p><p><span><span>&nbsp; &nbsp;(7) 心理危机预警情况 :</span></span>";
    text += "</p><p><span>&nbsp; &nbsp;老师解决的问题 :</span></p><p>";
    text += "<span><br /></span></p><p><span><br /></span></p>";
    text += "<p><span>&nbsp; &nbsp;补充说明:</span></p><p><span></span></p>";
    return {
      degreeType:'1',
      isShow: false,
      headers: {
        Authorization: "Bearer " + getToken(),
      },
      queryParams: {
        visId: "",
        // strId: "",
        // StrId: "",
        // sex: "",
        place: "",
        reason: "",
        communicateDate: "",
        mentalityStatus: "0",
        privacyFlag: 0,
        // communicateText: text,
        communicateText: "",
        mentalityWarn: "",
        tenantName: getTenantName(),
        orgId: getStorage("orgId"),
        uploadFile: [],
      },
      treeList: [],
      sexList: "",
      action: import.meta.env.VITE_APP_BASE_API + "/file/upload",
      fileList: [],
      isDisabled: false,
      personList: [],
      rules: {
        visId: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "change",
            regName: "姓名",
          },
        ],
        // StrId: [
        //   {
        //     required: true,
        //     validator: validateSelectRegular,
        //     trigger: "change",
        //     regName: "组织",
        //   },
        // ],
        place: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "change",
            regName: "谈话地点",
          },
        ],
        communicateDate: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "change",
            regName: "谈话时间",
          },
        ],
        reason: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "谈话原因",
          },
        ],
        communicateText: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "谈话内容",
          },
        ],
        mentalityStatus: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "谈话内容",
          },
        ],
      },
      crisisData:''
    };
  },

  components: {
    UniversalTitle,
  },
  props: ["addTalk"],
  methods: {
    // 添加/编辑框
    submitForm(formName) {
      this.queryParams.mentalityStatus = this.degreeType
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.queryParams.personnelType = "0";
          this.queryParams.tenantName = getTenantName();
          // this.queryParams.strId = this.queryParams.StrId.join(",");
          let talkContent = this.queryParams.communicateText
            .replace(/<[^>]*>/g, "") //去标签
            .replace(/&nbsp;/gi, "") //去nbsp
            .replace(/\s+/g, ""); //去空格
          if (talkContent == "") {
            this.$message({
              message: "请输入谈话内容",
              type: "error",
            });
            return false;
          }
          let arr = [];
          let uploadName = [];
          this.fileList.forEach((item) => {
            arr.push(item.url);
            uploadName.push(item.fileName);
          });
          this.queryParams.uploadFile = arr.join(",");
          this.queryParams.orgId = getStorage("orgId");
          this.queryParams.uploadName = uploadName.join(",");
          this.queryParams.privacyStatus = '1'
          addCommunicate(this.queryParams).then((res) => {
            this.beforeClose();
            this.$message.success('操作成功')
          });
        }
      });
    },
    changeStatus(e) {
      if (e == "1") {
        this.queryParams.privacyFlag = "1";
        this.isDisabled = true;
        // 禁止隐私 显示状态
      } else {
        this.queryParams.mentalityWarn = "";
        this.isDisabled = false;
      }
    },
    handleUploadError(res, file) {},
    handleUploadSuccess(res, file) {
      console.log(res);
      let data = {
        url: res.data.url,
        uid: file.uid,
        fileName: file.name,
      };
      if (res.code == 200) {
        this.fileList.push(data);
      }
    },
    handleRemove(res, file) {
      this.fileList.forEach((item, index) => {
        if (item.uid == res.uid) {
          this.fileList.splice(index, 1);
        }
      });
    },
    //文件上传前
    handleUploadFileBefore(file) {
      const is10M = file.size / 1024 / 1024 < 10;
      if (!is10M) {
        this.$message.error("上传附件大小不能超过 10MB!");
      }
    },
    beforeClose() {
      this.$router.go(-1);
    },
    cancel() {
      this.beforeClose();
    },
    getTree() {
      let data = {};
      data.orgId = getStorage("orgId");
      if ("02" === getStorage("userType")) {
        data.userId = getStorage("userId");
        data.roleId = getStorage("roleId");
      }
      getStructure(data).then((res) => {
        this.treeList = res.data;
      });
      //性别
      getData("sys_user_sex").then((res) => {
        this.sexList = res.data;
      });
    },
    // changeName(e) {
    //   this.queryParams.sex = "";
    //   this.visitorList.forEach((item) => {
    //     if (item.visitorId == e) {
    //       this.queryParams.sex = item.sex;
    //     }
    //   });
    // },
    // changeStr(e) {
    //   let id = e.join(",");
    //   this.queryParams.visId = "";
    //   this.queryParams.sex = "";
    //   this.getPerson(id);
    // },
    getPerson(strId) {
      let visData = {
        // strId: strId,
        pageNum: 1,
        pageSize: 100000,
        userId: getStorage("userId"),
        orgId: getStorage("orgId"),
        roleId: getStorage("roleId"),
      };
      getOrgVisitor(visData).then((res) => {
        this.visitorList = res.rows;
        let arr = [];
        // res.rows.forEach((item) => {
        //   let data = {};

        //   data.value = item.visitorId;
        //   data.label = item.visitorName;

        //   arr.push(data);
        // });
        this.personList = res.rows;
      });
    },

    settreeData(data) {
      data.forEach((item) => {
        if (item.unavailable == 1) {
          item.isDisabled = true;
        }
        if (item.children && item.children.length > 0) {
          this.settreeData(item.children);
        }
      });
    },
    clickBtn(type){
      this.degreeType = type
    },
  },

  watch: {
    treeList: {
      handler: function (val) {
        if (val) {
          this.settreeData(val);
        }
      },
      deep: true,
    },
  },

  mounted() {
    this.getTree();
    getOrgTree(localStorage.getItem("orgId")).then((res) => {
      this.orgTree = res.data;
    });
    this.getPerson()
    this.crisisData = JSON.parse(getStorage('crisisSeting'))
  },
};
</script>
<style scoped>
._display {
  display: flex;
  font-size: 14px;
  font-weight: 700;
  color: #606266;
}

._display > span {
  margin: 0 10px 0 28px;
}

._Dis {
  margin: 60px 10px 0 14px;
}

._span {
  margin: 0 18px 0 20px;
}

.queryForm {
  /* display: flex; */

  flex-wrap: wrap;
}

._bodyContent {
  padding: 30px;
}
.typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
}
.typeBtn{
    padding: 0 21px;
    border-radius: 5px;
    color: #fff;
    font-size: 14px;
    margin: 0 6px;
	  cursor: pointer;
}
.baccGreen{
    background-color: #B9FFD8;
    border: 1px solid #13CE66;
	  color: #13CE66;
}
.SelbaccGreen{
    background-color: #13CE66;
    border: 1px solid #13CE66;
	  color: #fff;
}
.baccyellow{
    background-color: #FFEFC8;
    border: 1px solid #FFC230;
	  color: #FFC230;
}
.Selbaccyellow{
    background-color: #FFC230;
    border: 1px solid #FFC230;
	  color: #FFF;
}
.baccOrgin{
    background-color: #FFCD9E;
    border: 1px solid #EE913A;
	  color: #EE913A;
}
.SelbaccOrgin{
    background-color: #EE913A;
    border: 1px solid #EE913A;
	  color: #FFF;
}
.baccRed{
    background-color: #FFBDBE;
    border: 1px solid #FB4D4F;
	  color: #FB4D4F;
}
.SelbaccRed{
    background-color: #FB4D4F;
    border: 1px solid #FB4D4F;
	  color: #FFF;
}
.normal{
    background-color: #CCE4FF;
    border: 1px solid #3794FE;
    color:#3794FE

}
.Selnormal{
    background-color: #3794FE;  
    border: 1px solid #3794FE;
    color:#fff
}
</style>
