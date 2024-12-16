<template>
  <div class="app-container">
    <backTop backTitle="导入组织数据"></backTop>
    <div style="padding-top: 55px">
      <el-steps :space="800" :active="active" align-center>
        <el-step title="下载模板"></el-step>
        <el-step title="导入数据"></el-step>
        <el-step title="完成"></el-step>
      </el-steps>
      <div v-if="active == 1" class="stepView">
        <div class="textView">
          <div>
            1、系统支持多层级，多组织同时导入，导入时请提前梳理好您单位的组织结构。
          </div>
          <div>2、清晰定义组织架构中的层级关系，确保上下级关系正确无误。</div>
          <div>3、请根据下载模板中的具体说明提供准确的导入数据。</div>
        </div>
      </div>
      <div v-if="active == 2" class="stepView">
        <div class="textView" v-if="showProgress">
          <div>{{ fileName }}</div>
          <el-progress :percentage="progress"></el-progress>
          <div>正在为您导入请您稍等片刻~</div>
        </div>
      </div>
      <div
        v-if="active == 3"
        class="stepView"
        style="padding-top: 50px; overflow-y: auto"
      >
        <div class="active3Style" v-if="tableData.length > 0">
          <div>
            {{ msg }}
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
          <el-table-column type="selection" width="55" reserve-selection />
          <el-table-column
            label="序号"
            type="index"
            prop="num"
            :index="indexMethod"
            show-overflow-tooltip
            width="100"
          />
          <el-table-column
            prop="errorCause"
            label="错误原因"
            show-overflow-tooltip
          />
          <el-table-column
            prop="strName"
            label="组织名称"
            show-overflow-tooltip
          />
          <el-table-column
            prop="strType"
            label="组织类型"
            show-overflow-tooltip
          />
          <el-table-column
            prop="superiorOrg"
            label="上级组织"
            show-overflow-tooltip
          />
        </el-table>
        <div v-if="tableData.length == 0" class="nodataStyle">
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
      <div class="btnBox" v-if="active == 2">
        <!-- <el-button v-if="showProgress" type="primary" @click="backTop('1')">后台导入</el-button> -->
        <!--  -->
        <el-upload
          v-if="!showProgress"
          ref="uploadRef"
          :show-file-list="false"
          class="upload-demo"
          :headers="uploadData.headers"
          :action="uploadData.url"
          :disabled="uploadData.isUploading"
          :on-progress="handleFileUploadProgress"
          :on-success="handleFileSuccess"
          :limit="1"
        >
          <el-button type="primary">上传导入数据</el-button>
        </el-upload>
      </div>
      <div class="btnBox" v-if="active == 3">
        <!-- <el-button type="primary" @click="backTop">导入完成</el-button> -->
        <el-button
          v-if="tableData.length == 0 && correct == '1'"
          type="primary"
          @click="delTissueError('1')"
          >导入完成</el-button
        >
        <el-button
          v-if="tableData.length > 0 || correct == '2'"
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
import {
  getImportErrorData,
  deleteImportErrorData,
  getImportProcess,
} from "@/api/system/structure";
import { getData } from "@/api/dictionaryTable";
import { get } from "@vueuse/core";
export default {
  data() {
    return {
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
      timer: null,
      downLoadUrl: "system/orgVisitor/importTemplate", //模板下载地址
      tableData: [],
      msg: "",
      sexList: [],
      specification: "",
      nationList: "",
      healthList: "",
    };
  },
  mounted() {
    this.processNum = new Date().getTime();
    this.uploadData.url =
      import.meta.env.VITE_APP_BASE_API +
      "/system/structure/importData/" +
      getStorage("orgId") +
      "/" +
      this.processNum;
    this.getErrorData();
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

    // if (getStorage("visImportData")) {
    //   this.tableData = JSON.parse(getStorage("visImportData"));
    //   console.log(this.tableData, "tableData");
    // }
    // if (getStorage("visActive")) {
    //   this.active = getStorage("visActive");
    //   console.log(this.active, "active");
    // }

    if (getStorage("visMsg")) {
      this.msg = getStorage("visMsg");
    }
  },
  beforeDestroy() {
    // 在组件销毁前，清除定时器，避免内存泄漏
    if (this.timer) {
      clearInterval(this.timer);
    }
  },
  methods: {
    indexMethod(index) {
      return (1 - 1) * 1 + index + 1;
    },
    /**文件上传中处理 */
    handleFileUploadProgress(event, file, fileList) {
      this.fileName = file.name;
      this.showProgress = true;
      this.timer = setInterval(() => {
        getImportProcess(this.processNum).then((res) => {
          this.progress = res.data.percent.slice(0, -1);
          console.log(this.progress, "progress");
          if (this.progress == "100") {
            console.log("结束");
            clearInterval(this.timer);
            setTimeout(() => {
              this.showProgress = false;
            }, 1500);
            this.uploadData.isUploading = true;
            this.$message({
              message: `组织数据导入完成`,
              type: "success",
            });
          }
        });
      }, 500);
    },
    // 导出错误数据
    userDetail() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";

      let data = {};
      //   data.orgId = getStorage("orgId");
      //   data.tenantName = getTenantName();
      // data.id = row.id

      this.download(
        "/system/structure/importTissueError",
        {
          ...data,
        },
        `${"错误数据"} ${str}.xlsx`
      ).then((res) => {
        console.log(res, "res");
      });
    },
    /** 文件上传成功处理 */
    handleFileSuccess(response, file, fileList) {
      console.log(response, "response");
      if (response.code == 200) {
        this.correct = "1";
      } else {
        this.correct = "2";
        clearInterval(this.timer);
      }

      let data = response.data;
      this.msg = response.msg;
      setStorage("visMsg", this.msg);
      if (data) {
        data.forEach((item) => {
          if (item.createBy) {
            this.tableData.push(item);
          }
        });
        setTimeout((res) => {
          this.active = 3;
          //   setStorage("visImportData", JSON.stringify(this.tableData));

          // 保存接口返回的错误数据+active
        }, 5000);
      } else {
        setTimeout((res) => {
          this.active = 3;
          //   setStorage("visActive", 3);
          this.getErrorData();
        }, 5000);
      }
    },
    getErrorData() {
      getImportErrorData().then((res) => {
        res.data.forEach((item) => {
          let arry = [];

          if (item.errorCauseList.length > 0) {
            item.errorCauseList.forEach((item) => {
              arry.push(item.errorCause);
            });
          }
          item.errorCause = arry.join("");
        });
        this.tableData = res.data;
        if (this.tableData.length > 0) {
          this.active = 3;
        }
        // setStorage("visImportData", JSON.stringify(this.tableData));
      });
    },
    next() {
      this.active = 2;
    },
    downLoadFun() {
      window.open(
        "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E5%AF%BC%E5%85%A5%E7%BB%84%E7%BB%87%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%88.xlsx",
        "_self"
      );
    },

    delTissueError(type) {
      removeStorage("visImportData");
      removeStorage("visMsg");
      removeStorage("visActive");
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
        removeStorage("visImportData");
        removeStorage("visMsg");
        removeStorage("visActive");
      }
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
