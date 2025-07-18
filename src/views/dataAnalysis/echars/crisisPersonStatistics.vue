<template>
  <div>
    <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:30vh;"></div>
  </div>

</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';
const colorList = [
  '#13CE66', '#3794FE', '#FFC230', '#EE913A', '#FB4D4F'
];
let mychartss = echarts
const props = defineProps({
  ids: {
    type: String,
    default: null
  },
  list: {
    type: Object,
    default: null
  }
});
onBeforeUnmount(() => {
  mychartss.dispose
})

watch(() => props.list, (newValue, oldValue) => {
  drawLine(newValue)
}, { deep: true })
const drawLine = (data) => {
  let formatter = '{c}' + '人' + '{d}%'
  let legend = {
    orient: 'vertical', //竖向展示
    left: '80%',
    height: '80%',  //图例容器的高度，超过会换行展示
    top: '35%',
  }
  if (data.length > 5) {
    legend = {
      orient: 'vertical', //竖向展示
      left: '75%',
      height: '80%',  //图例容器的高度，超过会换行展示
      top: '15%',
    }
  }


  let myChart = echarts.init(document.getElementById(props.ids))
  // 直方图
  myChart.setOption({
    grid: {

      bottom: '5%', // 距离底部的距离
    },

    tooltip: {
      trigger: 'item'
    },
    legend: legend,
    series: [
      {
        name: '',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 3
        },
        labelLayout: {
          hideOverlap: false
        },

        label: {
          formatter: formatter,// 显示百分比，
          position: 'outside'
        },
        labelLine: {
          normal: {
            show: true,
            length: 20, // 调整此值来缩短引导线长度
            length2: 5, // 对于双半径环形图调整此值
          }
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,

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
<style lang="scss" scoped></style>
