<!-- 物联数据--正念冥想放松仪 -->
<template>
	<div class="allContent" v-loading="data.Loading">

		<div class="_content">
			<div class="_top">
				<div class="scaleTitle">
					<!-- {{data.templates.visitorName}}  -->
                    的个体报告
				</div>
				<!-- <el-form class="_form information " label-position="left" v-if="data.informationArr.length>0">
	
					<el-form-item prop="userName" :label="item.label  " v-for="item of data.informationArr" :key="item.label"
						class="form_item_content">
						<div class="item_content">
							{{item.value}}
						</div>
					</el-form-item>

				</el-form> -->


			</div>
            <div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" >
                        <div class="chartsItem" ref="mycharts" id="myChart" style="width:100%;height:350px;"></div>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" >
               
        <div class="chartsItem" ref="mychartTwo" id="myChartTwo" style="width:100%;height:300px;"></div>


					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" >
                        <div class="chartsItem" ref="myChartThree" id="myChartThree" style="width:100%;height:300px;"></div>
                        <div><span  class="blueLine">——</span> 专注度曲线</div>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" >
                        <div class="chartsItem" ref="myChartFour" id="myChartFour" style="width:100%;height:300px;"></div>
                        <div><span  class="blueLine">——</span> 放松度曲线</div>
					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" >
               
        <div class="chartsItem" ref="myChartFive" id="myChartFive" style="width:100%;height:300px;"></div>


					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" >
               
        <div class="chartsItem" ref="myChartSix" id="myChartSix" style="width:100%;height:350px;"></div>


					</div>
				</div>
        <div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" >
               
        <div class="chartsItem" ref="myChartSeven" id="myChartSeven" style="width:100%;height:350px;"></div>


					</div>
				</div>
        
			<!-- <div class="_body" v-for="(item,index) of data.scaleData" :key="index">
				<div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" >

					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">测评结果</div>
					<div class="titleStyle">
						<div class="_display_row">
							<div>
								预警程度:{{item.scaleWarnLevelName}}
							</div>
							<div>
								效度判定:{{item.validity}}
							</div>
						</div>
						<div class="_display_row">
							<div v-for="(degreeItem,i) of degree" :key='i' class="everyOne">
								<div class="icon" :style="{'background-color':degreeItem.color}"></div>
								<div>{{degreeItem.value}}</div>
							</div>
						</div>
					</div>
					<div>
						<el-table :data="item.factorData" style="width: 100%; margin-bottom: 20px" row-key="scaleId"
							border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
							<el-table-column prop="factorName" label="因子名称" show-overflow-tooltip align="center" />
							<el-table-column prop="originalScore" label="原始分" show-overflow-tooltip align="center" />
							<el-table-column prop="factorScore" label="标准分" show-overflow-tooltip align="center">
								<template #default="scope">
									<div
										:style="[{'background-color':scope.row.color},{'color':scope.row.color?'#fff':'#000'}]">
										{{scope.row.factorScore}}
									</div>
								</template>
							</el-table-column>
							<el-table-column prop="scoreRegular" label="正常参考值" show-overflow-tooltip align="center" />
							<el-table-column prop="scoreYellow" label="轻度参考值" show-overflow-tooltip align="center" />
							<el-table-column prop="scoreOrange" label="中度参考值" show-overflow-tooltip align="center" />
							<el-table-column prop="scoreRed" label="重度参考值" show-overflow-tooltip align="center" />

						</el-table>
					</div>
					<div>
						提示：轻中重度参考值，仅作为测评人员在本次测评活动中心理健康状态的评估参考。
					</div>
				</div>


			</div> -->
			<div class="_foot">
				<div class="intriduce border">
					<div class="topIcon">心理训练</div>
					<div v-for="(p,i) of 3" :key="i" class="everyArticle">
						<div class="_left_img">
							<img class="images" src="../../../assets/images/bgImage/reportBG.png" alt="" srcset="">
						</div>
						<div class="articleContent">
							<div class="articleTitle">如何正确的看待心理健康</div>
							<div class="contentStyle">
								测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少...测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少...
							</div>
							<div class="love">
								<div class="iconBox">
									<img class="images" src="../../../assets/icons/love.png" alt="" srcset="">
								</div>
								<div>999</div>
							</div>
						</div>

					</div>

				</div>
				<div class="intriduce border">
					<div class="topIcon">专属推荐</div>
					<div v-for="(p,i) of 3" :key="i" class="everyArticle">
						<div class="_left_img">
							<img class="images" src="../../../assets/images/bgImage/reportBG.png" alt="" srcset="">
						</div>
						<div class="articleContent">
							<div class="articleTitle">如何正确的看待心理健康</div>
							<div class="contentStyle">
								测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少...测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少...
							</div>
							<div class="love">
								<div class="iconBox">
									<img class="images" src="../../../assets/icons/love.png" alt="" srcset="">
								</div>
								<div>999</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="_btns">
			<!-- <el-button class="_btn" plain type="primary" @click="goExports()">导出</el-button> -->
			<el-button class="_btn" plain type="primary" @click="back()">返回</el-button>
		</div>
		<el-dialog v-model="showDialog" title="导出" width="500" @closed="dialogClosed()">
			<span>请选择报告类型</span>
			<div>
				<el-radio-group v-model="reportTemplate">
					<el-radio label="0">普通版</el-radio>
					<el-radio label="1">简易版</el-radio>
				</el-radio-group>
			</div>
			<template #footer>
				<div class="dialog-footer">
					<el-button @click="showDialog=false">取消</el-button>
					<el-button type="primary" @click="exportsReport">
						确定
					</el-button>
				</div>
			</template>
		</el-dialog>
	</div>

</template>
<!-- <template>
    
    <div class="allContent">
        正念冥想放松仪检测报告

    </div>
</template> -->
<script  setup>
import * as echarts from 'echarts';
import { onMounted,reactive } from 'vue';
const    colorList = [
                            '#6BE61A', '#4474BB', '#AA7755', '#BB5C44', '#E61A1A'
                        ];

                        const data=reactive({
                            Loading:false,
                        })
onMounted(()=>{
    drawLine(        [
    { value: 1048, name: '很高' },
          { value: 735, name: '较高' },
          { value: 580, name: '很高1' },
          { value: 484, name: '很高2' },
          { value: 300, name: '很高3' }
    ])
    drawsLine(        [
    { value: 1048, name: '很高' },
          { value: 735, name: '较高' },
          { value: 580, name: '很高1' },
          { value: 484, name: '很高2' },
          { value: 300, name: '很高3' }
    ])
    threeLine()
	fourLine()
	fiveLine()
  sixLine()
  sevenLine()
})

const  drawLine=(data)=>{
                let myChart = echarts.init(document.getElementById('myChart'))
                // 直方图
                myChart.setOption({
    legend: {
        x:'left',
        y:'bottom',
        itemGap:10,
        formatter: function (name) {
            var total = data.reduce((a, b) => a + b.value, 0);
            var target = data.find(item => item.name === name);
            var percentage = ((target.value / total) * 100).toFixed(2) + '%';
            return `${name} ${percentage}`;
        }
    },
     // 设置图表布局的上下间距
     grid: {
        top: '10%',  // 调整顶部间距
        bottom: '10%', // 调整底部间距
        containLabel: true
    },
    title: {
  text:  `专注度\n分布图`,  
  left: "center",//对齐方式居中
  top: "45%",//距离顶部
  textStyle: {//文字配置
    color: "#3CC4C4",//文字颜色
    fontSize: 18,//字号
    align: "center"//对齐方式
  }
},
    series: [
        
      {
        // 绿色  蓝色  咖色  浅咖   红色
itemStyle: {
                normal: {
                    color: function(params) {
                        // 定义一个颜色数组
                        
                        // 返回每个扇区的颜色，可以按照索引或其他规则设置颜色
                        return colorList[params.dataIndex];
                    }
                }
            },
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '80%'],
        avoidLabelOverlap: false,
        label: {
        position: 'inner',
        fontSize: 12,
        formatter: '{b} {d}%',
        color:'#fff',

      },
        emphasis: {
          label: {
            show: true,
            fontSize: 12,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: data,
      }
    ]
  },true)
            }
			const  fiveLine=()=>{
				let myChartFive = echarts.init(document.getElementById('myChartFive'))
                // 直方图
                myChartFive.setOption({
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: [
        120,
        {
          value: 200,
          itemStyle: {
            color: '#a90000'
          }
        },
        150,
        80,
        70,
        110,
        130
      ],
      type: 'bar'
    }
  ]
})
		
            }
			const sixLine=()=>{
				let myChartSix = echarts.init(document.getElementById('myChartSix'))
				myChartSix.setOption(
					 {

  title: {
    text: 'Stacked Line'
  },
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    x:'left',
        y:'bottom',
    
    data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine']
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '10%',
    containLabel: true
  },
  toolbox: {
    feature: {
      saveAsImage: {}
    }
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      name: 'Email',
      type: 'line',
      stack: 'Total',
      data: [120, 132, 101, 134, 90, 230, 210]
    },
    {
      name: 'Union Ads',
      type: 'line',
      stack: 'Total',
      data: [220, 182, 191, 234, 290, 330, 310]
    },
    {
      name: 'Video Ads',
      type: 'line',
      stack: 'Total',
      data: [150, 232, 201, 154, 190, 330, 410]
    },
    {
      name: 'Direct',
      type: 'line',
      stack: 'Total',
      data: [320, 332, 301, 334, 390, 330, 320]
    },
    {
      name: 'Search Engine',
      type: 'line',
      stack: 'Total',
      data: [820, 932, 901, 934, 1290, 1330, 1320]
    }
  ]
}
				)
			}
      const sevenLine=()=>{
        let myChartSeven = echarts.init(document.getElementById('myChartSeven'))
        const labelRight = {
  position: 'top'
};
        myChartSeven.setOption( {
  title: {
    text: ''
  },
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow'
    }
  },
  grid: {
    top: 80,
    bottom: 30
  },
  yAxis: {
    type: 'value',
    position: 'top',
    splitLine: {
      lineStyle: {
        type: 'dashed'
      }
    }
  },
  xAxis: {
    type: 'category',
    axisLine: { show: false },
    axisLabel: { show: false },
    axisTick: { show: false },
    splitLine: { show: false },
    data: [
      'ten',
      'nine',
      'eight',
      'seven',
      'six',
      'five',
      'four',
      'three',
      'two',
      'one'
    ]
  },
  series: [
    {
      name: 'Cost',
      type: 'bar',
      stack: 'Total',
      label: {
        show: true,
        formatter: '{b}'
      },
      data: [
        { value: -0.07, label: labelRight },
        { value: -0.09, label: labelRight },
        0.2,
        0.44,
        { value: -0.23, label: labelRight },
        0.08,
        { value: -0.17, label: labelRight },
        0.47,
        { value: -0.36, label: labelRight },
        0.18
      ]
    }
  ]
})
      }
            const  drawsLine=(data)=>{
                let myChartTwo = echarts.init(document.getElementById('myChartTwo'))
                // 直方图
                myChartTwo.setOption({
    legend: {
        x:'left',
        y:'bottom',
        formatter: function (name) {
            var total = data.reduce((a, b) => a + b.value, 0);
            var target = data.find(item => item.name === name);
            var percentage = ((target.value / total) * 100).toFixed(2) + '%';
            return `${name} ${percentage}`;
        }
    },
    title: {
  text:  `放松度\n分布图`,  
  left: "center",//对齐方式居中
  top: "45%",//距离顶部
  textStyle: {//文字配置
    color: "#3CC4C4",//文字颜色
    fontSize: 18,//字号
    align: "center"//对齐方式
  }
},
    series: [
        
      {
        // 绿色  蓝色  咖色  浅咖   红色
itemStyle: {
                normal: {
                    color: function(params) {
                        // 定义一个颜色数组
                        
                        // 返回每个扇区的颜色，可以按照索引或其他规则设置颜色
                        return colorList[params.dataIndex];
                    }
                }
            },
        name: 'Access From',
        type: 'pie',
		radius: ['40%', '80%'],
        avoidLabelOverlap: false,
        label: {
        position: 'inner',
        fontSize: 12,
        formatter: '{b} {d}%',
        color:'#fff',

      },
        emphasis: {
          label: {
            show: true,
            fontSize: 12,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: data,
      }
    ]
  },true)
            }
const threeLine=()=>{
    let myChartThree = echarts.init(document.getElementById('myChartThree'))
                // 直方图
             
    let base = +new Date(1968, 9, 3);
let oneDay = 24 * 3600 * 1000;
let date = [];
let data = [Math.random() * 300];
for (let i = 1; i < 20000; i++) {
  var now = new Date((base += oneDay));
  date.push([now.getFullYear(), now.getMonth() + 1, now.getDate()].join('/'));
  data.push(Math.round((Math.random() - 0.5) * 20 + data[i - 1]));
}
myChartThree.setOption({
  tooltip: {
    trigger: 'axis',
    position: function (pt) {
      return [pt[0], '10%'];
    }
  },
  title: {
    left: 'center',
    // text: 'Large Area Chart'
  },
  toolbox: {
    feature: {
      dataZoom: {
        yAxisIndex: 'none'
      },
      restore: {},
      saveAsImage: {}
    }
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: date
  },
  yAxis: {
    type: 'value',
    boundaryGap: [0, '100%']
  },
  dataZoom: [
    {
      type: 'inside',
      start: 0,
      end: 10
    },
    {
      start: 0,
      end: 10
    }
  ],
  series: [
    {
      name: 'Fake Data',
      type: 'line',
      symbol: 'none',
      sampling: 'lttb',
      itemStyle: {
        color: '#35FFFF'
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: '#D9F8FF'
          },
          {
            offset: 1,
            color: '#35FFFF'
          }
        ])
      },
      data: data
    }
  ]
}
)

}
const fourLine=()=>{
    let myChartFour = echarts.init(document.getElementById('myChartFour'))
                // 直方图
             
    let base = +new Date(1968, 9, 3);
let oneDay = 24 * 3600 * 1000;
let date = [];
let data = [Math.random() * 300];
for (let i = 1; i < 20000; i++) {
  var now = new Date((base += oneDay));
  date.push([now.getFullYear(), now.getMonth() + 1, now.getDate()].join('/'));
  data.push(Math.round((Math.random() - 0.5) * 20 + data[i - 1]));
}
myChartFour.setOption({
  tooltip: {
    trigger: 'axis',
    position: function (pt) {
      return [pt[0], '10%'];
    }
  },
  title: {
    left: 'center',
    // text: 'Large Area Chart'
  },
  toolbox: {
    feature: {
      dataZoom: {
        yAxisIndex: 'none'
      },
      restore: {},
      saveAsImage: {}
    }
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: date
  },
  yAxis: {
    type: 'value',
    boundaryGap: [0, '100%']
  },
  dataZoom: [
    {
      type: 'inside',
      start: 0,
      end: 10
    },
    {
      start: 0,
      end: 10
    }
  ],
  series: [
    {
      name: 'Fake Data',
      type: 'line',
      symbol: 'none',
      sampling: 'lttb',
      itemStyle: {
        color: '#35FFFF'
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: '#D9F8FF'
          },
          {
            offset: 1,
            color: '#35FFFF'
          }
        ])
      },
      data: data
    }
  ]
}
)

}
</script>


<style scoped>
.blueLine{
    font-size: 18px;
    font-weight: bolder;
    color:#35FFFF;
    
}
	.border_t {
		border-bottom: 1px solid #ebeef5;
    
	}


	.spanRowView {
		width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 10px 0;
	}

	.fontStyle {
		font-weight: bold;
	}

	._btns {
		position: absolute;
		right: 10%;
		top: 4%;
	}

	.scaleName {
		font-size: 16px;
		font-weight: bold;
		width: 100%;
		height: 40px;
		line-height: 40px;
		text-align: center;
		background: #FF919266;
		margin-top: 20px;
	}

	.iconBox {
		width: 15px;
		height: 15px;
	}

	.love {
		display: flex;
		justify-content: space-around;
		width: 45px;
		align-items: center;
		margin-top: 10px;

	}

	.articleTitle {
		margin-bottom: 5px;
		font-size: 17px;
		font-weight: bold;
	}

	.contentStyle {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		width: 100%;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	.articleContent {
		width: 80%;
	}

	.everyArticle {
		display: flex;
		justify-content: space-around;
		margin-top: 10px;
	}

	._left_img {
		width: 120px;
		height: 100px;
		border-radius: 2px;
		overflow: hidden;
	}

	.images {
		width: 100%;
		height: 100%;
	}

	.margin_t_10 {
		margin-top: 10px;
	}

	.factorText {
		font-size: 13px;
	}

	.margin_f_10 {
		margin-left: 10px;
	}

	.factorTitle {
		width: 100%;
		background-color: #FF919266;
		border-radius: 30px;
		color: #fff;
		height: 30px;
		line-height: 30px;
		font: 14px;
		display: flex;
		justify-content: center;
		margin-top: 20px;
	}

	.factorContent {
		width: 100%;
		padding: 0 10px 20px 10px;
	}

	.everyOne {
		display: flex;
		width: 75px;
		justify-content: space-between;
		align-items: center;
	}

	._display_row {
		display: flex;
		justify-content: space-between;
		width: 280px;
	}

	.titleStyle {
		display: flex;
		justify-content: space-between;
	}

	.icon {
		width: 12px;
		height: 12px;
		border-radius: 50%;
	}

	.textStyle {
		text-indent: 30px;
	}

	.topIcon {
		width: 150px;
		height: 43px;
		background: rgba(255, 145, 146, 0.4);
		position: absolute;
		top: 7px;
		border-radius: 15px;
		color: rgba(255, 0, 27, 1);
		text-align: center;
		line-height: 54px;
		left: 50%;
		transform: translate(-50%, -50%);
		font-weight: 700;
	}

	.intriduce {
		width: 100%;
		min-height: 100px;
		padding: 15px;
		position: relative;
		border-radius: 20px;
		overflow: hidden;
		padding-top: 50px;
		margin-top: 20px;
		color: rgba(92, 92, 92, 1);
		font-size: 14px;

	}

	.form_item_content {
		margin-left: 20px;
		width: 250px;
		margin-bottom: 0px !important;
	}

	:deep(.el-form-item__label) {
		color: #fff !important;
		font-weight: 100;
	}

	._form {
		flex-wrap: wrap;
	}

	.information {
		width: 585px;
		font-size: 14px;
		border-radius: 10px;
		border: 1px dashed #fff;
		padding: 0;
		margin-top: 10px;
	}

	.border {
		border: 2px dashed #D2D2D2;
	}

	._top {
		width: 100%;
		background-image: url("@/assets/images/bgImage/reportBG.png");
		background-size: 100% 100%;
		padding: 20px;
		color: #fff;
		font-size: 20px;
	}

	._content {
		width: 55vw;
		padding: 10px;
		background-color: #fff;
		height: 94vh;
		overflow-y: auto;
	}

	.allContent {
		width: 100%;
		background-color: #aaa;
		display: flex;
		justify-content: center;
		display: flex;
		justify-content: center;
	}
</style>