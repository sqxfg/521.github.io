<template>
  <div class="container"  >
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
          <div class="echarsTit">近一年预警人员统计分析</div>
        </div>
        <warningPersonnel :list="data.warningList"></warningPersonnel>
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
        <bigScreenMap :subordinateLimitation="data.subordinateLimitation"></bigScreenMap>
      </div>
      <div class="bottom" v-if="data.equipment!=0">
        <div class="titbg">
          <div class="echarsTit">物联设备使用统计分析</div>
        </div>
        <div class="fwz" style="margin-bottom: 1vh">
          <div
            class="items"
            v-for="(item, index) in data.fwzList"
            :key="index"
            @click="setData(index,item.code)"
            :class="data.fwzItem == index ? 'active' : 'noActive'"
          >
          <el-dropdown v-if="item.code=='-1'">
        <span class="el-dropdown-link" >
          全部
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item   @click="setData('-1',item.code)"  v-for="(item, index) in data.largeScreenEquipmentList" :key="index">{{ item.name }}</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
       
            <span v-else>{{ item.name }}</span>
          </div>
        </div>
        <div class="fwz">
          <div class="leftNum">
            <div
              class="everyNum"
              v-for="(item, index) in data.statisList"
              :key="index"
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
      <div class="bottom" v-else-if="data.subordinateLimitation!=1">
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
            class="rightBottom "
          >
          <el-tooltip
        class="box-item"
        effect="dark"
        v-if="item.deptName.length>6"
        :content=" item.deptName "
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
        <organizations    :list="data.tissueList"  :ids="'organId'"></organizations>
      </div>
    </div>
    <div class="sidebar right">
      <div class="topNumList" style="margin-left: -1vw">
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
        <div class="titbg"><div class="echarsTit">科普浏览量分析统计</div></div>
        <popularScience :list="data.popularList"></popularScience>
      </div>
      <div class="everyEchars">
        <div class="titbg">
          <div class="echarsTit">近一年预约人数趋势图</div>
        </div>
        <trendsAssessAct
          :ids="'threndId'"
          :list="data.assessActList"
        ></trendsAssessAct>
      </div>
      <div class="everyEchars h31" v-if="data.equipment!=0&&data.subordinateLimitation!=1">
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
            class="rightBottom "
          >
          <el-tooltip
        class="box-item"
        effect="dark"
        v-if="item.deptName.length>6"
        :content=" item.deptName "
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
</template>
  
  <script setup>
import { onMounted, reactive, ref } from "vue";
import { selectLargeScreen,selectLargeScreenEquipment  } from "@/api/dataAnalysis";
import personnelStatus from "./components/personnelStatus.vue";
import doubleFoldLineEchars from "./components/doubleFoldLineEchars.vue";
import warningPersonnel from "./components/warningPersonnel.vue";
import trendsAssessAct from "./components/trendsAssessAct.vue";
import popularScience from "./components/popularScience.vue";
import mentalHealth from "./components/mentalHealth.vue";
import organizations from "./components/organization.vue";
import bigScreenMap from "./components/map.vue";
import equipmentStatus from "./components/equipmentStatus.vue";
import {
		getStorage
	} from "@/utils/auth";
const data = reactive({
  screenName:'心理健康大数据中心',//大屏标题
  trendChartList:{},
  equipment: 0,
  subordinateLimitation: null,
  jsonData: {},
  sexList: {},
  rem: "2rem",
  tissueList:null,
  popularList: {},
  leftNumList: [
    { label: "附属单位数量", value: "12345678" },
    { label: "咨询师数量", value: "12345678" },
    { label: "档案数量", value: "12345678" },
    { label: "咨询师配比", value: "1:1" },
  ],
  peopleNum: "123456789",
  rightNumList: [
    { label: "测评活动数量", value: "12345678" },
    { label: "测评人数", value: "12345678" },
    { label: "报告数量", value: "12345678" },
    { label: "预警人数", value: "12345678" },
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
  largeScreenEquipmentList:[],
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
  detachmentList: [
    {
      deptName: "名称",
      peopleTotal: "50",
      peopleWarning: "10",
      peopleWarningRate: "20%",
    },
  ],
});

const setData = (index,code) => {
  data.fwzItem = index;
  if(code=='-1'){

    return
  }

  setEquipment(code)
};
onMounted(() => {
  data.screenName=getStorage('orgName')+'心理健康大数据中心'
  let length = data.screenName.length;
  setTitlelength(length);
  getEvery();
});
const setTitlelength = (length) => {
  if (length > 18) {
    data.rem = Number(-0.05 * length) + 2.9 + "rem";
  } else {
    data.rem = "2rem";
  }
};
const getEvery = () => {
  selectLargeScreen()
    .then((res) => {
      if (res.data) {
        let largeList = JSON.parse(res.data.jsonData);
        console.log(largeList)
        data.subordinateLimitation = largeList.subordinateLimitation;
        data.equipment = largeList.equipment;
        data.largeScreenEquipmentList=largeList.largeScreenEquipmentList
        if( data.largeScreenEquipmentList.length>4){
          data.fwzList=largeList.largeScreenEquipmentList.slice(0,4)
          data.fwzList.push({
          name:'全部',
          code:'-1'
        })
        setData(0,data.fwzList[0].code)
        }else if(data.largeScreenEquipmentList.length>0){
          data.fwzList=largeList.largeScreenEquipmentList 
          setData(0,data.fwzList[0].code)
        }else{

        }

  if(data.subordinateLimitation==1){
    data.leftNumList = [
          {
            label: "管理员人数",
            value: largeList.largeScreenUp.adminNum,
          },
          { label: "咨询师数量", value: largeList.largeScreenUp.counselorNum },
          { label: "档案数量", value: largeList.largeScreenUp.fileNum },
          {
            label: "咨询师配比",
            value: largeList.largeScreenUp.counselorRatio,
          },
        ]
  }else{
    data.leftNumList = [
          {
            label: "附属单位数量",
            value: largeList.largeScreenUp.subsidiaryUnit,
          },
          { label: "咨询师数量", value: largeList.largeScreenUp.counselorNum },
          { label: "档案数量", value: largeList.largeScreenUp.fileNum },
          {
            label: "咨询师配比",
            value: largeList.largeScreenUp.counselorRatio,
          },
        ]
  }
 
          data.peopleNum = largeList.largeScreenUp.totalNum;
        data.rightNumList = [
          {
            label: "测评活动数量",
            value: largeList.largeScreenUp.evaluationNum,
          },
          {
            label: "测评人数",
            value: largeList.largeScreenUp.evaluationPeopleNum,
          },
          { label: "报告数量", value: largeList.largeScreenUp.reportNum },
          { label: "预警人数", value: largeList.largeScreenUp.warningNum },
        ]
          data.sexList = largeList.largeScreenSex
        data.trendsAssActivitiesList = largeList.largeScreenEvaluationList;
        data.warningList = largeList.largeScreenWarningAnalysis;
        data.popularList = largeList.languagePopular;
        data.detachmentList = largeList.largeScreenDeptList;
        data.assessActList = largeList.largeScreenAppointment;
        data.factorList = largeList.largeScreenFactorList;
        data.tissueList = largeList.largeScreenTissueList;
      }
    })
    .catch((err) => {});
}
const setEquipment =(code)=>{
  selectLargeScreenEquipment(code).then(res=>{
    data.statisList[0].num=res.data.equipmentNum+'台'
    data.statisList[1].num=res.data.orgNum+'个'
    data.statisList[2].num=res.data.useNum+'人'
    data.statisList[3].num=res.data.useCount+'次'
    data.trendChartList=res.data.trendChartList
  })
}
</script>
  
  <style lang="scss" scoped>
.container {
  display: flex; /* 启用Flexbox布局 */
  width: 100%;
  height: 100vh; /* 容器高度占满视口高度 */
  background: url("@/assets/bigScreen/bgImage.png") no-repeat;
  background-size: 100% 100%;
}

.sidebar {
  flex: 1; /* 侧边栏占据剩余空间 */
  // border:1px solid #f4f4f4; /* 侧边栏背景颜色 */
  margin: 5.5vh 0 3vh; /* 内边距 */
  .topNumList {
    width: 120%;
    height: 10%;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    margin-left: -1vw;
    .disflex {
      display: flex;
      width: 50%;
    }
    .label {
      font-family: Alibaba PuHuiTi 2;
      font-weight: normal;
      font-size: 0.8vw;
      color: #569edc;
      line-height: 2.5;
    }
    .value {
      font-family: YouSheBiaoTiHei;
      font-weight: 400;
      font-size: 1.5vw;
      color: #0effff;
      opacity: 0.8;
    }
  }
  .everyEchars {
    width: 100%;
    height: 28%;
    .titbg {
      width: 100%;
      min-height: 50px;
      background: url("@/assets/bigScreen/everyTit.png") no-repeat;
      background-size: 100% 100%;
      .echarsTit {
        margin-left: 2vw;
        line-height: 2;
        font-family: Alibaba PuHuiTi 2;
        font-weight: bolder;
        font-size: 20px;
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
  padding: 10px; /* 内边距 */
  margin-bottom: 3vh;
  .tit {
    font-size: 1.6rem;
    font-family: YouSheBiaoTiHei;
    font-weight: 400;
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
    line-height: 4;
    text-align: center;
    width: 100%;
    background: url("@/assets/bigScreen/cenTit.png") no-repeat;
    background-size: 100% 100%;
  }
}

.right {
  margin-left: auto; /* 右侧区域推至最右端 */
  margin-right: 3.6vw;
}
.left {
  margin-left: 3.6vw;
}
.h31 {
  height: 31% !important;
}
.rightBottom {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px dashed #152B4B;

  .every {
    width: 25%;
    font-family: Alibaba PuHuiTi 2;
    font-weight: normal;
    font-size: 14px;
    color: #C8DAFF;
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

  margin-top: 1.5vh;
  .titbg {
    width: 100%;
    min-height: 50px;
    background: url("@/assets/bigScreen/longEveryTit.png") no-repeat;
    background-size: 100% 100%;
    .echarsTit {
      margin-left: 2vw;
      line-height: 2;
      font-family: Alibaba PuHuiTi 2;
      font-weight: bolder;
      font-size: 20px;
      color: #ffffff;
      background: linear-gradient(#c0f3ff 36%, #effcfe 45%);
      // background: linear-gradient(#0EC5EC 50%,#EFFCFE 50%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }


  .fwz {
    display: flex;
    .items {
 
      min-height: 39px;
      line-height: 2;
      text-align: center;
      margin: 10px 5px 0 5px;
    padding: 0 20px;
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
  color: #fbfdff;
  background: url("@/assets/bigScreen/noActive.png") no-repeat;
  background-size: 100% 100%;
}
:deep(.el-dropdown .el-dropdown-link){
  font-size: 16px;
    color: #fff !important;
    line-height: 2;
      text-align: center;

      cursor: pointer;
  }
  .two{
	white-space: nowrap;

	-webkit-box-orient:vertical;
	overflow: hidden;         
	text-overflow: ellipsis;    
}

.bottomss{
height: 20vh;
  overflow-y: auto;
}
</style>