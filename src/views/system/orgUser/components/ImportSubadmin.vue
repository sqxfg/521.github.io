<template>
    <div class="app-container">
      <importbackTop backTitle="导入子管理员" @backss="backfun"></importbackTop>

      <div style="padding-top: 55px">
        <el-steps :space="800" :active="active" align-center>
          <el-step title="下载模板"></el-step>
          <el-step title="导入数据"></el-step>
          <el-step title="完成"></el-step>
        </el-steps>
        <div v-if="active == 1" class="stepView">
          <div class="textView">
            <div>
              1、导入前请提前维护好您单位的组织架构和系统角色，按照维护数据进行导入
            </div>
            <div>2、批量导入管理员时，只允许导入单个角色数据的管理员，若该管理员需要赋予多个角色，请导入后在系统中设置</div>
            <div>3、下载模板后请根据模板中的提示，仔细核对导入数据</div>
            <div  style="color: red;    font-size: 20px;">
                         4、注意：导入文件大小不能超过1MB，否则无法导入
                        </div>
          </div>
        </div>
        <div v-if="active == 2" class="stepView">
          <div v-if="customFileList.length > 0" class="custom-file-list">
        <ul>
          <li v-for="(file, index) in customFileList" :key="index">
            {{ file.name }} ({{ file.size }} bytes)
            <el-button style="float: right;"  type="text"  size="mini" @click="removeFile(index)">删除</el-button>
          </li>
        </ul>
      </div>
          <div class="textView" v-if="showProgress">
            <div>{{ fileName }}</div>
            <el-progress :percentage="progress"></el-progress>
            <div>正在为您导入请您稍等片刻~</div>
          </div>
        </div>
        <div
          v-if="active == 3"
          class="stepView"
          style="padding-top: 50px; "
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
              prop="nickName"
              label="姓名"
              show-overflow-tooltip
            />
            <el-table-column
              prop="phone"
              label="手机号"
              show-overflow-tooltip
            />
            <el-table-column
              prop="username"
              label="登录账号"
              show-overflow-tooltip
            />
            <el-table-column
              prop="assignRole"
              label="分配角色"
              show-overflow-tooltip
            />
            <el-table-column
              prop="dataPermission"
              label="数据权限"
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
          <el-button v-if="showProgress" type="primary" @click="backTop('1')"
            >后台导入</el-button
          >
    
          <el-upload
          v-if="!showProgress"
          ref="uploadRef"
          :show-file-list="false"
          class="upload-demo"
          :headers="uploadData.headers"
          :action="uploadData.url"
          :disabled="uploadData.isUploading"
          :auto-upload="false"
          :on-change="handleFileChange"
        >
       
          <el-button slot="trigger"  type="primary">选取文件</el-button>
        </el-upload>
        <el-button
          v-if="!showProgress"
          style="margin-left: 5%;"
        
          type="success"
          :disabled="!customFileList || uploadData.isUploading"
          @click="submitUpload"
        >
          上传文档
        </el-button>
  
          <!-- <el-upload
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
          </el-upload> -->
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
    selectAdministratorErrorList,
    deleteImportErrorData,
    getImportProcess,
    importAdministrator
  } from "@/api/system/structure";
  import { getData } from "@/api/dictionaryTable";
  import { get } from "@vueuse/core";
  export default {
    data() {
      return {
        customFileList: [], // 自定义文件列表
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
    // else if(this.msg==-1){
    //       this.handleFileSuccess(0,1);
    //       this.active=3
    //      this.showProgress = false;
     
    //       clearInterval(this.timer);

    //     }
    mounted() {
      console.log(this.$route, "route");
      if(localStorage.getItem('adtaskId')){
      if(localStorage.getItem('processComplete')=='true'){
        this.uploadData.adtaskId = localStorage.getItem('adtaskId');
        this.setProgress()
      this.timer = setInterval(() => { 
        if (this.progress>=100) {
          this.handleFileSuccess()
          this.active=3
         this.showProgress = false;
     
          clearInterval(this.timer);

        }else{
          this.setProgress()
        }
     
        }, 1000);
      }else
      this.active=2 
      this.showProgress=true
   
        console.log(this.active, "active2");
    }
    this.getErrorData();
      this.processNum = new Date().getTime();
      this.uploadData.url =
        import.meta.env.VITE_APP_BASE_API +
        "/system/structure/importData/" +
        getStorage("orgId") +
        "/" +
        this.processNum;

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
      backfun(){
       if(this.active==2||this.active==3){
        this.delTissueError('1')
       }else{
        this.$router.go(-1);
       }
  
      }, 
      async submitUpload() {
     
    const isLt1024K = this.selectedFile.size / 1024 > 1024; // 限制文件大小不超过64KB
        console.log(this.selectedFile.size,isLt1024K)
        if (!this.selectedFile||this.selectedFile.length == 0) {
        this.$message.error('请先选择文件');
        return;
      }else if(isLt1024K){
         this.$message.error('导入文件超过限制1MB,请重新选择!');
        return;
      }
  
        try {
          
          // 创建 FormData 对象
          const formData = new FormData();
          formData.append('file', this.selectedFile);
          // 向后端索要任务ID
        importAdministrator(getStorage("orgId"),formData).then(res=>{
        this.uploadData.adtaskId = res.msg;
        localStorage.setItem('adtaskId', res.msg); // 存储任务ID到sessionStorage
        localStorage.setItem('adtaskIds', res.msg); // 存储任务ID到sessionStorage
        this.uploadData.isUploading = true;
        this.showProgress = true;
          this.progress = 0;
        this.timer = setInterval(() => { 
          if (this.progress>=100) {
            this.getErrorData();

           this.showProgress = false;
           this.active=3
          this.handleFileSuccess();
            clearInterval(this.timer);
            
          }else{
            this.setProgress()
          }
       
          }, 1000);
  
  
  
  
          }); // 替换为实际的请求任务ID的接口地址
  
  
       
  
        } catch (error) {
          this.$message.error('上传失败: ' + error.message);
        } finally {
          this.uploadData.isUploading = false;
        }
      },
      setProgress() {
        getImportProcess(this.uploadData.adtaskId).then(res=>{
            if(res.data&&res.code==200){
              this.correct=1
             this.progress = res.data.percent.slice(0, -1);
             this.msg = res.data.msg;
     
            }else{
              this.correct=2
              this.msg = res.data.msg; 
              localStorage.removeItem('adtaskId')
              this.showProgress = false;
              clearInterval(this.timer);
            this.uploadData.isUploading = false;
            this.$message.error('上传失败: ' + msg);
            return;
            }
          })
      },
      handleFileChange(file, fileList) {
      this.selectedFile = file.raw;
        this.updateCustomFileList(file);
      },
      handleFileSuccess(response,type) {
        let types=type==1?'当前系统繁忙，请稍后尝试导入人员数据~':'上传成功'
        if(type==1){
          this.delTissueError('2')
        }
        this.$message.success(types);
        console.log('Upload success:', response);
        this.customFileList = []; // 清空文件列表
      },
      handleFileError(error, file) {
        this.$message.error('上传失败: ' + error.message);
      },
      removeFile(index) {
        this.customFileList.splice(index, 1);
        this.selectedFile = []; // 清空选中的文件
      },
      updateCustomFileList(file) {
        const found = this.customFileList.some(f => f.name === file.name);
        if (!found) {
        this.customFileList=[{
          name: file.name,
          size: file.size
        }];
      }
      },
      indexMethod(index) {
        return (1 - 1) * 1 + index + 1;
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
          "/system/user/importAdministratorError",
          {
            ...data,
          },
          `${"错误数据"} ${str}.xlsx`
        ).then((res) => {
          console.log(res, "res");
        });
      },
      /** 文件上传成功处理 */
      // handleFileSuccess(response, file, fileList) {
      //   console.log(response, "response");
      //   if (response.code == 200) {
      //     this.correct = "1";
      //   } else {
      //     this.correct = "2";
      //     clearInterval(this.timer);
      //   }
  
      //   let data = response.data;
      //   this.msg = response.msg;
      //   setStorage("visMsg", this.msg);
      //   if (data) {
      //     data.forEach((item) => {
      //       if (item.createBy) {
      //         this.tableData.push(item);
      //       }
      //     });
      //     setTimeout((res) => {
      //       this.active = 3;
      //       //   setStorage("visImportData", JSON.stringify(this.tableData));
  
      //       // 保存接口返回的错误数据+active
      //     }, 5000);
      //   } else {
      //     setTimeout((res) => {
      //       this.active = 3;
      //       //   setStorage("visActive", 3);
      //       this.getErrorData();
      //     }, 5000);
      //   }
      // },
      getErrorData() {
 
        if (this.$route.path=='/orgAuthority/ImportSubadmin') {
        localStorage.removeItem('adtaskIds');
        localStorage.removeItem('adtaskId');
      }
        //子管理员1
        selectAdministratorErrorList('1').then((res) => {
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
          "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E5%AF%BC%E5%85%A5%E7%AE%A1%E7%90%86%E5%91%98%E6%A8%A1%E7%89%88.xlsx",
          "_self"
        );
      },
  
      delTissueError(type) {
        removeStorage("visImportData");
        removeStorage("visMsg");
        removeStorage("visActive");
        localStorage.removeItem('adtaskId')
        localStorage.removeItem('adtaskIds')
        deleteImportErrorData('1').then((res) => {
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
    width: 80%;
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
  .el-scrollbar__wrap{
    overflow: auto;
  
  }
  .el-table__body{
    padding-bottom: 2vh;
  }
  </style>
  