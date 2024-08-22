<template>
  <div class="chartsItem" ref="mycharts" id="organId"  style="width:100%;height:100%;"></div>
</template>
<script  setup>
import { onMounted, reactive,watch } from "vue"
import * as echarts from 'echarts';




const props = defineProps({
list:{
 type: Object,
 default: null
},
});
watch(()=>props.list,(newValue,oldValue)=>{

    setData(newValue)
},{deep:true})

onMounted(()=>{
        if (props.list) {
            setData(props.list)
        }
})
const setData=(newValue)=>{
    let list=[]
let xdata=[]
newValue.forEach(el => {
   xdata.push(el.tissue)
   list.push( 
   
    
  {value: el.peopleNum, itemStyle: {borderColor: '#367CD2', borderWidth: 1}}
   ,)
});

 drawLine(list,xdata)
}

const  drawLine=(data,xdata)=>{

           let myChart = echarts.init(document.getElementById('organId'))
           // 直方图
           myChart.setOption({
             tooltip: {
   // 触发类型，默认数据触发，可选为：'item' | 'axis'
   trigger: 'axis'
},
               grid: {
                   top:'12%',
                   left:'1%',
                   right:'1%',
   bottom: '5%', // 距离底部的距离
   containLabel: true // 包含坐标轴的标签
},
               legend: {

top:'2%',
},

xAxis: {
type: 'category',
data: xdata,

axisLabel:{
       show: true, // 确保标签显示
       // rotate: 15, // 旋转标签可以节省空间

   }
},
tooltip: {
     trigger: "item",
     formatter:'{c}'+'人',
   },
yAxis: {
    axisLine: {
              show: true,
              lineStyle: {
                color: "#6E7079",
              },
            },
type: 'value',
 
        // 设置最小整数尺寸，保证轴的标签始终为整数
        minInterval: 1,
splitLine: {
       show: true,
       lineStyle: {
           color: '#274463', // 网格线颜色
           type: 'dashed' // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
       }
   },
},
series: [

{
 data: data,
 type: 'bar',
 barWidth:15,
 itemStyle:{
// 定义一个渐变色
color: function(params) {
           var colorList = [
               new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                   offset: 0,
                   color: '#367CD2' // 柱图顶部颜色
               }, {
                   offset: 1,
                   color: 'transparent' // 柱图底部颜色
               }]),
 
               // ... 更多渐变色
           ];
           return colorList[params.dataIndex % colorList.length];
       }
 }
},

]
},true)
       }
</script>

<style lang="scss" scoped>
.chartsItem{
min-height: 25vh;
}
</style>