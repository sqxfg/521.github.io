





<template>
  <div>
      <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:100%;"></div>
  </div>

</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted,watch } from 'vue';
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
 
let list ={
  xName:'日期',
  yName:'数值',
  listOne:{
    data:newValue[0].dateAndNumList.map(item => item.number),
    name:newValue[0].sourceName==0?'小程序':newValue[0].sourceName==2?'智慧心理服务站':newValue[0].sourceName==3?'快乐星球':'自助仪',
  },
  listTwo:{
    data:newValue[1].dateAndNumList.map(item => item.number),
    name:newValue[1].sourceName==0?'小程序':newValue[1].sourceName==2?'智慧心理服务站':newValue[1].sourceName==3?'快乐星球':'自助仪'
  },
  listThree:{
    data:newValue[2].dateAndNumList.map(item => item.number),
    name:newValue[2].sourceName==0?'小程序':newValue[2].sourceName==2?'智慧心理服务站':newValue[2].sourceName==3?'快乐星球':'自助仪'
  },
  listFour:{
    data:newValue[3].dateAndNumList.map(item => item.number),
    name:newValue[3].sourceName==0?'小程序':newValue[3].sourceName==2?'智慧心理服务站':newValue[3].sourceName==3?'快乐星球':'自助仪'
  },
  listFive:{
    data:newValue[0].dateAndNumList.map(item => item.date),
    name:'日期'
  },
}

drawLine(list)
},{deep:true})

onMounted(()=>{


  

})

// onBeforeUnmount(()=>{
//   mychartss.dispose
// })

const  drawLine=(list)=>{


              let myChart = echarts.init(document.getElementById(props.ids))
              // 直方图
              myChart.setOption({
                  grid: {
   
      bottom: '20%',  // 距离底部的距离
  
   
  },

                  tooltip: {
      // 触发类型，默认数据触发，可选为：'item' | 'axis'
      trigger: 'axis'
  },
  xAxis: {
   name: list.listFive.name,
    type: 'category',
    data: list.listFive.data
  },
  legend: {

bottom:'1%',
},
  yAxis: {
      name: list.yName,
    type: 'value',
    axisLabel: {
            formatter: function (value) {
              // 如果值是整数，则显示；如果是小数，则不显示
              return Number.isInteger(value) ? value : '';
            }
          }
  },
  series: [
    {
      name: list.listOne.name,
      data:list.listOne.data,
      lineStyle: {//设置线条颜色
                      normal: {
                        color: '#3794FE',// 折线线条颜色
                      }
                          },
      type: 'line'
    },  
    
    {
      name: list.listTwo.name,
      data:list.listTwo.data,
      lineStyle: {//设置线条颜色
                      normal: {
                        color: '#17EECB',// 折线线条颜色
                      }
                          },
      type: 'line'
    },
    {
      name: list.listThree.name,
      data:list.listThree.data,
      lineStyle: {//设置线条颜色
                      normal: {
                        color: '#70B603',// 折线线条颜色
                      }
                          },
      type: 'line'
    },
    {
      name: list.listFour.name,
      data:list.listFour.data,
      lineStyle: {//设置线条颜色
                      normal: {
                        color: '#3794FE',// 折线线条颜色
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
  min-height: 40VH;
}
</style>




