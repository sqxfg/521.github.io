<template>
  <div class="container">
    <div
      class="overAuto"
      @scroll="handleScroll"
      :style="{
        backgroundPositionX: data.scrollLeft,
        backgroundPositionY: data.scrollTop,
      }"
    >
      <div class="sidebar left">
        <div class="topNumList">
          <div
            class="disflex"
            v-for="(item, index) in data.leftNumList"
            :key="index"
          >
            <div class="label">{{ item.label }}：</div>
            <div class="value">{{ item.value }}</div>
          </div>
        </div>
        <div class="everyEchars">
          <div class="titbg"><div class="echarsTit">人员状况统计分析</div></div>
          <personnelStatus :list="data.sexList"></personnelStatus>
        </div>
        <div class="everyEchars">
          <div class="titbg">
            <div class="echarsTit">近一年测评活动趋势图</div>
          </div>
          <doubleFoldLineEchars
            :ids="'trendsAssActivitiesId'"
            :list="data.trendsAssActivitiesList"
          ></doubleFoldLineEchars>
        </div>
        <div class="everyEchars h31">
          <div class="titbg">
            <div class="echarsTit">危机人员统计分析</div>
          </div>
          <warningPersonnel :list="data"></warningPersonnel>
        </div>
      </div>
      <div class="main">
        <div class="allTit tit" :style="{ fontSize: data.rem }">
          {{ data.screenName }}
        </div>
        <div class="centerTit">
          <div class="tit">注册人数：{{ data.peopleNum }}人</div>
        </div>
        <div class="map">
          <bigScreenMap
            :subordinateLimitation="data.subordinateLimitation"
          ></bigScreenMap>
        </div>
        <div class="bottom" v-if="data.equipment != 0">
          <div class="titbg">
            <div class="echarsTit">物联设备使用统计分析</div>
          </div>
          <div class="fwz wlsb" style="margin-bottom: 1vh">
            <div
              class="items"
              v-for="(item, index) in data.fwzList"
              :key="index"
              @click="setData(index, item.code)"
              :class="data.fwzItem == index ? 'active' : 'noActive'"
            >
              <span>{{ item.name }}</span>
            </div>
          </div>
          <div class="fwz">
            <div class="leftNum">
              <div
                class="everyNum"
                v-for="(item, index) in data.statisList"
                :key="index"
                v-if="!data.shoubiao"
              >
                <div><img :src="item.bgImage" alt="" /></div>
                <div>
                  <div class="num">{{ item.name }}</div>
                  <div class="num">{{ item.num }}</div>
                </div>
              </div>
              <div
                class="everyNum"
                v-else
                v-for="(item, index) in data.statisListsl"
              >
                <div><img :src="item.bgImage" alt="" /></div>
                <div>
                  <div class="num">{{ item.name }}</div>
                  <div class="num">{{ item.num }}</div>
                </div>
              </div>
            </div>
            <div class="rightRate">
              <equipmentStatus :list="data.trendChartList"></equipmentStatus>
            </div>
          </div>
        </div>
        <div class="bottom" v-else-if="data.subordinateLimitation != 1">
          <div class="titbg">
            <div class="echarsTit">附属单位预警人数分析</div>
          </div>
          <div>
            <div class="rightBottom">
              <div class="every">单位名称</div>
              <div class="every">总人数</div>
              <div class="every">预警人数</div>
              <div class="every">预警占比</div>
            </div>
            <div class="bottomss">
              <div
                v-for="(item, index) in data.detachmentList"
                :key="index"
                class="rightBottom"
              >
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  v-if="item.deptName.length > 6"
                  :content="item.deptName"
                  placement="top-start"
                >
                  <div class="every two">{{ item.deptName }}</div>
                </el-tooltip>
                <div class="every two" v-else>{{ item.deptName }}</div>

                <div class="every">{{ item.peopleTotal }}</div>
                <div class="every">{{ item.peopleWarning }}</div>
                <div class="every">{{ item.peopleWarningRate }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="bottom" v-else>
          <div class="titbg">
            <div class="echarsTit">各组织人员分布情况图</div>
          </div>
          <organizations
            :list="data.tissueList"
            :ids="'organId'"
          ></organizations>
        </div>
      </div>
      <div class="sidebar right">
        <div class="topNumList">
          <div
            class="disflex"
            v-for="(item, index) in data.rightNumList"
            :key="index"
          >
            <div class="label">{{ item.label }}：</div>
            <div class="value">{{ item.value }}</div>
          </div>
        </div>
        <div class="everyEchars">
          <div class="titbg">
            <div class="echarsTit">科普浏览量分析统计</div>
          </div>
          <popularScience :list="data.popularList"></popularScience>
        </div>
        <div class="everyEchars">
          <div class="titbg">
            <div class="echarsTit">近一年预约人统计图</div>
          </div>
          <trendsAssessAct
            :ids="'threndId'"
            :list="data.assessActList"
          ></trendsAssessAct>
        </div>
        <div
          class="everyEchars h31"
          v-if="data.equipment != 0 && data.subordinateLimitation != 1"
        >
          <div class="titbg">
            <div class="echarsTit">附属单位预警人数分析</div>
          </div>
          <div>
            <div class="rightBottom">
              <div class="every two">单位名称</div>
              <div class="every">总人数</div>
              <div class="every">预警人数</div>
              <div class="every">预警占比</div>
            </div>
            <div class="bottomss">
              <div
                v-for="(item, index) in data.detachmentList"
                :key="index"
                class="rightBottom"
              >
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  v-if="item.deptName.length > 6"
                  :content="item.deptName"
                  placement="top-start"
                >
                  <div class="every two">{{ item.deptName }}</div>
                </el-tooltip>
                <div class="every two" v-else>{{ item.deptName }}</div>

                <div class="every">{{ item.peopleTotal }}</div>
                <div class="every">{{ item.peopleWarning }}</div>
                <div class="every">{{ item.peopleWarningRate }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="everyEchars h31" v-else>
          <div class="titbg">
            <div class="echarsTit">心理健康与行为问题监控</div>
          </div>
          <mentalHealth :list="data.factorList"></mentalHealth>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref, watch } from "vue";
import {
  selectLargeScreen,
  selectLargeScreenEquipment,
  selectLargeScreenWatch,
} from "@/api/dataAnalysis";
import personnelStatus from "./components/personnelStatus.vue";
import doubleFoldLineEchars from "./components/doubleFoldLineEchars.vue";
import warningPersonnel from "./components/warningPersonnel.vue";
import trendsAssessAct from "./components/trendsAssessAct.vue";
import popularScience from "./components/popularScience.vue";
import mentalHealth from "./components/mentalHealth.vue";
import organizations from "./components/organization.vue";
import bigScreenMap from "./components/map.vue";
import equipmentStatus from "./components/equipmentStatus.vue";
import { getStorage } from "@/utils/auth";
import {getSelectSexByOrgId,getPersonnelByOrgId} from '@/api/crisis'
import { now } from "@vueuse/core";
const data = reactive({
  scrollTop: 0,
  screenLeft: 0,
  shoubiao: false,
  screenName: "心理健康大数据中心", //大屏标题
  trendChartList: {},
  equipment: 0,
  subordinateLimitation: null,
  jsonData: {},
  sexList: {},
  rem: "2rem",
  tissueList: null,
  popularList: {},
  leftNumList: [
    { label: "附属单位", value: "0" },
    { label: "咨询师数量", value: "0" },
    { label: "档案数量", value: "0" },
    { label: "咨询师配比", value: "1:1" },
  ],
  peopleNum: "0",
  rightNumList: [
    { label: "测评活动", value: "0" },
    { label: "测评人数", value: "0" },
    { label: "报告数量", value: "0" },
    { label: "预警人数", value: "0" },
  ],
  fwzItem: 0,
  statisList: [
    {
      name: "设备数量",
      num: "889台",
      bgImage: new URL("@/assets/bigScreen/sbsl.png", import.meta.url),
    },

    {
      name: "持有单位数量",
      num: "889台",
      bgImage: new URL("@/assets/bigScreen/cydw.png", import.meta.url),
    },
    {
      name: "累计使用人数",
      num: "889台",
      bgImage: new URL("@/assets/bigScreen/ljsyrs.png", import.meta.url),
    },
    {
      name: "累计使用次数",
      num: "889台",
      bgImage: new URL("@/assets/bigScreen/ljsycs.png", import.meta.url),
    },
  ],
  statisListsl: [
    {
      name: "激活设备",
      num: "889台",
      bgImage: new URL("@/assets/bigScreen/sbsl.png", import.meta.url),
    },
    {
      name: "持有单位数量",
      num: "889台",
      bgImage: new URL("@/assets/bigScreen/cydw.png", import.meta.url),
    },
    {
      name: "绑定个数",
      num: "889台",
      bgImage: new URL("@/assets/bigScreen/sbsl.png", import.meta.url),
    },
  ],
  largeScreenEquipmentList: [],
  fwzList: [
    {
      name: "智慧心理服务站",
    },
    {
      name: "成长空间",
    },
    {
      name: "心理协调放松仪",
    },
    {
      name: "更多",
    },
  ],
  factorList: {},
  trendsAssActivitiesList: {},
  personList: {},
  warningList: {},
  assessActList: {},
  detachmentList: [],
  crisisSexList:[],
  crisisPersonList:[]
});
const setData = (index, code) => {
  data.fwzItem = index;
  if (code == "-1") {
    return;
  }
  console.log(code);
  if (code == "23") {
    data.shoubiao = true;
    selectLargeScreenW();
  } else {
    setEquipment(code);
    data.shoubiao = false;
  }
};
const timers = ref("");
onMounted(() => {
  timers.value = Date.now();
  console.log(timers.value);
  setTimeout(() => {
    console.log(timers.value);
  }, 5000);
  data.screenName = getStorage("orgName") + "心理健康大数据中心";
  let length = data.screenName.length;
  setTitlelength(length);
  getSexList()
  getPersonnelList()
  getEvery();
});
const timer = ref(false);

// 视口宽度
const vieWidth = ref(
  document.documentElement.clientHeight || document.body.clientHeight
);
//监听并更新视口宽度
const setTitlelength = (length) => {
  if (length > 18) {
    data.rem = Number(-0.05 * length) + 2 + "vw";
  } else {
    data.rem = "34px";
  }
};
const handleScroll = (event) => {
  data.scrollLeft = -event.target.scrollLeft + "px";
  data.scrollTop = -event.target.scrollTop + "px";
  console.log(event.target.scrollTop, event.target.scrollLeft, "滚动条移动了");
};
const getEvery = () => {
  selectLargeScreen().then((res) => {
      if (res.data) {
        let largeList = JSON.parse(res.data.jsonData);
        console.log(largeList);
        data.subordinateLimitation = largeList.subordinateLimitation;
        data.equipment = largeList.equipment;
        data.largeScreenEquipmentList = largeList.largeScreenEquipmentList;
        data.fwzList = largeList.largeScreenEquipmentList;
        if (data.fwzList.length) {
          setData(0, data.fwzList[0].code);
        }
        if (data.subordinateLimitation == 1) {
          data.leftNumList = [
            {
              label: "管理员人数",
              value: largeList.largeScreenUp.adminNum,
            },
            {
              label: "咨询师数量",
              value: largeList.largeScreenUp.counselorNum,
            },
            { label: "档案数量", value: largeList.largeScreenUp.fileNum },
            {
              label: "咨询师配比",
              value: largeList.largeScreenUp.counselorRatio,
            },
          ];
        } else {
          data.leftNumList = [
            {
              label: "附属单位",
              value: largeList.largeScreenUp.subsidiaryUnit,
            },
            {
              label: "咨询师数量",
              value: largeList.largeScreenUp.counselorNum,
            },
            { label: "档案数量", value: largeList.largeScreenUp.fileNum },
            {
              label: "咨询师配比",
              value: largeList.largeScreenUp.counselorRatio,
            },
          ];
        }
        data.peopleNum = largeList.largeScreenUp.totalNum;
        data.rightNumList = [
          {
            label: "测评活动",
            value: largeList.largeScreenUp.evaluationNum,
          },
          {
            label: "测评人数",
            value: largeList.largeScreenUp.evaluationPeopleNum,
          },
          { label: "报告数量", value: largeList.largeScreenUp.reportNum },
          { label: "预警人数", value: largeList.largeScreenUp.warningNum },
        ];
        data.sexList = largeList.largeScreenSex;
        data.trendsAssActivitiesList = largeList.largeScreenEvaluationList;
        data.warningList = largeList.largeScreenWarningAnalysis;
        data.popularList = largeList.languagePopular;
        data.detachmentList = largeList.largeScreenDeptList;
        data.assessActList = largeList.largeScreenAppointment;
        data.factorList = largeList.largeScreenFactorList;
        data.tissueList = largeList.largeScreenTissueList;
        // getSelectSexByOrgId().then(res => {
        //   data.warningList = {...data.warningList,crisisSexList: res.data}
        // })
        // getPersonnelByOrgId().then(res => {
        //   data.warningList = {...data.warningList,crisisPersonList: res.data}
        // })
      }
    }).catch((err) => {
      console.log(err);
    });

};
const getSexList = () => {
  getSelectSexByOrgId().then(res => {
    data.crisisSexList =  res.data
  })
}
const getPersonnelList = () => {
  getPersonnelByOrgId().then(res => {
    data.crisisPersonList = res.data
  })
}
const setEquipment = (code) => {
  selectLargeScreenEquipment(code).then((res) => {
    data.statisList[0].num = res.data.equipmentNum + "台";
    data.statisList[1].num = res.data.orgNum + "个";
    data.statisList[2].num = res.data.useNum + "人";
    data.statisList[3].num = res.data.useCount + "次";
    data.trendChartList = res.data.trendChartList;
  });
};
const selectLargeScreenW = () => {
  selectLargeScreenWatch().then((res) => {
    data.statisListsl[0].num = res.data.activationNum + "台";
    data.statisListsl[1].num = res.data.orgNum + "个";
    data.statisListsl[2].num = res.data.bindingNum + "个";
    data.trendChartList = res.data.trendChartList;
  });
};
</script>

<style lang="scss" scoped>
.container {
  display: flex; /* 启用Flexbox布局 */
  width: 100vw;
  height: 100vh; /* 容器高度占满视口高度 */
}

.sidebar {
  flex: 1; /* 侧边栏占据剩余空间 */
  // border:1px solid #f4f4f4; /* 侧边栏背景颜色 */
  min-width: 445px;
  margin: 52px 0 28px; /* 内边距 */
  .topNumList {
    width: 100%;
    height: 10%;
    min-height: 82px;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    .disflex {
      display: flex;
      width: 50%;
    }
    .label {
      font-family: Alibaba PuHuiTi 2;
      font-weight: normal;
      font-size: 16px;
      color: #569edc;
      line-height: 2.5;
    }
    .value {
      font-family: YouSheBiaoTiHei;
      font-weight: 400;
      font-size: 30px;
      color: #0effff;
      opacity: 0.8;
    }
  }
  .everyEchars {
    width: 100%;

    height: 28%;
    min-width: 440px;
    min-height: 244px;
    .titbg {
      width: 100%;
      min-height: 50px;
      background: url("@/assets/bigScreen/everyTit.png") no-repeat;
      background-size: 100% 100%;
      .echarsTit {
        margin-left: 35px;
        line-height: 2;
        font-family: Alibaba PuHuiTi 2;
        font-weight: bolder;
        font-size: 21px;
        color: #ffffff;
        background: linear-gradient(#c0f3ff 36%, #effcfe 45%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
    }
  }
}

.main {
  flex: 2; /* 中间区域占据较大空间 */
  // border:1px solid #ddd; /* 中间区域背景颜色 */
  min-width: 890px;
  padding: 0.5vw; /* 内边距 */
  margin-bottom: 3vh;
  .tit {
    font-size: 30px;
    font-family: YouSheBiaoTiHei;
    font-weight: 400;

    width: 100%;
    background: linear-gradient(#91ebff 30%, #fff 62%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .allTit {
    font-size: 2rem;
    text-align: center;
    width: 100%;
    line-height: 1.5;
  }
  .centerTit {
    height: 11vh;
    height: 104px;
    display: flex;
    align-items: center;
    text-align: center;
    width: 100%;
    background: url("@/assets/bigScreen/cenTit.png") no-repeat;
    background-size: 870px 104px;
  }
}

.right {
  margin-left: auto; /* 右侧区域推至最右端 */
  margin-right: 67px;
}
.left {
  margin-left: 67px;
}
.h31 {
  height: 31vh;
  min-height: 280px !important;
}
.rightBottom {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px dashed #152b4b;

  .every {
    width: 25%;
    font-family: Alibaba PuHuiTi 2;
    font-weight: normal;
    font-size: 14px;
    color: #c8daff;
    line-height: 15px;
    font-style: italic;
    text-align: center;
  }
}

.map {
  width: 100%;
  min-height: 50vh;
}
.bottom {
  width: 100%;

  margin-top: 12px;
  .titbg {
    width: 100%;
    min-height: 50px;
    background: url("@/assets/bigScreen/longEveryTit.png") no-repeat;
    background-size: 100% 100%;
    .echarsTit {
      margin-left: 35px;
      line-height: 2;
      font-family: Alibaba PuHuiTi 2;
      font-weight: bolder;
      font-size: 21px;
      color: #ffffff;
      background: linear-gradient(#c0f3ff 36%, #effcfe 45%);
      // background: linear-gradient(#0EC5EC 50%,#EFFCFE 50%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .fwz {
    overflow-x: auto;
    display: flex;
    .items {
      width: 200px;
      min-height: 39px;
      line-height: 2;
      text-align: center;
      margin: 0.5vw 0.5vw 0 0.5vw;
      padding: 0 1.1vw;
      cursor: pointer;
    }
    .leftNum {
      width: 40%;
      height: 17vh;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      margin-top: 2vh;
      .everyNum {
        display: flex;
        width: 45%;
        margin: 5px;
        img {
          width: 60px;
          height: auto;
        }
        .num {
          font-family: Alibaba PuHuiTi 2;
          font-weight: normal;
          font-size: 14px;
          line-height: 2;
          color: #c8daff;
          font-style: italic;
        }
      }
    }
    .rightRate {
      width: 60%;
      min-height: 21vh;
    }
  }
}

.active {
  color: #43c0ff;
  background: url("@/assets/bigScreen/active.png") no-repeat;
  background-size: 100% 100%;
}
.noActive {
  color: #8894a2;
  background: url("@/assets/bigScreen/noActive.png") no-repeat;
  background-size: 100% 100%;
}
:deep(.el-dropdown .el-dropdown-link) {
  font-size: 16px;
  color: #fff !important;
  line-height: 2;
  text-align: center;

  cursor: pointer;
}
.two {
  white-space: nowrap;

  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bottomss {
  height: 20vh;
  overflow-y: auto;
}
.wlsb {
  width: 46vw;
  white-space: nowrap; /* 保证内容在一行显示，不换行 */
  text-overflow: ellipsis; /* 当内容超出容器宽度时显示省略号 */
  overflow: auto;
}
</style>

<style>
/* 为了更改滚动条的颜色，你需要先隐藏默认的滚动条 */
::-webkit-scrollbar {
  width: 3px; /* 设置滚动条的宽度 */
  height: 3px; /* 设置滚动条的高度 */
}

/* 可选：为滚动条轨道设置颜色 */
::-webkit-scrollbar-track {
  background: #0e1e32; /* 设置轨道的背景颜色 */
}

/* 主要的滚动条设置 */
::-webkit-scrollbar-thumb {
  background: #0e1e32; /* 设置滚动条的颜色 */
}

/* 当鼠标悬停在滚动条上时 */
::-webkit-scrollbar-thumb:hover {
  background: #223f70; /* 更改鼠标悬停时滚动条的颜色 */
}
/* .overyAuto{
  height: 100vh;

  padding-bottom: 4vh;
  overflow-y: auto;
} */
.overAuto {
  overflow: auto;
  display: flex;
  background: url("@/assets/bigScreen/bgImage.png");
  width: 100vw;
  height: 100vh;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-size: 1920px 1080px;
}
</style>
