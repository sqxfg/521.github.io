





<template>
    <div>
        <div class="tit">近一年设备累计使用趋势图</div>
        <div class="chartsItem" ref="mycharts" id="equipmentStatus" style="width:95%;height:100%;"></div>
    </div>

</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted,watch } from 'vue';
import icon from '@/assets/bigScreen/icons.png';
const imgUrl = new URL("@/assets/bigScreen/zxBg.png", import.meta.url).href;
const toopBg = new URL("@/assets/bigScreen/toopBg.png", import.meta.url).href;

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

    let date=[],
     num=[]
    newValue.forEach(el => {
        date.push(el.month)
        num.push(el.useNum)
    });
    drawLine(date,num)
},{deep:true})



onBeforeUnmount(()=>{
    mychartss.dispose
})

const  drawLine=(date,num)=>{
                let myChart = echarts.init(document.getElementById('equipmentStatus'))
                // 直方图
                myChart.setOption(
                    {

                        tooltip: {
                            borderWidth: 0,            
                            backgroundColor: "rgba(4,24,51,0)",
        borderColor: 'rgba(99, 173, 222,0)',
        trigger: 'axis', // 触发类型：坐标轴触发
        formatter: function (params) {
            console.log(params)
     let  html =`<div style="  width: 180px;
  height: 45px;
  background: url(${toopBg})   no-repeat;
  background-size: 100% 100%;
  text-align: center;
  color: #fff;">
<div> ${params[0].name}</div>
<div style='line-hight:2'>累计使用次数：${params[0].value}</div>
</div>`
            return html;
        }
    },
                        backgroundColor: {
        type: 'image',
        x: 55,
        image: imgUrl, // 图片的 URL
        repeat: 'no-repeat', // 是否平铺，可以是 'repeat-x', 'repeat-y', 'no-repeat'
        size: '100% 100%', // 图片的尺寸，可以是百分比或者像素
        position: 'center center' // 图片的位置，可以是 top, bottom, middle 或者百分比
    },
                        grid: {
     
     bottom: '28%',  // 距离底部的距离
                            top:'10%'
  
 },

  xAxis: {
    axisLabel:{
            show: true, // 确保标签显示
            rotate: 45, // 旋转标签可以节省空间
            fontSize:10,

        },
    type: 'category',
    data:date,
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
      data: num,
      type: 'line',
      symbol: 'image://'+ icon,// 自定义图案的 URL
        symbolSize: [18, 18], // 自定义图案的大小
        itemStyle: {
            normal: {
                borderColor: 'rgba(255,255,255,0.7)', // 折点边框颜色
                borderWidth: 2 // 折点边框宽度
            }
        }
    },
    
  ]
}
                )
                            }

</script>
<style lang="scss" scoped>
.chartsItem{
  min-height:16vh;
  margin-top: 0.5vh;
  }
  .tit{
    margin: -0.5vh 0 0 1.5vw;
    font-size: 14px;
    background:linear-gradient(#c0f3ff 36%   , #EFFCFE 45%,);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
   }
  
</style>




