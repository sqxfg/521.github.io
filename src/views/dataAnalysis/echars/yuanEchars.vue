
<template>
    <div>
        <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:30vh;"></div>
    </div>

</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted,watch } from 'vue';
let mychartss=echarts
const    colorList = [
                            '#3794FE','#E192FF'
                        ];

const props = defineProps({
    ids:{
	     type: String,
	     default: null
	   },
     list:{
      type: Array,
      default: null
     },
 	});
  
   watch(()=>props.list,(newValue,oldValue)=>{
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
      trigger: 'item'
    },

    legend: {
    orient: 'vertical', //竖向展示
     left:'75%',  
     height:'80%',  //图例容器的高度，超过会换行展示
     top:'30%',
  },
    series: [

      {
        label: {
                normal: {
                    show: true,
                    position: 'inside',
                    formatter: function(params) {
                        var percent = params.percent + '%';
                        return `{a|${percent}}`;
                    },
                    rich: {
                        a: {
                            color: '#fff', // 自定义文字颜色
                            lineHeight: 25,
                            align: 'center'
                        }
                    }
                  }
                },
        type: 'pie',
        radius: '70%',
        data: list,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          }
        }
      }
    ]
  },true)
            }

</script>
<style lang="scss" scoped>

</style>

