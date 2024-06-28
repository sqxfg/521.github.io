





<template>
  <div>
      <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:32vh;"></div>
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
  console.log(newValue,'1')
  drawLine(newValue)
},{deep:true})



onBeforeUnmount(()=>{
  mychartss.dispose
})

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
   name: list.listFour.name,
    type: 'category',
    data: list.listFour.data
  },
  legend: {

bottom:'1%',
},
  yAxis: {
      name: list.listTwo.name,
    type: 'value'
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
    },     {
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
    }
  ]
},true)
          }

</script>
<style lang="scss" scoped>

</style>




