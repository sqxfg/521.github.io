
<template>
    <div>
        <div class="chartsItem" ref="mycharts" :id="ids" style="width:40vw;height:250px;"></div>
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
},
  
    tooltip: {
      trigger: 'item'
    },
    legend: {
    orient: 'vertical', //竖向展示
     left:'80%',  
     height:'80%',  //图例容器的高度，超过会换行展示
     top:'15%',
  },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },

        label: {
              formatter: '{c}'+'人' +'{d}%',// 显示百分比，
            },
        labelLine: {
                normal: {
                    show: true,
                    length: 2, // 调整此值来缩短引导线长度
                    length2: 10, // 对于双半径环形图调整此值
                }
            },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
 
          }
        },

        data: [
          { value: 1048, name: 'Search Engine' },
          { value: 735, name: 'Direct' },
          { value: 580, name: 'Email' },
          { value: 484, name: 'Union Ads' },
          { value: 300, name: 'Video Ads' }
        ]
      }
    ]
  },true)
            }

</script>
<style lang="scss" scoped>

</style>













