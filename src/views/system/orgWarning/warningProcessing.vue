<template>
  <div class="app-container" style="padding-top: 90px">
    <div v-if="type == 0">
      <el-steps
        :space="800"
        :active="active"
        finish-status="success"
        align-center
      >
        <el-step title="未处理"></el-step>
        <el-step title="干预中"></el-step>
        <el-step title="已解除"></el-step>
      </el-steps>
      <div v-if="active == 1">
        <div class="_report">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['system:report:individualReport']"
            link
            @click="lookReport"
          >
            查看人员报告
          </el-button>
        </div>
        <div class="title_btn">
          <div>当前人员还未进行预警干预处理</div>
          <el-button
            style="margin-top: 30px"
            type="primary"
            plain
            @click="warningRecord('1')"
            >预警处理
          </el-button>
        </div>
      </div>
      <div v-if="active == 2 || active == 3">
        <div class="RecordTitle" v-if="active == 3">当前人员已解除预警</div>
        <UniversalTitle :Title="'干预记录'"></UniversalTitle>
        <div
          style="margin: 20px 20px; display: flex; justify-content: flex-end"
          v-if="active == 2"
        >
          <el-button type="primary" plain @click="warningRecord('1')"
            >新增干预记录</el-button
          >
        </div>
        <div class="_timeline">
          <el-timeline>
            <el-timeline-item
              v-for="(activity, index) of InterveneList"
              :key="index"
              :timestamp="activity.interveneDate"
            >
              <div>
                <el-form class="_everyForm" label-position="left">
                  <el-form-item label="姓名 :">
                    {{ activity.visitorName }}
                  </el-form-item>
                  <el-form-item label="干预人 :">
                    {{ activity.userName }}
                  </el-form-item>
                  <el-form-item label="干预方式 :">
                    <div v-if="activity.interveneWay == 0">团体干预</div>
                    <div v-else>个体干预</div>
                  </el-form-item>
                  <el-form-item label="预警情况 :">
                    <div v-if="activity.interveneType == 1">干预中</div>
                    <div v-else>已解除</div>
                  </el-form-item>
                </el-form>
              </div>
              <div>
                附件 :
                <div
                  v-if="activity.enclosureName.length > 0"
                  style="
                    display: flex;
                    flex-direction: column;
                    align-items: self-start;
                  "
                >
                  <el-button
                    size="small"
                    type="primary"
                    style="margin: 0"
                    v-for="(item, index) of activity.enclosureName"
                    :key="index"
                    link
                    @click="downLoad(activity.enclosure[index])"
                    >{{ item }}</el-button
                  >
                </div>
                <span v-else>暂无</span>
              </div>
              <div style="margin-top: 20px">
                干预记录 :{{ activity.interveneContent }}
              </div>
              <div style="margin-top: 20px">
                总结/原因 :{{ activity.remark }}
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
      <warningRecord
        :showWarning="showWarning"
        ref="addUser"
        :type="isOne"
        :taskObj="taskObj"
        :warnType="warnType"
      ></warningRecord>
    </div>
    <div v-else>
      <UniversalTitle :Title="'干预记录'"></UniversalTitle>
      <div class="_timeline">
        <el-timeline>
          <el-timeline-item
            v-for="(activity, index) of InterveneList"
            :key="index"
            :timestamp="activity.interveneDate"
          >
            <div>
              <el-form class="_everyForm" label-position="left">
                <el-form-item label="姓名 :">
                  {{ activity.visitorName }}
                </el-form-item>
                <el-form-item label="干预方式 :">
                  <div v-if="activity.interveneWay == 0">团体干预</div>
                  <div v-else>个体干预</div>
                </el-form-item>
                <el-form-item label="预警情况 :">
                  <div v-if="activity.interveneType == 1">干预中</div>
                  <div v-else>已解除</div>
                </el-form-item>
              </el-form>
            </div>
            <div>
              附件 :
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  align-items: self-start;
                "
              >
                <el-button
                  size="small"
                  type="primary"
                  style="margin: 0"
                  v-for="(item, index) of activity.enclosureName"
                  :key="index"
                  link
                  @click="downLoad(item, index)"
                  >{{ item }}</el-button
                >
              </div>
            </div>
            <div style="margin-top: 20px">
              干预记录 :{{ activity.interveneContent }}
            </div>
            <div style="margin-top: 20px">总结/原因 :{{ activity.remark }}</div>
          </el-timeline-item>
        </el-timeline>
      </div>
    </div>
    <div style="display: flex; justify-content: center; margin-top: 100px">
      <el-button @click="close()">返回</el-button>
    </div>
  </div>
</template>

<script>
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import warningRecord from "./components/warningRecord";
import {
  setStorage,
  getStorage,
  getMenuStatus,
  removeStorage,
} from "@/utils/auth";
import { getInterveneList } from "@/api/system/orgWarning";
import { getContactName } from "@/api/system/orgTesttask";
import { getTenantName } from "@/utils/auth";
export default {
  data() {
    return {
      activities: "",
      showWarning: false,
      active: 1,
      isOne: "", //单个处理
      type: "", //预警处理 /查看
      taskType: "", //团体还是个体
      taskObj: {},
      InterveneList: "",
      warnType: "",
      status: "",
      contactNameList: "",
    };
  },
  components: {
    warningRecord,
    UniversalTitle,
  },

  methods: {
    downLoad(item) {
      window.open(item, "_self");
    },
    close() {
      let status = this.status;
      if (status) {
        setStorage("menuStatus", status);
      } else {
        setStorage("menuStatus", "1");
      }
      //   this.$router.push({
      //     path: "/testTask/orgWarning",
      //     query: {
      //       status: status,
      //     },
      //   });
      this.$router.go(-1);
    },
    warningRecord(type) {
      this.showWarning = true;
      this.isOne = type;
    },
    lookReport() {
      let query=this.$route.query
      this.$router.push({
        path: "individualReport",
        query: {
           status: query.status,
          visitorId: query.visId,
          scaleId: query.scaleId,
          id: query.id,
        },
      });
    },
    getList() {
      let data = {
        taskId: this.taskObj.taskId,
        visId: this.taskObj.visId,
        tenantName: getTenantName(),
      };
      getInterveneList(data).then((res) => {
        this.InterveneList = res.rows;
        this.InterveneList.forEach((item) => {
          if (item.enclosureName) {
            item.enclosureName = item.enclosureName.split(",");
            item.enclosure = item.enclosure.split(",");
          }
          this.contactNameList.forEach((p) => {
            if (item.userId == p.userId) {
              item.userName = p.nickName;
            }
          });
        });
        console.log(this.InterveneList, "??");
        if (this.InterveneList.length > 0) {
          this.active = parseInt(this.InterveneList[0].interveneType) + 1;
        } else {
          this.active = 1;
        }
      });
    },
  },

  mounted() {
    this.status = this.$route.query.status;
    this.taskType = this.$route.query.taskType;
    this.type = this.$route.query.type;
    this.warnType = this.$route.query.warnType;
    this.taskObj.visId = this.$route.query.visId;
    this.taskObj.taskId = this.$route.query.taskId;
    this.getList();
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
.RecordTitle {
  margin: 20px 0;
  font-size: 20px;
  font-weight: bold;
}

._everyForm {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.title_btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 100px;
}

._report {
  width: 1300px;
  text-align: right;
  margin: 0 auto;
  margin-top: 35px;
}

._timeline {
  height: 500px;
  overflow-y: auto;
  padding: 10px;
}

._bodyContent {
  padding: 30px;
}
</style>
