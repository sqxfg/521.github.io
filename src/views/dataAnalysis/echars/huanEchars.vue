<template>
    <div>
        <div class="chartsItem" ref="mycharts" :id="ids" style="width:100%;height:30vh;"></div>
    </div>

</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted,watch } from 'vue';
let mychartss=echarts
const    colorList = [
                            '#249EFF', '#36CBCB', '#4ECB73', '#FBD437', '#F2637B','#A97BE9','#17EECB','#657798'
                        ];

const props = defineProps({
    ids:{
	     type: String,
	     default: null
	   },
     list:{
      type: Array,
      default: null
     },
 	});
  
   watch(()=>props.list,(newValue,oldValue)=>{
    console.log(newValue,'1')
    drawLine(newValue)
},{deep:true})



onBeforeUnmount(()=>{
    mychartss.dispose
})
onMounted(()=>{

    // drawLine()
})
const  drawLine=(list)=>{


                let myChart = echarts.init(document.getElementById(props.ids))
                // 直方图
                myChart.setOption({
  legend: {
    orient: 'vertical', //竖向展示
     left:'75%',  
     height:'80%',  //图例容器的高度，超过会换行展示
     top:'10%',
  },
  tooltip: {
          trigger: "item",
          formatter: '{c}'+'人' +'{d}%',
        },
  series: [
    
    {
      minRadius: '55%',
        label: {
              formatter: '{c}'+'人' +'{d}%',// 显示百分比，
            },
        labelLine: {
                normal: {
                    show: true,
                    length: 2, // 调整此值来缩短引导线长度
                    length2: 10, // 对于双半径环形图调整此值
                }
            },
      name: 'Nightingale Chart',
      type: 'pie',
      radius: '115',
      center: ['50%', '50%'],
      roseType: 'area',
      minAngle: 90,
      itemStyle: {
        normal: {
          color: function(params) {
                        // 定义一个颜色数组
                        
                        // 返回每个扇区的颜色，可以按照索引或其他规则设置颜色
                        return colorList[params.dataIndex];
                    },
          borderWidth: 10,
          
            borderColor:'#Fff'
     
               
                },
 
        borderRadius: 5
      },
      data:list
    }
  ]
},true)
            }

</script>
<style lang="scss" scoped>

</style>