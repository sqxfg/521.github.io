





<template>
    <div>
        <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:100%;"></div>
    </div>
  
  </template>
  <script setup>
  import * as echarts from 'echarts';
  import { onMounted,watch } from 'vue';
  let myChart=echarts
  const colorList = [
  '#249EFF', '#36CBCB', '#E96C5B', '#FBD437', '#A97BE9', '#17EECB', '#657798', '#F2637B',
];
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
  console.log(1234)
    drawLine(newValue)
  
  console.log(newValue,oldValue,'newValue');
  },{deep:true})
  

  // onBeforeUnmount(()=>{
  //   if (myChart) {
  //   myChart.dispose();
  // }
  // })
  
  const drawLine = (data) => {
  const myChart = echarts.init(document.getElementById(props.ids));



  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'horizontal', // 图例列表的布局朝向
      left: 'center', // 图例组件离容器右侧的距离
      bottom: '5%', // 图例组件离容器底部的距离
      data: data.map(item => item.name)
    },
    series: [
      {
        name: '访问来源',
        type: 'pie',
        radius: ['40%', '60%'], // 环形图的内外半径
        center: ['50%', '40%'], // 环形图的中心位置，向上移动
        avoidLabelOverlap: false,
        label: {
          show: true,
          formatter: '{b}: {c} ({d}%)', // 显示百分比
          position: 'outside', // 标签的位置
          rich: {
            a: {
              fontSize: 16,
              fontWeight: 'bold',
              color: '#000'
            },
            b: {
              fontSize: 12,
              color: '#666'
            }
          }
        },
        labelLine: {
          show: true,
          length: 5, // 调整此值来缩短引导线长度
          length2: 5 // 调整此值来延长引导线长度
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '16',
            fontWeight: 'bold'
          }
        },
        data: data.map((item, index) => ({
          ...item,
          itemStyle: {
            color: colorList[index % colorList.length] // 自定义颜色
          }
        }))
      }
    ]
  };

  myChart.setOption(option);
};


  
   
  
  
  </script>
  <style lang="scss" scoped>
  
  .chartsItem{
    min-height: 292px;
  }
  </style>
  
  
  
  
  