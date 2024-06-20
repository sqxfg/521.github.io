<template>
    <div class="chartWarp">
        <div class="title">
      
        </div>
        <div class="histogram">
            <div style="color:#eb6100;font-size:16px;">
                直方图
            </div>
            <div class="chartsData">
                <div class="charTitle">
                   间期数
                </div>
                <div class="chartsItem" ref="mycharts" id="myChart" style="width:300px;height:285px;"></div>
            </div>
            <div class="bottomTitle">
               RP间期(ms)
            </div>
        </div>
        <div class="histogram">
            <div style="color:#eb6100;font-size:16px;">
               散点图
            </div>
            <div class="chartsData">
                <div class="charTitle">
                    <!-- RP间期n+1(ms) -->
                 </div>
                <div class="chartsItem" ref="Scatters" id="Scatter" style="width:350px;height:300px;"></div>
            </div>
            <div class="bottomTitle">
                RP间期(ms)
             </div>
        </div>
        <div class="histogram">
            <div style="color:#eb6100;font-size:16px;">
               平衡图
            </div>
            <div class="chartsData">
                <div class="charTitle">
                    迷失神经兴奋
                </div>
                <div class="chartsItem" id="Balance" ref="Balances" style="width:300px;height:300px;"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, watch,watchEffect,nextTick, onBeforeUnmount,ref  } from "vue";
import * as echarts from 'echarts';

const props = defineProps({
    scatterGraph:{
	     type: Array,
	     default: null
	   },
       histogramGraph:{
	     type: Array,
	     default: null
	   },
       balanceGraph:{
	     type: Array,
	     default: null
	   },
 	});
let mychartss=echarts
onBeforeUnmount(()=>{
    console.log(mychartss,'123')
    mychartss.dispose
    console.log(mychartss,'456')
})
     watch(()=>props.balanceGraph,(newValue,oldValue)=>{
   Balanceline(newValue)
console.log(newValue)
},{deep:true})
watch(()=>props.scatterGraph,(newValue,oldValue)=>{
       Scatterline(newValue)
},{deep:true})
watch(()=>props.histogramGraph,(newValue,oldValue)=>{

        drawLine(newValue)

     
},{deep:true})



  const  drawLine=(data)=>{
                let myChart = echarts.init(document.getElementById('myChart'))
                // 直方图
                myChart.setOption({
                    xAxis: {
                        type: 'category',
                        data: data.abscissas,
                        axisLabel: {
                            interval: 0,   
                            rotate: 30,     
                            textStyle: {   
                                fontSize: 12,
                            }
                        } 
                    },
                    yAxis: {
                        type: 'value'
                    },
                    series: [{
                        data:data.ordinates,
                        type: 'bar',
                        barWidth : 15,
                        itemStyle: {
                            normal:{color:'#37C9FF' }
                        }
                    }]
                },true)
            }
            const  scatter=[]
        const   Scatterline=(scatterGraph)=>{
    
                 scatterGraph.forEach(item => {
 
                        scatter.push([item.abscissa, item.ordinate ])
                    });
           
                let Scatter = echarts.init(document.getElementById('Scatter'))
                 // 散点图
                 Scatter.setOption({
                    grid: {
                        left:40,
                        // containLabel:true,
                    },
                    xAxis: {},
                    yAxis: {},
                    series: [{
                        symbolSize: 5,
                        itemStyle: {
                            normal:{color:'#37C9FF' }
                        },
                        // center: ['80%', '50%'],
                        data:scatter,
                        type: 'scatter'
                    }
                    ]
                })
            }
      const   Balanceline=(item)=>{
            
                let Balance = echarts.init(document.getElementById('Balance'))
                // 平衡图
                Balance.setOption({
                    xAxis: {
                        type: 'category',
                        data: item.names
                    },
                    yAxis: {
                        type: 'value'
                    },
                    series: [{
                        data: item.values,
                        type: 'bar',
                        barWidth :88,
                        itemStyle: {
                            normal:{color:'#37C9FF' }
                        }
                    }]
                })
            }


</script>

<style>
.chartWarp{
    padding-top:32px;
    display: flex;
    justify-content: space-between;
    background-color: #fff;
    border-radius: 10px;
}
.chartsData{
    display: flex;
}
.histogram{
    margin-bottom:20px;
    width:355px;
}
.charTitle{
    margin:0 auto;
    width:20px;
    font-size: 14px;
    line-height:24px;
    color:#C3C3C3;
    margin-top: 30%;
    text-align: center;
}
.bottomTitle{
    color:#C3C3C3;
    font-size: 14px;
    text-align: center  ;
}
.title{
    font-size:18px;
    font-family:Microsoft YaHei;
    font-weight:bold;
    color:rgba(51,51,51,1);
    margin-bottom: 50px;
}
</style>
