<template>
  <div>
    <div class="app-contain">
      <div class="top_tit">
        <div class="top">
          <div class="line"></div>
          <div class="bigTit">
            数据总览
            <span class="littTit"
              ></span
            >
          </div>
        </div>
        <div class="num">
          <div class="eveOne">
            <div>
              <img src="@/assets/dataAnalysis/icon/adminNum.png" alt="" />
            </div>
            <div class="rightNum">
              <div class="name">当前危机人员</div>
              <div class="eveNums">{{data.teamInterventionNum}} <span class="littles">个</span></div>
            </div>
          </div>
          <div class="eveOne">
            <div>
              <img src="@/assets/dataAnalysis/icon/peopleNum.png" alt="" />
            </div>

            <div class="rightNum">
              <div class="name">历史解除人员</div>
              <div class="eveNums">{{data.entityInterventionNum}} <span class="littles">个</span></div>
            </div>
          </div>
        </div>
      </div>
      <div class="cen_echar">
        <div class="every">
          <div class="topLine h20">
            <div style="display: flex">
              <div class="line"></div>
              <div class="bigTit">人员男/女危机情况统计图</div>
            </div>
          </div>
          <div>
            <crisisorgPerson :ids="'warningDataId'"  :list="data.warningData"></crisisorgPerson>
          </div>
        </div>
        <div class="every">
          <div class="topLine h20">
            <div style="display: flex">
              <div class="line"></div>
              <div class="bigTit">人员危机情况占比图</div>
            </div>      
          </div>
          <div>
            <crisisPersonStatistics :ids="'interveneId'"  :list="data.InterveneList"></crisisPersonStatistics>
          </div>
        </div>
      </div>
      <div class="cen_echar">
        <div class="bottom">
          <div class="topLine h20">
            <div style="display: flex">
              <div class="line"></div>
              <div class="bigTit">各组织危机人员统计图</div>
            </div>      
                <div class="littTit">只展示该单位下所有的一级组织名称及组织内含有的所有危机人员</div>
          </div>
          <div>
            <crisiszhu :ids="'warningId'" :list="data.warningList"  ></crisiszhu>
          </div>
        </div>
  
      </div>
    </div>
  </div>
</template>
<script setup>
import crisisorgPerson from "./echars/crisisorgPerson";
import crisiszhu from "./echars/crisiszhu.vue";
import crisisPersonStatistics from "./echars/crisisPersonStatistics.vue";
import { onMounted, reactive } from "vue";
import { getCrisisOrgPersonNum,getPersonnelByOrgId,getSelectSexByOrgId,CrisisOrgPersonTotal } from '@/api/crisis'
import { selectWarningIntervention,selectHeartTalkInterveneWarning,selectInterventionTissue,selectIntervention} from "@/api/dataAnalysis";
const scaleList = [{ scaleName: "行为量表", pro: 50, num: "35" }];
const data=reactive({
  warningData:{},
  InterveneList:{},
  warningList:{},
  teamInterventionNum:0,
  synthesisInterventionNum:0,
  entityInterventionNum:0,
})

onMounted(()=>{
    crisisPersonAccount()
    CrisisOrgPersonNum()
    crisisSexNum()
    getCrisisPersonTotal()
  }
)

const getCrisisPersonTotal = () => {
  CrisisOrgPersonTotal().then(res => {
    data.teamInterventionNum=res.data.crisisPersonnelNum 
    data.entityInterventionNum=res.data.dismissedPersonnelNum  
  })
}

const  crisisSexNum=()=>{
  getSelectSexByOrgId().then(res=>{
    console.log(res,'res');
    let arr1 = [],arr2 = [],arr3 = []
    res.data.forEach(item => {
      arr1.push(item.grade)
      arr2.push(item.femaleCount)//男
      arr3.push(item.maleCount)//女
    })
    data.warningData={
      xName:'',
      yName:'',
      listOne:{
          data:arr2,
          name:'男',
      },
      listTwo:{
          data:arr3,
          name:'女'
      },
      listThree:arr1,
    }
  })
}

const crisisPersonAccount = () => {
  getPersonnelByOrgId().then(res => {
    if(res.data){
      data.InterveneList=[
        {name:'正常',value:res.data.normalNum,labelLine:{length:10,length2:10}},
        {name:'关注',value:res.data.attentionNum,labelLine:{length:20,length2:10}},
        {name:'风险',value:res.data.riskNum,labelLine:{length:25,length2:10}},
        {name:'高危',value:res.data.highRiskNum,labelLine:{length:30,length2:10}},
        {name:'管控',value:res.data.controlAndManagementNum,labelLine:{length:30,length2:10}},
      ]
    }
  })
}

const CrisisOrgPersonNum = () => {
  getCrisisOrgPersonNum().then( res => {
    if(res.data){
      let list = res.data
        let arr1=[], arr2=[]
        list.forEach(el=>{
          arr1.push(el.strName)
          arr2.push(el.num)

        })
        data.warningList={
            listOne:{
                data:arr2,
                name:'人数'
            },
            listThree:arr1,
        }
    }
  })
}





</script>
<style lang="scss" scoped>
.topLine {
  display: flex;
  height: 25px;
  justify-content: space-between;
}
.top {
  display: flex;
  height: 50px;
}
.line {
  width: 4px;
  margin-top: 5px;
  height: 19px;
  background: #3794fe;
  border-radius: 3px 3px 3px 3px;
}
.bigTit {
  margin-left: 0.3vw;
  font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
  font-weight: normal;
  font-size: 21px;
  color: #282d30;
  line-height: 29px;
  font-style: normal;
  text-transform: none;
}
.littTit {
  font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
  font-weight: normal;
  font-size: 13px;
  color: #9ba2ab;
  line-height: 21px;
  text-align: left;
  font-style: normal;
  text-transform: none;
}
.app-contain {
  margin: 0.5vh 0.3vw;
  width: 88.3vw;
  height: 100vh;
  overflow-y: auto !important;
  .top_tit {
    width: 100%;
    height: 18.5vh;
    background-color: #fff;
    box-shadow: 0px 2 4px 0px rgba(0, 0, 0, 0.02);
    border-radius: 5px 5px 5px 5px;
    padding: 2.1vh 1vw;

    .num {
      display: flex;
      width: 90%;
      margin: 0 auto;
      justify-content: space-around;
      .eveOne {
        display: flex;
        margin-left: 15px;
      }
      img {
        width: 71px;
      }
      .rightNum {
        display: flex;
        flex-direction: column;
        margin-left: 15px;
        .name {
          font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
          font-weight: normal;
          font-size: 16px;
          color: #1d2129;
          line-height: 26px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
        .eveNums {
          margin-top: 9px;
          font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
          font-weight: normal;
          font-size: 29px;
          color: #1d2129;
          line-height: 34px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
        .littles {
          font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
          font-weight: normal;
          font-size: 16px;
          color: #4e5969;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
      }
    }
  }
  .cen_echar {
    display: flex;
    justify-content: space-between;

    margin-top: 2.1vh;
    overflow-y: auto;
    .bottom{
        width: 100%;
        height: 35.7vh;
        padding: 2.1vh 1vw;
      background: #fff;
      box-shadow: 0px 2 4px 0px rgba(0, 0, 0, 0.02);
      border-radius: 5px 5px 5px 5px;
      .top {
        height: 15px !important;
      }
    }
    .every {
      width: 49.3%;
      padding: 2.1vh 1vw;
      height: 35.7vh;
      background: #fff;
      box-shadow: 0px 2 4px 0px rgba(0, 0, 0, 0.02);
      border-radius: 5px 5px 5px 5px;
      .top {
        height: 15px !important;
      }
    }
  }
}
.h20 {
  height: 20px;
}
.diflex {
  display: flex;
}
.scale {
  margin: 10px 0 5px;
}
.el-progress--line {
  margin: 5px 15px 15px;
  max-width: 600px;
  width: 35vw;
}
.mb15 {
  margin-bottom: 15px;
}
</style>
