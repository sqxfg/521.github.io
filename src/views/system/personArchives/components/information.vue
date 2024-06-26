<template>
  <div class="_content_">
    <UniversalTitle :Title="'基本信息'"></UniversalTitle>

    <el-form label-width="120px" class="_form" v-if="temLabelList.length > 0">
      <div v-for="item of temLabelList">
        <el-form-item
          prop="userName"
          :label="item.label + '：'"
          v-if="item.value"
        >
          <div class="item_content overFloa">
            <el-tooltip :content="item.value">
              {{ item.value }}
            </el-tooltip>
          </div>
        </el-form-item>
      </div>
    </el-form>
    <el-form label-width="120px" class="_form">
      <div v-for="item of labelList">
        <el-form-item
          prop="userName"
          :label="item.label + '：'"
          v-if="item.value"
        >
          <div class="item_content">
            {{ item.value }}
          </div>
        </el-form-item>
      </div>
    </el-form>
    <UniversalTitle :Title="'心理状态跟踪记录'"></UniversalTitle>
    <div class="_text">
      折线图表默认展示近一个月内的所有心理记录数据，您可以根据时间进行筛选展示。
    </div>

    <div class="Echarts">
      <div class="Echart">
        <div class="headContent">
          <div class="groupBtns">
            <div>
              <el-button
                size="small"
                type="primary"
                link
                @click="changeTime_btn(item.value, '0')"
                v-for="item of btns"
                :key="item.value"
              >
                {{ item.name }}
              </el-button>

              <el-date-picker
                v-model="taskTime"
                type="daterange"
                range-separator="~"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                @change="changeTime_select('0')"
                class="_inputWidth"
              />
            </div>
          </div>
        </div>
        <v-chart class="chart" :option="taskTesterData"></v-chart>
      </div>
      <div class="Echart">
        <div class="headContent">
          <div class="groupBtns">
            <div>
              <el-button
                size="small"
                type="primary"
                link
                @click="changeTime_btn(item.value, '1')"
                v-for="item of btns"
                :key="item.value"
              >
                {{ item.name }}
              </el-button>

              <el-date-picker
                v-model="recordTime"
                type="daterange"
                range-separator="~"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                @change="changeTime_select('1')"
                class="_inputWidth"
              />
            </div>
          </div>
        </div>
        <v-chart class="chart" :option="recordData"></v-chart>
      </div>
      <div class="Echart">
        <div class="headContent">
          <div class="groupBtns">
            <div>
              <el-button
                size="small"
                type="primary"
                link
                @click="changeTime_btn(item.value, '2')"
                v-for="item of btns"
                :key="item.value"
              >
                {{ item.name }}
              </el-button>

              <el-date-picker
                v-model="workTime"
                type="daterange"
                range-separator="~"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                @change="changeTime_select('2')"
                class="_inputWidth"
              />
            </div>
          </div>
        </div>
        <v-chart class="chart" :option="workData"></v-chart>
      </div>
      <div class="Echart">
        <div class="headContent">
          <div class="groupBtns">
            <div>
              <el-button
                size="small"
                type="primary"
                link
                @click="changeTime_btn(item.value, '3')"
                v-for="item of btns"
                :key="item.value"
              >
                {{ item.name }}
              </el-button>

              <el-date-picker
                v-model="consultationTime"
                type="daterange"
                range-separator="~"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                @change="changeTime_select('3')"
                class="_inputWidth"
              />
            </div>
          </div>
        </div>

        <v-chart class="chart" :option="consultationData"></v-chart>
      </div>
    </div>
  </div>
</template>

<script>
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import { getOrgVisitor, getPersonneTypeList } from "@/api/system/orgVisitor";
import { getData } from "@/api/dictionaryTable";
import {
  getTemDetail,
  getTrackingList,
  getWorkList,
  getRecordList,
  getConsultationList,
} from "@/api/system/personArchives";
import { getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      typeNameList: [],
      typeValue: "0", //选择类型 测评活动 自主测评...
      typeList: [
        {
          name: "测评活动",
          value: "0",
        },
        {
          name: "自主测评",
          value: "1",
        },
        {
          name: "心理记录",
          value: "2",
        },
        {
          name: "心理工作",
          value: "3",
        },
        {
          name: "心理咨询",
          value: "4",
        },
      ],
      btns: [
        {
          name: "近一年记录",
          value: "2",
        },
        {
          name: "近6个月记录",
          value: "1",
        },
        {
          name: "近1个月记录",
          value: "0",
        },
        {
          name: "自定义时间 ：",
          value: "3",
        },
      ],
      labelList: [],
      content: "",
      temLabelList: [],
      workList: "",
      workData: {},
      workTime: "",
      taskTesterList: "",
      taskTesterData: {},
      taskTime: "",
      dateType: "0",
      recordList: "",
      recordData: {},
      recordTime: "",
      consultationList: "",
      consultationData: {},
      consultationTime: "",
    };
  },
  props: ["visId", "temId"],
  components: {
    UniversalTitle,
  },
  methods: {
    getTaskTesterData(dateType) {
      let data = {};
      data.orgId = getStorage("orgId");
      data.visId = this.visId;
      let Type = "";
      if (typeof dateType == "string") {
        Type = dateType;
        data.dateType = Type;
      } else {
        Type = dateType;
      }
      getTrackingList(this.addDateRange(data, Type)).then((res) => {
        this.taskTesterList = res.taskTesterList;
        if (this.taskTesterList) {
          this.taskTesterData = this.getOptions(
            this.taskTesterList,
            "测评活动",
            "#517bc8"
          );
        }
      });
    },
    getTaskConsultationData(dateType) {
      let data = {};
      data.orgId = getStorage("orgId");
      data.visId = this.visId;
      let Type = "";
      if (typeof dateType == "string") {
        Type = dateType;
        data.dateType = Type;
      } else {
        Type = dateType;
      }

      getConsultationList(this.addDateRange(data, Type)).then((res) => {
        this.consultationList = res.consultationList;
        if (this.consultationList) {
          this.consultationData = this.getOptions(
            this.consultationList,
            "心理咨询",
            "#517bc8"
          );
        }
      });
    },

    getWorkData(dateType) {
      let data = {};
      data.orgId = getStorage("orgId");
      data.visId = this.visId;
      let Type = "";
      if (typeof dateType == "string") {
        Type = dateType;
        data.dateType = Type;
      } else {
        Type = dateType;
      }
      getWorkList(this.addDateRange(data, Type)).then((res) => {
        this.taskTesterList = res.taskTesterList;
        if (res.taskTesterList) {
          this.taskTesterData = this.getOptions(
            this.taskTesterList,
            "心理工作",
            "#517bc8"
          );
        }
      });
    },
    getTaskRecordData(dateType) {
      let data = {};
      data.orgId = getStorage("orgId");
      data.visId = this.visId;
      let Type = "";
      if (typeof dateType == "string") {
        Type = dateType;
        data.dateType = Type;
      } else {
        Type = dateType;
      }
      getRecordList(this.addDateRange(data, Type)).then((res) => {
        this.taskTesterList = res.taskTesterList;

        if (res.taskTesterList) {
          this.taskTesterData = this.getOptions(
            this.taskTesterList,
            "心理记录",
            "#517bc8"
          );
        }
      });
    },

    getOptions(dataVal, title, color) {
      let XData = dataVal[0];
      let YData = dataVal[1];
      let options = {
        title: {
          text: title,
        },
        tooltip: {
          trigger: "axis",
        },
        grid: {
          left: "3%",
          right: "12%",
          bottom: "3%",
          containLabel: true,
        },
        toolbox: {
          feature: {
            saveAsImage: {},
          },
        },
        xAxis: {
          name: "日期（年月日）",
          type: "category",
          boundaryGap: false,
          data: XData,
        },
        yAxis: {
          name: "预警状态",
          type: "value",
          min: 0,
          max: 3,
          axisLabel: {
            formatter: function (value) {
              var texts = [];
              if (value == 0) {
                texts.push("正常");
              } else if (value == 1) {
                texts.push("轻度");
              } else if (value == 2) {
                texts.push("中度");
              } else if (value == 3) {
                texts.push("重度");
              }
              return texts;
            },
          },
        },
        series: [
          {
            name: "title",
            type: "line",
            data: YData,
            itemStyle: {
              color: color,
            },
          },
        ],
      };
      return options;
    },

    // 类型变化
    changeType(e) {
      console.log(e, "e");
    },
    // 日期确认时触发
    changeTime_select(index) {
      if (index == 0) {
        this.getTaskTesterData(this.taskTime);
      } else if (index == 1) {
        this.getTaskRecordData(this.recordTime);
      } else if (index == 2) {
        this.getWorkData(this.workTime);
      } else if (index == 3) {
        this.getTaskConsultationData(this.consultationTime);
      }
    },
    changeTime_btn(value, index) {
      if (index == 0) {
        this.getTaskTesterData(value);
      } else if (index == 1) {
        this.getTaskRecordData(value);
      } else if (index == 2) {
        this.getWorkData(value);
      } else if (index == 3) {
        this.getTaskConsultationData(value);
      }
    },

    getDetail() {
      let data = {
        temId: this.temId,
      };
      getTemDetail(data).then((res) => {
        let arr = [];
        this.formList = res.rows;
        console.log(this.formList, "111");
        if (this.content) {
          this.formList.forEach((item, index) => {
            let data = {};
            data.label = item.name;
            data.value =
              this.content.split("#")[index] == "null"
                ? "未填写"
                : this.content.split("#")[index];
            arr.push(data);
          });
          this.temLabelList = arr;
          console.log(this.temLabelList, "arr");
        }
      });
    },
  },
  mounted() {
    let nationList = "";
    getData("org_nation").then((res) => {
      nationList = res.data;
    });
    // 人员类型
    let data2 = {
      typeKey: "org_members",
      pageNum: 1,
      pageSize: 1000,
      orgId: localStorage.getItem("orgId"),
    };
    getPersonneTypeList(data2).then((res) => {
      this.typeNameList = res.rows;
    });

    setTimeout((res) => {
      this.getTaskTesterData("0");
      this.getWorkData("0");
      this.getTaskRecordData("0");
      this.getTaskConsultationData("0");
      let data = {};
      data.orgId = getStorage("orgId");
      data.userId = getStorage("userId");
      data.roleId = getStorage("roleId");
      data.visitorId = this.visId;

      getOrgVisitor(data).then((res) => {
        let informationList = res.rows;
        this.content = informationList[0].content;
        if (this.content) {
          let health = "";
          if (informationList[0].health == "0") {
            health = "良好";
          } else if (informationList[0].health == "1") {
            health = "健康";
          } else if (informationList[0].health == "2") {
            health = "不良";
          }
          let arr = [
            {
              label: "手机号",
              value: informationList[0].phonenumber,
            },
            {
              label: "身份证号",
              value: informationList[0].identity,
            },
            {
              label: "人员类型",
              value: informationList[0].visType,
            },
            {
              label: "健康状态",
              value: health,
            },
          ];
          this.labelList = arr;
          let personType = "";
          this.labelList.forEach((item) => {
            if (item.label == "人员类型") {
              personType = item.value;
              this.typeNameList.forEach((i) => {
                if (i.typeValue == personType) {
                  item.value = i.typeName;
                }
              });
            }
          });
          this.getDetail();
        } else {
          let health = "";
          if (informationList[0].health == "0") {
            health = "良好";
          } else if (informationList[0].health == "1") {
            health = "健康";
          } else if (informationList[0].health == "2") {
            health = "不良";
          }
          let sex = "";
          if (informationList[0].sex == "0") {
            sex = "男";
          } else if (informationList[0].sex == "1") {
            sex = "女";
          } else if (informationList[0].sex == "2") {
            sex = "未知";
          }
          let nation = "";
          nationList.forEach((item) => {
            if (informationList[0].nation == item.dictValue) {
              nation = item.dictLabel;
            }
          });
          let arr = [
            {
              label: "姓名",
              value: informationList[0].visitorName,
            },
            {
              label: "手机号",
              value: informationList[0].phonenumber,
            },
            {
              label: "身份证号",
              value: informationList[0].identity,
            },
            {
              label: "性别",
              value: sex,
            },
            {
              label: "民族",
              value: nation,
            },
            {
              label: "人员类型",
              value: informationList[0].visType,
            },
            {
              label: "健康状态",
              value: health,
            },
            {
              label: "所属组织",
              value: informationList[0].strName,
            },
          ];
          this.labelList = arr;

          let personType = "";
          this.labelList.forEach((item) => {
            if (item.label == "人员类型") {
              personType = item.value;
              this.typeNameList.forEach((i) => {
                if (i.typeValue == personType) {
                  item.value = i.typeName;
                }
              });
            }
          });
        }
      });
    }, 100);
  },
};
</script>

<style scoped>
.Echarts {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.Echart {
  width: 800px;
  margin-top: 50px;
}

.chart {
  height: 400px;
}

.overFloa {
  white-space: nowrap;
  /* 防止文本换行 */
  overflow: hidden;
  /* 隐藏溢出内容 */
  text-overflow: ellipsis;
  /* 显示省略号 */
}

.groupBtns {
  display: flex;
  margin-bottom: 28px;
}

.right {
  margin-left: 30px;
}

._form {
  display: flex;
  flex-wrap: wrap;
}

.item_content {
  width: 200px;
}
</style>
