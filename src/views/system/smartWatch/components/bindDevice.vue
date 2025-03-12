<template>
  <div class="app-container">
    <backTop backTitle="批量绑定设备"></backTop>
    <div style="padding-top: 55px">
      <el-steps :space="800" :active="active" align-center>
        <el-step title="下载模板"></el-step>
        <el-step title="导入数据"></el-step>
        <el-step title="完成"></el-step>
      </el-steps>
      <div v-if="active == 1" class="stepView">
        <div class="textView">
          <div>
            1、请先下载导入模板，根据模板中的参数进行导入。请勿擅自修改导入模板。
          </div>
          <div>
            2、导入时请确保分配设备与人员精准匹配；避免绑定错误导致数据不准确等问题。
          </div>
        </div>
      </div>

      <div
        v-if="active == 3"
        class="stepView"
        style="padding-top: 50px; overflow-y: auto"
      >
        <div class="active3Style" v-if="tableData.length > 0">
          <div>
            已成功导入{{ successNum }}条数据；有{{ errorNum }}条数据导入失败！
          </div>
          <el-button type="primary" @click="userDetail()"
            >下载错误数据
          </el-button>
        </div>
        <el-table
          :data="tableData"
          border
          stripe
          ref="TABLE"
          v-if="tableData.length > 0"
        >
          <!-- <el-table-column type="selection" width="55" reserve-selection /> -->
          <el-table-column
            label="序号"
            type="index"
            prop="num"
            :index="indexMethod"
            show-overflow-tooltip
            width="100"
          />
          <el-table-column
            prop="errorReason"
            label="错误原因"
            show-overflow-tooltip
          />
          <el-table-column
            prop="nickName"
            label="人员姓名"
            show-overflow-tooltip
          />
          <el-table-column
            prop="userName"
            label="登录账号"
            show-overflow-tooltip
          />
          <el-table-column prop="imei" label="设备IMEI" show-overflow-tooltip />
          <el-table-column
            prop="contactPerson"
            label="紧急联系人"
            show-overflow-tooltip
          />
          <el-table-column
            prop="contactPhone"
            label="联系人电话"
            show-overflow-tooltip
          />
        </el-table>
        <div v-if="tableData.length == 0" class="nodataStyle">
          <!-- <img src="../../../../assets/images/result-icon.png" alt="" />
          <div style="margin-top: 20px">已成功导入{{ Num }}条数据</div> -->
          <img
            v-if="correct == 1"
            src="../../../../assets/images/result-icon.png"
            alt=""
          />
          <img
            v-if="correct == 2"
            src="../../../../assets/images/error-icon.png"
            alt=""
          />
          <div style="margin-top: 20px">
            {{ msg }}
          </div>
        </div>
        <!-- 到了第三步存取错误数据 存取步骤 active的值 如果点了第三步的按钮 那么删除 -->
      </div>

      <!-- 按钮 -->
      <div class="btnBox" v-if="active == 1">
        <el-button type="primary" @click="downLoadFun">下载模板</el-button>
        <el-button type="primary" @click="next" class="margin_f_100"
          >下一步</el-button
        >
      </div>
      <div
        class="stepView"
        style="text-align: center; padding-top: 300px"
        v-if="active == 2"
      >
        <el-upload
          v-if="!showProgress"
          ref="uploadRef"
          class="upload-demo"
          v-model:file-list="fileList"
          :headers="uploadData.headers"
          :action="uploadData.url"
          :disabled="uploadData.isUploading"
          :on-progress="handleFileUploadProgress"
          :on-success="handleFileSuccess"
          :on-change="handleChange"
          :auto-upload="false"
          :limit="1"
          accept=".xlsx"
        >
          <el-button
            style="margin-top: 30px"
            v-if="fileList.length == 0"
            type="primary"
            >上传导入数据</el-button
          >
        </el-upload>
        <el-button
          style="margin-top: 30px"
          v-if="fileList.length > 0 && !showProgress"
          type="primary"
          @click="handleSubmit"
          >导入数据</el-button
        >

        <div v-if="showProgress">
          <!-- <div>{{ fileName }}</div> -->
          <el-progress :percentage="progress"></el-progress>
          <div style="margin: 30px 0">正在为您导入请您稍等片刻~</div>
          <el-button style="width: 150px" type="primary" @click="backTop('1')"
            >后台导入</el-button
          >
        </div>
      </div>
      <div class="btnBox" v-if="active == 3">
        <!-- <el-button type="primary" @click="backTop">导入完成</el-button> -->
        <el-button
          v-if="tableData.length == 0"
          type="primary"
          @click="delTissueError('1')"
          >导入完成</el-button
        >
        <el-button
          v-if="tableData.length > 0"
          type="primary"
          @click="delTissueError('2')"
          class="margin_f_100"
          >重新导入</el-button
        >
      </div>
    </div>
  </div>
</template>

<script>
import {
  getToken,
  getTenantName,
  getStorage,
  setStorage,
  removeStorage,
} from "@/utils/auth";
import { batchBinding, batchBindingError } from "@/api/system/smartWatch";
import {
  getImportErrorData,
  deleteImportErrorData,
  getImportProcess,
} from "@/api/system/structure";
import { getData } from "@/api/dictionaryTable";
import { get } from "@vueuse/core";
import { set } from "nprogress";
export default {
  data() {
    return {
      fileList: [],
      active: 1,
      progress: 0,
      fileName: "",
      correct: "",
      showProgress: false,
      uploadData: {
        // 是否显示弹出层（用户导入）
        open: false,
        // 弹出层标题（用户导入）
        title: "",
        // 是否禁用上传
        isUploading: false,
        // 是否更新已经存在的用户数据
        updateSupport: 0,
        headers: {
          Authorization: "Bearer " + getToken(),
          Tenantname: getTenantName(),
        },
        // 上传的地址
        url: "",
      },
      processNum: "",
      downLoadUrl: "system/orgVisitor/importTemplate", //模板下载地址
      tableData: [],
      msg: "",
      sexList: [],
      total: "",
      successNum: "",
      Num: "",
      errorNum: "",
      specification: "",
      nationList: "",
      healthList: "",
    };
  },
  mounted() {
    this.processNum = new Date().getTime();
    this.uploadData.url =
      import.meta.env.VITE_APP_BASE_API +
      "/hardware/hardwareSmartWatch/importData";
    // this.getErrorData()
    this.specification = getStorage("specification");
    //性别
    getData("sys_user_sex").then((res) => {
      this.sexList = res.data;
    });
    //民族
    getData("org_nation").then((res) => {
      this.nationList = res.data;
    });
    //健康状态
    getData("sys_health").then((res) => {
      this.healthList = res.data;
    });
    if (getStorage("visValue")) {
      this.active = 3;
      this.Num = getStorage("Num");
      this.successNum = getStorage("successNum");
      this.errorNum = getStorage("errorNum");
      this.total = getStorage("total");
      this.correct = getStorage("correct");
      if (getStorage("visMsg")) {
        this.msg = getStorage("visMsg");
      }
      if (getStorage("tableData")) {
        this.tableData = JSON.parse(getStorage("tableData"));
      }
    }
  },
  methods: {
    handleChange(file, fileList) {
      this.fileList = fileList;
    },
    indexMethod(index) {
      return (1 - 1) * 1 + index + 1;
    },
    /**文件上传中处理 */
    handleFileUploadProgress(event, file, fileList) {
      this.fileName = file.name;
      this.showProgress = true;
    },
    // 导出错误数据
    userDetail() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      this.download(
        "/hardware/hardwareSmartWatch/exportDataError",
        this.tableData,
        `${"错误数据"} ${str}.xlsx`,
        "1"
      ).then((res) => {
        console.log(res, "res");
      });
    },
    handleSubmit() {
      this.$refs.uploadRef.submit();
      this.showProgress = true;
      setTimeout(() => {
        this.progress = 50;
        setTimeout((res) => {
          this.progress = 100;
          this.$message({
            message: `设备数据导入完成`,
            type: "success",
          });
          setTimeout(() => {
            this.active = 3;
          }, 500);
        }, 3000);
      }, 1000);
    },
    /** 文件上传成功处理 */
    handleFileSuccess(response, file, fileList) {
      console.log(response, "response");
      if (response.code == 200) {
        this.Num = response.data;
        this.correct = "1";
        setStorage("Num", this.Num);
      } else {
        this.correct = "2";
      }
      this.msg = response.msg;
      setStorage("visMsg", this.msg);
      setStorage("correct", this.correct);
      //   this.$message({
      //     message: response.msg,
      //     type: "success",
      //   });
      if (response.data) {
        let data = response.data.importDataErrorDataVoList;

        //   setStorage("visMsg", this.msg);
        this.successNum = response.data.successNum;
        this.total = response.data.total;
        this.errorNum = this.total - this.successNum;
        setStorage("successNum", this.successNum);
        setStorage("errorNum", this.errorNum);
        setStorage("total", this.total);
        if (data) {
          data.forEach((item) => {
            this.tableData.push(item);
          });
          setStorage("tableData", JSON.stringify(this.tableData));
          setTimeout((res) => {
            // this.active = 3;
            //   setStorage("visImportData", JSON.stringify(this.tableData));
            // 保存接口返回的错误数据+active
          }, 1000);
        } else {
          setTimeout((res) => {
            this.active = 3;
            //   setStorage("visActive", 3);
            // this.getErrorData();
          }, 5000);
        }
      }
    },
    next() {
      this.active = 2;
    },
    downLoadFun() {
      //   window.open(
      //     "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E5%AF%BC%E5%85%A5%E7%BB%84%E7%BB%87%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%88.xlsx",
      //     "_self"
      //     );
      window.open(
        "https://dtxl.oss-cn-qingdao.aliyuncs.com/2025/01/08/绑定设备文件模版_20250108095550A066.xlsx",
        "_self"
      );
    },

    delTissueError(type) {
      removeStorage("visActive");
      removeStorage("visValue");
      removeStorage("successNum");
      removeStorage("errorNum");
      removeStorage("total");
      removeStorage("tableData");
      removeStorage("Num");
      removeStorage("visMsg");
      removeStorage("correct");
      deleteImportErrorData().then((res) => {
        if (type == "1") {
          this.$router.go(-1);
        } else {
          this.active = 1;
          window.location.reload();
        }
      });
    },
    backTop(index) {
      if (index != "1") {
        removeStorage("visActive");
      }
      setStorage("visValue", 1);
      // 删除存储数据和active
      this.$router.go(-1);
    },
  },
};
</script>

<style scoped lang="scss">
:deep(.el-step__icon) {
  width: 40px;
  height: 40px;
  font-size: 20px;
}

:deep(.el-step__title) {
  font-weight: 100 !important;
}

:deep(.el-step__line) {
  left: 60% !important;
  right: -40% !important;
  top: 20px !important;
}
.app-container {
  padding: 0;
}
.active3Style {
  padding-right: 10px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  color: #333;
}
.nodataStyle {
  text-align: center;
  margin: 20px 0;
}
:deep(.el-scrollbar) {
  height: 500px;

  min-height: 100%;
}
.btnBox {
  height: 60px;
  line-height: 60px;
  /* padding: 0 10px; */
  box-shadow: -1.33px -5.33px 13.33px 0px rgba(0, 0, 0, 0.05);

  display: flex;
  align-items: center;
  color: #666;
  font-size: 15px;
  justify-content: center;
  position: absolute;
  width: 100%;
  left: 0%;
  bottom: 0;

  .margin_f_100 {
    margin-left: 100px;
  }
}

.stepView {
  width: 70%;
  height: 550px;
  margin: 0 auto;
  padding-top: 100px;

  .textView {
    color: #333;
    height: 100px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
}
</style>
