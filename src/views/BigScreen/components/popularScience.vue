<template>
    <div>
            <div class="littleContainer"> 

                <div class="leftEchars">
                    <div class="tit poab">科普类型浏览量分析统计表</div>
                    <div class="chartsItem" ref="mycharts" id="popularSciencId"  style="width:100%;height:100%;"></div>
                </div>
        <div class="rightEchars">
            <div class="tit">科普标签浏览占比情况分析</div>
            <div v-for="(item,index) in data.scienceList " :key="index">
                <div class="disflex">
                    <div :class="index<10?'one':'four'">{{"TOP. "}} {{ index+1 }}</div>
                    <div  class="linH2">{{ item.tag }}</div>
                    <div   class="linH2">{{ item.browseNum }}</div>
                  
                </div>
                <div>     
                    <el-progress
                    :percentage="90-(index*15)"
  :text-inside="true" :stroke-width="3"
    :show-text="false"
  >
    <template >
      <!-- 这里不渲染任何文本 -->
    </template>
  </el-progress>
                    
                    
                    
                </div>
            </div>
        </div>
            </div>
    </div>
</template>
<script  setup>
import { onMounted, reactive } from "vue"
import * as echarts from 'echarts';
const    colorList = [ '#2E84EF','#F5B754','#65CE66','#BBCEF1' ];
const data=reactive({
    scienceList:[
        {tag:'考试焦虑',browseNum:0,pro:'20'},
        {tag:'异性交往',browseNum:0,pro:'20'},
        {tag:'师生关系',browseNum:0,pro:'20'},
        {tag:'青春期困惑',browseNum:0,pro:'20'},
        {tag:'校园安全',browseNum:0,pro:'20'},
    ],
})

const props = defineProps({
     list:{
      type: Object,
      default: null
     }
 	});
     watch(()=>props.list,(newValue,oldValue)=>{
data.scienceList=newValue.popularTags

        let popularList = 
      [
      {value: newValue.popularStatistics[0].articleTotal, itemStyle: {borderColor: '#23902E', borderWidth: 1}}, // 红色边框
            {value: newValue.popularStatistics[0].videoTotal, itemStyle: {borderColor: '#3575C5', borderWidth: 1}}, // 绿色边框
            {value: newValue.popularStatistics[0].audioTotal, itemStyle: {borderColor: '#D48912', borderWidth: 1}}, // 蓝色边框
        
      ]
    drawLine(popularList)

},{deep:true})
onMounted(()=>{

})
const  drawLine=(data)=>{

                let myChart = echarts.init(document.getElementById('popularSciencId'))
                // 直方图
                myChart.setOption({
    //                 title: {
    //     text: '科普类型浏览量分析统计表', // 主标题文本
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
    data: ['文章','视频','音频'],

    axisLabel:{
            show: true, // 确保标签显示
           lineStyle: {
                color: "#7591B2",
              },
                    textStyle: {
                color: "#7591B2",
              },

        }
  },
  tooltip: {
          trigger: "item",
          formatter:'{c}'+'个',
        },
  yAxis: {
    axisLine: {
              show: true,
              lineStyle: {
                color: "#7591B2",
              },
            },
     
          
        // 设置最小整数尺寸，保证轴的标签始终为整数
        minInterval: 1,
    type: 'value',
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
  .littleContainer{
    display: flex;
    justify-content: space-between;

}
.disflex{
    display: flex;
    justify-content: space-between;
    color:#5D7191;
    font-size: 12px;
}
.leftEchars{
    width: 49%;
    position: relative;

}
.rightEchars{
    width: 50%;
 
    position: relative;

}
.tit{
    font-size: 16px;
    background:linear-gradient(#c0f3ff 36%   , #EFFCFE 45%,);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
   }
   .poab{
    position: absolute;
   }
   .one{
    background: url('@/assets/bigScreen/top.png') no-repeat;
    background-size:100% 100% ;
    font-size: 12px;
    padding: 3px 6px 3px;
    color: #95B9E2;
    margin: 3px 0;
   }
   .linH2{
    line-height: 2;
   }

</style>
<style lang="scss">
.littleContainer{
    .el-progress {
        .el-progress-bar__outer {
          background-color: rgba(255, 255, 255, 0.7); 
        }
      }
      .el-progress-bar__inner {
  background-image: linear-gradient(to right, #3063ff 0%, #6cbaff   100%);
  /* 其他样式 */
}
}



      </style>