<!-- 物联数据--正念冥想放松仪 -->
<template>
	<div class="allContent" v-loading="data.Loading">

		<div class="_content">
      <div id="exportfileOne">
        
      <div class="_top">
       
            <div class="scaleTitle">
					{{ data.info.nickName }} 的检测报告
				</div>
				<div  class="titles">

			
                <div class="scaleTit">
                    <div class="w60">性别：{{ data.info.sex==0?'男':'女' }}</div>
              <div>年龄：{{data.info.age}}岁</div>
     
                </div>
				<div class="scaleTit">
          <div  class="w60">训练项目：{{data.info.name}}</div>
					<div>检测时长：{{data.info.useTime}}秒</div>

				
                </div>
				<div class="scaleTit">
          <div  >记录时间：{{data.info.createTime}}</div>
				
				
                </div>
                <div class="scaleTit">
                  <div>检测项目名称：{{data.info.startTime}}--{{ data.info.endTime }}</div>
				
				
                </div>
               
			
			</div>

			</div>
      <div class="intriduce border">
					<div class="topIcon">训练参数</div>
					<div class="" >

                        <el-table :data="data.averageList" style="width: 100%">
							<el-table-column prop="label" label=" " align="center"></el-table-column>
                    <el-table-column prop="ave" label="平均值" align="center">
      
                    </el-table-column>
                    <el-table-column prop="max" label="最大值" align="center"></el-table-column>
                    <el-table-column prop="min" label="最小值" align="center"></el-table-column>
                    <el-table-column prop="sqr" label="标准差" align="center"></el-table-column>
                    <el-table-column prop="mean" label="差异系数" align="center"></el-table-column>
                
  </el-table>
					</div>
				</div>
        <div class="intriduce border">
					<div class="topIcon">数据统计</div>
					<div class="" >

                        <el-table :data="data.statistList" style="width: 100%">
							<el-table-column prop="numList" label="数值范围" align="center"></el-table-column>
                    <el-table-column prop="degree" label=" " align="center">
      
                    </el-table-column>
                    <el-table-column prop="attList" label="专注度统计数据" align="center"></el-table-column>
                    <el-table-column prop="meiList" label="放松度统计数据" align="center"></el-table-column>

                
  </el-table>
					</div>
				</div>
            <div class="intriduce border">
					<div class="topIcon">专注度区间分布图</div>
					<div class="textStyle" >
                        <div class="chartsItem" ref="mycharts" id="myChart" style="width:100%;height:350px;"></div>
					</div>
				</div>
          
      </div>
          <div id="exportfileTwo">

         
                <div class="intriduce border">
					<div class="topIcon">放松度区间分布图</div>
					<div class="textStyle" >
               
        <div class="chartsItem" ref="mychartTwo" id="myChartTwo" style="width:100%;height:300px;"></div>


					</div>
				</div>
				
                <div class="intriduce border">
					<div class="topIcon">专注度曲线</div>
					<div class="textStyle" >
                        <div class="chartsItem" ref="myChartThree" id="myChartThree" style="width:100%;height:300px;"></div>
                        <div><span  class="blueLine">——</span> 专注度曲线</div>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">放松度曲线</div>
					<div class="textStyle" >
                        <div class="chartsItem" ref="myChartFour" id="myChartFour" style="width:100%;height:300px;"></div>
                        <div><span  class="blueLine">——</span> 放松度曲线</div>
					</div>
				</div>
      </div>
          <div id="exportfileThree">

       
				<div class="intriduce border">
					<div class="topIcon">专注度数值分布图</div>
					<div class="textStyle" >
               
        <div class="chartsItem" ref="myChartFive" id="myChartFive" style="width:100%;height:300px;"></div>


					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">放松度数值分布图</div>
					<div class="textStyle" >
            <div class="chartsItem" ref="myChartSix" id="myChartSix" style="width:100%;height:300px;"></div>
      

					</div>
				</div>
        <!-- <div class="intriduce border">
					<div class="topIcon">EEG曲线</div>
					<div class="textStyle" >
               
        <div class="chartsItem" ref="myChartSeven" id="myChartSeven" style="width:100%;height:350px;"></div>


					</div>
				</div> -->
      </div>
      <div id="exportfileFour">

 
        <!-- <div class="intriduce border">
					<div class="topIcon">EEG能量谱</div>
					<div class="textStyle" >
               
        <div class="chartsItem" ref="myChartEight" id="myChartEight" style="width:100%;height:350px;"></div>


					</div>
				</div> -->
        <div class="intriduce border"   >
          <div class="topIcon">复合评价</div>
          <div class="textStyle">
            本测试项目为{{data.info.name}}，测试时间为：{{data.info.useTime}}秒。本次测试中，您的专注度平均值为：{{data.averageList[0].ave}}；专注度最高值为：{{data.averageList[0].max}}；专注度最低值为：{{data.averageList[0].min}}。
            专注度水平处于“很高”、“较高”、“一般”、“较低”、“很低”状态下的时间分别是{{setattLists(data.statistList[4].attList)}}、{{setattLists(data.statistList[3].attList)}}、{{setattLists(data.statistList[2].attList)}}、{{setattLists(data.statistList[1].attList)}}、{{setattLists(data.statistList[0].attList)}}
            <div
              class="recommend"
          v-html="data.resStr"
            >
           
            </div>
          </div>
        </div>

        <div class="intriduce border" style="margin-bottom: 2vh" >
          <div class="topIcon">科普常识</div>
          <div class="textStyle">
            <div
              class="recommend"
     
            >
            <div>
              “专注度”指使用者在训练过程中的“专注程度”或“专心程度”，该参数反映了使用者当前的注意力集中程度。心烦意乱、精神恍惚、精力分散以及焦虑等精神状态都将降低专注度参数的数值。<br>
“放松度”指使用者在训练过程中的“平静程度”或者“放松程度”。放松度反映的是使用者的精神状态，而不是身体状态，所以，简单地进行全身肌肉放松并不能快速地提高放松度水平。然而，对大多数人来说，在正常的环境下，进行身体放松通常有助于精神状态的放松。放松度水平的提高与大脑活动的减少有明显的关联。长期观察结果表明：闭上眼睛可以使得大脑无需处理通过眼睛看到的景象从而降低大脑精神活动水平。所以，闭上眼睛通常是提高放松度值的有效方法。心烦意乱、精神恍惚、焦虑、激动不安等精神状态以及感官刺激等都将降低放松度参数的数值。
            </div>
         <div>
          “专注度”和“放松度”参数均以1到100之间的具体数值来指示用户的专注度水平和放松度水平。数值在40和60之间表示此刻该项参数的值处于中间范围。数值在60—79之间表示此刻该项参数的值处于“较高值区”，也就是说略高于正常水平。数值在80—100之间表示处于“高值区”，它表示你的专注度或放松度达到了非常高的水平，即处于非常专注的状态或者是非常放松的状态。数值在20—39之间则表示此时该项参数的值处于“较低值区”，数值在1—19则意味着处于“低值区”
 
         </div>
           </div>
          </div>
        </div>
      </div>
		</div>
		<div class="_btns">
			<el-button class="_btn" plain type="primary" @click="newimge()">导出</el-button>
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
	import {
		queryReportPopularScienceList,
		reportMentalTrainingOrg
	} from "@/api/system/orgTesttask";
  import { getDetailById,reportPdfExport } from "@/api/lotData";
  import html2canvas   from 'html2canvas'
import * as echarts from 'echarts';
import { onMounted,reactive } from 'vue';
import { ElMessage } from 'element-plus'
const {proxy } =getCurrentInstance()
const    colorList = [
                            '#6BE61A', '#4474BB', '#AA7755', '#BB5C44', '#E61A1A'
                        ];
                        const data=reactive({
                        
                          recommendList:[],
                          resStr:'',
RecommendList:[],
averageList:[
  {
    label:undefined,
      ave:undefined,
      max:undefined,
      min:undefined,
      sqr:undefined,
      mean:undefined,
  },
  {
    label:undefined,
      ave:undefined,
      max:undefined,
      min:undefined,
      sqr:undefined,
      mean:undefined,
  },
],//参数
statistList:[
{
    numList:undefined,
    degree:undefined,
    attList:undefined,
    meiList:undefined,
  },{
    numList:undefined,
    degree:undefined,
    attList:undefined,
    meiList:undefined,
  },{
    numList:undefined,
    degree:undefined,
    attList:undefined,
    meiList:undefined,
  },{
    numList:undefined,
    degree:undefined,
    attList:undefined,
    meiList:undefined,
  },{
    numList:undefined,
    degree:undefined,
    attList:undefined,
    meiList:undefined,
  },
],//统计次数
attentionList:[],//专注度  
meitatiamyList:[],//放松度
info:{},    //个人信息
                            Loading:false,
                        })
onMounted(()=>{
  let id = proxy.$route.query.reportId
  setData(id)
})
const setData=(id)=>{
  getDetailById(id).then(res=>{
    if(res.data){
      let datas=res.data
data.info={
  nickName:datas.userName,
age : datas.birthday? new Date().getFullYear() - datas.birthday.substring(0,4):0,
createTime:datas.createTime,
startTime:datas.measureStartTime,
endTime:datas.measureEndTime,
sex:datas.sex,
useTime:datas.useTime,
name:datas.name
}
let list =JSON.parse(res.data.meSense)
let meegPower=JSON.parse(res.data.meegPower)
setSevEightList(meegPower)
list.forEach(el => {
if(el){
  data.attentionList.push(el.attention)
  data.meitatiamyList.push(el.meditation)
}
});
    data.averageList=[{
      label:'专注度',
      ave:average(data.attentionList),
      max:Math.max.apply(null, data.attentionList),
      min:Math.min.apply(null, data.attentionList),
      sqr:stdDev( data.attentionList),
      mean:calculateCoefficientOfVariation(data.attentionList),
    },
    
    {
      label:'放松度',
      ave:average(data.meitatiamyList),
      max:Math.max.apply(null, data.meitatiamyList),
      min:Math.min.apply(null, data.meitatiamyList),
      sqr:stdDev( data.meitatiamyList),
      mean:calculateCoefficientOfVariation(data.meitatiamyList),
    },
  ]
  setRate(average(data.attentionList))
  data.statistList=[{
    numList:'0-19',
    degree:'很低',
    attList:countOccurrences(data.attentionList,0,19),
    meiList:countOccurrences(data.meitatiamyList,0,19),
  },{
    numList:'20-39',
    degree:'较低',
    attList:countOccurrences(data.attentionList,20,39),
    meiList:countOccurrences(data.meitatiamyList,20,39),
  },{
    numList:'40-59',
    degree:'一般',
    attList:countOccurrences(data.attentionList,40,59),
    meiList:countOccurrences(data.meitatiamyList,40,59),
  },{
    numList:'60-79',
    degree:'较高',
    attList:countOccurrences(data.attentionList,60,79),
    meiList:countOccurrences(data.meitatiamyList,60,79),
  },{
    numList:'80-100',
    degree:'很高',
    attList:countOccurrences(data.attentionList,80,100),
    meiList:countOccurrences(data.meitatiamyList,80,100),
  },

]
let drawLineList=[]
let drawLinesList=[]
data.statistList.forEach(el=>{
  el.attList
  drawLinesList.push(
    {
    name:el.degree,
    value:el.meiList
  }
  )
  drawLineList.push({
    name:el.degree,
    value:el.attList
  })
})
drawLine(drawLineList)
drawsLine(drawLinesList)
threeLine(data.attentionList)
fourLine(data.meitatiamyList)
let fiveList=[]
let sixList=[] 
 for (let i = 0; i < drawLineList.length; i++) {
          sixList.push({
          value: drawLinesList[i].value,
          itemStyle: {
            color:colorList[i]
          }
        })
          fiveList.push({
          value: drawLineList[i].value,
          itemStyle: {
            color: colorList[i]
          }
        })
          
 }
fiveLine(fiveList)
sixLine(sixList)
    }
  })
}
const setattLists=(item)=>{
  let allNum=0
  data.statistList.forEach(el=>{
    allNum=el.attList+allNum

  })
  return ((item/allNum)*100).toFixed(2)+'%'
}
const  back = ()=>{
	proxy.$router.back()
}
const	newimgeOne=()=>{
       return new Promise(resolve => {
          setTimeout(() =>{
              html2canvas(document.querySelector('#exportfileOne'),{
                     background: "#ffffff",
                    backgroundColor: 'white',
                    useCORS: true, //支持图片跨域
                    allowTaint: true,
                    scale:0.8, //设置放大的倍数
                    scrollY: 1,
                    height: document.getElementById('exportfileOne').offsetHeight,
                    windowHeight:document.getElementById('exportfileOne').scrollHeight,
               
              }).then(canvas => {
			        	let histoyImage=''
                histoyImage=canvas.toDataURL("image/png")
				
                resolve(histoyImage)
              }).catch((e) => {})
          
          },200);
		})
    }
    


    const	newimgeTwo=()=>{
       return new Promise(resolve => {
          setTimeout(() =>{
              html2canvas(document.querySelector('#exportfileTwo'),{
                     background: "#ffffff",
                    backgroundColor: 'white',
                    useCORS: true, //支持图片跨域
                    allowTaint: true,
                    scale:0.8, //设置放大的倍数
                    scrollY: 1,
                    height: document.getElementById('exportfileTwo').offsetHeight,
                    windowHeight:document.getElementById('exportfileTwo').scrollHeight,
               
              }).then(canvas => {
			        	let histoyImage=''
                histoyImage=canvas.toDataURL("image/png")
					
                resolve(histoyImage)
              }).catch((e) => {})
          
          },200);
		})
    }
    


    const	newimgeThree=()=>{
       return new Promise(resolve => {
          setTimeout(() =>{
              html2canvas(document.querySelector('#exportfileThree'),{
                     background: "#ffffff",
                    backgroundColor: 'white',
                    useCORS: true, //支持图片跨域
                    allowTaint: true,
                    scale:0.8, //设置放大的倍数
                    scrollY: 0.8,
                    height: document.getElementById('exportfileThree').offsetHeight,
                    windowHeight:document.getElementById('exportfileThree').scrollHeight,
               
              }).then(canvas => {
			        	let histoyImage=''
                histoyImage=canvas.toDataURL("image/png")
		
                resolve(histoyImage)
              }).catch((e) => {})
          
          },200);
		})
    }
    const	newimgeFour=()=>{
       return new Promise(resolve => {
          setTimeout(() =>{
              html2canvas(document.querySelector('#exportfileFour'),{
                     background: "#ffffff",
                    backgroundColor: 'white',
                    useCORS: true, //支持图片跨域
                    allowTaint: true,
                    scale:0.8, //设置放大的倍数
                    scrollY: 0.8,
                    height: document.getElementById('exportfileFour').offsetHeight,
                    windowHeight:document.getElementById('exportfileFour').scrollHeight,
               
              }).then(canvas => {
			        	let histoyImage=''
                histoyImage=canvas.toDataURL("image/png")
					
                resolve(histoyImage)
              }).catch((e) => {})
          
          },200);
		})
    } 

    const	newimge=()=>{
      data.Loading=true
      pdList()
    };
    let image1=''
		let image2=''
		let image3=''
		let image4=''
        const pdList=()=>{
            if(image1){
                if(image2){ 
                    if(image3){
                        if(image4){
                            const img=ref([image1,image2,image3,image4])
                            downloadPDF(img)
                        }else{
                            newimgeFour().then(res=>{
                                image4=res 
                                pdList() 
                            })  
                            
                        }
                    }else{
                            newimgeThree().then(res=>{
                                image3=res  
                                pdList() 
                            })
                        }
                }else{
                    newimgeTwo().then(result=>{
			image2=result
				console.log(result,'2')
                pdList() 

			}).catch((e) => {
				console.log(e)
			})
                }
            }else{
                newimgeOne().then(res=>{
			image1=res
			console.log(res,'1')
            pdList() 
		}).catch((e) => {})
            }
        }
        const downloadPDF = async (base64Images) => {
		await	reportPdfExport({files:base64Images.value}).then(res=>{
			if(res.data.code==200&&res.code==200){
					ElMessage({
    message: '导出成功',
    type: 'success',
  })
					window.location.href = res.data.data
				}else{
					let msg=res.msg?res.msg:'导出失败'
					ElMessage.error(msg)
				}
			
			data.Loading=false
		})
    };
const  setRate=(num)=>{
 let avgAtt=Number(num).toFixed(0)
 
 
if (0 <= avgAtt && avgAtt <= 19) {//很低
            data.resStr = "你的专注力明显不足，也许是内心太过浮躁，缺乏目标、持久力以及自我控制力。在日常生活中，也许你大部分时间关注外界的诱惑，难以让自己的内心真正平静下来，于是做事常常三心二意，对于事物的认知流于表面，缺乏深度思考。\n" +
                    "提升专注力得方法有很多，平时尽量保证睡眠充足，健康饮食，经常运动，多对自己进行积极的心理暗示，进行科学的训练，都可以起到一定得促进作用。";
        } else if (20 <= avgAtt && avgAtt <= 39) {//较低
            data.resStr = "你的专注力不太理想，做事情常常缺乏一种目标力和持久力，虽然也偶尔计划一些方案，但是往往一遇到困难就退缩了，也许这会让你觉得缺乏成就感，时常被挫败感围绕，容易导致前期热情高涨，后期疲软无力的局面。\n" +
                    "提升专注力得方法有很多，平时尽量保证睡眠充足，健康饮食，经常运动，多对自己进行积极的心理暗示，进行科学的训练，都可以起到一定得促进作用。";
        } else if (40 <= avgAtt && avgAtt <= 59) {//一般
            data.resStr = "你的专注力水平一般，虽然偶尔也会浮躁，但好在你懂得如何调适自己的情绪，有一定的自我控制力，能够清晰的明白自己该做什么，不该做什么。同时，你有较高的内在驱动力，从而促使自己不断的进步，这是非常重要的，只是遇事还缺乏一些沉稳和冷静。\n" +
                    "提升专注力得方法有很多，平时尽量保证睡眠充足，健康饮食，经常运动，多对自己进行积极的心理暗示，进行科学的训练，都可以起到一定得促进作用。";
        } else if (60 <= avgAtt && avgAtt <= 79) {//较高
            data.resStr = "你的专注力水平还不错，你不仅有着良好的自我控制力，还有强大的目标力和持久力。你做事情时很少受到外界的打扰，且可以坚持到最后。重要的是，在你身上，这种力量可以不断增强，形成一种良性的循环。\n" +
                    "提升专注力得方法有很多，平时尽量保证睡眠充足，健康饮食，经常运动，多对自己进行积极的心理暗示，进行科学的训练，都可以起到一定得促进作用。";
        } else if (80 <= avgAtt && avgAtt <= 100) {//很高
            data.resStr = "恭喜你，你的专注力水平已经超过了大多数人。你的行事风格十分沉稳，喜怒不形于色，凭借这种专注力你可以轻松地应对任何问题，以更高效率的学习知识和技能。\n" +
                    "提升专注力得方法有很多，平时尽量保证睡眠充足，健康饮食，经常运动，多对自己进行积极的心理暗示，进行科学的训练，都可以起到一定得促进作用。";
        }
        console.log(avgAtt,data.resStr)
}
const setSevEightList=(data)=>{
  let list={
    deltaList:[],

highAlphaList:[],

highBetaList:[],

lowAlphaList:[],

lowBetaList:[],

lowGammaList:[],

middleGammaList:[],


thetaList:[],

  }

data.forEach(el=>{
if(el){
  list.deltaList.push(el.delta)
  list.highAlphaList.push(el.highAlpha)
  list.highBetaList.push(el.highBeta)
  list.lowAlphaList.push(el.lowAlpha)
  list.lowBetaList.push(el.lowBeta)
  list.lowGammaList.push(el.lowGamma)
  list.middleGammaList.push(el.middleGamma)
  list.thetaList.push(el.theta)
}
})
let eightList=[{
          value: average(list.deltaList),  
          itemStyle: {
            color: '#B8264B'
          }
        },{
          value: average(list.thetaList),  
          itemStyle: {
            color: '#64AA86'
          }
        },{
          value: average(list.lowAlphaList),  
          itemStyle: {
            color: '#29C7D3'
          }
        },{
          value: average(list.highAlphaList),  
          itemStyle: {
            color: '#095D4E'
          }
        },{
          value: average(list.lowBetaList),  
          itemStyle: {
            color: '#00A076'
          }
        },{
          value: average(list.highBetaList),  
          itemStyle: {
            color: '#B5BD05'
          }
        },{
          value: average(list.lowGammaList),  
          itemStyle: {
            color: '#BA008E'
          }
        },{
          value: average(list.middleGammaList),  
          itemStyle: {
            color: '#91FF00'
          }
        },
        
      
      ]



// sevenLine(list)
// eightLine(eightList)
}
const countOccurrences=(arr,min,max)=> {
  return arr.filter(num => num>min&&num<max).length;
}
// 求差异系数
const calculateCoefficientOfVariation=(arr)=> {
    const mean = arr.reduce((a, b) => a + b) / arr.length;
    const stdDev = Math.sqrt(arr.reduce((sq, n) => sq + Math.pow(n - mean, 2), 0) / arr.length);
    const std =(stdDev / mean).toFixed(2)
    return std*100+'%';
}
 

// 求标准差
const stdDev=(arr)=>{
  const mean = arr.reduce((a, b) => a + b) / arr.length;
  const variance = arr.reduce((sq, val) => sq + (val - mean) ** 2, 0) / arr.length;
  return Math.sqrt(variance).toFixed(2);
}
//  求平均
const average=(arr)=> {
  if (arr.length === 0) {
    return 0; // 当数组为空时，平均值为0
  }
  
  const sum = arr.reduce((total, num) => total + num);
  return (sum / arr.length).toFixed(2);
}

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
            var percentage =total==0?'0%' :((target.value / total) * 100).toFixed(2) + '%';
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
			const  fiveLine=(list)=>{

       
				let myChartFive = echarts.init(document.getElementById('myChartFive'))
                // 直方图
                myChartFive.setOption({
  xAxis: {
    type: 'category',
    data: ['0-19', '20-39', '40-59', '60-79', '80-100',]
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: list,
      type: 'bar',
      label: {
            show: true, // 显示数值
            position: 'top' // 在顶部显示
        }
    }
  ]
})
		
            }
            const  sixLine=(list)=>{

				let myChartSix = echarts.init(document.getElementById('myChartSix'))
				myChartSix.setOption({
xAxis: {
type: 'category',
data: ['0-19', '20-39', '40-59', '60-79', '80-100',]
},
yAxis: {
type: 'value'
},
series: [
{
data: list,
type: 'bar',
label: {
    show: true, // 显示数值
    position: 'top' // 在顶部显示
}
}
]
})

    }
			const sevenLine=(data)=>{
        let myChartSeven = echarts.init(document.getElementById('myChartSeven'))
				myChartSeven.setOption(
					 {

  title: {
    text: ''
  },
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    x:'left',
        y:'bottom',
    
    data: ['δ曲线', 'θ曲线', 'α1曲线', 'α2曲线', 'β1曲线','β2曲线','γ1曲线','γ2曲线']
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '10%',
    containLabel: true
  },
  toolbox: {
    show:false,
    feature: {
      saveAsImage: {}
    }
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['0', '100', '200', '300', '400', '500' ]
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      name: 'δ曲线',
      type: 'line',
      stack: 'Total',
      data: data.deltaList
    },
    {
      name: 'θ曲线',
      type: 'line',
      stack: 'Total',
      data: data.thetaList
    },
    {
      name: 'α1曲线',
      type: 'line',
      stack: 'Total',
      data: data.lowAlphaList,
    },
    {
      name: 'α2曲线',
      type: 'line',
      stack: 'Total',
      data: data.highAlphaList,
    },
    {
      name: 'β1曲线',
      type: 'line',
      stack: 'Total',
      data: data.lowBetaList,
    },
    {
      name: 'β2曲线',
      type: 'line',
      stack: 'Total',
      data: data.highBetaList,
    },
    {
      name: 'γ1曲线',
      type: 'line',
      stack: 'Total',
      data: data.lowGammaList,
    },
    {
      name: 'γ2曲线',
      type: 'line',
      stack: 'Total',
      data: data.middleGammaList,
    },
  ]
}

				)
			}
      const eightLine=(list)=>{
        
        let myChartEight = echarts.init(document.getElementById('myChartEight'))
        const labelRight = {
  position: 'top'
};
myChartEight.setOption( {
  legend: {
    show:true,
    x:'left',
        y:'bottom',
    
    data: ['δ', 'θ', 'α1', 'α2', 'β1','β2','γ1','γ2']
  },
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

    data: [
    'δ', 'θ', 'α1', 'α2', 'β1','β2','γ1','γ2'
    ]
  },
  series: [
    {
   
      type: 'bar',

      stack: 'Total',
      label: {
        show: true,
        position: 'top', // 在顶部显示
    
      },
      data: list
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
            var percentage = total==0?'0%': ((target.value / total) * 100).toFixed(2) + '%';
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
const threeLine=(data)=>{
    let myChartThree = echarts.init(document.getElementById('myChartThree'))
                // 直方图
        
let date = [0,100,200,300,400,500];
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
    show:false,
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
      end: 100
    },
    {
      start: 0,
      end: 100
    }
  ],
  series: [
    {
      name: '专注度',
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
const fourLine=(data)=>{
  let myChartFour = echarts.init(document.getElementById('myChartFour'))
   
      
        
let date = [0,100,200,300,400,500];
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
    show:false,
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
    boundaryGap: [0, '10%']
  },
  dataZoom: [
    {
      type: 'inside',
      start: 0,
      end: 100
    },
    {
      start: 0,
      end: 100
    }
  ],
  series: [
    {
      name: '放松度',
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


<style  lang="scss" scoped>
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
		background: rgba(175,212,255,0.4);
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
		background-color: rgba(175,212,255,0.4);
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
		background: rgba(175,212,255,0.4);
		position: absolute;
		top: 7px;
		border-radius: 15px;
		color: #3794FE;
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
		color: #333;
		font-size: 34px;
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
  .titles{
	margin: 1.7vw  0 .5vw  2vw;
	width: 70%;
	padding: 13px;
  border-radius: 5px;
  }
  .scaleTit{
    margin-top: 15px;
    width: 100%;
    display: flex;
    font-size: 18px;

}
.w60{
  width: 60%;
}
.scaleTitle{
  margin: 1.5vw 0  0  2.6vw;
}
</style>