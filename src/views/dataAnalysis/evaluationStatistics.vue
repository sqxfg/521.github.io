<template>
    <div>
        <div  class="app-contain">
                <div class="top_tit">
      <div class="top">
        <div class="line"></div>
           <div class="bigTit">数据总览 <span class="littTit">数据仅统计近一年十二个月份的数据；包含所有的测评活动数据</span> </div>
        
      </div>
      <div  class="num">
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/adminNum.png" alt=""></div>
            <div class="rightNum">
                <div  class="name">团体测评总数</div>
                <div  class="eveNums">234575 <span class="littles"></span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/peopleNum.png" alt=""></div>
      
            <div class="rightNum">
                <div class="name">个体测评总数</div>
                <div  class="eveNums">234575 <span  class="littles"></span></div>
            </div>
        </div>
      </div>
                </div>
                <div class="cen_echar">
                        <div class="every">
                            <div class="topLine h20">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit">近一年测评量表使用情况排行榜 </div>
                                </div>
           <div class="littTit">
            只统计团体测评活动数据
           </div>

      </div>
      <div>
        <ZhuEchars   :ids="'yearAllEval'"></ZhuEchars>
      </div>

        
                            
                        </div>
                        <div class="every">
                            <div class="top">
        <div class="line"></div>
           <div class="bigTit">近一年团体测评活动状态统计 </div>

      </div>
      <div>
        <huanEcharsTwo   :ids="'yearAllEvalState'"></huanEcharsTwo>
      </div>

        
                            
                        </div>
                  
                    </div>
                    <div class="cen_echar">
                        <div class="every">
                            <div class="topLine  mb15">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit">近一年测评量表使用情况排行榜 </div>
                                </div>
           <div class="littTit">
            
           </div>

      </div>
      <div>
 

  
        <div  v-for="(item,index) in  scaleList" :key="index">
          <div class="diflex scale">
            <div class="scaleName">{{item.scaleName}}</div>
            <el-progress :text-inside="true" :stroke-width="15" :percentage="item.pro" />
            <div  class="scaleNum">{{item.num}}</div>
          </div>
   
        </div>
      </div>

        
                            
                        </div>
                        <div class="every">
                            <div class="topLine">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit" style="width: 20vw;">心理健康与行为问题统计分析
</div>
                                </div>
           <div class="littTit">
            数据统计 中学生心理健康量表（MSSMHS）；中小学生心理健康量表；

症状自评量表（SCL-90）(青少年版)三个量表中不同的维度以及对应因子预警人数统计
           </div>

      </div>
      <div>
        <ZhuEchars   :ids="'sAnalysisIssues'"></ZhuEchars>
      </div>

        
                            
                        </div>
                  
                    </div>
        </div>
    </div>
</template>
<script setup>
import huanEchars from './echars/huanEchars'
import ZhuEchars from './echars/zhuEchars.vue';
import huanEcharsTwo from './echars/huanEcharsTwo.vue'
const  scaleList=[
    {scaleName:'行为量表',
        pro:50,
        num:'35',
}
]
</script>
<style lang="scss" scoped>
.topLine{
    display: flex;
            height: 25px;
            justify-content: space-between;  
}
       .top{
            display: flex;
            height: 50px;


        }
        .line{
            width: 4px;
            margin-top: 5px;
height: 19px;
background: #3794FE;
border-radius: 3px 3px 3px 3px;
        }
        .bigTit{
            margin-left:0.3vw;
            font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 21px;
color: #282D30;
line-height: 29px;
font-style: normal;
text-transform: none;

        }
        .littTit{
            font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 13px;
color: #9BA2AB;
line-height: 21px;
text-align: left;
font-style: normal;
text-transform: none;
        }      
.app-contain{
    margin: 0.5vh   0.3vw ;
    width: 88.3vw;
    height: 100vh;
    overflow-y: auto !important;
    .top_tit{
        width: 100%;
        height: 18.5vh;
        background-color: #fff;
        box-shadow: 0px 2 4px 0px rgba(0,0,0,0.02);
        border-radius: 5px 5px 5px 5px;
        padding:2.1vh  1vw ;

 
        .num{
            display: flex;
            width: 60%;
            margin: 0 auto;
            justify-content: space-between;
            .eveOne{
                display: flex;
                margin-left: 15px;
            }
            img{
                width: 71px;
            }
            .rightNum{
                display: flex;
                flex-direction:column;
                margin-left: 15px;
                .name{
                    font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;
color: #1D2129;
line-height: 26px;
text-align: left;
font-style: normal;
text-transform: none;
                }
                .eveNums{
                    margin-top: 9px;
                    font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 29px;
color: #1D2129;
line-height: 34px;
text-align: left;
font-style: normal;
text-transform: none;
                }
                .littles{
                    font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;
color: #4E5969;
text-align: left;
font-style: normal;
text-transform: none;
                }
            }
        }

    }
    .cen_echar{
     display: flex;
     justify-content: space-between;

     margin-top: 2.1vh ;
     overflow-y: auto;
     .every{
        width: 49.3%;
        padding:2.1vh  1vw ;
        height: 35.7vh;
        background: #fff;
        box-shadow: 0px 2 4px 0px rgba(0,0,0,0.02);
border-radius: 5px 5px 5px 5px;
.top{
    height: 15px !important;
}
     }
    }
}
.h20{
    height: 20px;
}
.diflex{
    display: flex;

}
.scale{
    margin: 10px 0 5px; 
}
.el-progress--line {
  margin:5px 15px 15px;
  max-width: 600px;
  width: 35vw;

}
.mb15{
    margin-bottom: 15px;
}
</style>
