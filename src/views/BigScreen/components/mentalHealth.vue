<template>

    <div ref="echartss" class="echartDiv " id="methId" style="width:100%;height:100%;"></div>
  </template>
   
  <script setup>
  import * as echarts from 'echarts';
  import { ref,reactive } from 'vue';
  const props = defineProps({
     list:{
      type: Object,
      default: null
     }
 	});
      let state = reactive({
        xAxisData:[],
        yAxisData:[],
        yAxisData1:[1,1,1,1,1,1],
      })
      watch(()=>props.list,(newValue,oldValue)=>{
let lists=newValue
let xAxisData=[], yAxisData=[]
lists.forEach(el => {
    xAxisData.push(el.factor)
    yAxisData.push(el.countNum)
    
});        
echartInit(xAxisData,yAxisData)
},{deep:true})

   

      const echartInit = (xAxisData,yAxisData) =>{
        let myChart = echarts.init(document.getElementById('methId'))
        // 指定图表的配置项和数据
        var option = {
            grid: {
     
     bottom: '22%',  // 距离底部的距离
    top:'2%',
    left:'0%',
    right:'0%',
  
 },
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "shadow", // 默认为直线，可选为：'line' | 'shadow'
            },
            formatter: function(parms) {
              var str =
                parms[0].axisValue +
                "</br>" +
                parms[0].marker +
                
                parms[0].value + '次'
              return str;
            },
   
          },
          textStyle: {
            color: "#7591B2",
          },
          color: ["#7BA9FA", "#4690FA"],
          grid: {
            containLabel: true,
            left: "10%",
            top: "10%",
            bottom: "10%",
            right: "10%",
          },
          xAxis: {
            type: "category",
            data: xAxisData,
            axisLine: {
              lineStyle: {
                color: "#7591B2",
              },
            },
            axisTick: {
              show: false,
            },
            axisLabel: {
                rotate: 45, // 旋转标签可以节省空间
              margin: 20, //刻度标签与轴线之间的距离。
              textStyle: {
                color: "#7591B2",
              },
            },
          },
          yAxis: {
            type: "value",
             
        // 设置最小整数尺寸，保证轴的标签始终为整数
        minInterval: 1,
            axisLine: {
              show: true,
              lineStyle: {
                color: "#B5B5B5",
              },
            },
            splitLine: {
            show: true,
            lineStyle: {
                color: '#274463', // 网格线颜色
                type: 'dashed' // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
            }
        },
            axisLabel: {},
          },
          series: [{
            data: yAxisData,
            stack: "zs",
            type: "bar",
            barMaxWidth: "auto",
            barWidth: 15,
            itemStyle: {
              color: {
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                type: "linear",
                global: false,
                colorStops: [{
                  offset: 0,
                  color: "#5EA1FF",
                },
                  {
                    offset: 1,
                    color: "#90BEFF",
                  },
                ],
              },
            },
          },
   
            //下面的立体,控制颜色是color第一个
            {
              data: state.yAxisData1,
              type: "pictorialBar",
              barMaxWidth: "20",
              symbol: "diamond",
              symbolOffset: [0, "50%"],
              symbolSize: [15, 10],
              zlevel: 2,
            },
            //上面的立体,控制颜色是color第二个
            {
              data: yAxisData,
              type: "pictorialBar",
              barMaxWidth: "20",
              symbolPosition: "end",
              symbol: "diamond",
              symbolOffset: [0, "-50%"],
              symbolSize: [15, 10],
              zlevel: 2,
            }
          ],
        };
        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
      }
   

    
  
  </script>
   
  <style lang='scss' scoped>
    .echartDiv{
      width: 100%;
  height: 100%;
    }
  </style>