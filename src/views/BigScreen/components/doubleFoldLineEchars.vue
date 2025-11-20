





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
  
    let lists={
  listOne:{
      data:[],
      name:'团体测评',
  },
  listTwo:{
      data:[],
      name:'个体测评'
  },
  listThree:{
      data:[],
      name:'月份'
  },
}
    props.list.forEach(el => {
      lists.listOne.data.push(el.teamEvaluationNum)
      lists.listTwo.data.push(el.individualEvaluationNum)
      lists.listThree.data.push(el.month)
    });

  drawLine(lists)
},{deep:true})


onBeforeUnmount(()=>{
    mychartss.dispose
})

const  drawLine=(list)=>{
                let myChart = echarts.init(document.getElementById(props.ids))
                // 直方图
                myChart.setOption({
                    grid: {
     
        bottom: '22%',  // 距离底部的距离
    
     
    },
 
                    tooltip: {
        // 触发类型，默认数据触发，可选为：'item' | 'axis'
        trigger: 'axis'
    },
    xAxis: {
      axisLabel:{
            show: true, // 确保标签显示
            rotate: 35, // 旋转标签可以节省空间
        
      textStyle: {
                color: "#7591B2",
              },
        },
     name: list.listThree.name,
      type: 'category',
      data: list.listThree.data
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
      },     {
        name: list.listTwo.name,
        data:list.listTwo.data,
        itemStyle: {
          color: '#f49b0e' // 这里设置折线颜色
        },
        lineStyle: {//设置线条颜色
		                	  normal: {
		                	    color: '#f49b0e',// 折线线条颜色
		                	  }
                            },
                            areaStyle: { // 区域填充样式。设置后显示成区域面积图。
                        color: { // 填充的颜色 -- 自定义区域渐变颜色
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [
                                {
                                    offset: 0,
                                    color: '#f49b0e'
                                },
                                {
                                    offset: 0.5,
                                    color: 'transparent'
                                }
                            ]
                        }
                    },
        type: 'line'
      }
    ]
  },true)
            }

</script>
<style lang="scss" scoped>
.chartsItem{
  min-height: 19vh
  }
</style>




