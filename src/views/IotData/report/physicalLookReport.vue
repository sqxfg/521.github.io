<template>
  <div class="allContent"  v-loading="dataDetail.Loading">
    <div class="_content">
      <div  id="exportfileOne">
        <div class="_top">
        <div class="scaleTitle">{{ dataDetail.nickName }} 的检测报告</div>
        <div class="titles">
          <div class="scaleTit">
            <div v-if="dataDetail.sex == 0" class="w50">性别：男</div>
            <div v-else class="w50">性别：女</div>
            <div>报告有效性：高</div>
          </div>
          <div class="scaleTit">
            <!-- <span  v-if="type=='1'">检测时长：{{ dataDetail.trainDuration }}</span> -->
            <div>检测时间：{{ dataDetail.createTime }}</div>
          </div>
          <div class="scaleTit">
            <div>检测项目名称：身心健康检测仪</div>
          </div>
        </div>
      </div>
      <div class="_body">
        <!-- <div class="scaleName"></div> -->
        <div class="intriduce border">
          <div class="topIcon">皮电指数</div>
          <div class="chartsItem" ref="myChartThree" id="myChartThree" style="width:100%;height:300px;"></div>
                        <div><span  class="blueLine">——</span> 皮导（μS）</div>
                        <div class="chartsItem" ref="myChartFour" id="myChartFour" style="width:100%;height:300px;"></div>
                        <div><span  class="blueLine">——</span> 皮阻（KΩ）</div>
          <div style="margin-top: 1vw">皮阻数值增加：皮肤电阻的增加通常意味着皮肤导电能力的减弱。在心理学上，这可能反映了个体处于相对平静或放松的状态。当个体情绪稳定，自主神经系统活动减弱时，汗腺分泌减少，皮肤表面汗液减少，从而导致皮肤电阻增加。<br>

皮阻数值减少：相反，皮肤电阻的减少表明皮肤导电能力增强。这往往与个体的情绪唤醒状态有关。当个体处于紧张、焦虑、恐惧等情绪状态时，自主神经系统中的交感神经活动增强，促进汗腺分泌，皮肤表面汗液增多，盐分含量增加，进而降低皮肤电阻。这种变化是机体对情绪刺激的一种生理反应。<br>

皮导数值增加：皮导是皮阻的倒数，因此皮导的增加对应于皮阻的减少。皮导的增加反映了皮肤导电能力的增强，这在心理学上通常与个体的情绪唤醒状态相关。如前所述，当个体受到情绪刺激时，皮导值会上升，表明机体正处于一种高度警觉和准备应对的状态。<br>

皮导数值减少：皮导的减少则对应于皮阻的增加，表明皮肤导电能力减弱。这可能与个体情绪的稳定或放松状态有关。在平静状态下，自主神经系统活动相对平稳，汗腺分泌减少，皮肤电导水平降低。<br>

说明：皮电检测只能作为评估个体生理和心理状态的辅助手段之一，不能单独作为诊断依据。在解释皮电检测结果时，应结合其他临床信息和专业判断进行综合分析。</div>



        </div>
        <div class="intriduce border">
          <div class="topIcon">精神压力</div>
          <div class="textStyle mgt10p"  v-if="type=='1'">
            <div class="disflex h90p">
              <div>
                <div class="w80p">疲劳指数</div>
                <span class="mgr10 levelNum">{{
                  dataDetail.scaleList[0].name
                }}</span>
                <span class="levelNum">{{
                  dataDetail.scaleList[0].status
                }}</span>
              </div>

              <div class="w85">
                <!--  -->
                <img
                  class="zb-img"
                  :style="{ left: dataDetail.scaleList[0].status + '%' }"
                  src="@/assets/user/zb.png"
                  alt=""
                />
                <span
                  class="scale-line w30 radiusLeft"
                  style="background-color: #1f9b29"
                  >优秀</span
                >
                <span class="scale-line w20" style="background-color: #c4c853"
                  >良好</span
                >
                <span class="scale-line w30" style="background-color: #6dc2a5"
                  >一般</span
                >
                <span class="scale-line w10" style="background-color: #d88208"
                  >较差</span
                >
                <span
                  class="scale-line w10 radiusRight"
                  style="background-color: #e63512"
                  >差</span
                >
                <img
                  class="img"
                  width="100%"
                  src="@/assets/user/0-100.png"
                  alt=""
                />
              </div>
            </div>
            <div class="disflex h90p">
              <div>
                <div class="w80p">压力指数</div>
                <span class="mgr10 levelNum">{{
                  dataDetail.scaleList[1].name
                }}</span>
                <span class="levelNum">{{
                  dataDetail.scaleList[1].status
                }}</span>
              </div>
              <div class="w85">
                <!-- -->
                <img
                  class="zb-img"
                  :style="{ left: dataDetail.scaleList[1].status + '%' }"
                  src="@/assets/user/zb.png"
                  alt=""
                />
                <span
                  class="scale-line w30 radiusLeft"
                  style="background-color: #ea8700"
                  >倦怠</span
                >
                <span class="scale-line w20" style="background-color: #65c4a2"
                  >松弛</span
                >
                <span class="scale-line w30" style="background-color: #c9ca54"
                  >适中</span
                >
                <span class="scale-line w10" style="background-color: #e78803"
                  >紧张</span
                >
                <span
                  class="scale-line w10 radiusRight"
                  style="background-color: #f03713"
                  >压抑</span
                >
                <img
                  class="img"
                  width="100%"
                  src="@/assets/user/0-100.png"
                  alt=""
                />
              </div>
            </div>
            <div class="disflex h90p">
              <div>
                <div class="w80p">情绪指数</div>
                <span class="mgr10 levelNum">{{
                  dataDetail.scaleList[2].name
                }}</span>
                <span class="levelNum">{{
                  dataDetail.scaleList[2].status
                }}</span>
              </div>

              <div class="w85">
                <!-- -->
                <img
                  class="zb-img"
                  :style="{ left: dataDetail.scaleList[2].status*10 + '%' }"
                  src="@/assets/user/zb.png"
                  alt=""
                />
                <span
                  class="scale-line radiusLeft"
                  style="background-color: #f03713; width: 30%"
                  >压抑</span
                >
                <span
                  class="scale-line"
                  style="background-color: #cccb56; width: 40%"
                  >平衡</span
                >
                <span
                  class="scale-line radiusRight"
                  style="background-color: #81aa64; width: 30%"
                  >兴奋</span
                >
                <img
                  class="img"
                  width="100%"
                  src="@/assets/user/0-10.png"
                  alt=""
                />
              </div>
            </div>
            <!-- <div  class="disflex h90p">
                            <div class="w80p">
                                稳定指数
                            </div>
                            <div  class="w85">
                             
                                <img class="zb-img" :style="{left:dataDetail.scaleList[3].status + '%'}"  src="@/assets/user/zb.png" alt="">
                                <span class="scale-line w60  radiusLeft"  style="background-color: #FFA25A;">较差</span>
                                <span class="scale-line w20 "  style="background-color: #D8DB79;">一般</span>
                                <span class="scale-line w20  radiusRight "  style="background-color: #68C5A5;">良好</span>
                                <img class="img" width="100%" src="@/assets/user/0-100.png" alt="">
                            </div>
                        </div>    -->
          </div>
          <div class="textStyle  mgt10px" v-else>
            <div style="display: flex; justify-content: space-around">
            <div class="huan">
              <span class="time"> {{ dataDetail.usrTime }}秒</span>
              <div class="jg">本次训练结果</div>
            </div>
            <div class="huan" style="border-color: #78ced3">
              <span class="time"> {{ dataDetail.fastTime }}秒</span>
              <div class="jg">最佳训练结果</div>
            </div>
          </div>
          </div>
        </div>
        <div class="intriduce border" style="margin-bottom: 2vh"  >
          <div class="topIcon">分析建议</div>
          <div class="textStyle">
            <div
              class="recommend"
              v-for="(item, index) in dataDetail.recommend"
              :key="index"
            >
              {{ item }}
            </div>
          </div>
        </div>

        <div class="intriduce border" style="margin-bottom: 2vh"  v-if="type==0">
          <div class="topIcon">科普常识</div>
          <div class="textStyle">
            <div
              class="recommend"
          v-html="dataDetail.reamck"
            >
           
            </div>
          </div>
        </div>
      </div>
      </div>

    </div>
    <div class="_btns">
      <el-button class="_btn" plain type="primary" @click="newimge()"
        >导出</el-button
      >
      <el-button class="_btn" plain type="primary" @click="back()"
        >返回</el-button
      >
    </div>
    <el-dialog
      v-model="showDialog"
      title="导出"
      width="500"
      @closed="dialogClosed()"
    >
      <span>请选择报告类型</span>
      <div>
        <el-radio-group v-model="reportTemplate">
          <el-radio label="0">普通版</el-radio>
          <el-radio label="1">简易版</el-radio>
        </el-radio-group>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showDialog = false">取消</el-button>
          <el-button type="primary" @click="exportsReport"> 确定 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import html2canvas   from 'html2canvas'
import * as echarts from 'echarts';
import jsPDF from 'jspdf'
import { ElMessage } from 'element-plus'
import { onMounted, reactive, ref } from "vue";
import { getPhysicalMentalHealthReport,getPesShuerteReport,reportPdfExport } from "@/api/lotData";
const type=ref(1)
const dataDetail = reactive({
  Loading:true,
	createTime:'',
nickName:'',
  recommend: [],
  scaleList: [
    {
      name: null,
      status: null,
    },
    {
      name: null,
      status: null,
    },
    {
      name: null,
      status: null,
    },
  ],
});
const { proxy } = getCurrentInstance();
onMounted(() => {
  let id = proxy.$route.query.reportId;
  console.log(proxy.$route.query.type)
  type.value=proxy.$route.query.type?'0':'1';

  if (type.value=='0') {
    
  getReports(id);
  }else{

    getReport(id);
    console.log( type.value)
  }
});

const	newimge=()=>{
  dataDetail.Loading=true
       return new Promise(resolve => {
          setTimeout(() =>{
              html2canvas(document.querySelector('#exportfileOne'),{
                     background: "#ffffff",
                    backgroundColor: 'white',
                    useCORS: true, //支持图片跨域
                    allowTaint: true,
                    scale:0.8, //设置放大的倍数
                    scrollY: 0.8,
                    height: document.getElementById('exportfileOne').offsetHeight,
                    windowHeight:document.getElementById('exportfileOne').scrollHeight,
               
              }).then(canvas => {
			        	let histoyImage=''
                histoyImage=canvas.toDataURL("image/png")
                const img=ref([histoyImage])
				        downloadPDF(img)
              }).catch((e) => {})
          
          },200);
		})
    }
 
  
    const downloadPDF = async (base64Images) => {
      		
			
        console.log(123)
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
			
        dataDetail.Loading=false
		})
    };

const  back = ()=>{
	proxy.$router.back()
}
const getReport = (id) => {

  getPhysicalMentalHealthReport(id).then((res) => {
    if (res.data) {
	
      let data = res.data;
      let threedata=data.skinGuide?data.skinGuide.split(","):[]
      let fourData=data.skinObstruction?data.skinObstruction.split(","):[]
  threeLine(threedata)
      fourLine(fourData)
	  dataDetail.createTime=data.createTime
		dataDetail.nickName=data.nickName
      dataDetail.recommend = [
        data.tiredEvaluation,
        data.pressureEvaluation,
        data.relaxEvaluation,
      ];
      dataDetail.scaleList = [
        {
          name: data.gradeTired,
          status: data.indexTired,
        },
        {
          name: data.gradePressure,
          status: data.indexPressure,
        },
        {
          name: data.gradeRelax,
          status: data.indexRelax,
        },
      ];
    dataDetail.Loading=false
    }
  });
};
const threeLine=(data)=>{
  data = data.filter(function(item) {
    return item.trim() !== "";
});
    let myChartThree = echarts.init(document.getElementById('myChartThree'))
    console.log( data,(Math.max(...data)))
                // 直方图
        
let date =  [0,(data.length/5).toFixed(0),(data.length/4).toFixed(0),(data.length/3).toFixed(0),(data.length/2).toFixed(0),(data.length).toFixed(0)];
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
    min: (Math.min(...data)+1).toFixed(0),
    max:(Math.max(...data)-1).toFixed(0),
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
      name: '皮导',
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
   
  data = data.filter(function(item) {
    return item.trim() !== "";
});
 
  let date = [0,(data.length/5).toFixed(0),(data.length/4).toFixed(0),(data.length/3).toFixed(0),(data.length/2).toFixed(0),(data.length).toFixed(0)];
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
    min: (Math.min(...data)).toFixed(3),
    max:(Math.max(...data)).toFixed(3),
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
      name: '皮阻',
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
const getReports=  (id) => {
  getPesShuerteReport(id).then(res=>{
if(res.data){
  let data = res.data;

	  dataDetail.createTime=data.createTime
    dataDetail.sex=data.sex
		dataDetail.nickName=data.username
    dataDetail.fastTime=data.fastTime
    dataDetail.usrTime=data.usrTime
    dataDetail.recommend = [
        data.analyse.replace(/[\\]/g, "").replace(/[\\r]/g, "").replace(/[\\n]/g, ""),
      ];

      dataDetail.reamck=data.reamck.replace(/[\\r]/g, "<br>").replace(/[\\n]/g, "")
      dataDetail.Loading=false
  
}

  })
};
</script>

<style lang="scss" scoped>
.w80p{
    width: 80px;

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
.h90p{
    height: 90px;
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
		color: #333 !important;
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
.levelNum{
        font-size: 12px;
        color:#999;
    }
	.mgr10{
		margin-right: 10px;
	}
	.mgt10p{
		margin-top: 10px;
	}
	.recommend{
		font-size: 16px;
		margin-bottom: 15px;
		color: #999;
	}
	.titles{
	margin: 1vw  0  2vw  2vw;
	width: 583px;
	padding: 13px;
  border-radius: 5px;
  }
  .scaleTit{
	  margin-top: 15px;
 width: 70%;
 display: flex;
 font-size: 18px;

}
.huan {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  padding-top: 38px;

  text-align: center;
  border: 18px solid #2ba2aa;
  .time {
    font-size: 40px;
  }
  .jg {
    font-size: 15px;
  }
}
.w50{
  width: 50%;
}
.scaleTitle{
  margin: 2.4vw 0  0  2.6vw;
}
</style>