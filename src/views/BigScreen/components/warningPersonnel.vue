<template>
  <div>
    <div class="littleContainer">

      <div class="leftEchars">
        <div class="tit poab">危机干预人数统计</div>
        <div class="chartsItem" ref="mycharts" id="zhuId" style="width:100%;height:100%;"></div>
        <div class="tuliBox">
          <div>
            <span class="manBox"></span>
            男
          </div>
          <div>
            <span class="womanBox"></span>
            女
          </div>
        </div>
      </div>
      <div class="rightEchars">

        <div class="tit poab">危机人员比重图</div>
        <div class="chartsItem" ref="mychartss" id="yjPerson" style="width:100%;height:100%;"></div>
        <div class="crisBox">
          <div class="crisisitem">
            <span class="normal"></span>
            正常
          </div>
          <div class="crisisitem">
            <span class="normal2"></span>
            关注
          </div>
          <div class="crisisitem">
            <span class="normal3"></span>
            风险
          </div>
        </div>
         <div class="crisBox1">
          <div class="crisisitem">
            <span class="normal4"></span>
            高危
          </div>
          <div class="crisisitem">
            <span class="normal5"></span>
            管控
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import * as echarts from 'echarts';
const colorList = ['#2E84EF', '#F5B754', '#65CE66', '#BBCEF1'];
const props = defineProps({
  list: {
    type: Object,
    default: null
  },
});

watch(() => props.list, (newValue, oldValue) => {
  let yearAllEval = [
    { value: newValue.crisisSexList[0].maleCount, itemStyle: { color: '#3E87E1' } }, // 红色边框
    { value: newValue.crisisSexList[1].maleCount, itemStyle: { color: '#3E87E1' } }, // 绿色边框
    { value: newValue.crisisSexList[2].maleCount, itemStyle: { color: '#3E87E1' } }, // 蓝色边框
    { value: newValue.crisisSexList[3].maleCount, itemStyle: { color: '#3E87E1' } },  // 黄色边框
    { value: newValue.crisisSexList[4].maleCount, itemStyle: { color: '#3E87E1' } },  // 黄色边框
  ]
  let yearAllEval2 = [
    { value: newValue.crisisSexList[0].femaleCount, itemStyle: { color: '#F6A9FF' } }, // 红色边框
    { value: newValue.crisisSexList[1].femaleCount, itemStyle: { color: '#F6A9FF' } }, // 绿色边框
    { value: newValue.crisisSexList[2].femaleCount, itemStyle: { color: '#F6A9FF' } }, // 蓝色边框
    { value: newValue.crisisSexList[3].femaleCount, itemStyle: { color: '#F6A9FF' } },  // 黄色边框
    { value: newValue.crisisSexList[4].femaleCount, itemStyle: { color: '#F6A9FF' } },  // 黄色边框
  ]

  let yjdata = [
    { value: newValue.crisisPersonList.normalNum, name: '正常', itemStyle: { color: '#13CE66' } },
    { value: newValue.crisisPersonList.attentionNum, name: '关注', itemStyle: { color: '#3794FE' } },
    { value: newValue.crisisPersonList.riskNum, name: '风险', itemStyle: { color: '#FFC230' } },
    { value: newValue.crisisPersonList.highRiskNum, name: '管控', itemStyle: { color: '#EE913A' } },
    { value: newValue.crisisPersonList.controlAndManagementNum, name: '高危', itemStyle: { color: '#FB4D4F' } },
  ]
  drawLine(yearAllEval,yearAllEval2)
  setyjPerson(yjdata)
}, { deep: true })


const drawLine = (data,data2) => {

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
    // legend: {
    //   top: '10%',
    //   data: ['男', '女'],
    //   textStyle: {
    //     color:'#B5C5D4',
    //     itemWidth: 2, // 图例标记的图形宽度
    //     itemHeight: 2,
    //   }
    // },

    xAxis: {
      type: 'category',
      data: ['正常', '关注', '风险', '高危', '管控'],

      axisLabel: {
        show: true, // 确保标签显示
      }
    },
    tooltip: {
      trigger: "item",
      formatter: '{c}' + '个',
    },
    yAxis: {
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
        name: '男',
        data: data,
        type: 'bar',
        barWidth: 10,
        // itemStyle: {
        //   // 定义一个渐变色
        //   color: function (params) {
        //     var colorList = [
        //       new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //         offset: 0,
        //         color: '#23902E' // 柱图顶部颜色
        //       }, {
        //         offset: 1,
        //         color: 'transparent' // 柱图底部颜色
        //       }]),
        //       new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //         offset: 0,
        //         color: '#3575C5' // 柱图顶部颜色
        //       }, {
        //         offset: 1,
        //         color: 'transparent' // 柱图底部颜色
        //       }]),
        //       new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //         offset: 0,
        //         color: '#D48912' // 柱图顶部颜色
        //       }, {
        //         offset: 1,
        //         color: 'transparent' // 柱图底部颜色
        //       }]),
        //       new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //         offset: 0,
        //         color: '#A82E1C' // 柱图顶部颜色
        //       }, {
        //         offset: 1,
        //         color: 'transparent' // 柱图底部颜色
        //       }]),
        //       // ... 更多渐变色
        //     ];
        //     return colorList[params.dataIndex % colorList.length];
        //   }
        // }
      },
      {
        name: '女',
        data: data2,
        type: 'bar',
        barWidth: 10,
        // itemStyle: {
        //   // 定义一个渐变色
        //   color: function (params) {
        //     var colorList = [
        //       new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //         offset: 0,
        //         color: '#23902E' // 柱图顶部颜色
        //       }, {
        //         offset: 1,
        //         color: 'transparent' // 柱图底部颜色
        //       }]),
        //       new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //         offset: 0,
        //         color: '#3575C5' // 柱图顶部颜色
        //       }, {
        //         offset: 1,
        //         color: 'transparent' // 柱图底部颜色
        //       }]),
        //       new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //         offset: 0,
        //         color: '#D48912' // 柱图顶部颜色
        //       }, {
        //         offset: 1,
        //         color: 'transparent' // 柱图底部颜色
        //       }]),
        //       new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
        //         offset: 0,
        //         color: '#A82E1C' // 柱图顶部颜色
        //       }, {
        //         offset: 1,
        //         color: 'transparent' // 柱图底部颜色
        //       }]),
        //       // ... 更多渐变色
        //     ];
        //     return colorList[params.dataIndex % colorList.length];
        //   }
        // }
      },

    ]
  }, true)
}
const setyjPerson = (data) => {
  let myChart = echarts.init(document.getElementById('yjPerson'))
  myChart.setOption({

    // legend: {
    //   left: 'center', // 水平居中
    //   bottom: '0%', // 放在底部
    //   textStyle: {
    //     fonstsiZE: 10, // 字体大小
    //     color: '#9BB9DD' // 字体颜色
    //   }

    // },
    tooltip: {
      trigger: 'item'
    },

    series: [
      {
        avoidLabelOverlap: true, // 启用防止标签重叠策略
        name: '',
        type: 'pie',
        radius: ['40%', '55%'],
        center: ['50%', '45%'], // 将图表的中心设置在容器的中心，接受百分比或像素值
        itemStyle: {
          borderRadius: 10,
          borderColor: '#B0C5DF',
          borderWidth: 3
        },

        label: {
          position: 'outside',
          fontSize: 9,
          color: '#B0C5DF',
          formatter: function (params) {
            return params.value + "人"
          }


        },
        labelLine: {
          normal: {
            show: true,
            length: 8, // 调整此值来缩短引导线长度

          }
        },
        labelLayout: {
          verticalAlign: "bottom",
          dy: 0,
        },
        emphasis: {
          label: {
            show: true,


          }
        },
        itemStyle: {
          normal: {
            color: function (params) {
              // 定义一个颜色数组

              // 返回每个扇区的颜色，可以按照索引或其他规则设置颜色
              return colorList[params.dataIndex];
            }
          },
          borderRadius: 5
        },
        data: data
      }
    ]
  }, true)
}
</script>

<style lang="scss" scoped>
.crisBox{
  position: absolute;
  bottom: 30px;
  right: 10px;
  display: flex;
  color: #B5C5D4;
  font-size: 12px;
}
.crisBox1{
  position: absolute;
  bottom: 5px;
  right: 39px;
  display: flex;
  color: #B5C5D4;
  font-size: 12px;
}
.crisisitem{
  margin-right: 20px;
}
.normal{
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: #13CE66;
}
.normal2{
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: #3794FE;
}
.normal3{
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: #FFC230;
}
.normal4{
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: #EE913A;
}

.normal5{
  display: inline-block;
  width: 10px;
  height: 10px;
  background-color: #FB4D4F;
}
.tuliBox{
  display: flex;
  position: absolute;
  right: 35px;
  top: 20px;
  color:#B5C5D4;
  font-size:12px
}
.manBox{
  width: 10px;
  height: 10px;
  background-color: #3E87E1;
  display: inline-block;
}
.womanBox{
  margin-left: 5px;
  width: 10px;
  height: 10px;
  background-color: #F6A9FF;
  display: inline-block;

}
.littleContainer {
  display: flex;
  justify-content: space-between;
  margin: 1vh 0;
}

.leftEchars {
  width: 70%;
  position: relative;
  min-height: 25vh;

}

.rightEchars {
  position: relative;
  width: 60%;
  min-height: 25vh;
}

.tit {
  font-size: 16px;
  color: #FFFFFF;
  background: linear-gradient(#c0f3ff 36%, #EFFCFE 45%, );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.poab {
  position: absolute;
}
#yjPerson{
  top:10px
}
#zhuId{
  top: 0;
  left: -15px;
}
</style>