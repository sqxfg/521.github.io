<template>
	<div class="allContent"  v-loading="data.Loading">
		<!-- <canvas id="canvas"></canvas> -->
		<div class="_content" >
			<div id="exportfileOne">
				<div class="_top" >
				<div class="scaleTitle">
					{{ data.dataDetail.nickName }} 的检测报告
				</div>
				<div  class="titles">

			
                <div class="scaleTit">
                    <div class="w40">性别：{{ data.dataDetail.userSex }}</div>
       
                <div>报告有效性：{{data.dataDetail.effective}}</div>

                </div>
				<div class="scaleTit">
					<div class="w40">检测时长：{{data.dataDetail.trainDuration}}</div>
				<div>检测时间：{{data.dataDetail.createTime}}</div>
				
                </div>
				<div class="scaleTit">
					<div>检测项目名称：{{data.dataDetail.detectionProName}}</div>
			
				
                </div>
			</div>

				
			</div>
			<div class="_body" >
				<div class="intriduce border">
					<div class="topIcon">生理数据</div>
					<div class="textStyle" >
                        <el-table :data="data.dataDetail.physiologyData" style="width: 100%">
    <el-table-column prop="name" label="参数名称(单位)" />
    <el-table-column prop="status" label="检测数值"    />
    <el-table-column prop="range" label="参考范围" />
  </el-table>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">图形指标</div>
					<div class="textStyle" >
                  <!-- <echarts ref="newEcharts" :frequencyX="dataDetail.freq" :frequencyY="dataDetail.psd" :electroencephalogram="dataDetail.eeg" :histogramGraph="dataDetail.rrY"></echarts>-->
					<echarts  :scatterGraph="data.dataDetail.scatterGraph" :histogramGraph="data.dataDetail.histogramGraph" :balanceGraph="data.dataDetail.balanceGraph"></echarts>
                </div> 
				</div>   
			</div>
			</div>
	
			<div class="_body" id="exportfileTwo"  ref="exportfile">
	
     
				<div class="intriduce border">
					<div class="topIcon">精神压力</div>
					<div class="textStyle" >
                        <div  class="disflex h80p">
                            <div class="w90p">
                                疲劳指数
                                <div>
                                <span class="mgr10 levelNum">{{data.dataDetail.gradeTired}}</span>
                                <span class="levelNum">{{data.dataDetail.indexTired}}</span>
                            </div>
                            </div>
                            <div  class="w85">
                                <!-- -->
                       
                                <img class="zb-img" :style="{left:data.dataDetail.indexTired + '%'}"  src="@/assets/user/zb.png" alt="">
                                <span class="scale-line w30  radiusLeft"  style="background-color: #C0EEFF;">优秀</span>
                                <span class="scale-line w20 "  style="background-color: #68C5A5;">良好</span>
                                <span class="scale-line w30 " style="background-color: #D8DB79;">一般</span>
                                <span class="scale-line w10 " style="background-color: #FFA25A;">较差</span>
                                <span class="scale-line w10  radiusRight "  style="background-color: #F36421;">差</span>
                                <img class="img" width="100%" src="@/assets/user/0-100.png" alt="">
                            </div>
                        </div>
                        <div  class="disflex h80p" >
                            <div class="w90p">
                                压力指数
                                <div>
                                <span class="mgr10 levelNum" >{{data.dataDetail.gradePressure}}</span>
                                <span class="levelNum">{{data.dataDetail.indexPressure}}</span>
                            </div>
                            </div>
                            <div  class="w85">
                                <!-- :style="{left:dataDetail.scaleList[3].status + '%'}"-->
                                <img class="zb-img"  :style="{left:data.dataDetail.indexPressure + '%'}"   src="@/assets/user/zb.png" alt="">
                                <span class="scale-line w30  radiusLeft"  style="background-color: #D8DB79;">倦怠</span>
                                <span class="scale-line w20 "  style="background-color: #68C5A5;">松弛</span>
                                <span class="scale-line w30 " style="background-color: #D8DB79;">适中</span>
                                <span class="scale-line w10 " style="background-color: #FFA25A;">紧张</span>
                                <span class="scale-line w10  radiusRight "  style="background-color: #F36421;">压抑</span>
                                <img class="img" width="100%" src="@/assets/user/0-100.png" alt="">
                            </div>
                        </div>
                        <div  class="disflex h80p">
                            <div class="w90p">
                                情绪指数
                                <div>
                                <span class="mgr10 levelNum" >{{data.dataDetail.gradeRelax}}</span>
                                <span class="levelNum">{{data.dataDetail.indexRelax}}</span>
                            </div>
                            </div>
                            <div  class="w85">
                          
                                <img class="zb-img"   :style="{left:data.dataDetail.indexRelax*10 + '%'}"  src="@/assets/user/zb.png" alt="">
                                <span class="scale-line   radiusLeft"  style="background-color: #F36421;width:30%">压抑</span>
                                <span class="scale-line  "  style="background-color: #68C5A5;width:40%">平衡</span>
                                <span class="scale-line   radiusRight "  style="background-color: #F36421;width:30%">兴奋</span>
                                <img class="img" width="100%" src="@/assets/user/0-10.png" alt="">
                            </div>
                        </div>       
                        <div  class="disflex h80p">
                            <div class="w90p">
                                稳定指数
                                <div>
                                <span class="mgr10 levelNum" >{{data.dataDetail.gradeStabilization}}</span>
                                <span class="levelNum">{{data.dataDetail.indexStabilization}}</span>
                            </div>
                            </div>
                            <div  class="w85">
                    
                                <img class="zb-img" :style="{left:data.dataDetail.indexStabilization + '%'}"   src="@/assets/user/zb.png" alt="">
                                <span class="scale-line w60  radiusLeft"  style="background-color: #FFA25A;">较差</span>
                                <span class="scale-line w20 "  style="background-color: #D8DB79;">一般</span>
                                <span class="scale-line w20  radiusRight "  style="background-color: #68C5A5;">良好</span>
                                <img class="img" width="100%" src="@/assets/user/0-100.png" alt="">
                            </div>
                        </div>   
					</div>
				</div>
				<div class="intriduce border" >
					<div class="topIcon">分析建议</div>
					<div class="textStyle" >
                        <div class="suggesOne">
                        {{data.dataDetail.tiredEvaluation}}
                    </div>
                    <div class="suggesOne" style="margin:23px 0" >
                        {{data.dataDetail.pressureEvaluation}}
                    </div>
                    <div class="suggesOne"  style="margin-bottom: 23px;">
                        {{data.dataDetail.relaxEvaluation}}
                    </div>
                    <div class="suggesOne">
                        {{data.dataDetail.stableEvaluation}}
                    </div>
					<div style="color:#eb6100;margin-top: 39px;" v-if="data.dataDetail.isStable=='1'">
                    推荐调养项目：{{data.dataDetail.recommend}}
                </div>
				<div style=" padding-top:25px;">
                    <div class="pst_tit disflex mb10" ref="consultant">
                        <h3>心理咨询师建议</h3>
                    </div>
                    <span class="fs16 color9" v-html="data.dataDetail.counselorSuggest"></span>
                </div>
					</div>
				</div>
				<div class="intriduce border" style="margin-bottom: 2vh">
					<div class="topIcon">心率百科</div>
				<div  style="width:725px; margin: 0 auto">
					<table class="bottomtable">
                    <tr class='color6'>
                        <th  rowspan="2" style="width:124px;line-height: 20px;">心率<br>(次/分)</th>
                        <th>心动过缓</th>
                        <th>正常心率</th>
                        <th>心动过速</th>
                    </tr>
                    <tr class='color9'>
                        <th>&lt;60 </th>
                        <th>60-100</th>
                        <th>>100</th>
                    </tr>
                </table>
                <div class="encycontent" style="width:725px">
                    {{encycontent}}
                    <br />
                    参考文献：《诊断学》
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

<script setup>

import { PDFDocument, rgb } from 'pdf-lib'

import html2canvas   from 'html2canvas'
import jsPDF from 'jspdf'
import { ElMessage } from 'element-plus'
    import { getCurrentInstance, reactive,nextTick } from 'vue';
import echarts from '../asEchars/echarts'
    import {queryReportDetail,reportPdfExport } from '@/api/lotData'
import { resultProps } from 'element-plus';
import { dataTool } from 'echarts';
    const encycontent='心率是指每分钟心搏次数，正常人在安静、清醒的情况下心率范围为60-100次/分。心动过缓可见于健康青年人、运动员及睡眠状态。其他原因心动过缓包括颅内疾患、严重缺氧、低温、甲状腺功能减退以及某些减低心率的药物等。心动过速也可分为生理性、病理性两种。生理性的心动过速可见于健康人吸烟、饮茶、饮酒，体力劳动及情绪激动时。病理性心动过速可见发热、甲状腺功能亢进、贫血、疼痛、心衰、休克、某些药物应用等。无症状的心动过速或心动过缓一般无需治疗，但若有心慌、胸闷、气短等不适症状者，建议及时就诊。'
const tableData = [
  {
    date: '脉搏频率（次/分）',
    name: '71',
    address: '60-120（次/分）',
  },
  {
    date: '脉搏频率（次/分）',
    name: '71',
    address: '60-120（次/分）',
  },
  {
    date: '脉搏频率（次/分）',
    name: '71',
    address: '60-120（次/分）',
  },
  {
    date: '脉搏频率（次/分）',
    name: '71',
    address: '60-120（次/分）',
  },
]
 const data=reactive({
	Loading:true,
    dataDetail:{},
 })
 const {proxy} =getCurrentInstance()
onMounted(()=>{
let id= proxy.$route.query.did
setData(id)
 })
 const setData=(id)=>{

queryReportDetail(id).then(res=>{
	if(res.data){
	   data.dataDetail=res.data
	  data.Loading=false
				// data.dataDetail.userSex=res.data.userSex
   
	}
})
}
 const	back=()=> {
				proxy.$router.go(-1)
			}


			const	newimgeOne=()=>{
       return new Promise(resolve => {
          setTimeout(() =>{
              html2canvas(document.querySelector('#exportfileOne'),{
                     background: "#ffffff",
                    backgroundColor: 'white',
                    useCORS: true, //支持图片跨域
                    allowTaint: true,
                    scale:1, //设置放大的倍数
                    scrollY: 0,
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
                    scale:1, //设置放大的倍数
                    scrollY: 0,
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
	const	newimge=()=>{
		data.Loading=true
		let image1='1'
		let image2='2'

		newimgeOne().then(res=>{
			image1=res
			console.log(res,'1')
		}).catch((e) => {})
		newimgeTwo().then(result=>{
			image2=result
				console.log(result,'2')
				if(image1&&image2){
					const img=ref([image1,image2])
					downloadPDF(img)
			}
			}).catch((e) => {
				console.log(e)
			})
	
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



</script>

<style lang="scss" scoped>
.mgr10{
    margin-right: 10px;
}
.scaleTit{
    margin-top: 15px;
    width: 100%;
    display: flex;
    font-size: 18px;

}
.w90p{
    width: 90px;
    text-align: center;
}
.zb-img {
    width: 16px;
    position: absolute;
    top: -26px;
    -webkit-transform: translateX(-50%);
    transform: translateX(-50%);
}
.w85{
    width: 100%;
    position: relative;
    color: #fff;
    margin-top: 2px;
    .img{
        width: 100%;
    }
}
.disflex{
    display: flex;
}
.h80p{
    height: 80px;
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
		padding: 15px   30px;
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
		width: 70%;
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
    .scale-line{
        display: inline-block;
    height: 16px;
    vertical-align: top;
    line-height: 16px;
    text-align: center;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    border-right: 1px solid rgba(0, 0, 0, .5);
    font-size: 13px;
            &.w10 {
                width: 10%;
            }
            &.w30 {
                width: 30%;
            }
            &.w40 {
                width: 40%;
            }
            &.w50 {
                width: 50%;
            }
            &.w60 {
                width: 60%;
            }

        }
        .radiusLeft{
    border-top-left-radius: 12px;
    border-bottom-left-radius: 12px;
}
.radiusRight{
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
}
.w60{
    width:60%
}
.w40{
    width:40%
}
.w30{
    width:30%
}
.w20{
    width:20%
}
.w50{
      width:50%
}
.w10{
    width:10%
}
.suggesOne{
        font-size: 16px;
        color:#999;
        line-height:30px;
    }
    .levelNum{
        font-size: 12px;
        color:#999;
    }
	.bottomtable{
          border-collapse:collapse;
          margin-bottom: 41px;
    }

    .bottomtable,.bottomtable td,.bottomtable th
  {
    border:1px solid #999999;
  }

  .bottomtable th{
      width:194px;
      height:34px;
      text-align: center;
      line-height: 46px;
  }
  .titles{
	margin: 1vw  0  2vw  2vw;
	width: 70%;
	padding: 13px;
  }
  .w40{
	width: 40%;
  }
  .scaleTitle{
	margin: 2.4vw 0  0  2.6vw;
  }
</style>