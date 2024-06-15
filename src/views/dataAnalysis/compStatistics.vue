<template>
    <div>
        <div  class="app-contain">
                <div class="top_tit">
      <div class="top">
        <div class="line"></div>
           <div class="bigTit">数据总览 <span class="littTit">数据只统计近一年(12个月)的咨询预约数据</span> </div>
        
      </div>
      <div  class="num">
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/peopleNum.png" alt=""></div>
            <div class="rightNum">
                <div  class="name">人员数量</div>
                <div  class="eveNums">{{data.peopleNum}} <span class="littles">个</span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/adminNum.png" alt=""></div>
            <div class="rightNum">
                <div class="name">管理员数量</div>
                <div  class="eveNums">{{ data.adminNum }} <span  class="littles">个</span></div>
            </div>
        </div>
      </div>
                </div>
                <div class="cen_echar">
                        <div class="every">
                            <div class="top">
        <div class="line"></div>
           <div class="bigTit">人员名册数据统计 </div>

      </div>
      <div>
        <huanEchars :ids="'peopleId'"  :list="data.personRollList" ></huanEchars>
      </div>

        
                            
                        </div>
                        <div class="every">
                            <div class="top">
        <div class="line"></div>
           <div class="bigTit">管理员数据统计 </div>

      </div>
      <div>
        <huanEchars   :ids="'adminId'"  :list="data.adminList" ></huanEchars>
      </div>

        
                            
                        </div>
                  
                    </div>
                    <div class="cen_echar">
                        <div class="every">
                            <div class="topLine">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit">单位预警人数统计 </div>
                                </div>
           <div class="littTit">
            只统计个体测评和团体测评的预警人员数据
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
                       <div class="bigTit">心理预约数据统计 </div>
                                </div>
           <div class="littTit">
            只统计数据预约成功并到访的数据记录；失约等无效数据不统计在内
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
import {getPersonSynthesis,getAdministratorSynthesis} from '@/api/dataAnalysis'
import { onMounted, reactive } from 'vue';

const data=reactive({
    peopleNum:'',//人员数量
    adminNum:'',//管理员数量
    personRollList:[],//人员列表
    adminList:[],//管理员列表
})



onMounted(()=>{
    setpeopleData()
    setAdminData()
})
const  setpeopleData=()=>{
    getPersonSynthesis().then(res=>{
    data.peopleNum=res.data.personNum
    let lists=[]
     let list= res.data.personRollList.filter(el=>el.peopleNum!=0).sort(compare("peopleNum"))
        if(list.length>7){
            lists=list.slice(0,7)
            lists.push({
             roleName:'其他',
            peopleNum:list.slice(7,list.length).reduce((a,b)=>a+Number(b.peopleNum),0)
        })
        }else{
            lists=list
            console.log(lists)
        }
        lists.forEach(el => {
      data.personRollList.push({
    value:el.peopleNum,
    name:el.roleName
  })
});

       
    })
}
const setAdminData=()=>{
    getAdministratorSynthesis().then(res=>{
        data.adminNum=res.data.personNum
    let lists=[]
     let list= res.data.personRollList.filter(el=>el.peopleNum!=0).sort(compare("peopleNum"))
        if(list.length>7){
            lists=list.slice(0,7)
            lists.push({
             roleName:'其他',
            peopleNum:list.slice(7,list.length).reduce((a,b)=>a+Number(b.peopleNum),0)
        })
        }else{
            lists=list
            console.log(lists)
        }
        lists.forEach(el => {
      data.adminList.push({
    value:el.peopleNum,
    name:el.roleName
  })
});

    })
}
const compare=(property)=>{
  return function (a, b) {
    var value1 = a[property];
    var value2 = b[property];
    return  value2 - value1;
  }
}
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
</style>
