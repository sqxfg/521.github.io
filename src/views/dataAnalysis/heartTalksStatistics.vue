<template>
    <div>
      <div class="app-contain">
        <div class="top_tit">
          <div class="top">
            <div class="line"></div>
            <div class="bigTit">
              数据总览
              <span class="littTit"
                >数据只统计近一年（12个月）的数据</span
              >
            </div>
          </div>
          <div class="num">
            <div class="eveOne">
              <div>
                <img src="@/assets/dataAnalysis/icon/peopleNum.png" alt="" />
              </div>
              <div class="rightNum">
                <div class="name">谈话人数</div>
                <div class="eveNums">{{data.talkPeopleNum}} <span class="littles">人</span></div>
              </div>
            </div>
            <div class="eveOne">
              <div>
                <img src="@/assets/dataAnalysis/icon/talkNum.png" alt="" />
              </div>
  
              <div class="rightNum">
                <div class="name">谈话记录</div>
                <div class="eveNums">{{data.talkRecordNum}} <span class="littles">次</span></div>
              </div>
            </div>
            <div class="eveOne">
              <div>
                <img src="@/assets/dataAnalysis/icon/manNum.png" alt="" />
              </div>
  
              <div class="rightNum">
                <div class="name">谈话预警人数</div>
                <div class="eveNums">{{data.talkWarningNum}} <span class="littles">人</span></div>
              </div>
            </div>
          </div>
        </div>
        <div class="cen_echar">
          <div class="every">
            <div class="topLine h20">
              <div style="display: flex">
                <div class="line"></div>
                <div class="bigTit">谈心谈话预警人员统计分析</div>
              </div>
              <div class="littTit">数据只统计近一年（12个月）的数据</div>
            </div>
            <div>
              <ZhuEchars :ids="'yearAllEval'" :list="data.heartTalkList"></ZhuEchars>
            </div>
          </div>
          <div class="every">
            <div class="top">
              <div class="line"></div>
              <div class="bigTit">谈心谈话预警干预处理情况分析</div>
            </div>
            <div>
              <huanEcharsTwo :ids="'InterveneId'" :list="data.InterveneList"></huanEcharsTwo>
            </div>
          </div>
        </div>
        <div class="cen_echar">
          <div class="bottom">
              <div class="topLine">
                <div style="display: flex;">
                  <div class="line"></div>
              <div class="bigTit">近一年谈心谈话每月次数折线图</div>
                </div>
        
              <div>
                <div class="littTit">次数根据谈心谈话添加的记录进行统计</div>
            </div>
            </div>
            <div>
                <doubleFoldLineEchars :ids="'yearAllEvalId'" :list="data.appointmentList"></doubleFoldLineEchars>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  <script setup>
  import huanEchars from "./echars/huanEchars";
  import ZhuEchars from "./echars/zhuEchars.vue";
  import huanEcharsTwo from "./echars/huanEcharsTwo.vue";
  import { selectHeartTalk,selectHeartTalkWarning,selectHeartTalkIntervene,setAppointment} from "@/api/dataAnalysis";
import { onMounted, reactive } from "vue";
import doubleFoldLineEchars from "./echars/doubleFoldLineEchars.vue";
  const scaleList = [{ scaleName: "行为量表", pro: 50, num: "35" }];
const data=reactive({
    InterveneList:[],
    heartTalkList:{},
    appointmentList:{},
    talkWarningNum:'',
    talkPeopleNum:'',
    talkRecordNum:''
})
onMounted(() => {
    setData()
    setHeartTalkWarning()
    setHeartTalkIntervene()
    setAppment()
});
const setData=()=>{
   selectHeartTalk().then(res=>{
    console.log(res)
    data.talkPeopleNum=res.data.talkPeopleNum
    data.talkRecordNum=res.data.talkRecordNum
    data.talkWarningNum=res.data.talkWarningNum


   })
}
const  setHeartTalkWarning=()=>{
    selectHeartTalkWarning().then(res=>{
        let lists=res.data
      data.heartTalkList={
        xName:'',
        yName:'',
        value:[Number(lists.normalNum),Number(lists.mildNum),Number(lists.moderateNum),Number(lists.severeNum)],
        name:['正常','轻度','中度','重度']
      }
    })
}

const setHeartTalkIntervene=()=>{
   selectHeartTalkIntervene().then(res=>{
   data.InterveneList=[
    {name:'未处理',value:res.data.untreatedNum},
    {name:'干预中',value:res.data.interveningNum},
    {name:'已解除',value:res.data.removedNum},
    {name:'已转介',value:res.data.referralNum}
   ]
   
   })
}

const setAppment=()=>{
    setAppointment().then(res=>{
  
        if(res.data){
            let list =res.data
            let arr3=[], arr1=[], arr2=[]
            list.forEach(el=>{
                arr1.push(el.peopleNum)
                arr2.push(el.personNum)
                arr3.push(el.month+'月')

            })
            data.appointmentList={
  
                listOne:{
                    data:arr1,
                    name:'人数',
                },
                listTwo:{
                    data:arr2,
                    name:'次数'
                },
                listThree:{
                    data:arr3,
                    name:'月份'
                },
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
        justify-content: space-between;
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
  