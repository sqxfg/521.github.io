





<template>
    <div>
        <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:30vh;"></div>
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
onMounted(()=>{

    // drawLine()
})
const  drawLine=(list)=>{


                let myChart = echarts.init(document.getElementById(props.ids))
                // 直方图
                myChart.setOption({
                    tooltip: {
        // 触发类型，默认数据触发，可选为：'item' | 'axis'
        trigger: 'axis'
    },
    xAxis: {
     name: list.xName,
      type: 'category',
      data: list.name
    },
    yAxis: {
        name: list.yName,
      type: 'value'
    },
    series: [
      {
        data:list.value,
        lineStyle: {//设置线条颜色
		                	  normal: {
		                	    color: '#3794FE',// 折线线条颜色:红色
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




