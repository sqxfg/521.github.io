<template>
    <div>
            <div class="littleContainer"> 

                <div class="leftEchars">
                    <div class="tit poab">近一年预警人员统计分析图</div>
                    <div class="chartsItem" ref="mycharts" id="zhuId"  style="width:100%;height:100%;"></div>
                </div>
        <div class="rightEchars">
            
            <div class="tit poab">近一年干预处置情况分析</div>
            <div class="chartsItem" ref="mychartss" id="yjPerson"  style="width:100%;height:100%;"></div>  
        </div>
            </div>
    </div>
</template>
<script  setup>
import { onMounted, reactive } from "vue"
import * as echarts from 'echarts';
const    colorList = [ '#2E84EF','#F5B754','#65CE66','#BBCEF1' ];
const props = defineProps({
     list:{
      type: Object,
      default: null
     },
 	});
  
   watch(()=>props.list,(newValue,oldValue)=>{
    let yearAllEval =  [
      
      {value: newValue.largeScreenWaring.normalNum, itemStyle: {borderColor: '#23902E', borderWidth: 1}}, // 红色边框
            {value: newValue.largeScreenWaring.mildNum, itemStyle: {borderColor: '#3575C5', borderWidth: 1}}, // 绿色边框
            {value: newValue.largeScreenWaring.moderateNum, itemStyle: {borderColor: '#D48912', borderWidth: 1}}, // 蓝色边框
            {value: newValue.largeScreenWaring.severeNum, itemStyle: {borderColor: '#A82E1C', borderWidth: 1}},  // 黄色边框
      ]

      let yjdata= [
      {value: newValue.largeScreenInterveneList.interveningNum, name: '干预中'},
                {value: newValue.largeScreenInterveneList.referralNum, name: '已转介'},
                {value: newValue.largeScreenInterveneList.removedNum, name: '已解除'},
                {value: newValue.largeScreenInterveneList.untreatedNum, name: '未处理'},
      ]
      drawLine(yearAllEval)
      setyjPerson(yjdata)
},{deep:true})


const  drawLine=(data)=>{

                let myChart = echarts.init(document.getElementById('zhuId'))
                // 直方图
                myChart.setOption({
    //                 title: {
    //     text: '近一年预警人员统计分析图', // 主标题文本
    //     left: 'left',  // 将标题放置在容器的左侧
    //     top: 'top',     // 将标题放置在容器的顶部
    //     textStyle: { // 主标题样式
    //         color: '#C8DAFF',
    //         fontSize: 12 // 设置标题文字大小
    //     }
    // },
                  tooltip: {
        // 触发类型，默认数据触发，可选为：'item' | 'axis'
        trigger: 'axis'
    },
                    grid: {

        bottom: '5%', // 距离底部的距离
        containLabel: true // 包含坐标轴的标签
    },
                    legend: {

     top:'10%',
  },
  
  xAxis: {
    type: 'category',
    data: ['正常','轻度','中度','重度'],

    axisLabel:{
            show: true, // 确保标签显示
          

        }
  },
  tooltip: {
          trigger: "item",
          formatter:'{c}'+'个',
        },
  yAxis: {
          // 设置分割间隔
          interval: 1,
        // 设置最小整数尺寸，保证轴的标签始终为整数
        minInterval: 1,
    type: 'value',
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
                        color: '#23902E' // 柱图顶部颜色
                    }, {
                        offset: 1,
                        color: 'transparent' // 柱图底部颜色
                    }]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#3575C5' // 柱图顶部颜色
                    }, {
                        offset: 1,
                        color: 'transparent' // 柱图底部颜色
                    }]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#D48912' // 柱图顶部颜色
                    }, {
                        offset: 1,
                        color: 'transparent' // 柱图底部颜色
                    }]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                        offset: 0,
                        color: '#A82E1C' // 柱图顶部颜色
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
            const  setyjPerson=(data)=>{
                let myChart = echarts.init(document.getElementById('yjPerson'))
                // 直方图
                myChart.setOption({
   //                   title: {
  // 图形标题(如果想要换行则使用ES6 `` 模板字符串)
  // 例如： `示例
  //   这里的文字会变为第二行(因为会保留格式)
//   text:  `近一年干预处置情况分析`,  
//   left: 'left',  // 将标题放置在容器的左侧
//         top: 'top',     // 将标题放置在容器的顶部
//         textStyle: { // 主标题样式
//             color: '#C8DAFF',
//             fontSize: 12 // 设置标题文字大小
//         }
// },
legend: {
        left: 'center', // 水平居中
        bottom: '2%', // 放在底部
        textStyle:{
            fonstsiZE: 12, // 字体大小
            color: '#9BB9DD' // 字体颜色
        }
        // itemWidth: 25, // 设置图例标记的宽度
        // itemHeight: 25 // 设置图例标记的高度
  },
    tooltip: {
      trigger: 'item'
    },

    series: [

      {
        name: '',
        type: 'pie',
        radius: ['40%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#B0C5DF',
          borderWidth: 2
        },

        label: {
            color:'#B0C5DF',
              formatter:  function(params) {
     return  params.name+"\n"+"\n"+params.value+"人"
}
              
           
            },
        labelLine: {
                normal: {
                    show: true,
                    length:1, // 调整此值来缩短引导线长度

                }
            },
            labelLayout: {
        verticalAlign: "bottom",
        dy:0,
      },
        emphasis: {
          label: {
            show: true,
            fontSize: 12,
 
          }
        },
        itemStyle: {
        normal: {
                    color: function(params) {
                        // 定义一个颜色数组
                        
                        // 返回每个扇区的颜色，可以按照索引或其他规则设置颜色
                        return colorList[params.dataIndex];
                    }
                },
        borderRadius: 5
      },
        data:data
      }
    ]
  },true)
            }
</script>

<style lang="scss" scoped>
  .littleContainer{
    display: flex;
    justify-content: space-between;
    margin: 1vh 0;
}
.leftEchars{
    width: 49%;

    min-height: 25vh;
}
.rightEchars{
    width: 50%;
   min-height: 25vh;
}
.tit{
    font-size: 14px;
    color: #FFFFFF;
    background:linear-gradient(#c0f3ff 36%   , #EFFCFE 45%,);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
   }
   .poab{
    position: absolute;
   }
</style>