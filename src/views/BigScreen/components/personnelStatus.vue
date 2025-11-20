<template>
<div class="littleContainer">
<div  class="disflex left">
    <div class="sexList">
        <div class="label man  fs15">男</div>
        <img src="@/assets/bigScreen/man.png" alt="">
        <div class="value man fs18">{{data.sexlist.manPercent}}%</div>
        <div class="value num  fs14">{{data.sexlist.manNum}}人</div>
    </div>
<div  class="sexList">
    <div class="label woman fs15">女</div>
    <div> <img src="@/assets/bigScreen/woman.png" alt=""></div>
    <div class="value woman fs18">{{data.sexlist.womanPercent}}%</div>
        <div class="value num fs14">{{data.sexlist.womanNum}}人</div>
</div>
   
</div>
<div  class="right">
    <div class="chartsItem" ref="mycharts" id="personId"   style="width:100%;height:100%;"></div>
</div>

</div>
</template>

<script setup>
import * as echarts from 'echarts';
import { onMounted, reactive } from 'vue';
let mychartss=echarts
const    colorList = [ '#3E87E1','#BBCEF1' ];
const props = defineProps({
     list:{
      type: Object,
      default: null
     },
 	});
    const data=reactive({
      sexlist:{
        manPercent:0,
        manNum:0,
        womanPercent:0,
        womanNum:0,
      },
        ring:'15%'
    })
onBeforeUnmount(()=>{
    mychartss.dispose
})

watch(()=>props.list,(newValue,oldValue)=>{
data.sexlist=newValue
let datalist= [ {value: newValue.perfectNum, name: '已完成'},
                {value: newValue.unPerfectNum, name: '未完成'},] 
   data.ring=newValue.perfectPercent
             
    drawLine(datalist)
},{deep:true})
const  drawLine=(datalist)=>{
                let myChart = echarts.init(document.getElementById('personId'))
                // 直方图
                myChart.setOption({
                    title: {
  text:  `档案统计分析\n ${data.ring}`,  
  left: "center",//对齐方式居中
  top: "42%",//距离顶部
  textStyle: {//文字配置
    color: "#B0C5DF",//文字颜色
    fontSize: '14',//字号
    align: "center"//对齐方式
  }
},
  
    tooltip: {
      trigger: 'item'
    },

    series: [

      {
        name: '',
        type: 'pie',
        radius: ['55%', '78%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#B0C5DF',
          borderWidth: 2
        },

        label: {
          fontSize:11,
            color:'#B0C5DF',
 formatter: function(params) {
        return params.name + '\n' + params.value + '人';
    },
     lineHeight: 14  // 比默认小一点
              
           
            },
        labelLine: {
                normal: {
                    show: true,
                    length: 5, // 调整此值来缩短引导线长度

                }
            },
            labelLayout: {
        verticalAlign: "bottom",
        dy: 2,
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
        data:datalist
      }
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
    justify-content: space-around;

}
.left{
    width: 39%;
    margin: 1vh 0;
}
.right{
    width: 60%;
    min-height: 19vh;
}
.sexList{
    text-align: center;
    img{
        width: 2.5vw;
        min-width: 47px;
        height: auto;
    }
    .value{
        color: #C8DAFF;
        font-weight: Alibaba PuHuiTi 2.0;
    }
    .man{
        color: #BDEFFF;
    }
    .woman{
        color: #E6534A;
    }
}
.fs14{
    font-size: 14px;
}
.fs15{
    font-size: 15px;
}
.fs18{
    font-size: 18px;
}
</style>