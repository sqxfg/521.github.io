<template>
    <div>
        <div  class="app-contain">
                <div class="top_tit">
      <div class="top">
        <div class="line"></div>
           <div class="bigTit">数据总览 
            <span class="littTit"  v-if="orgNature=='0'">数据统计人员名册中的总人数（不包含禁用和已毕业用户）</span>
            <span class="littTit"  v-else>数据统计人员名册中的总人数（不包含禁用用户）</span>

         </div>
        
      </div>
      <div  class="num">
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/peopleNum.png" alt=""></div>
            <div class="rightNum">
                <div  class="name">人员名册总人数</div>
                <div  class="eveNums">234575 <span class="littles">人</span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/manNum.png" alt=""></div>
            <div class="rightNum">
                <div  class="name">男性总人数</div>
                <div  class="eveNums">234575 <span class="littles">人</span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/womanNum.png" alt=""></div>
            <div class="rightNum">
                <div class="name">女性总人数</div>
                <div  class="eveNums">234575 <span  class="littles">人</span></div>
            </div>
        </div>
      </div>
                </div>
                <div class="cen_echar">
                        <div class="every">
                            <div class="top">
        <div class="line"></div>
           <div class="bigTit">内部组织人数分布情况 </div>

      </div>
      <div>
        <huanEchars :ids="'peopleId'"></huanEchars>
      </div>

        
                            
                        </div>
                        <div class="every">
                            <div class="top">
        <div class="line"></div>
           <div class="bigTit">男女占比统计图 </div>

      </div>
      <div>
        <huanEchars   :ids="'adminId'"></huanEchars>
      </div>

        
                            
                        </div>
                  
                    </div>
                    <div class="cen_echar">
                        <div class="every">
                            <div class="topLine">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit">人员类别统计图 </div>
                                </div>
           <div class="littTit">
         
           </div>

      </div>
      <div>
        <ZhuEchars   :ids="'warningZhu'"></ZhuEchars>
      </div>

        
                            
                        </div>
                        <div class="every">
                            <div class="topLine">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit">历年人员增长情况数据分析 </div>
                                </div>
           <div class="littTit">
        
           </div>

      </div>
      <div>
        <ZhuEchars   :ids="'psyAppointment'"></ZhuEchars>
      </div>

        
                            
                        </div>
                  
                    </div>
        </div>
    </div>
</template>
<script setup>
import huanEchars from './echars/huanEchars'
import ZhuEchars from './echars/zhuEchars.vue';
import { getStorage } from "@/utils/auth";

const orgNature = getStorage("orgNature");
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
            width: 90%;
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
</style>
