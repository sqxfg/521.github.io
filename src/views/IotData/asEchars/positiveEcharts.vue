<template>
    <div class="chartWarp">

        <div class="histogram">
            <div style="color:#eb6100;font-size:16px;">
                时域分析
            </div>
            <div class="chartsData">
                <div class="charTitle">
                   间期数
                </div>
                <div class="chartsItem" id="myChart" style="width:300px;height:285px;"></div>
            </div>
            <div class="bottomTitle">
               RP间期(ms)
            </div>
        </div>
        <div class="histogram">
            <div style="color:#eb6100;font-size:16px;">
               频域分析
            </div>
            <div class="chartsData">
                <div class="charTitle">
                    <!-- RP间期n+1(ms) -->
                 </div>
                <div class="chartsItem" id="Scatter" style="width:350px;height:300px;"></div>
            </div>
            <div class="bottomTitle">
                RP间期(ms)
             </div>
        </div>
        <div class="histogram">
            <div style="color:#eb6100;font-size:16px;">
               脑电分析
            </div>
            <div class="chartsData">
                <div class="chartsItem" id="Balance" style="width:300px;height:300px;"></div>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as echarts from 'echarts';
import { getCurrentInstance, onMounted,onBeforeUnmount } from "vue"
const { proxy } = getCurrentInstance();
const rrX = [100, 200, 300, 400, 500, 600, 700, 800, 900]
const numList = []
const props = defineProps({
    frequencyX:{
	     type: Array,
	     default: null
	   },
       frequencyY:{
	     type: Array,
	     default: null
	   },
       electroencephalogram:{
	     type: Array,
	     default: null
	   },
       histogramGraph:{
	     type: Array,
	     default: null
	   },
	});
    let mychartss=echarts
onBeforeUnmount(()=>{
    var doms = document.getElementsByTagName('*');
    // 遍历所有 DOM 元素
for (var i = 0; i < doms.length; i++) {
    // 通过 ECharts 实例的 dom 获取实例
    var chart = echarts.getInstanceByDom(doms[i]);
    if (chart) {
        // 如果获取到实例，则销毁它
        chart.dispose();
    }
}
})
watch(()=>props.electroencephalogram,(newValue,oldValue)=>{
    Balanceline(newValue)
},{deep:true})
watch(()=>props.histogramGraph,(newValue,oldValue)=>{

    drawLine(newValue)

     
},{deep:true})
     watch(()=>props.frequencyX,(newValue,oldValue)=>{
        Scatterline(props.frequencyX,props.frequencyY)
        console.log(newValue)

},{deep:true})


onMounted(()=>{
                for (let index = 0; index <= 2500; index++) {
                numList.push(index)
            }
})
       const drawLine=(data)=>{
  console.log('drawLine')
                let myChart = echarts.init(document.getElementById('myChart'))
           
                // 直方图
                myChart.setOption({
                    xAxis: {
                        type: 'category',
                        data: rrX,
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
                        data:data,
                        type: 'bar',
                        barWidth : 15,
                        itemStyle: {
                            normal:{color:'#37C9FF' }
                        }
                    }]
                })
            }
        const   Scatterline=(frequencyX,frequencyY)=>{
                // console.log("查看散点图数据",frequencyX.slice(0,33),frequencyY.slice(0,33))
                // console.log("查看散点图数据",frequencyX.slice(33,124),frequencyY.slice(33,124))
                // console.log("查看散点图数据",frequencyX.slice(124),frequencyY.slice(124))
                // let that=this
                //  scatterGraph.forEach(item => {
                //         // let { abscissa, ordinate } = item
                //         // let json =[abscissa, ordinate ]
                //         // that.scatter.push(json)
                //         let abscissa = item.abscissa
                //         let ordinate = item.ordinate
                //         let json =[abscissa, ordinate ]
                //         that.scatter.push(json)
                //     });
                // console.log(that.scatter)
                let frequency = []
                frequencyX.forEach((item,i) => {
                    let a = []
                    a[0] = item
                    a[1] = frequencyY[i]
                    frequency[i] = a
                });
            let Scatter = echarts.init(document.getElementById('Scatter'))
                Scatter.setOption({
                    grid: {
                        left: 24,
                        right: '6%',
                        bottom: '30',
                        containLabel: true
                    },
                    xAxis: {
                        splitLine: {
                             show: false ,
                        }
                    },
                    yAxis: {
                        splitLine: {
                             show: false ,
                        }
                    },
                    series: [
                        {
                            data: frequency.slice(0,33),
                            type: 'line',
                            symbol: 'circle', // 拐点类型
                            symbolSize: 0, // 拐点圆的大小
                        },
                        {
                            data: frequency.slice(33,124),
                            type: 'line',
                            symbol: 'circle', // 拐点类型
                            symbolSize: 0, // 拐点圆的大小
                        },
                        {
                            data: frequency.slice(124),
                            type: 'line',
                            symbol: 'circle', // 拐点类型
                            symbolSize: 0, // 拐点圆的大小
                        },

                    ]
                })
            }
            const   Balanceline=(item)=>{
                let Balance = echarts.init(document.getElementById('Balance'))
                // 平衡图
                Balance.setOption({
                    legend: {
                        // data: ['专注度', '放松度',],
                        icon: 'rect',
                        top: 22,
                        right: 24,
                        itemGap: 15,
                        itemWidth: 10,
                        itemHeight: 10,
                        textStyle: {
                            // padding: [0, 0, 0, 5],
                            color: 'rgba(0,0,0,0.87)'
                        }
                    },
                    color: ['#289df5'],
                    grid: {
                        left: 24,
                        right: '6%',
                        bottom: '30',
                        containLabel: true
                    },
                    xAxis: {
                        type: 'category',
                        axisLine: {
                            show: false
                        },
                        axisTick: {
                            length: 0
                        },
                        axisLabel: {
                            interval: 0,
                            textStyle: {
                                color: '#00c5d7'
                            }
                        },
                        // name: '(月)',
                        nameTextStyle: {
                            padding: [24, 0, 0, 0],
                            color: '#00c5d7'
                        },
                        nameGap: 0,
                        // data: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12','13','14','15','16','17','18','19','20',]
                        data:numList
                    },
                    yAxis: {
                        type: 'value',
                        axisLine: {
                            show: false
                        },
                        axisTick: {
                            length: 0 // 刻度线的长度
                        },
                        splitLine: {
                            lineStyle: {
                                color: ["#051d5f"],
                                width: 1,
                                type: 'solid'
                            }
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#a3a4b2'
                            }
                        }
                    },
                    dataZoom: [{
                        type: 'inside',
                        start: 0,
                        end: 3
                    }, {
                        start:0,
                        end: 3
                    }],
                    series: [{
                        name: '脑电',
                        type: 'line',
                        smooth: true,
                        symbol: 'circle', // 拐点类型
                        symbolSize: 0, // 拐点圆的大小
                        label: {
                            show: true,
                            position: 'top'
                        },
                        itemStyle: {
                            normal: {
                                label : {
                                    show: false // 在折线拐点上显示数据
                                },
                                color: '#289df5', // 折线条的颜色
                                borderColor: '#289df5', // 拐点边框颜色
                                areaStyle: {
                                    type: 'default',
                                    opacity: 0.1
                                }
                            }
                        },
                        // data: [310, 212, 221, 154, 260, 430, 310, 110, 120, 210, 124, 60,75,85]
                         data: item
                    },]
                })
            }
    // export default{
        // props:["scatterGraph","frequencyX","frequencyY","electroencephalogram","histogramGraph"],
        // data(){
        //     return {
        //         scatter:[],
        //         rrX:[100, 200, 300, 400, 500, 600, 700, 800, 900],
        //         numList:[]
        //     }
        // },
        // watch:{
        //     scatterGraph:{
        //         handler(value){
        //             this.Scatterline(value)
        //         },
        //         deep: true
        //     },
        //     // balanceGraph:{
        //     //     handler(item){
        //     //         this.Balanceline(item)
        //     //     },
        //     //     deep: true
        //     // },
        //     // timeDomain:{
        //     //     handler(item){
        //     //         this.Balanceline(item)
        //     //     },
        //     //     deep: true
        //     // },
        //     histogramGraph:{
        //         handler(data){
        //             // debugger
        //             console.log(data)
        //             this.drawLine(data)
        //         },
        //         deep: true
        //     }
        // },
        // mounted() {
        //     for (let index = 0; index <= 2500; index++) {
        //         this.numList.push(index)
        //     }
        //     console.log(this.histogramGraph)
        //     this.drawLine(this.histogramGraph)
        //     this.Scatterline(this.frequencyX,this.frequencyY)
        //     this.Balanceline(this.electroencephalogram)
            
        // },

    // }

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
