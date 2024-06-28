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
              <img src="@/assets/dataAnalysis/icon/peopleNum.png" alt="" />
            </div>
            <div class="rightNum">
              <div class="name">文章总数</div>
              <div class="eveNums">
                {{ data.articleTotal }} <span class="littles"></span>
              </div>
            </div>
          </div>
          <div class="eveOne">
            <div>
              <img src="@/assets/dataAnalysis/icon/adminNum.png" alt="" />
            </div>
            <div class="rightNum">
              <div class="name">视频总数</div>
              <div class="eveNums">
                {{ data.videoTotal }} <span class="littles"></span>
              </div>
            </div>
          </div>

          <div class="eveOne">
            <div>
              <img src="@/assets/dataAnalysis/icon/audioNum.png" alt="" />
            </div>
            <div class="rightNum">
              <div class="name">音频总数</div>
              <div class="eveNums">
                {{ data.audioTotal }} <span class="littles"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="cen_echar">
        <div class="every">
            <div class="topLine">
            <div style="display: flex">
              <div class="line"></div>
              <div class="bigTit"  >平台科普资源数据统计</div>
            </div>
            <div class="littTit">数据获取本单位所有引用平台的上级单位的
和本单位的上架资源数据进行统计分析</div>
          </div>


          <div>
            <threeZhuEchars :ids="'platFormId'" :list="data.platFormList"></threeZhuEchars>
          </div>
        </div>
        <div class="every">
            <div class="topLine">
            <div style="display: flex">
              <div class="line"></div>
              <div class="bigTit" >科普标签数量统计分析图</div>
            </div>
            <div class="littTit" style="width: 60%;">数据获取本单位所有引用平台的上级单位的和本单位的上架资源
数据进行统计分析；数据统计当前实时所有数据</div>
          </div>
 


          <div>
            <ZhuEchars :ids="'popularLabelId'"  :list="data.popularLabelList"></ZhuEchars>
          </div>
        </div>
      </div>
      <div class="cen_echar h40v">
        <div class="every  h40v ovflewYauto">
          <div class="topLine">
            <div style="display: flex">
              <div class="line"></div>
              <div class="bigTit">近一个月科普标签排名情况统计分析</div>
            </div>
            <div class="littTit">数据统计近十二个月的所有数据
</div>
          </div>
          <div  class="mgT4" >
            <div v-for="(item, index) in data.popularData" :key="index">
              <div class="diflex scale">
                <div class="indexs">{{ index + 1 }}</div>
                <div class="scaleName">{{ item.tabName }}</div>
                <el-progress
                  :text-inside="true"
                  :stroke-width="15"
                  :percentage="item.proportion"
                />
                <div class="scaleNum">{{ item.total }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="every">
          <div class="topLine">
            <div style="display: flex">
              <div class="line"></div>
              <div class="bigTit">近一年每月科普浏览情况统计</div>
            </div>
            <div class="littTit">
                数据统计近十二个月的所有数据
            </div>
          </div>
          <div>
            <threeFoldLineEchars :ids="'popularMonthId'" :list="data.popularMonthList"></threeFoldLineEchars>
            

          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import threeZhuEchars from "./echars/threeZhuEchars";
import ZhuEchars from "./echars/zhuEchars.vue";
import threeFoldLineEchars from "./echars/threeFoldLineEchars.vue";
import {
    selectPopularMonth,
    selectPopularStatisticsList,
    selectPopularTags,
    selectPopularStatistics,
    selectPopularProportion,
} from "@/api/dataAnalysis";
import { onMounted, reactive } from "vue";
import yuanEchars from "./echars/yuanEchars.vue";

const data = reactive({

  articleTotal:0,
  videoTotal:0,
  audioTotal:0,
  popularData:[],
  platFormList:{},
  popularLabelList:{},
  popularMonthList:{},
});

onMounted(() => {
  setpopularLabelList()
  setData()
  setPopularMonth()
  setPopularProportion()
  setStatisticsList()

});
const setPopularMonth=()=>{
    selectPopularMonth().then(res=>{
        if(res.data){
            let list =res.data
            let arr1=[], arr2=[], arr3=[],arr4=[]
            list.forEach(el=>{
            
                arr1.push(el.articleTotal)  //文章
                arr2.push(el.audioTotal)  //音频
                arr3.push(el.videoTotal)  //视频
                arr4.push(el.month+'月')   //月份

            })
            data.popularMonthList={
                xName:'日期',
                yName:'数值',
                listOne:{
                    data:arr1,
                    name:'文章',
                },
                listTwo:{
                    data:arr2,
                    name:'音频'
                },
                listThree:{
                    data:arr3,
                    name:'视频'
                },
                listFour:{
                    data:arr4,
                    name:'月份'
                },
            }
            
        }
    })
}
const setPopularProportion=()=>{
    selectPopularProportion().then(res=>{
             data.popularData=res.data
    })
}
const setStatisticsList=()=>{
    selectPopularStatisticsList().then(res=>{
        if(res.data){
            let list =res.data
            data.platFormList={
                listOne:{
                    data:[list[0].articleTotal,list[0].videoTotal,list[0].audioTotal],
                    name:list[0].mode,
                },
                listTwo:{
                    data:[list[1].articleTotal,list[1].videoTotal,list[1].audioTotal],
                    name:list[1].mode,
                }, 
                listFour:['文章','视频','音频']
            }
            if(list.length>1){
                data.platFormList.listThree={
                    data:[list[2].articleTotal,list[2].videoTotal,list[2].audioTotal],
                    name:list[2].mode,
                }
        }
    }
    })
    console.log(data)
}
const setpopularLabelList=()=>{
    selectPopularTags().then(res=>{
        console.log(res)
        if(res.data){
            let listOne=[],listTwo=[]
            let popularData=res.data
            popularData.forEach(el=>{
                listOne.push(el.tagName)
                listTwo.push(Number(el.tagNum))
            })
data.popularLabelList={
         xName:'',
        yName:'',
        value:listTwo,
        name:listOne
  
}

        }

    })
console.log(data.popularLabelList)
}
const  setData=()=>{
    selectPopularStatistics().then((res)=>{
  data.articleTotal=res.data.articleTotal
  data.videoTotal=res.data.videoTotal
  data.audioTotal=res.data.audioTotal
    })

}

const compare = (property) => {
  return function (a, b) {
    var value1 = a[property];
    var value2 = b[property];
    return value2 - value1;
  };
};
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
.scaleName {
  width: 120px;
}
.indexs {
  width: 30px;
}
.h40v {
  margin-bottom: 20px;
}
.ovflewYauto {
  overflow-y: auto !important;
}
.mgT4{
   margin-top:  4%
}
</style>
