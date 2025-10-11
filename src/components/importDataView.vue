<template>
  <el-dialog class="custom-dialog-modal" v-model="isShow" :title="importData.title" width="30%" @open="open"
             @close="beforeClose">

    <div v-if="importData.showEnd">
      <el-progress :percentage="100" status="success"></el-progress>
      <span>数据导出成功</span>
    </div>
    <div v-else>
      <span v-if="!showBtn">{{importData.content}}</span>
      <div v-else>
        <el-progress :percentage="progress"></el-progress>
        <span v-if="importData.title == '导出报告'">正在导出数据，剩余时间{{remainingTime}}，请您稍后....</span>
        <span v-else>正在导出数据，请您稍后....</span>
      </div>
    </div>
    <template #footer class="dialog-footer">
      <div v-if="importData.showEnd">
        <el-button type="primary" @click="closeDialog">
          关闭
        </el-button>
      </div>
      <div v-else>
        <div v-if="!showBtn">
          <el-button @click="beforeClose">取消</el-button>


          <el-button type="primary" @click="submit">
            确定
          </el-button>
        </div>
        <div v-else>
          <el-button type="primary" @click="backstageImport">
            后台导出
          </el-button>
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script>
import {
  getStorage,
  setStorage
} from "@/utils/auth"
export default {
  data() {
    return {
      isShow: false,
      showBtn: false,
      progress: 0, // 进度值(0-100)
      totalSeconds: 0, // 总时长(秒)
      remainingSeconds: 0, // 剩余秒数
      timer: null, // 定时器
      // 0导出报告1导出列表2导出原始数据3导出选项统计
      importType: "",
      isBackImport: false, //是否点击的后台导入
    }
  },
  props: ["importData", "showDialog", ],
  computed: {
    // 格式化剩余时间显示
    remainingTime() {
      const minutes = Math.floor(this.remainingSeconds / 60);
      const seconds = this.remainingSeconds % 60;
      return `剩余时间: ${minutes}分${seconds}秒`;
    }
  },
  beforeDestroy() {
    // 组件销毁时清除定时器
    if (this.timer) {
      clearInterval(this.timer);
    }
  },
  methods: {
    startProgress() {
      const startTime = Date.now();
      const totalMs = this.totalSeconds * 1000; // 转换为毫秒

      // 每100毫秒更新一次进度(更平滑)
      this.timer = setInterval(() => {
        const elapsedMs = Date.now() - startTime;
        const progress = (elapsedMs / totalMs) * 100;

        // 更新进度(不超过100%)
        this.progress = Math.min(Math.round(progress * 100) / 100, 100);

        // 更新剩余时间
        this.remainingSeconds = Math.max(
            Math.round((totalMs - elapsedMs) / 1000),
            0
        );

        // 进度完成时清除定时器
        if (this.progress >= 100) {
          this.finishProgress()
        }
      }, 100);
    },
    // 清除定时器的工具方法
    clearTimer() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
    // 提前结束进度(关键方法)
    finishProgress() {
      this.clearTimer(); // 必须先清除定时器
      this.progress = 100; // 设置进度为100%
      this.remainingSeconds = 0; // 剩余时间清零
    },
    submit() {
      if (this.importData.title == '导出报告'){
        if (this.importType && this.importType == this.importData.importType) {
          console.log("重复");
          this.$alert("正在执行导出任务").then(() => {
            this.beforeClose()
          });
          return false
        } else {
          this.showBtn = true
          this.importType = this.importData.importType
          console.log("不重复");
        }
        if(this.importData.reportTime){
          this.totalSeconds = this.importData.reportTime
        }else {
          this.totalSeconds = 0
        }
        this.remainingSeconds = this.importData.reportTime
        this.startProgress()
        console.log(this.importData);
        this.download(
            this.importData.url, {
              ...this.importData.data
            }, this.importData.fileName
        ).then(res => {
          this.finishProgress()
          this.$message.success('导出完成!');
          setTimeout(res => {
            setStorage("reportDetailTaskId", this.importData.data.taskId)
            if (this.isBackImport) {
              if (this.importData.importType == '0') {
                setStorage("showReportIcon", true)
                this.$emit('showReportIconFun', true)
              } else if (this.importData.importType == '1') {
                setStorage("showListIcon", true)
                this.$emit('showListIconFun', true)
              }else if(this.importData.importType == '2'){
                setStorage("showOriginalIcon", true)
                this.$emit('showOriginalIconFun', true)
              }else if(this.importData.importType == '3'){
                setStorage("showOptionIcon", true)
                this.$emit('showOptionIconFun', true)
              }

            }
          }, 1000)
          setTimeout(res => {
            this.beforeClose()
            this.importType = ""
          }, 1500)
        })
      }else {

        if (this.importType && this.importType == this.importData.importType) {
          console.log("重复");
          this.$alert("正在执行导出任务").then(() => {
            this.beforeClose()
          });
          return false
        } else {
          this.showBtn = true
          this.importType = this.importData.importType
          console.log("不重复");
        }
        this.progress = 20;
        console.log(this.importData);

        setTimeout(() => {
          this.progress = 60;
          this.download(
              this.importData.url, {
                ...this.importData.data
              }, this.importData.fileName
          ).then(res => {
            this.progress = 100;
            this.$message.success('导出完成!');
            setTimeout(res => {
              setStorage("reportDetailTaskId", this.importData.data.taskId)
              if (this.isBackImport) {
                if (this.importData.importType == '0') {
                  setStorage("showReportIcon", true)
                  this.$emit('showReportIconFun', true)
                } else if (this.importData.importType == '1') {
                  setStorage("showListIcon", true)
                  this.$emit('showListIconFun', true)
                }else if(this.importData.importType == '2'){
                  setStorage("showOriginalIcon", true)
                  this.$emit('showOriginalIconFun', true)
                }else if(this.importData.importType == '3'){
                  setStorage("showOptionIcon", true)
                  this.$emit('showOptionIconFun', true)
                }

              }
            }, 1000)
            setTimeout(res => {
              this.beforeClose()
              this.importType = ""
            }, 1500)
          })
        }, 1000)
      }


    },
    closeDialog() {
      this.beforeClose()
      if (this.importData.importType == '0') {
        setStorage("showReportIcon", false)
        this.$emit('showReportIconFun', false)
      } else if (this.importData.importType == '1') {
        setStorage("showListIcon", false)
        this.$emit('showListIconFun', false)
      } else if (this.importData.importType == '2') {
        setStorage("showOriginalIcon", false)
        this.$emit('showOriginalIconFun', false)
      } else if (this.importData.importType == '3') {
        setStorage("showOptionIcon", false)
        this.$emit('showOptionIconFun', false)
      }

      this.isBackImport = false
    },
    backstageImport() {
      this.beforeClose()
      this.isBackImport = true
    },
    beforeClose() {

      this.$parent.showDialog = false
    },
    open() {
      this.showBtn = false
    }
  },
  watch: {
    showDialog(val) {

      this.isShow = val
    },
  }
}
</script>

<style>
</style>