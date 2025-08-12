<template>
  <div>
    <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:30vh;"></div>
  </div>

</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';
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
watch(() => props.list, (newValue, oldValue) => {
  console.log(newValue, '1')
  drawLine(newValue)
}, { deep: true })

onBeforeUnmount(() => {
  mychartss.dispose
})
let axisLabel = {
  show: true, // 确保标签显示
}

const drawLine = (data) => {
  if (props.ids == 'popularMonthId' || props.ids == 'popularLabelId' || props.ids == 'peopleId') {
    axisLabel = {
      show: true, // 确保标签显示
      rotate: 45, // 旋转标签可以节省空间
    }
  }
  let myChart = echarts.init(document.getElementById(props.ids))
  // 直方图
  myChart.setOption({
    dataZoom: [
      {
        // 设置滚动条的隐藏与显示
        show: false,
        // 设置滚动条类型
        type: "slider",
        // 设置背景颜色
        backgroundColor: "#ddd",
        // 设置选中范围的填充颜色
        fillerColor: "rgb(16, 171, 198)",
        // // 设置边框颜色
        // borderColor: "rgb(19, 63, 100)",
        // 是否显示detail，即拖拽时候显示详细数值信息
        showDetail: false,
        // 数据窗口范围的起始数值
        startValue: 0,
        // 数据窗口范围的结束数值（一页显示多少条数据）
        endValue: 5,
        // empty：当前数据窗口外的数据，被设置为空。
        // 即不会影响其他轴的数据范围
        filterMode: "empty",
        // 设置滚动条宽度，相对于盒子宽度
        width: "50%",
        // 设置滚动条高度
        height: 8,
        // 设置滚动条显示位置
        left: "center",
        // 是否锁定选择区域（或叫做数据窗口）的大小
        zoomLoxk: true,
        // 控制手柄的尺寸
        handleSize: 0,
        // dataZoom-slider组件离容器下侧的距离
        bottom: 3,
      },
      {
        // 没有下面这块的话，只能拖动滚动条，
        // 鼠标滚轮在区域内不能控制外部滚动条
        type: "inside",
        // 滚轮是否触发缩放
        zoomOnMouseWheel: false,
        // 鼠标滚轮触发滚动
        moveOnMouseMove: true,
        moveOnMouseWheel: true,
      },
    ],
    tooltip: {
      // 触发类型，默认数据触发，可选为：'item' | 'axis'
      trigger: 'axis'
    },
    grid: {
      bottom: '5%', // 距离底部的距离
      containLabel: true // 包含坐标轴的标签
    },
    legend: {
      top: '10%',
    },
    xAxis: {
      type: 'category',
      data: data.listThree,
      name: data.xName,
      axisLabel: axisLabel
    },
    tooltip: {
      trigger: "item",
      formatter: props.ids == 'popularLabelId' ? '{c}' + '个' : props.ids == 'yearAllEval' ? '{c}' : '{c}' + '人',
    },
    yAxis: {
      type: 'value',
      name: data.yName
    },
    series: [
      {
        name: data.listOne.name,
        type: 'bar',
        data: data.listOne.data,
        itemStyle: {
          color: '#3794FE'
        }
      },
      {
        name: data.listTwo.name,
        type: 'bar',
        data: data.listTwo.data,
        itemStyle: {
          color: '#F6A9FF'
        }
      }
    ]
  }, true)
}

</script>
<style lang="scss" scoped></style>