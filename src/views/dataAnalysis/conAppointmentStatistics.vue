<template>
    <div>
        <div  class="app-contain">
                <div class="top_tit">
      <div class="top">
        <div class="line"></div>
           <div class="bigTit">数据总览 <span class="littTit">数据只统计近一年（12个月）的咨询预约数据</span> </div>
        
      </div>
      <div  class="num">
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/peopleNum.png" alt=""></div>
            <div class="rightNum">
                <div  class="name">预约总人数</div>
                <div  class="eveNums">{{data.consultTotal}} <span class="littles">个</span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/adminNum.png" alt=""></div>
            <div class="rightNum">
                <div class="name">预约次数</div>
                <div  class="eveNums">{{ data.consultFrequency }} <span  class="littles">个</span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/manNum.png" alt=""></div>
            <div class="rightNum">
                <div  class="name">男性预约次数占比</div>
                <div  class="eveNums">{{data.manPro}} <span class="littles">%</span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/womanNum.png" alt=""></div>
            <div class="rightNum">
                <div class="name">女性预约次数占比</div>
                <div  class="eveNums">{{ data.womanPro }} <span  class="littles">%</span></div>
            </div>
        </div>
      </div>
                </div>
                <div class="cen_echar">
                        <div class="every">
                            <div class="top">
        <div class="line"></div>
           <div class="bigTit">近一年咨询预约人数统计</div>

      </div>
      <div>
        <ZhuEchars   :ids="'yyPeople'" :list="data.yyList"></ZhuEchars>
      </div>

        
                            
                        </div>
                        <div class="every">
                            <div class="top">
        <div class="line"></div>
           <div class="bigTit">男女占比统计 </div>

      </div>
      <div>
        <yuanEchars   :ids="'sexId'"  :list="data.sexList" ></yuanEchars>
      </div>

        
                            
                        </div>
                  
                    </div>
                    <div class="cen_echar">
                        <div class="every">
                            <div class="topLine">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit">不同维度男女咨询人数统计 </div>
                                </div>
           <div class="littTit">

           </div>

      </div>
      <div>   
        <doubleZhuEchars   :ids="'noSexPeople'"   :list="data.appointmentList"></doubleZhuEchars>
      </div>

        
                            
                        </div>
                        <div class="every">
                            <div class="topLine">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit">排班人员预约统计排名情况 </div>
                                </div>
           <div class="littTit">
           统计排班人员今年接待的预约人次情况；只统计接待数量排名前五的排班人员
           </div>

      </div>
      <div  class="mgT4">
        <div  v-for="(item,index) in  data.peopTypeList" :key="index">
          <div class="diflex scale">
            <div class='indexs' >{{index+1}}</div>
            <div class="scaleName">{{item.nickName}}</div>
            <el-progress :text-inside="true" :stroke-width="15" :percentage="item.percent" />
            <div  class="scaleNum">{{item.consultNumber}}</div>
          </div>
   
        </div>
      </div>

        
                            
                        </div>
                  
                    </div>
        </div>
    </div>
</template>
<script setup>
import huanEchars from './echars/huanEchars'
import ZhuEchars from './echars/zhuEchars.vue';
import doubleZhuEchars from './echars/doubleZhuEchars.vue';
import {selectConsultPeople,getAdministratorSynthesis,selectConsultPersonYear,selectConsultDimensions,selectAppointmentScheduling} from '@/api/dataAnalysis'
import { onMounted, reactive } from 'vue';
import yuanEchars from './echars/yuanEchars.vue';

const data=reactive({
    peopleNum:'',//人员数量
    adminNum:'',//管理员数量
    personRollList:[],//人员列表
    adminList:[],//管理员列表
    sexList:[],
    manPro:0,
    manPeopleNum:0,
    womanPeopleNum:0,
    womanPro:0,
    yyList:{},//预约列表
    appointmentList:{},//    预约列表
    consultFrequency:0,
consultTotal:0,
manNumber:0,
womanNumber:0,
})



onMounted(()=>{
    setpeopleData()
    setAdminData()
    yyData()
    setAppointmentScheduling()
})
const yyData=()=>{
    selectConsultPersonYear().then(res=>{
   let arr=[], arr1=[], lists=res.data
            lists.forEach(el=>{
                arr.push(el.month+'月')
                arr1.push(el.personNum)
            })
            data.yyList={
                xName:'月份',
                yName:'人数',
                name:arr,
                value:arr1,
            }
    })
    selectConsultDimensions().then(res=>{
        if(res.data){
            let list =res.data
            let arr3=[], arr1=[], arr2=[]
            list.forEach(el=>{
          
                arr1.push(el.manPeopleNum)
                arr2.push(el.womanPeopleNum)
                arr3.push(el.dimensions)

            })
            data.appointmentList={
                listOne:{
                    data:arr1,
                    name:'男',
                },
                listTwo:{
                    data:arr2,
                    name:'女'
                },
                listThree:arr3,
            }
              console.log(res,'1')
        }
    })
   }
  const  setAppointmentScheduling=()=>{
  selectAppointmentScheduling().then(res=>{
            if(res.data){
                data.peopTypeList=res.data
            }
  })
  }
const  setpeopleData=()=>{
  selectConsultPeople().then(res=>{
    data.consultFrequency=res.data.consultFrequency
    data.consultTotal=res.data.consultTotal
    data.manNumber=res.data.manNumber
    data.womanNumber=res.data.womanNumber
    data.manPeopleNum=res.data.manPeopleNum
    data.womanPeopleNum=res.data.womanPeopleNum
    data.manPro=res.data.manNumber==0?0:Number(res.data.manNumber/res.data.consultFrequency*100).toFixed(2)
    data.womanPro=res.data.womanNumber==0?0:Number(res.data.womanNumber/res.data.consultFrequency*100).toFixed(2)
    data.sexList=[{name:'男',value:data.manPeopleNum,itemStyle: {color: '#3794FE'}},{name:'女',value:data.womanPeopleNum,itemStyle: {color: '#DE8CFE'}}]
    console.log(data.sexList)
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
.scaleName{
    width:120px
}
.indexs{
    width:30px
}
.h40v{
  
    margin-bottom:20px
}
.ovflewYauto{
    overflow-y: auto !important;
}
.mgT4{
   margin-top:  4%
}
</style>
