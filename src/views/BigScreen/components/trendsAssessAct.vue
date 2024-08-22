





<template>
    <div>
        <div  class="topEve">
            <div class="topTitles">
         <div class="leftT">累计排班：</div>
         <div class="cenT">{{data.schedulingDay}}</div>
         <div class="leftT">天</div>
        </div>
        <div class="topTitles">
         <div class="leftT">累计预约：</div>
         <div class="cenT">{{data.appointmentNum}}</div>
         <div class="leftT">人</div>
        </div>   

        </div>
        <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:100%;"></div>
    </div>

</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted,reactive,watch } from 'vue';
let mychartss=echarts

const props = defineProps({
    ids:{
	     type: String,
	     default: null
	   },
     list:{
      type: Object,
      default: null
     },
 	});
  
   watch(()=>props.list,(newValue,oldValue)=>{
data.appointmentNum=newValue.appointmentNum
data.schedulingDay=newValue.schedulingDay
let lists={
  
  listOne:{
      data:[],
      name:'人数',
  },

  listThree:{
      data:[],
      name:'月份'
  },
}
let personnelYearList=newValue.personnelYearList
personnelYearList.forEach(el=>{
  lists.listOne.data.push(el.peopleNum)
  lists.listThree.data.push(el.year)
  
})


drawLine(lists)


},{deep:true})

const data=reactive({
  appointmentNum: "0",
  schedulingDay: "0",
})

onBeforeUnmount(()=>{
    mychartss.dispose
})

const  drawLine=(list)=>{
                let myChart = echarts.init(document.getElementById(props.ids))
                // 直方图
                myChart.setOption({
                    grid: {
     
        bottom: '40%',  // 距离底部的距离
        top:'10%'
     
    },
 
                    tooltip: {
        // 触发类型，默认数据触发，可选为：'item' | 'axis'
        trigger: 'axis'
    },
    xAxis: {

     name: list.listThree.name,
      type: 'category',
      data: list.listThree.data,
      axisLabel:{
            show: true, // 确保标签显示
            rotate: 35, // 旋转标签可以节省空间
        

        },
    },
    legend: {
      icon: 'rectangle', // 设置图例为矩形形状
top:'1%',
right:'2%',

textStyle: {
        color: '#B5C5D4' // 修改图例文字颜色为红色
      }
},
    yAxis: {
      axisLine: {
              show: true,
              lineStyle: {
                color: "#6E7079",
              },
            },
      splitLine: {
            show: true,
            lineStyle: {
                color: '#274463', // 网格线颜色
                type: 'dashed' // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
            }
        },
         
        // 设置最小整数尺寸，保证轴的标签始终为整数
        minInterval: 1,
      type: 'value'
    },
    series: [
      {
        name: list.listOne.name,
        data:list.listOne.data,
        itemStyle: {
          color: '#2d90ff' // 这里设置折线颜色
        },

        lineStyle: {//设置线条颜色
		                	  normal: {
		                	    color: '#2d90ff',// 折线线条颜色 偏蓝色
		                	  }
                            },
                            areaStyle: { // 区域填充样式。设置后显示成区域面积图。
                              
                        color: { // 填充的颜色 -- 自定义区域渐变颜色
                            type: 'linear',
                            x: 1,
                            y: 1,
                            x2: 1,
                            y2: 0,
                            colorStops: [
                                {
                                    offset: 0,
                                    color: 'transparent' 
                                },
                                {
                                    offset: 1,
                                    color: '#2d90ff'
                                }
                            ]
                        }
                    },

        type: 'line'
      },  
    ]
  },true)
            }

</script>
<style lang="scss" scoped>
.chartsItem{
  min-height: 19vh
  }
  .topEve{
    display: flex;
    justify-content: space-between;
    padding: 0 10px;
    .topTitles{
        width: 45%;
        display: flex;
    justify-content: space-between;
        background: url('@/assets/bigScreen/reservationNum.png')  no-repeat; 
        background-size: 100% 100%;
        line-height: 2;
        padding: 2px 8px;
        color: #fff;
        .leftT{
            font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 0.5vw;
color:#AEC3DC;
margin-top: 0.7vh;
        }
        .cenT{
            font-family: YouSheBiaoTiHei;
font-weight: 400;
font-size: 0.8vw;
color: #0EFFFF;
margin-top: 0.1vh;
opacity: 0.8;
background: linear-gradient(#0EC5EC 36%,#31BEFF 36%,#EFFCFE 36%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;



        }
    }
  }
</style>




