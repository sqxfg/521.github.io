<template>
    <div>
        <div class="chartsItem" ref="mycharts" :id="ids" style="width:40vw;height:280px;"></div>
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
 	});
onBeforeUnmount(()=>{
    mychartss.dispose
})
onMounted(()=>{

    drawLine()
})
const  drawLine=(data)=>{
                let myChart = echarts.init(document.getElementById(props.ids))
                // 直方图
                myChart.setOption({
                    grid: {

        bottom: '5%', // 距离底部的距离
        containLabel: true // 包含坐标轴的标签
    },
                    legend: {

     top:'10%',
  },
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [120, 200, 150, 80, 70, 110, 130],
      type: 'bar',
      barWidth:20,
    },

  ]
},true)
            }

</script>
<style lang="scss" scoped>

</style>