<template>
	<div class="allContent" v-loading="data.Loading">

		<div class="_content" >
			<div id="exportfileOne">
			<div class="_top" >
				<div class="scaleTitle">
					{{data.templates.visitorName}} 的个体报告
				</div>
				<el-form class="_form information " label-position="left" v-if="data.informationArr.length>0">
					<el-form-item prop="userName" :label="item.label  " v-for="item of data.informationArr" :key="item.label"
						class="form_item_content">
						<div class="item_content">
							{{item.value}}
						</div>
					</el-form-item>

				</el-form>
			</div>
			<div class="_body"  v-for="(item,index) of data.scaleData" :key="index">
				<div class="scaleName">{{item.scaleName}}</div>
				<div class="intriduce border">
					<div class="topIcon">量表介绍</div>
					<div class="textStyle" v-html="item.instruction">

					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle" v-html="item.instruction">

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
				<div class="intriduce border">
					<div class="topIcon">因子分析</div>
					<div class="titleStyle" style="justify-content: end;">
						<div class="_display_row">
							<div v-for="(degreeItem,i) of degree"  :key="i" class="everyOne">
								<div class="icon" :style="{'background-color':degreeItem.color}"></div>
								<div>{{degreeItem.value}}</div>
							</div>
						</div>
					</div>
					<div class="factorContent">
						<div class="everyFactor" v-for="(p,i) of data.factorAnalysis" :key="i">
							<div class="factorTitle" :style="{'background-color':p.color}">
								<div class="margin_f_10">因子名称:{{p.factorName}}</div>
								<div class="margin_f_10">得分:{{p.factorScore}}</div>
								<div class="margin_f_10">因子结果:{{p.result}}</div>
							</div>
							<div class="factorText">
								<div class="margin_t_10 fontStyle">因子分析 :</div>
							
								<div v-if="p.scaleId=='8e781fccf8f74eb6a2786cf6bfa16b91'"  v-html="p.analysis "></div>
								<div v-else  >
									{{ p.analysis }}
								</div>
								<div class="margin_t_10 fontStyle">指导建议 :</div>
								<div v-if="p.scaleId=='8e781fccf8f74eb6a2786cf6bfa16b91'"  v-html="p.analysis "></div>
								<div v-else  >
									{{ p.analysis }}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div id="exportfileTwo">
			
	
		<div class="_body"  v-for="(item,index) of data.scaleData" :key="index">
				<div class="intriduce border"  >
					<div class="topIcon">答题情况</div>
					<div class="titleStyle">
						<div class="_display_row" style="width: 380px;">
							该量表主要测查测试群体在十个因子上的情况，结果如下：
						</div>
						<div class="_display_row">
							<div v-for="item of degree"  :key="item" class="everyOne">
								<div class="icon" :style="{'background-color':item.color}"></div>
								<div>{{item.value}}</div>
							</div>
						</div>
					</div>
					<div>
						<el-table :data="item.factorAnswer" style="width: 100%; margin-bottom: 20px" row-key="orgId"
							border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
							<el-table-column prop="factorName" label="分类" show-overflow-tooltip />
							<el-table-column prop="topicNumber" label="题号" show-overflow-tooltip>
								<template #default="scope">
									<div v-for=" (p,i) of scope.row.topicNumber" :key="i" class="border_t spanRowView">

										<div>{{p}}</div>
									</div>
								</template>
							</el-table-column>
							<el-table-column prop="topic" label="题目">
								<template #default="scope">
									<div v-for=" (p,i) of scope.row.topic" :key="i" class="border_t spanRowView">
										<el-tooltip class="item" effect="dark" :content="p.toString()"
											placement="top-start">
											{{p.toString()}}
										</el-tooltip>
									</div>
								</template>
							</el-table-column>
							<el-table-column prop="answer" label="选项" show-overflow-tooltip>
								<template #default="scope">
									<div v-for=" (p,i) of scope.row.answer" :key="i" class="border_t spanRowView">
										<el-tooltip class="item" effect="dark" :content="p.toString()"
											placement="top-start">
											{{p.toString()}}
										</el-tooltip>
									</div>
								</template>
							</el-table-column>
						</el-table>
					</div>
	
			</div>
		</div>
	</div>
	<div class="_foot" id="exportfileThree" v-if="data.recommendLists.length>0||data.RecommendList.length>0">
				<div class="intriduce border" v-if="data.recommendLists.length>0">
					<div class="topIcon">心理训练</div>
					<div v-for="(p,i) of data.recommendLists" :key="i" class="everyArticle">
						<div class="_left_img">
							<el-image  class="images" :src="p.coverSrc" />
					
						</div>
						<div class="articleContent">
							<div class="articleTitle">{{p.title}}</div>
							<div class="contentStyle"  v-html="p.text">
								
							</div>
							
						</div>
					</div>
				</div>
				<div class="intriduce border"  v-if="data.RecommendList.length>0">
					<div class="topIcon">专属推荐</div>
					<div v-for="(p,i) of data.RecommendList" :key="i" class="everyArticle">
						<div class="_left_img">
							<el-image  class="images" :src="p.coverSrc" />
					
						</div>
						<div class="articleContent">
							<div class="articleTitle">{{p.title}}</div>
							<div class="contentStyle"  v-html="p.text">
					
							</div>
							
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="_btns">
			<!-- <el-button class="_btn" plain type="primary" @click="newimge()">导出</el-button> -->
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

<script  setup>
	import {
		queryReportPopularScienceList,
		reportMentalTrainingOrg
	} from "@/api/system/orgTesttask";
	import html2canvas   from 'html2canvas'
import { webSelfData,reportPdfExport } from '@/api/lotData';
import { ElMessage } from 'element-plus'
	import {
		getStorage
	} from '@/utils/auth'
import { reactive,onMounted, getCurrentInstance } from 'vue';
const {proxy } =getCurrentInstance()
onMounted(() => {
             
             console.log(2233)
             data.list.scaleId = proxy.$route.query.scaleId
             data.list.visitorId = proxy.$route.query.visitorId
             data.list.id = proxy.$route.query.id
             data.list.tenantName =    getStorage("tenantName"),  
              setData(data.list)
			  getPopularScienceList(data.list.scaleId)
});
  
    const data= reactive({
		recommendLists:[],
		RecommendList:[],
 
		Loading:true,
				informationArr: [],
				informationArr2: [],
				reportTemplate: "0",
				degree: [{
					color: "rgba(255, 199, 0, 1)",
					value: "轻度预警"
				}, {
					color: "rgba(235, 97, 0, 1)",
					value: "中度预警"
				}, {
					color: "#3794FE",
					value: "重度预警"
				}, ],
				scaleData: "",
				factorData: "",
				factorAnalysis: "",
				factorAnalysis: "",
				templates: "",
				showDialog: false,
				factorNameArr: [],
				templateId: "",
				formVal: "",
                list:{
                    scaleId:'',
                    visitorId:'',
                    id:'',
                    tenantName:'',
                },
			})



			const getPopularScienceList=(scaleId)=>{
				let list = {}
				list.orgId = getStorage("orgId")
				list.scaleId = scaleId
				list.orgNature = getStorage("orgNature")
				list.stage = getStorage("stage") ? getStorage("stage") : ""
				let userObj=JSON.parse(getStorage("userObj"))
				list.usePlatformArticle = userObj.usePlatformArticle
				list.usePlatformAudio = userObj.usePlatformAudio
				list.usePlatformVideo = userObj.usePlatformVideo
				queryReportPopularScienceList(list).then(res => {
					data.recommendLists = res.data.recommendList
				})
				reportMentalTrainingOrg(list).then(res => {
					data.RecommendList = res.data.recommendList
				})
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
	const	newimgeThree=()=>{
       return new Promise(resolve => {
          setTimeout(() =>{
  
              html2canvas(document.querySelector('#exportfileThree'),{
                     background: "#ffffff",
                    backgroundColor: 'white',
                    useCORS: true, //支持图片跨域
                    allowTaint: true,
                    scale:1, //设置放大的倍数
                    scrollY: 0,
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
	const newimge=()=>{
	data.Loading=true
		pdList()
	
    }
const	formatSeconds=(value)=>{
  let result = parseInt(value);

  let d = Math.floor(result / 60 / 60 / 24) < 10 ? "" + Math.floor(result / 86400) : Math.floor(result / 86400);

  let h = Math.floor((result / 60 / 60) % 24) < 10 ? "" + Math.floor((result / 3600) % 24) : Math.floor((result / 3600) % 24);

  let m = Math.floor((result / 60) % 60) < 10 ? "" + Math.floor((result / 60) % 60) : Math.floor((result / 60) % 60);

  let s = Math.floor(result % 60) < 10 ? "" + Math.floor(result % 60) : Math.floor(result % 60);

  let res = "";

  if (d > "0") res += `${y}天`;

  if (h > "0") res += `${h}时`;

  if (m > "0") res += `${m}分`;

  if (s >= "0") {
    res += `${s}秒`;

    return res;

  } else {
    return null;

  }

}

        const setData=(item)=>{
            webSelfData(item).then(res=>{
                if(res.code=='200'){
                    data.templates = res.templates
                    data.scaleData = res.scaleData
					data.factorData = res.factorData
					data.factorAnalysis = res.factorAnalysis
					data.factorAnswer = res.factorAnswer
					data.informationArr = [ 
					{
						label: "性别：",
						value: data.templates.sex,
					},
					{
						label: "年龄  :",
						value: data.templates.age
					}, {
						label: "测评时间 :",
						value: data.templates.taskCreateTime
					},
					{
						label: "测评用时 :",
						value: formatSeconds(data.templates.testTime) 
					},
					{
						label: "报告生成时间 :",
						value: data.templates.taskCreateTime
					} ,
				]


				
                    data.scaleData.forEach(item => {
						let factorDataArr = []
						let factorAnalysisArr = []
						let factorAnswerArr = []
						data.factorData.forEach(p => {
							let scoreOrange, scoreRed, scoreYellow = "";
							if (p.scoreOrange) scoreOrange = p.scoreOrange.match(/\d+/g)
							if (p.scoreRed) scoreRed = p.scoreRed.match(/\d+/g)
							if (p.scoreYellow) scoreYellow = p.scoreYellow.match(/\d+/g)

							if (scoreYellow && (p.factorScore >= Number(scoreYellow[0]) && p
									.factorScore <= Number(
										scoreYellow[1]))) {
								p.color = "#FFC700"
							} else if (scoreOrange && (p.factorScore >= Number(scoreOrange[0]) && p
									.factorScore <=
									Number(scoreOrange[1]))) {
								p.color = "#EB6100"
							} else if (scoreRed && (p.factorScore > Number(scoreRed[0]) || p
									.factorScore ==
									Number(scoreRed[0]))) {
								p.color = "#FF0000"
							}

							if (p.scaleId == item.scaleId) {
								factorDataArr.push(p)
							}
						})

						data.factorAnalysis.forEach(p1 => {
							if (p1.scaleId == item.scaleId) {
								factorAnalysisArr.push(p1)
							}
							if (p1.factorWarn == "1") {
								p1.color = "#FFC700"
							} else if (p1.factorWarn == "2") {
								p1.color = "#EB6100"
							} else if (p1.factorWarn == "3") {
								p1.color = "#FF0000"
							}
						})
						data.factorAnswer.forEach(p2 => {
							if (p2.scaleId == item.scaleId) {
								factorAnswerArr.push(p2)
							}

						})
						item.factorAnswer = factorAnswerArr
						item.factorData = factorDataArr
						item.factorAnalysis = factorAnalysisArr

                  
            })
            data.scaleData.forEach(p => {

if (p.factorData[0]) {
    if (p.factorData[0].scaleWarnLevel == "0") {
        p.scaleWarnLevelName = "正常"
    } else if (p.factorData[0].scaleWarnLevel == "1") {
        p.scaleWarnLevelName = "轻度"
    } else if (p.factorData[0].scaleWarnLevel == "2") {
        p.scaleWarnLevelName = "中度"
    } else if (p.factorData[0].scaleWarnLevel == "3") {
        p.scaleWarnLevelName = "重度"
    }
}


})
  data.Loading=false 
}	
        
    })
}
		let image1=''
		let image2=''
		let image3=''

        const pdList=()=>{
            if(image1){
                if(image2){ 
					if(data.recommendLists.length>0||data.RecommendList.length>0){
						if(image3){
                            const img=ref([image1,image2,image3])
                            downloadPDF(img)
            
                    }else{
                            newimgeThree().then(res=>{
                                image3=res  
                                pdList() 
                            })
                        }
					}else{
						const img=ref([image1,image2])
                            downloadPDF(img)
            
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
			const exportsReport=()=> {
				console.log(this.reportTemplate, "？？");
			}
			const goExports=()=>{
				this.showDialog = true
			}
			const dialogClosed=()=> {
				this.showDialog = false
			}
		const	back=()=> {
				proxy.$router.go(-1)
			}

     
	
</script>

<style scoped>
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
		color: #5c5c5c;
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
		width: 120px;
		height: 100px;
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
	
	
		margin-bottom: 0px !important;
	}
	.form_item_content:nth-child(odd) {
		width: 65%;
}

	:deep(.el-form-item__label) {
		color: #333 !important;
		font-weight: 100;
		font-size: 18px !important;
	
	}


	._form {
		flex-wrap: wrap;
	}

	.information {
		width: 70%;
		font-size: 24px !important;
		border-radius: 10px;

		padding: 0;
		margin: 3.5vw  0   3.5vw 3vw ;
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
	:deep(.el-form-item__content){
		font-size: 18px !important;
	}
	.scaleTitle{
		margin: 1.5vw 0  0  2.6vw;
	}
</style>