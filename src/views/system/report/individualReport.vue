<template>
  <div class="allContent">
    <div class="_content">
      <div class="_top">
        <div class="scaleTitle">{{ templates.visitorName }} 的个体报告</div>
        <div style="padding: 20px 0">
          <el-form
            class="_form information"
            label-position="left"
            v-if="informationArr.length > 0"
          >
            <el-form-item
              prop="userName"
              :label="item.key"
              v-for="item of formVal"
              class="form_item_content"
            >
              <div class="item_content">
                {{ item.val }}
              </div>
            </el-form-item>
            <el-form-item
              prop="userName"
              :label="item.label"
              v-for="item of informationArr"
              class="form_item_content"
            >
              <div class="item_content">
                {{ item.value }}
              </div>
            </el-form-item>
          </el-form>

          <el-form
            class="_form information"
            label-position="left"
            v-if="informationArr2.length > 0"
          >
            <el-form-item
              prop="userName"
              :label="item.label"
              v-for="item of informationArr2"
              class="form_item_content"
            >
              <div class="item_content">
                {{ item.value }}
              </div>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <div class="_body" v-for="(item, index) of scaleData" :key="index">
        <div class="scaleName">{{ item.scaleName }}</div>
        <div class="intriduce border">
          <div class="topIcon">量表介绍</div>
          <div class="TextStyle" v-html="item.instruction"></div>
        </div>
        <div class="intriduce border" v-if="item.readingnotes">
          <div class="topIcon">量表说明</div>
          <div class="TextStyle" v-html="item.readingnotes"></div>
        </div>
        <div class="intriduce border">
          <div class="topIcon">测评结果</div>
          <div class="titleStyle">
            <div class="_display_row">
              <div v-if="item.iswarning == '0'">
                预警程度:{{ item.scaleWarnLevelName }}
              </div>
              <div>效度判定:{{ item.validity }}</div>
            </div>
            <div class="_display_row" v-if="item.iswarning == '0'">
              <div v-for="degreeItem of degree" class="everyOne">
                <div
                  class="icon"
                  :style="{ 'background-color': degreeItem.color }"
                ></div>
                <div>{{ degreeItem.value }}</div>
              </div>
            </div>
          </div>
          <div>
            <el-table
              :data="item.factorData"
              style="width: 100%; margin-bottom: 20px"
              row-key="scaleId"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
            >
              <el-table-column
                prop="factorName"
                label="因子名称"
                show-overflow-tooltip
                align="center"
              />
              <el-table-column
                prop="originalScore"
                label="原始分"
                show-overflow-tooltip
                align="center"
              />
              <el-table-column
                prop="factorScore"
                label="标准分"
                show-overflow-tooltip
                align="center"
              >
                <template #default="scope">
                  <div
                    :style="[
                      { 'background-color': scope.row.color },
                      { color: scope.row.color ? '#fff' : '#000' },
                    ]"
                  >
                    {{ scope.row.factorScore }}
                  </div>
                </template>
              </el-table-column>
              <el-table-column
                prop="scoreRegular"
                label="正常参考值"
                v-if="item.iswarning == '0'"
                show-overflow-tooltip
                align="center"
              />
              <el-table-column
                prop="scoreYellow"
                label="轻度参考值"
                v-if="item.iswarning == '0'"
                show-overflow-tooltip
                align="center"
              />
              <el-table-column
                prop="scoreOrange"
                label="中度参考值"
                v-if="item.iswarning == '0'"
                show-overflow-tooltip
                align="center"
              />
              <el-table-column
                prop="scoreRed"
                label="重度参考值"
                v-if="item.iswarning == '0'"
                show-overflow-tooltip
                align="center"
              />
            </el-table>
          </div>
          <div>
            提示：<span v-if="item.iswarning == '0'">轻中重度参考值，</span
            >仅作为测评人员在本次测评活动中心理健康状态的评估参考。
          </div>
        </div>
        <div class="intriduce border" v-if="item.factorAnalysis.length > 0">
          <div class="topIcon">因子分析</div>
          <div
            class="titleStyle"
            style="justify-content: end"
            v-if="item.iswarning == '0'"
          >
            <div class="_display_row">
              <div v-for="degreeItem of degree" class="everyOne">
                <div
                  class="icon"
                  :style="{ 'background-color': degreeItem.color }"
                ></div>
                <div>{{ degreeItem.value }}</div>
              </div>
            </div>
          </div>
          <div class="factorContent">
            <div class="everyFactor" v-for="p of item.factorAnalysis">
              <div class="factorTitle" :style="{ 'background-color': p.color }">
                <div class="margin_f_10">因子名称:{{ p.factorName }}</div>
                <div class="margin_f_10">得分:{{ p.factorScore }}</div>
                <div class="margin_f_10">因子结果:{{ p.result }}</div>
              </div>
              <div class="factorText">
                <div class="margin_t_10 fontStyle">因子分析 :</div>
                <div v-html="p.analysis"></div>
                <div class="margin_t_10 fontStyle">指导建议 :</div>
                <div v-html="p.proposal"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="intriduce border">
          <div class="topIcon">答题情况</div>
          <div class="titleStyle">
            <div class="_display_row" style="width: 380px">
              该量表主要测查测试群体在{{
                item.factorAnswer.length
              }}个因子上的情况，结果如下：
            </div>
          </div>
          <div>
            <el-table
              :data="item.factorAnswer"
              style="width: 100%; margin-bottom: 20px"
              row-key="orgId"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
            >
              <el-table-column
                prop="factorName"
                label="分类"
                show-overflow-tooltip
              />
              <el-table-column
                prop="topicNumber"
                label="题号"
                show-overflow-tooltip
              >
                <template #default="scope">
                  <div
                    v-for="p of scope.row.topicNumber"
                    class="border_t spanRowView"
                  >
                    <div>{{ p }}</div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="topic" label="题目">
                <template #default="scope">
                  <div
                    v-for="p of scope.row.topic"
                    class="border_t spanRowView"
                  >
                    <el-tooltip
                      class="item"
                      effect="dark"
                      :content="p.toString()"
                      placement="top-start"
                    >
                      {{ p.toString() }}
                    </el-tooltip>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="answer" label="选项" show-overflow-tooltip>
                <template #default="scope">
                  <div
                    v-for="p of scope.row.answer"
                    class="border_t spanRowView"
                  >
                    <el-tooltip
                      class="item"
                      effect="dark"
                      :content="p.toString()"
                      placement="top-start"
                    >
                      {{ p.toString() }}
                    </el-tooltip>
                  </div>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
      <div class="_foot">
        <div class="intriduce border" v-if="recommendList.length > 0">
          <div class="topIcon">心理训练</div>
          <div v-for="p of recommendList" class="everyArticle">
            <div class="_left_img">
              <img class="images" :src="p.coverSrc" alt="" srcset="" />
            </div>
            <div class="articleContent">
              <div class="articleTitle">{{ p.title }}</div>
              <div
                class="contentStyle"
                v-if="p.intriduce"
                v-html="p.intriduce"
              ></div>
            </div>
          </div>
        </div>
        <div class="intriduce border" v-if="RecommendList.length > 0">
          <div class="topIcon">专属推荐</div>
          <div v-for="p of RecommendList" class="everyArticle">
            <div class="_left_img">
              <img class="images" :src="p.coverSrc" alt="" srcset="" />
            </div>
            <div class="articleContent">
              <div class="articleTitle">{{ p.title }}</div>
              <div class="contentStyle" v-if="p.text" v-html="p.text"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="_btns">
      <el-button class="_btn" plain type="primary" @click="goExports()"
        >导出</el-button
      >
      <el-button class="_btn" plain type="primary" @click="back()"
        >返回</el-button
      >
    </div>
    <el-dialog
      v-model="showDialog"
      title="导出"
      width="500"
      @closed="dialogClosed()"
    >
      <span>请选择报告类型</span>
      <div>
        <el-radio-group v-model="exportType">
          <el-radio label="0">普通版</el-radio>
          <el-radio label="1">简易版</el-radio>
        </el-radio-group>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showDialog = false">取消</el-button>
          <el-button type="primary" @click="exportsReport"> 确定 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getWebSeparateData,
  getWebSelfData,
  getTemInfo,
  queryReportPopularScienceList,
  reportMentalTrainingOrg,
} from "@/api/system/orgTesttask";
import { getTenantName, getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      informationArr: [],
      informationArr2: [],
      exportType: "0",
      degree: [
        {
          color: "rgba(255, 199, 0, 1)",
          value: "轻度预警",
        },
        {
          color: "rgba(235, 97, 0, 1)",
          value: "中度预警",
        },
        {
          color: "rgba(255, 0, 27, 1)",
          value: "重度预警",
        },
      ],
      scaleData: "",
      factorData: "",
      factorAnalysis: "",
      templates: "",
      showDialog: false,
      factorNameArr: [],
      templateId: "",
      formVal: "",
      recommendList: [],
      RecommendList: [],
    };
  },
  methods: {
    getPopularScienceList(scaleId) {
      let data = {};
      data.orgId = getStorage("orgId");
      data.scaleId = scaleId;
      data.orgNature = getStorage("orgNature");
      data.stage = getStorage("stage") ? getStorage("stage") : "";
      let userObj = JSON.parse(getStorage("userObj"));
      data.usePlatformArticle = userObj.usePlatformArticle;
      data.usePlatformAudio = userObj.usePlatformAudio;
      data.usePlatformVideo = userObj.usePlatformVideo;
      queryReportPopularScienceList(data).then((res) => {
        this.RecommendList = res.data.recommendList;
      });
      reportMentalTrainingOrg(data).then((res) => {
        this.recommendList = res.data.recommendList;
      });
    },
    getTemDetaill() {
      let obj = {
        temId: this.templateId,
        perId: this.$route.query.visitorId,
        tenantName: getTenantName(),
      };
      getTemInfo(obj).then((res) => {
        let detail = res.rows[0].fieldName.slice(0, -1).split("#");
        let content = res.rows[0].content.split("#");
        let arr = [];
        detail.forEach((item, index) => {
          let data = {};
          data.key = item + " : ";
          data.val = content[index] == "null" ? "暂无" : content[index];
          arr.push(data);
        });
        this.formVal = arr;
        console.log(this.formVal, "this.formVal");
      });
    },
    exportsReport() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      if (this.taskId != null) {
        // exportType 0 全部 1简易
        let data = {
          taskId: this.taskId,
          visitorId: this.$route.query.visitorId,
          scaleId: this.$route.query.scaleId,
          tenantName: getTenantName(),
          exportType: this.exportType,
        };
        this.download(
          "testtask/taskReport/exportSingle",
          {
            ...data,
          },
          `${this.templates.visitorName}个体报告${str}.docx`
        ).then((res) => {
          this.dialogClosed();
        });
      } else {
        // exportType 0 全部 1简易
        let data = {
          reportId: this.$route.query.id,
          visitorId: this.$route.query.visitorId,
          scaleId: this.$route.query.scaleId,
          tenantName: getTenantName(),
          exportType: this.exportType,
        };
        this.download(
          "testtask/taskReport/exportSelf",
          {
            ...data,
          },
          `${this.templates.visitorName}个体报告${str}.docx`
        ).then((res) => {
          this.dialogClosed();
        });
      }
    },
    goExports() {
      this.showDialog = true;
    },
    dialogClosed() {
      this.showDialog = false;
      this.exportType = "0";
    },
    back() {
      if (this.$route.query.tab) {
        this.$router.push({
          path: "earlyWarning",
          query: {
            tab: this.$route.query.tab,
          },
        });
      } else {
        this.$router.go(-1);
      }
    },
    getReport() {
      const loading = this.$loading({
        lock: true,
        text: "Loading",
        background: "rgba(0, 0, 0, 0.7)",
      });

      let data = {
        taskId: this.taskId,
        tenantName: getTenantName(),
        visitorId: this.$route.query.visitorId,
        scaleId: this.$route.query.scaleId,
        id: this.$route.query.id,
      };
      getWebSeparateData(data).then((res) => {
        setTimeout(() => {
          loading.close();
        }, 1000);
        this.scaleData = res.scaleData;
        // 推荐
        let scaleIdsArr = [];
        this.scaleData.forEach((item) => {
          scaleIdsArr.push(item.scaleId);
        });
        this.scaleId = this.$route.query.scaleId;
        let scaleIdVal = this.scaleId ? this.scaleId : scaleIdsArr.join(",");
        this.getPopularScienceList(scaleIdVal);
        // 推荐

        this.factorData = res.factorData;
        this.factorAnalysis = res.factorAnalysis;
        this.factorAnswer = res.factorAnswer;
        this.scaleData.forEach((item) => {
          let factorDataArr = [];
          let factorAnalysisArr = [];
          let factorAnswerArr = [];
          this.factorData.forEach((p) => {
            if (this.compareFun(Number(p.factorScore), p.scoreYellow)) {
              p.color = "#FFC700";
            } else if (this.compareFun(Number(p.factorScore), p.scoreOrange)) {
              p.color = "#EB6100";
            } else if (this.compareFun(Number(p.factorScore), p.scoreRed)) {
              p.color = "#FF0000";
            }

            if (p.scaleId == item.scaleId) {
              factorDataArr.push(p);
            }
          });
          this.factorAnalysis.forEach((p1) => {
            if (p1.scaleId == item.scaleId) {
              factorAnalysisArr.push(p1);
            }
            if (p1.factorWarn == "1") {
              p1.color = "#FFC700";
            } else if (p1.factorWarn == "2") {
              p1.color = "#EB6100";
            } else if (p1.factorWarn == "3") {
              p1.color = "#FF0000";
            }
          });
          this.factorAnswer.forEach((p2) => {
            if (p2.scaleId == item.scaleId) {
              factorAnswerArr.push(p2);
            }
          });
          item.factorAnswer = factorAnswerArr;
          item.factorData = factorDataArr;
          item.factorAnalysis = factorAnalysisArr;
        });

        this.scaleData.forEach((p) => {
          if (p.factorData[0]) {
            if (p.factorData[0].scaleWarnLevel == "0") {
              p.scaleWarnLevelName = "正常";
            } else if (p.factorData[0].scaleWarnLevel == "1") {
              p.scaleWarnLevelName = "轻度";
            } else if (p.factorData[0].scaleWarnLevel == "2") {
              p.scaleWarnLevelName = "中度";
            } else if (p.factorData[0].scaleWarnLevel == "3") {
              p.scaleWarnLevelName = "重度";
            }
          }
        });
        console.log(this.scaleData, "this.scaleData);");
        this.templates = res.templates;
        this.informationArr = [
          {
            label: "测评负责人 :",
            value: this.templates.contactName,
          },
          {
            label: "测评用时 :",
            value: parseInt(this.templates.testTime) + "秒",
          },
          {
            label: "年龄  :",
            value: this.templates.age,
          },
          {
            label: "报告生成时间 :",
            value: this.templates.taskCreateTime,
          },
          {
            label: "测评时间 :",
            value: this.templates.taskStartAndEndTime,
          },
        ];
      });
    },
    getSelfReport(scaleId, visitorId) {
      let data = {
        scaleId: this.$route.query.scaleId,
        tenantName: getTenantName(),
        visitorId: this.$route.query.visitorId,
        id: this.$route.query.id,
      };
      getWebSelfData(data).then((res) => {
        if (res.code == 200) {
          this.scaleData = res.scaleData;
          this.factorData = res.factorData;
          this.factorAnalysis = res.factorAnalysis;
          this.factorAnswer = res.factorAnswer;

          this.scaleData.forEach((item) => {
            let factorDataArr = [];
            let factorAnalysisArr = [];
            let factorAnswerArr = [];
            this.factorData.forEach((p) => {
              if (this.compareFun(Number(p.factorScore), p.scoreYellow)) {
                p.color = "#FFC700";
              } else if (
                this.compareFun(Number(p.factorScore), p.scoreOrange)
              ) {
                p.color = "#EB6100";
              } else if (this.compareFun(Number(p.factorScore), p.scoreRed)) {
                p.color = "#FF0000";
              }

              if (p.scaleWarnLevel == "0") {
                item.scaleWarnLevelName = "正常";
              } else if (p.scaleWarnLevel == "1") {
                item.scaleWarnLevelName = "轻度";
              } else if (p.scaleWarnLevel == "2") {
                item.scaleWarnLevelName = "中度";
              } else if (p.scaleWarnLevel == "3") {
                item.scaleWarnLevelName = "重度";
              }
              if (p.scaleId == item.scaleId) {
                factorDataArr.push(p);
              }
            });

            this.factorAnalysis.forEach((p1) => {
              if (p1.scaleId == item.scaleId) {
                factorAnalysisArr.push(p1);
              }
              if (p1.factorWarn == "1") {
                p1.color = "#FFC700";
              } else if (p1.factorWarn == "2") {
                p1.color = "#EB6100";
              } else if (p1.factorWarn == "3") {
                p1.color = "#FF0000";
              }
            });
            this.factorAnswer.forEach((p2) => {
              if (p2.scaleId == item.scaleId) {
                // 合并三个数组为一个数组
                let combined = p2.topicNumber.map((num, index) => {
                  return {
                    answer: p2.answer[index],
                    topic: p2.topic[index],
                    topicNumber: num,
                  };
                });

                // 根据topicNumber进行排序
                combined.sort((a, b) => a.topicNumber - b.topicNumber);

                // 将排序后的数组拆分回原来的三个数组
                p2.answer = combined.map((el) => el.answer);
                p2.topic = combined.map((el) => el.topic);
                p2.topicNumber = combined.map((el) => el.topicNumber);
                factorAnswerArr.push(p2);
              }
            });
            item.factorData = factorDataArr;
            item.factorAnswer = factorAnswerArr;
            item.factorAnalysis = factorAnalysisArr;
          });
          console.log(this.scaleData, "??");
          this.templates = res.templates;
          this.informationArr2 = [
            {
              label: "姓名 :",
              value: this.templates.visitorName,
            },
            {
              label: "年龄  :",
              value: this.templates.age + "岁",
            },
            {
              label: "组织 :",
              value: this.templates.strName.slice(0, -1),
            },
            {
              label: "性别 :",
              value: this.templates.sex,
            },
          ];
          this.scaleData.forEach((p) => {
            if (p.factorData[0]) {
              if (p.factorData[0].scaleWarnLevel == "0") {
                p.scaleWarnLevelName = "正常";
              } else if (p.factorData[0].scaleWarnLevel == "1") {
                p.scaleWarnLevelName = "轻度";
              } else if (p.factorData[0].scaleWarnLevel == "2") {
                p.scaleWarnLevelName = "中度";
              } else if (p.factorData[0].scaleWarnLevel == "3") {
                p.scaleWarnLevelName = "重度";
              }
            }
          });
        }
      });
    },

    compareFun(num, str) {
      let strArr = str ? str.split("&&") : [];
      let leftNum = "";
      let leftIcon = "";
      let rightNum = "";
      let rightIcon = "";
      if (strArr.length == 2) {
        leftNum = strArr[0].replace(/#/g, "");
        rightNum = strArr[1].replace(/#/g, "");
        leftIcon = leftNum.match(/([<>]=?)/g)[0];
        rightIcon = rightNum.match(/([<>]=?)/g)[0];
        leftNum = leftNum.replace(/([<>]=?)/g, "");
        rightNum = rightNum.replace(/([<>]=?)/g, "");
        if (
          this.compareLeftNum(Number(num), Number(leftNum), leftIcon) &&
          this.compareRightNum(num, rightNum, rightIcon)
        ) {
          return true;
        } else {
          return false;
        }
      } else if (strArr.length > 0 && strArr.length != 2) {
        leftNum = strArr[0].replace(/^#/, "");
        leftIcon = leftNum.match(/([<>]=?)/g)[0];
        leftNum = leftNum.replace(/([<>]=?)/g, "");

        if (this.compareLeftNum(Number(num), Number(leftNum), leftIcon)) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    compareLeftNum(num, leftNum, leftIcon) {
      switch (leftIcon) {
        case ">":
          return num > leftNum;
        case "<":
          return num < leftNum;
        case ">=":
          return num >= leftNum;
        case "<=":
          return num <= leftNum;
        default:
          throw new Error("Invalid operator");
      }
    },
    compareRightNum(num, rightNum, rightIcon) {
      switch (rightIcon) {
        case ">":
          return num > rightNum;
        case "<":
          return num < rightNum;
        case ">=":
          return num >= rightNum;
        case "<=":
          return num <= rightNum;
        default:
          throw new Error("Invalid operator");
      }
    },
  },
  mounted() {
    this.templateId = this.$route.query.templateId;
    this.taskId = this.$route.query.taskId;

    if (this.taskId != null) {
      this.getReport();
      this.getTemDetaill();
    } else {
      this.getSelfReport();
    }
  },
};
</script>

<style scoped>
.border_t {
  border-bottom: 1px solid #ebeef5;
}

.spanRowView {
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 10px 0;
}

.fontStyle {
  font-weight: bold;
}

._btns {
  position: absolute;
  right: 10%;
  top: 4%;
}

.scaleName {
  font-size: 16px;
  font-weight: bold;
  width: 100%;
  height: 40px;
  line-height: 40px;
  text-align: center;
  color: #4d4b4b;
  background: #afd4ff;
  margin-top: 20px;
}

.scaleTitle {
  margin-left: 20px;
}

.iconBox {
  width: 15px;
  height: 15px;
}

.love {
  display: flex;
  justify-content: space-around;
  width: 45px;
  align-items: center;
  margin-top: 10px;
}

.articleTitle {
  margin-bottom: 5px;
  font-size: 17px;
  font-weight: bold;
}

.contentStyle {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  width: 100%;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.articleContent {
  width: 80%;
}

.everyArticle {
  display: flex;
  justify-content: space-around;
  margin-top: 10px;
}

._left_img {
  width: 120px;
  height: 100px;
  border-radius: 2px;
  overflow: hidden;
}

.images {
  width: 100%;
  height: 100%;
}

.margin_t_10 {
  margin-top: 10px;
}

.factorText {
  font-size: 13px;
}

.margin_f_10 {
  margin-left: 10px;
}

.factorTitle {
  width: 100%;
  background-color: #afd4ff;
  border-radius: 30px;
  color: #fff;
  height: 30px;
  line-height: 30px;
  font: 14px;
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.factorContent {
  width: 100%;
  padding: 0 10px 20px 10px;
}

.everyOne {
  display: flex;
  width: 75px;
  justify-content: space-between;
  align-items: center;
}

._display_row {
  display: flex;
  justify-content: space-between;
  width: 280px;
}

.titleStyle {
  display: flex;
  justify-content: space-between;
}

.icon {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.TextStyle {
  text-indent: 30px;
}

.topIcon {
  width: 150px;
  height: 43px;
  background: #afd4ff;
  position: absolute;
  top: 7px;
  border-radius: 15px;
  color: #3794fe;
  text-align: center;
  line-height: 54px;
  left: 50%;
  transform: translate(-50%, -50%);
  font-weight: 700;
}

.intriduce {
  width: 100%;
  min-height: 100px;
  padding: 15px;
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  padding-top: 50px;
  margin-top: 20px;
  color: rgba(92, 92, 92, 1);
  font-size: 14px;
}

.form_item_content {
  margin-left: 20px;
  width: 450px;
  margin-bottom: 0px !important;
}

:deep(.el-form-item__content) {
  font-size: 16px !important;
}

:deep(.el-form-item__label) {
  color: #000 !important;
  font-weight: 100;
  font-size: 16px !important;
}

._form {
  flex-wrap: wrap;
}

.information {
  width: 945px;
  border-radius: 10px;
  /* border: 1px dashed #fff; */
  padding: 0;
  margin-top: 10px;
}

.border {
  border: 2px dashed #d2d2d2;
}

._top {
  width: 100%;
  background-image: url("@/assets/images/bgImage/reportBG1.png");
  background-size: 100% 100%;
  padding: 20px 60px;
  color: #000;
  font-size: 26px;
  min-height: 350px;
}

._content {
  width: 55vw;
  padding: 10px;
  background-color: #fff;
  height: 94vh;
  overflow-y: auto;
}

.allContent {
  width: 100%;
  background-color: #aaa;
  display: flex;
  justify-content: center;
  display: flex;
  justify-content: center;
}

:deep(.el-dialog:not(.is-fullscreen)) {
  margin-top: 30vh !important;
}
</style>
