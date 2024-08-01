<template>
  <div class="allContent">
    <el-button class="" type="primary" plain @click="back()">返回</el-button>
    <div class="_content">
      <div class="_top">
        <div class="scaleTitle">{{ taskName }} 测评报告</div>
        <el-form class="_form information" label-position="left">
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
      </div>
      <div class="intriduce border">
        <div class="topIcon">活动引导</div>
        <div class="textStyle">
          《抑郁自评量表》（Self-RatingDepressionScale，SDS）是由美国杜克大学医学院的WilliamW.K.Zung于1965年编制的，是目前应用最广泛的抑郁自评量表之一，由20个陈述句组成，每一条目按1-4级评分。本量表为短程自评量表，评定时间跨度为最近一周，能有效地反映抑郁状态的有关症状及其严重程度和变化情况，可用于心理咨询中判断来访者的抑郁程度，也可特别应用于综合医院以发现抑郁症病人。
        </div>
      </div>
      <div class="_body" v-for="(item, index) of scaleData" :key="index">
        <div class="scaleName">{{ item.scaleName }}</div>
        <div class="intriduce border">
          <div class="topIcon">量表介绍</div>
          <div class="textStyle" v-html="item.instruction"></div>
        </div>
        <div class="intriduce border" v-if="item.readingnotes">
          <div class="topIcon">量表说明</div>
          <div class="textStyle" v-html="item.readingnotes"></div>
        </div>
        <div class="intriduce border" v-if="item.iswarning == '0'">
          <div class="topIcon">测评信息</div>
          <div class="titleStyle">以下结果统计均以有效测评人数为准</div>
          <div>
            <el-table
              :data="item.allArr"
              style="width: 100%; margin-bottom: 20px"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
            >
              <el-table-column
                prop="scaleName"
                label="量表名称"
                show-overflow-tooltip
              />
              <el-table-column
                prop="testNum"
                label="应测人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="endNum"
                label="实测人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="effectiveNum"
                label="有效测评"
                show-overflow-tooltip
              />
              <el-table-column
                prop="invalidNum"
                label="无效测评"
                show-overflow-tooltip
              />
              <el-table-column
                prop="normalNum"
                label="正常人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="normalProportion"
                label="正常率"
                show-overflow-tooltip
              >
                <template #default="scope">
                  <div>{{ scope.row.normalProportion }}%</div>
                </template>
              </el-table-column>
              <el-table-column
                prop="warnNum"
                label="预警人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="warnProportion"
                label="预警率"
                show-overflow-tooltip
              >
                <template #default="scope">
                  <div>{{ scope.row.warnProportion }}%</div>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <div class="titleStyle">男女生统计信息</div>
          <div>
            <el-table
              :data="item.sexArr"
              style="width: 100%; margin-bottom: 20px"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
            >
              <el-table-column
                prop="scaleName"
                label="量表名称"
                show-overflow-tooltip
              />
              <el-table-column
                prop="manNum"
                label="男生人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="manProportion"
                label="男生占比"
                show-overflow-tooltip
              >
                <template #default="scope">
                  <div>
                    {{
                      scope.row.manProportion ? scope.row.manProportion : "0"
                    }}%
                  </div>
                </template>
              </el-table-column>
              <el-table-column
                prop="manNormal"
                label="男生正常人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="manWarn"
                label="男生预警人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="womanNum"
                label="女生人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="womanProportion"
                label="女生占比"
                show-overflow-tooltip
              >
                <template #default="scope">
                  <div>
                    {{
                      scope.row.womanProportion
                        ? scope.row.womanProportion
                        : "0"
                    }}%
                  </div>
                </template>
              </el-table-column>
              <el-table-column
                prop="womanNormal"
                label="女生正常人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="womanWarn"
                label="女生预警人数"
                show-overflow-tooltip
              />
            </el-table>
          </div>
          <div class="titleStyle">无效测评处理建议：</div>
          <div class="titleStyle">暂无</div>
        </div>
        <div class="intriduce border" v-if="item.iswarning == '1'">
          <div class="topIcon">测评信息</div>
          <div class="titleStyle">以下结果统计均以有效测评人数为准</div>
          <div>
            <el-table
              :data="item.allArr"
              style="width: 100%; margin-bottom: 20px"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
            >
              <el-table-column
                prop="scaleName"
                label="量表名称"
                show-overflow-tooltip
              />
              <el-table-column
                prop="testNum"
                label="应测人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="endNum"
                label="实测人数"
                show-overflow-tooltip
              />
              <el-table-column
                prop="effectiveNum"
                label="有效测评"
                show-overflow-tooltip
              />
              <el-table-column
                prop="invalidNum"
                label="无效测评"
                show-overflow-tooltip
              />
              <el-table-column
                prop="normalNum"
                label="实际测评占比"
                show-overflow-tooltip
              />
            </el-table>
          </div>
          <div class="titleStyle">无效测评处理建议：</div>
          <div class="titleStyle">暂无</div>
        </div>
        <div
          class="intriduce border"
          v-if="item.positiveFactorArr.length > 0 && item.iswarning == '0'"
        >
          <div class="topIcon">阳性检测状况统计表</div>

          <div>
            <el-table
              :data="item.positiveFactorArr"
              style="width: 100%; margin-bottom: 20px"
              row-key="orgId"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
            >
              <el-table-column
                prop="factorName"
                label="因子名称"
                show-overflow-tooltip
              />
              <el-table-column
                prop="value"
                label="轻度预警"
                show-overflow-tooltip
              >
                <el-table-column
                  prop="factorYellow"
                  label="人数"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="factorYellowProportion"
                  label="比例"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="fascopeyellow"
                  label="参考值"
                  show-overflow-tooltip
                />
              </el-table-column>
              <el-table-column
                prop="value"
                label="中度预警"
                show-overflow-tooltip
              >
                <el-table-column
                  prop="factorOrange"
                  label="人数"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="factorOrangeProportion"
                  label="比例"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="fascopeorange"
                  label="参考值"
                  show-overflow-tooltip
                />
              </el-table-column>
              <el-table-column
                prop="value"
                label="重度预警"
                show-overflow-tooltip
              >
                <el-table-column
                  prop="factorRed"
                  label="人数"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="factorRedProportion"
                  label="比例"
                  show-overflow-tooltip
                />
                <el-table-column
                  prop="fascopered"
                  label="参考值"
                  show-overflow-tooltip
                />
              </el-table-column>
            </el-table>
          </div>
        </div>
        <div class="intriduce border" v-if="item.scoreArr.length > 0">
          <div class="topIcon">总分统计分析</div>

          <div>
            <el-table
              :data="item.scoreArr"
              style="width: 100%; margin-bottom: 20px"
              row-key=""
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
              :span-method="objectSpanMethodScore"
            >
              <el-table-column
                prop="factorName"
                label=""
                show-overflow-tooltip
              />
              <el-table-column prop="header" label="" show-overflow-tooltip />
              <el-table-column
                prop="factorRegular"
                label="正常"
                show-overflow-tooltip
              />
              <el-table-column
                prop="factorYellow"
                label="轻度预警"
                show-overflow-tooltip
              />
              <el-table-column
                prop="factorOrange"
                label="中度预警"
                show-overflow-tooltip
              />
              <el-table-column
                prop="factorRed"
                label="重度预警"
                show-overflow-tooltip
              />
              <el-table-column
                prop="factorNum"
                label="总计"
                show-overflow-tooltip
              />
            </el-table>
          </div>

          <div>
            说明一：本测评结果从总分和因子分两方面来评估测试者的心理健康状况。咨询师可以从总分维度了解测试者基本心理健康情况，结合测试者在各因子分上的表现，提供针对性的帮助和辅导。
          </div>
          <div>说明二：量表总分不等于各因子分简单加和。</div>
        </div>

        <div
          class="intriduce border"
          v-if="item.factorArr.length > 0 && item.iswarning == '0'"
        >
          <div class="topIcon">因子统计分析</div>

          <div v-for="(pp, Ind) of item.factorArr">
            <el-table
              :data="pp"
              style="width: 100%; margin-bottom: 20px"
              row-key="orgId"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
              :span-method="objectSpanMethod()"
            >
              <!--  -->
              <!-- <el-table-column prop="factorName" label="因子名称" show-overflow-tooltip /> -->

              <el-table-column
                prop="strName"
                :label="getLabel(pp)"
                show-overflow-tooltip
              />
              <el-table-column prop="header" label="" show-overflow-tooltip />
              <el-table-column
                prop="factorRegular"
                label="正常"
                show-overflow-tooltip
              />
              <el-table-column
                prop="factorYellow"
                label="轻度预警"
                show-overflow-tooltip
              />
              <el-table-column
                prop="factorOrange"
                label="中度预警"
                show-overflow-tooltip
              />
              <el-table-column
                prop="factorRed"
                label="重度预警"
                show-overflow-tooltip
              />
              <el-table-column
                prop="factorNum"
                label="总计"
                show-overflow-tooltip
              />
            </el-table>
          </div>
          <div>说明一：不同量表之间因预警分值的不同，预警程度(纬度)不同;</div>
          <div>
            说明二：同一量表内总分与因子分预警分值不同，预警程度(纬度)不同;。
          </div>
          <div>
            说明三：黄色预警:轻度;橙色预警:中度，红色预警:重度。
            不同表格因上述原因展示的预警程度(纬度)也不同。
          </div>
        </div>
        <!-- 非预警 -->
        <div
          class="intriduce border"
          v-if="
            item.FactorStatisticalAnalysis.length > 0 && item.iswarning == '1'
          "
        >
          <div class="topIcon">因子统计分析</div>

          <el-table
            :data="item.FactorStatisticalAnalysis"
            style="width: 100%; margin-bottom: 20px"
            row-key="orgId"
            border
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
            stripe
          >
            <el-table-column
              prop="superior"
              label="组织名称/因子名称"
              show-overflow-tooltip
            />
            <el-table-column
              :prop="'val' + index"
              :label="p.factor"
              v-for="(p, index) of item.factorDateArr"
              show-overflow-tooltip
            />
          </el-table>

          <div>说明一：不同量表之间因预警分值的不同，预警程度(纬度)不同;</div>
          <div>
            说明二：同一量表内总分与因子分预警分值不同，预警程度(纬度)不同;。
          </div>
          <div>
            说明三：黄色预警:轻度;橙色预警:中度，红色预警:重度。
            不同表格因上述原因展示的预警程度(纬度)也不同。
          </div>
        </div>
        <div
          class="intriduce border"
          v-if="item.factorDateArr && item.factorDateArr.length > 0"
        >
          <div class="topIcon">测评情况</div>
          <div class="textStyle">
            该量表主要测查测试群体在十个因子上的情况，十个因子各自的定义如下：
          </div>
          <div>
            <el-table
              :data="item.factorDateArr"
              style="width: 100%; margin-bottom: 20px"
              row-key="orgId"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
            >
              <el-table-column
                prop="factor"
                label="因子名称"
                show-overflow-tooltip
              />
              <el-table-column
                prop="includenumber"
                label="涉及题目"
                show-overflow-tooltip
              >
                <template #default="scope">
                  <div>
                    {{ scope.row.includenumber.replace(/#/g, ",") }}
                  </div>
                </template>
              </el-table-column>
              <el-table-column
                prop="includenumber"
                label="因子定义"
                show-overflow-tooltip
              />
            </el-table>
          </div>
          <div class="textStyle">所有题目选项详情统计如下：</div>
          <div>
            <el-table
              :data="item.subArr"
              style="width: 100%; margin-bottom: 20px"
              row-key="orgId"
              border
              :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
              stripe
            >
              <el-table-column
                prop="questionNumber"
                label="题号"
                show-overflow-tooltip
                width="80"
              />
              <el-table-column
                prop="subjectContent"
                label="题目"
                show-overflow-tooltip
              />
              <el-table-column prop="optionName" label="选项">
                <template #default="scope">
                  <div
                    v-for="p of scope.row.optionName"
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

              <el-table-column prop="optionScore" label="选项分数" width="80">
                <template #default="scope">
                  <div
                    v-for="p of scope.row.optionScore"
                    class="border_t spanRowView"
                  >
                    {{ p }}
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="optionNumber" label="选项人数" width="80">
                <template #default="scope">
                  <div
                    v-for="p of scope.row.optionNumber"
                    class="border_t spanRowView"
                  >
                    {{ p }}
                  </div>
                </template>
              </el-table-column>

              <el-table-column
                prop="optionProportion"
                label="百分比"
                width="80"
              >
                <template #default="scope">
                  <div
                    v-for="p of scope.row.optionProportion"
                    class="border_t spanRowView"
                  >
                    {{ p }}%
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
              <div class="contentStyle">
                {{ p.intriduce }}
              </div>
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
              <div class="contentStyle">
                {{ p.text }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="intriduce border remarks">
				<div class="topIcon">备注</div>
			</div> -->
    </div>
  </div>
</template>

<script>
import {
  getWebGroupData,
  getWebSeparateData,
  queryReportPopularScienceList,
  reportMentalTrainingOrg,
} from "@/api/system/orgTesttask";
import { setStorage, getTenantName, getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      tableData: [],
      informationArr: [],
      templates: "",
      taskId: "",
      scaleData: "",
      factorDate: [],
      taskName: "",
      recommendList: [],
      RecommendList: [],
      strId: "",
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
    getLabel(item, index) {
      return item[0].factorName;
    },
    objectSpanMethodScore({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 0) {
        if (rowIndex % 2 === 0) {
          return {
            rowspan: 2,
            colspan: 1,
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
    },
    objectSpanMethod() {
      return ({ row, column, rowIndex, columnIndex }) => {
        // 第一列的合并逻辑
        if (columnIndex === 0) {
          if (rowIndex % 2 === 0) {
            return {
              rowspan: 2,
              colspan: 1,
            };
          }
          if (rowIndex === 0) {
            return {
              rowspan: 0,
              colspan: 1,
            };
          }
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
        // 对于其他列，不进行合并
        return {
          rowspan: 1,
          colspan: 1,
        };
      };
    },
    back() {
      let status = "0";
      setStorage("menuStatus", status);
      this.$router.go(-1);
    },
    getReport() {
      this.taskId = this.$route.query.taskId;
      this.taskName = this.$route.query.taskName;
      this.strId = this.$route.query.strId;
      let data = {
        taskId: this.taskId,
        tenantName: getTenantName(),
        strId: this.strId,
      };
      getWebGroupData(data).then((res) => {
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
        this.scaleData.forEach((item) => {
          let allObj = {};
          let sexObj = {};
          res.initGropeEvaluation.forEach((pp) => {
            let arr = [];
            let arr2 = [];
            if (pp.scaleId == item.scaleId) {
              allObj.scaleName = item.scaleName;
              allObj.testNum = pp.testNum;
              allObj.endNum = pp.endNum;
              allObj.effectiveNum = pp.effectiveNum;
              allObj.invalidNum = pp.invalidNum;
              allObj.normalNum = pp.normalNum;
              allObj.normalProportion =
                pp.normalProportion == "NaN" ? "0" : pp.normalProportion;
              allObj.warnNum = pp.warnNum;
              allObj.warnProportion =
                pp.warnProportion == "NaN" ? "0" : pp.warnProportion;
              sexObj.scaleName = item.scaleName;
              sexObj.manNum = pp.manNum;
              sexObj.manProportion =
                pp.manProportion == "NaN" ? "0" : pp.manProportion;
              sexObj.manNormal = pp.manNormal;
              sexObj.manWarn = pp.manWarn;
              sexObj.womanNum = pp.womanNum;
              sexObj.womanProportion =
                pp.womanProportion == "NaN" ? "0" : pp.womanProportion;
              sexObj.womanNormal = pp.womanNormal;
              sexObj.womanWarn = pp.womanWarn;
              arr.push(allObj);
              arr2.push(sexObj);
              item.allArr = arr;
              item.sexArr = arr2;
            }
          });
          let factorArr = [];
          let FactorStatisticalAnalysis = []; //非预警量表的因子统计分析
          let scoreArr = [];
          res.factorStatistics.forEach((p, indexxx) => {
            if (p.scaleId == item.scaleId) {
              if (p.factorStatisticsList[0].factorName == "总分") {
                let ppp = p.factorStatisticsList[0];
                let allObj = {};
                let proportionObj = {};

                let arr = [];
                allObj.factorName = ppp.factorName;
                proportionObj.factorName = ppp.factorName;
                allObj.header = "总人数";
                proportionObj.header = "总百分比";
                allObj.factorRegular = ppp.factorRegular;
                proportionObj.factorRegular =
                  ppp.factorRegularProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorRegularProportion + "%";
                allObj.factorYellow = ppp.factorYellow;
                proportionObj.factorYellow =
                  ppp.factorYellowProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorYellowProportion + "%";

                allObj.factorOrange = ppp.factorOrange;
                proportionObj.factorOrange =
                  ppp.factorOrangeProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorOrangeProportion + "%";

                allObj.factorRed = ppp.factorRed;
                proportionObj.factorRed =
                  ppp.factorRedProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorRedProportion + "%";

                allObj.factorNum = ppp.factorNum;
                proportionObj.factorNum =
                  ppp.factorNumProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorNumProportion + "%";
                arr.push(allObj);
                arr.push(proportionObj);
                scoreArr = arr;
              } else {
                let allObj = {};
                let proportionObj = {};
                let wholeTopObj = {};
                let wholeBottomObj = {};
                let arr = [];
                let ppp = p.factorStatisticsList[0];
                let pppp = p.factorStatisticsList[1];
                allObj.factorName = ppp.factorName;
                proportionObj.factorName = ppp.factorName;
                allObj.strName = ppp.superior;
                proportionObj.strName = ppp.superior;
                allObj.header = "总人数";
                proportionObj.header = "总百分比";
                allObj.factorRegular = ppp.factorRegular;
                proportionObj.factorRegular =
                  ppp.factorRegularProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorRegularProportion + "%";

                allObj.factorYellow = ppp.factorYellow;
                proportionObj.factorYellow =
                  ppp.factorYellowProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorYellowProportion + "%";
                allObj.factorOrange = ppp.factorOrange;
                proportionObj.factorOrange =
                  ppp.factorOrangeProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorOrangeProportion + "%";

                allObj.factorRed = ppp.factorRed;
                proportionObj.factorRed =
                  ppp.factorRedProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorRedProportion + "%";

                allObj.factorNum = ppp.factorNum;
                proportionObj.factorNum =
                  ppp.factorNumProportion == "NaN"
                    ? "0" + "%"
                    : ppp.factorNumProportion + "%";

                arr.push(proportionObj);
                arr.push(allObj);
                if (pppp) {
                  wholeTopObj.factorName = pppp.factorName;
                  wholeBottomObj.factorName = pppp.factorName;
                  wholeTopObj.strName = pppp.superior;
                  wholeBottomObj.strName = pppp.superior;
                  wholeTopObj.header = "总人数";
                  wholeBottomObj.header = "总百分比";
                  wholeTopObj.factorRegular = pppp.factorRegular;
                  wholeBottomObj.factorRegular =
                    pppp.factorRegularProportion == "NaN"
                      ? "0" + "%"
                      : pppp.factorRegularProportion + "%";

                  wholeTopObj.factorYellow = pppp.factorYellow;
                  wholeBottomObj.factorYellow =
                    pppp.factorYellowProportion == "NaN"
                      ? "0" + "%"
                      : pppp.factorYellowProportion + "%";
                  wholeTopObj.factorOrange = pppp.factorOrange;
                  wholeBottomObj.factorOrange =
                    pppp.factorOrangeProportion == "NaN"
                      ? "0" + "%"
                      : pppp.factorOrangeProportion + "%";

                  wholeTopObj.factorRed = pppp.factorRed;
                  wholeBottomObj.factorRed =
                    pppp.factorRedProportion == "NaN"
                      ? "0" + "%"
                      : pppp.factorRedProportion + "%";

                  wholeTopObj.factorNum = pppp.factorNum;
                  wholeBottomObj.factorNum =
                    pppp.factorNumProportion == "NaN"
                      ? "0" + "%"
                      : pppp.factorNumProportion + "%";
                  arr.push(wholeTopObj);
                  arr.push(wholeBottomObj);
                }

                /* ********************非预警量表 因子分析的数据处理 */
                if (item.iswarning == "1") {
                  let ppp = p.factorStatisticsList[0];
                  let pppp = p.factorStatisticsList[1];
                  let noWarningObj = {};
                  let noWarningObj2 = {};
                  let noWarningArr = [];
                  noWarningObj.key = ppp.factorName;
                  noWarningObj.val = ppp.factorNum;
                  noWarningObj.superior = ppp.superior;
                  if (pppp) {
                    noWarningObj2.key = pppp.factorName;
                    noWarningObj2.val = pppp.factorNum;
                    noWarningObj2.superior = pppp.superior;
                    noWarningArr.push(noWarningObj2);
                  }
                  noWarningArr.push(noWarningObj);
                  FactorStatisticalAnalysis.push(noWarningArr);
                }
                /* ******************** */
                factorArr.push(arr);
              }
            }
          });
          /* ************************ */
          let FactorNameArr = [];
          let FactorNumArr = [];
          let superiorArr = [];
          FactorStatisticalAnalysis.forEach((FactorItem) => {
            FactorNameArr.push(FactorItem[0].key);
            let arr = [];
            let arr2 = [];
            FactorItem.forEach((iitem) => {
              arr.push(iitem.superior);
              arr2.push(iitem.val);
            });
            FactorNumArr.push(arr2);
            superiorArr.push(arr);
          });
          let FactorStatisticalAnalysisArr = [];
          if (item.iswarning == "1" && superiorArr.length > 0) {
            superiorArr[0].forEach((pp, index) => {
              let obj = {};
              obj.superior = pp;
              let arr = [];
              FactorNumArr.forEach((item) => {
                arr.push(item[index]);
              });
              arr.forEach((item, indexx) => {
                let name = "val" + indexx;
                obj[name] = item;
              });
              FactorStatisticalAnalysisArr.push(obj);
            });
          }
          item.FactorStatisticalAnalysis = FactorStatisticalAnalysisArr
            ? FactorStatisticalAnalysisArr
            : [];

          /* ************************ 非预警量表 因子分析的数据处理*/
          item.factorArr = factorArr ? factorArr : [];
          item.scoreArr = scoreArr ? scoreArr : [];
          let subArr = [];
          res.subjectDate.forEach((sub) => {
            if (sub.scaleId == item.scaleId) {
              subArr.push(sub);
            }
          });
          subArr.sort((a, b) => a.questionNumber - b.questionNumber);
          item.subArr = subArr;
          let factorDateArr = [];
          res.factorDate.forEach((key) => {
            if (key.scaleid == item.scaleId) {
              factorDateArr.push(key);
            }

            item.factorDateArr = factorDateArr;
          });
          let positiveFactorArr = [];
          res.positiveFactor.forEach((FactorItem) => {
            if (item.scaleId == FactorItem.scaleId) {
              if (FactorItem.factorOrangeProportion == "NaN") {
                FactorItem.factorOrangeProportion = "0%";
              } else {
                FactorItem.factorOrangeProportion =
                  FactorItem.factorOrangeProportion + "%";
              }
              if (FactorItem.factorYellowProportion == "NaN") {
                FactorItem.factorYellowProportion = "0%";
              } else {
                FactorItem.factorYellowProportion =
                  FactorItem.factorYellowProportion + "%";
              }
              if (FactorItem.factorRedProportion == "NaN") {
                FactorItem.factorRedProportion = "0%";
              } else {
                FactorItem.factorRedProportion =
                  FactorItem.factorRedProportion + "%";
              }
              positiveFactorArr.push(FactorItem);
            }
          });
          item.positiveFactorArr = positiveFactorArr;
        });
        console.log(this.scaleData, "this.scaleData");
        this.factorDate = res.factorDate;
        this.templates = res.templates;
        this.informationArr = [
          {
            label: "测评负责人 :",
            value: this.templates.contactName,
          },
          {
            label: "报告生成时间 :",
            value: this.templates.taskCreateTime,
          },
          {
            label: "单位名称 :",
            value: this.templates.orgName,
          },
          {
            label: "测评时间 :",
            value: this.templates.taskStartAndEndTime,
          },
        ];
      });
    },
  },

  mounted() {
    this.getReport();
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

.scaleName {
  font-size: 16px;
  font-weight: bold;
  width: 100%;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background: rgba(55, 148, 254, 0.4);
  color: rgba(55, 148, 254, 1);
  margin-top: 20px;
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
  background-color: #eb6100;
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

.textStyle {
  text-indent: 30px;
}

.topIcon {
  width: 150px;
  height: 43px;
  background: rgba(55, 148, 254, 0.4);
  position: absolute;
  top: 7px;
  border-radius: 15px;
  color: rgba(55, 148, 254, 1);
  text-align: center;
  line-height: 54px;
  left: 50%;
  transform: translate(-50%, -50%);
  font-weight: 700;
}

.remarks {
  min-height: 400px !important;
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
  width: 250px;
  margin-bottom: 0px !important;
}

:deep(.el-form-item__label) {
  color: #333 !important;
  font-weight: 100;
}

._form {
  flex-wrap: wrap;
}

.information {
  width: 585px;
  height: 200px;
  font-size: 14px;
  border-radius: 10px;
  padding: 0;
  margin-top: 10px;
}

.border {
  border: 2px dashed #d2d2d2;
}

._top {
  width: 100%;
  height: 280px;
  background-image: url("@/assets/images/bgImage/reportBG.png");
  background-size: 100% 100%;
  padding: 20px;
  color: #333;
  font-size: 20px;
}

._content {
  width: 50vw;
  padding: 10px;
  background-color: #fff;
  margin: 0 auto;
  height: 94vh;
  overflow-y: auto;
}

.allContent {
  width: 100%;
  background-color: #aaa;
  display: flex;
  justify-content: center;
}
</style>
