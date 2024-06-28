<template>
    <div>
        <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:30vh;"></div>
    </div>

</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';
let mychartss=echarts
const props = defineProps({
    ids:{
	     type: String,
	     default: null
	   },
     list:{
         type: Object,
         default: null
     }
 	});
   watch(()=>props.list,(newValue,oldValue)=>{
    console.log(newValue,'1')
    drawLine(newValue)
},{deep:true})

onBeforeUnmount(()=>{
    mychartss.dispose
})

const  drawLine=(data)=>{
                let myChart = echarts.init(document.getElementById(props.ids))
                // 直方图
                myChart.setOption({
                    tooltip: {
        // 触发类型，默认数据触发，可选为：'item' | 'axis'
        trigger: 'axis'
    },
                    grid: {

        bottom: '17%', // 距离底部的距离
        containLabel: true // 包含坐标轴的标签
    },
                    legend: {

     bottom:'4%',
  },
  xAxis: {
    name:'',
    type: 'category',
    data: data.listFour
  },
  yAxis: {
    name:'',
    type: 'value'
  },
  series: [
    {
      name: data.listOne.name,
      type: 'bar',
      data:data.listOne.data,
      itemStyle:{
        color:'#3794FE'
      }
    },
    {
        name: data.listTwo.name,
      type: 'bar',
      data:data.listTwo.data,
      itemStyle:{
        color:'#17EECB'
      }
    },
    {
        name: data.listThree.name,
      type: 'bar',
      data:data.listThree.data,
      itemStyle:{
        color:'#027DB4'
      }
    }
  ]
},true)
            }

</script>
<style lang="scss" scoped>

</style>