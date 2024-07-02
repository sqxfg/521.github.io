<template>
    <div>
        <div  class="app-contain">
                <div class="top_tit">
      <div class="top">
        <div class="line"></div>
           <div class="bigTit">数据总览 
            <span class="littTit"  v-if="orgNature==0">数据统计人员名册中的总人数（不包含禁用和已毕业用户）</span>
            <span class="littTit"  v-else>数据统计人员名册中的总人数（不包含禁用用户）</span>

         </div>
        
      </div>
      <div  class="num">
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/peopleNum.png" alt=""></div>
            <div class="rightNum">
                <div  class="name">人员名册总人数</div>
                <div  class="eveNums">{{data.peopleNumber}} <span class="littles">人</span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/manNum.png" alt=""></div>
            <div class="rightNum">
                <div  class="name">男性总人数</div>
                <div  class="eveNums">{{data.manPortNumber}} <span class="littles">人</span></div>
            </div>
        </div>
        <div class="eveOne">
            <div> <img src="@/assets/dataAnalysis/icon/womanNum.png" alt=""></div>
            <div class="rightNum">
                <div class="name">女性总人数</div>
                <div  class="eveNums">{{data.womanPortNumber}} <span  class="littles">人</span></div>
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
        <ZhuEchars   :ids="'peopleId'" :list='data.personList'></ZhuEchars>

      </div>

        
                            
                        </div>
                        <div class="every">
                            <div class="top">
        <div class="line"></div>
           <div class="bigTit">男女占比统计图 </div>

      </div>
      <div>
        <yuanEchars   :ids="'sexId'"  :list="data.sexList"  ></yuanEchars>
      </div>

        
                            
                        </div>
                  
                    </div>
                    <div class="cen_echar h40v" >
                        <div class="every h40v ovflewYauto" >
                            <div class="topLine">
                                <div  style="display: flex;">
                                    <div class="line"></div>
                       <div class="bigTit">人员类别统计图 </div>
                                </div>
           <div class="littTit">
            仅统计存在用户的人员类别
           </div>

      </div>
      <div  class="mgT4">
        <div  v-for="(item,index) in  data.peopTypeList" :key="index">
          <div class="diflex scale">
            <div class='indexs' >{{index+1}}</div>
            <div class="scaleName"  v-if="item.roleName.length<8">{{ item.roleName }}</div> 
                <el-tooltip
        class="box-item"
        effect="dark"
        :content="item.roleName"
        placement="top-start"
      >
      <div class="scaleName ovHidden"  v-if="item.roleName.length>7">{{ item.roleName }}</div> 
      </el-tooltip>

            <el-progress :text-inside="true" :stroke-width="15" :percentage=" item.percent" />
            <div  class="scaleNum">{{item.peopleNum}}</div>
          </div>
   
        </div>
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
        <foldLineEchars   :ids="'psyAppointment'"  :list='data.psyAppList'></foldLineEchars>
      </div>

        
                            
                        </div>
                  
                    </div>
        </div>
    </div>
</template>
<script setup>
import huanEchars from './echars/huanEchars'
import yuanEchars from './echars/yuanEchars'
import ZhuEchars from './echars/zhuEchars.vue';
import foldLineEchars from './echars/foldLineEchars'
import { getStorage } from "@/utils/auth";
import {selectPersonnelData,selectPersonnelTissue,selectPersonRoll,selectPersonYear  } from '@/api/dataAnalysis'
import { onMounted, reactive } from 'vue';
const orgNature = getStorage("orgNature");

const data=reactive({
    manPortNumber:0,
    peopleNumber:0,
    womanPortNumber:0,
    personList:{},
    sexList:[],
    psyAppList:{},
    peopTypeList:[
{roleName: "学生心理辅导员", peopleNum: "0",pro:0},
]
})


onMounted(()=>{
    setData()
    selectPerson()
    selectRoll()
    setPersonYear()
})

const setData=()=>{
    selectPersonnelData().then(res=>{
     data.manPortNumber=res.data.manPortNumber
     data.peopleNumber=res.data.peopleNumber
     data.womanPortNumber=res.data.womanPortNumber
     data.sexList=[{name:'男',value:data.manPortNumber,itemStyle: {color: '#3794FE'}},{name:'女',value:data.womanPortNumber,itemStyle: {color: '#DE8CFE'}}]
    })
}

const selectPerson=()=>{
    selectPersonnelTissue().then(res=>{
        let lists=res.data
        let arr=[],arr1=[]
        lists.forEach(el=>{
            arr.push(el.tissue)
            arr1.push(el.peopleNum)
        })
        data.personList={
            xName:'组织',
            yName:'人数',
           
            name:arr,
            value:arr1
        }
    })
}
const peopNumPr=(num,peopleNum)=>{
        return (Number(num)/Number(peopleNum)*100).toFixed(2)
}
const  selectRoll=()=>{
    selectPersonRoll().then(res=>{
       data.peopTypeList=res.data
  
    })
}
const setPersonYear=()=>{
    selectPersonYear().then(res=>{
        let lists =res.data
        let arr=[],arr1=[]
        lists.forEach(el=>{
            arr.push(el.year)
            arr1.push(el.peopleNum)
        })
     data.psyAppList={
        xName:'年份',
        yName:'人数',
        name:arr,
        value:arr1,
     }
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
    // overflow-y: auto !important;
    padding-bottom:35px;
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
.ovHidden{
    white-space: nowrap;

	overflow: hidden;         
	text-overflow: ellipsis;      
}
</style>
