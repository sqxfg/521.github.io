<template>
	<div class="allContent" v-loading="data.Loading">

		<div class="_content">
            <div id="exportfileOne">
			<div class="_top">
        <div class="scaleTitle">{{ data.username }} 的检测报告</div>
        <div class="titles">
          <div class="scaleTit">
			<div class="w60">年龄：{{ data.age }}</div>
            <div v-if="data.dataDetail.sex == 0">性别：男</div>
            <div v-else>性别：女</div>
    
          </div>
          <div class="scaleTit">
            <div class="w60">报告有效性：高</div>
            <div >检测时长：{{ data.dataDetail.measureDuration }}</div>

          </div>
          <div class="scaleTit">

            <div>检测项目名称：积极情绪训练系统</div>
          </div>

          <div class="scaleTit">
            <div>检测时间：{{ data.dataDetail.createTime }}</div>
</div>


        </div>
      </div>
			<div class="_body">

                <div class="intriduce border">
					<div class="topIcon">图形指标</div>
					<div class="textStyle" >
                  <echarts  :frequencyX="data.dataDetail.freq" :frequencyY="data.dataDetail.psd" :electroencephalogram="data.dataDetail.eeg" :histogramGraph="data.dataDetail.rrY"></echarts>
                </div> 
				</div>  
                <div class="intriduce border">
					<div class="topIcon">心率血氧参数</div>
					<div class="textStyle" >
                        <el-table :data="data.heartRate" style="width: 100%">
							<el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center">
                        <template #default="scope">
                            <div v-if="scope.row.label == '灌注指数(per)'">{{setTofixed(scope.row.value)}}</div>
                            <div v-else>{{scope.row.value}}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="reference" label="参考范围" align="center"></el-table-column>
                    <el-table-column prop="company" label="单位" align="center"></el-table-column>
                    <el-table-column prop="value" label="结论" align="center">
                        <template #default="scope">
                            <div v-if="scope.row.label == '心率(hr)'">
                                <div v-if="scope.row.value>100" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=50" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == '血氧(ox)'">
                                <div v-if="scope.row.value>100" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=95" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == '灌注指数(per)'">
                                <div v-if="scope.row.value>20" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=2" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                        </template>
                    </el-table-column>
  </el-table>
					</div>
				</div>
            </div>
        </div>
            <div>
<div id="exportfileTwo">



                <div class="intriduce border">
					<div class="topIcon">时域指标分析</div>
					<div class="textStyle" >
                        <el-table :data="data.tableData" style="width: 100%">
							<el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center">
                        <template  #default="scope">
                            <div>{{setTofixed(scope.row.value)}}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="reference" label="参考范围" align="center"></el-table-column>
                    <el-table-column prop="company" label="单位" align="center"></el-table-column>
                    <el-table-column prop="address" label="结论" align="center">
                        <template  #default="scope">
                            <div v-if="scope.row.label == 'RRMean'">
                                <div v-if="scope.row.value>1200" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=600" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'SDNN'">
                                <div v-if="scope.row.value>65" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=25" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'rMSSD'">
                                <div v-if="scope.row.value>50" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=15" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'pNN50'">
                                <div v-if="scope.row.value>40" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=0" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-else>
                                <div style="color:red">--</div>
                            </div>
                        </template>

                    </el-table-column>
  </el-table>
					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">频域指标分析</div>
					<div class="textStyle" >
                        <el-table :data="data.frequency" style="width: 100%">
							<el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center">
                        <template  #default="scope">
                            <div>{{setTofixed(scope.row.value)}}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="reference" label="参考范围" align="center"></el-table-column>
                    <el-table-column prop="company" label="单位" align="center"></el-table-column>
                    <el-table-column prop="address" label="结论" align="center">
                        <template  #default="scope">
                            <div v-if="scope.row.label == 'TP'">
                                <div v-if="scope.row.value>100000" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=500" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'VLF'">
                                <div v-if="scope.row.value>50000" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=50" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'LF'">
                                <div v-if="scope.row.value>50000" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=20" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'HF'">
                                <div v-if="scope.row.value>50000" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=20" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'LHHFr'">
                                <div v-if="scope.row.value>1.5" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=0.4" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'LFNorm'">
                                <div v-if="scope.row.value>70" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=30" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == 'HFNorm'">
                                <div v-if="scope.row.value>70" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=30" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>

                        </template>

                    </el-table-column>
  </el-table>
					</div>
				</div>
            </div>
            <div  id="exportfileThree">

           
                <div class="intriduce border">
					<div class="topIcon">精神压力分析</div>
					<div class="textStyle" >
                        <el-table :data="data.spirit" style="width: 100%">
							<el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center">
                        <template  #default="scope">
							<div>{{setTofixed(scope.row.value)}}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="small" label="小" align="center"></el-table-column>
                    <el-table-column prop="normal" label="正常" align="center"></el-table-column>
                    <el-table-column prop="large" label="大" align="center"></el-table-column>
                    <el-table-column prop="value" label="结论" align="center">
                        <template  #default="scope">
                            <div v-if="scope.row.label == '身体压力'">
                                <div v-if="scope.row.value>70" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=30" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == '精神压力'">
                                <div v-if="scope.row.value>70" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=30" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                        </template>
                    </el-table-column>
  </el-table>
  <div  style="margin:23px 0">
  <el-table :data="data.compressive" style="width: 100%">
	<el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center">
                        <template  #default="scope">
							<div>{{setTofixed(scope.row.value)}}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="small" label="弱" align="center"></el-table-column>
                    <el-table-column prop="normal" label="正常" align="center"></el-table-column>
                    <el-table-column prop="large" label="强" align="center"></el-table-column>
                    <el-table-column prop="value" label="结论" align="center">
                        <template  #default="scope">
                            <div v-if="scope.row.label == '抗压能力'">
                                <div v-if="scope.row.value>70" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=30" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                        </template>
                    </el-table-column>
  </el-table>
</div>
  <el-table :data="data.mentality" style="width: 100%">
    <el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center">
                        <template  #default="scope">
							<div>{{setTofixed(scope.row.value)}}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="small" label="消极" align="center"></el-table-column>
                    <el-table-column prop="normal" label="正常" align="center"></el-table-column>
                    <el-table-column prop="large" label="焦虑" align="center"></el-table-column>
                    <el-table-column prop="value" label="结论" align="center">
                        <template  #default="scope">
                            <div v-if="scope.row.label == '精神状态'">
                                <div v-if="scope.row.value>7" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=3" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                        </template>
                    </el-table-column>
  </el-table>


					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">自主神经功能分析</div>
					<div class="textStyle" >
                        <el-table :data="data.autonomicNerve" style="width: 100%">
							<el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center">
                        <template  #default="scope">
							<div>{{setTofixed(scope.row.value)}}</div>
                        </template>
                    </el-table-column>
                    <el-table-column prop="difference" label="差" align="center"></el-table-column>
                    <el-table-column prop="normal" label="正常" align="center"></el-table-column>
                    <el-table-column prop="good" label="好" align="center"></el-table-column>
                    <el-table-column prop="value" label="结论" align="center">
                        <template  #default="scope">
                            <div v-if="scope.row.label == '平衡性'">
                                <div v-if="scope.row.value>70" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=30" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == '活性'">
                                <div v-if="scope.row.value>70" style="color:red">⬆</div>
                                <div v-else-if="scope.row.value<=30" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                        </template>
                    </el-table-column>
  </el-table>
  <div  style="margin-top: 23px;">
    <el-table :data="data.physiology" style="width: 100%">
		<el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center">
					<template  #default="scope">
                            <div v-if="scope.row.label == '活性'">
                                <div v-if="scope.row.value == 1">迷走神经兴奋</div>
                                <div v-if="scope.row.value == 2">交感迷走神经均衡</div>
                                <div v-if="scope.row.value == 4">交感神经兴奋</div>
                            </div>
                            <div v-else>
                                {{scope.row.value}}
                            </div>
                        </template>
                    </el-table-column>
  </el-table>
  </div>

					</div>
				</div>
                <div class="intriduce border">
					<div class="topIcon">心率血氧参数</div>
					<div class="textStyle" >
                        <el-table :data="data.Electroencephalogram" style="width: 100%">
							<el-table-column prop="label" label="生理指标" align="center"></el-table-column>
                    <el-table-column prop="value" label="指标值" align="center"></el-table-column>
                    <el-table-column prop="range" label="参考范围" align="center"></el-table-column>
                    <el-table-column prop="value" label="结论" align="center">
						<template  #default="scope">
                            <div v-if="scope.row.label == '专注度'">
                                <div v-if="scope.row.value<=50" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == '放松度'">
                                <div v-if="scope.row.value<=50" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == '脑疲劳度'">
                                <div v-if="scope.row.value>50" style="color:red">⬆</div>
                                <div v-else style="color:red">--</div>
                            </div>
                            <div v-if="scope.row.label == '双脑平衡性'">
                                <div v-if="scope.row.value<=50" style="color:#92E2C7">⬇</div>
                                <div v-else style="color:red">--</div>
                            </div>
                        </template>
                    </el-table-column>
  </el-table>
					</div>
				</div>
            </div>
            <div  id="exportfileFour">
                <div class="intriduce border ">
					<div class="topIcon">结论</div>
					<div class="textStyle" v-html="data.dataDetail.conclusion" >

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
	import {
		
		getStorage
	} from '@/utils/auth'
	import echarts from '../asEchars/positiveEcharts';
    import html2canvas   from 'html2canvas'
    import { getDetailById,reportPdfExport } from "@/api/lotData";
	import { getReportDetail } from "@/api/lotData";
    import { ElMessage } from 'element-plus'
import { getCurrentInstance, onMounted, reactive, watch } from 'vue'
const tableData = [
  {
    range: '脉搏频率（次/分）',
    name: '71',
    status: '60-120（次/分）',
  },
  {
    range: '脉搏频率（次/分）',
    name: '71',
    status: '60-120（次/分）',
  },
  {
    range: '脉搏频率（次/分）',
    name: '71',
    address: '60-120（次/分）',
  },
  {
    range: '脉搏频率（次/分）',
    name: '71',
    status: '60-120（次/分）',
  },
]
const data=reactive({
    Loading:false,
	username:'',
	Electroencephalogram:[
                    {
                        label:'专注度',
                        value:undefined,
                        range:'>50'
                    },
                    {
                        label:'放松度',
                        value:undefined,
                        range:'>50'
                    },
                    {
                        label:'脑疲劳度',
                        value:undefined,
                        range:'<50'
                    },
                    {
                        label:'双脑平衡性',
                        value:undefined,
                        range:'>50'
                    },
                ],
                physiology:[
                    {
                        label:'生理指标',
                        value:undefined
                    },
                    {
                        label:'交感兴奋度',
                        value:undefined
                    },
                    {
                        label:'活性',
                        value:undefined
                    },
                ],
                autonomicNerve:[
                    {
                        label:'平衡性',
                        value:undefined,
                        difference:'0-30',
                        normal:'31-70',
                        good:'71-100',
                        company:'bmp',
                    },
                    {
                        label:'活性',
                        value:undefined,
                        difference:'0-30',
                        normal:'31-70',
                        good:'71-100',
                        company:'bmp',
                    },
                ],
                mentality:[
                    {
                        label:'精神状态',
                        value:undefined,
                        small:'0-30',
                        normal:'31-70',
                        large:'71-100',
                        company:'bmp',
                    },
                ],
                compressive:[
                    {
                        label:'抗压能力',
                        value:undefined,
                        small:'0-30',
                        normal:'31-70',
                        large:'71-100',
                        company:'bmp',
                    },
                ],
                spirit:[
                    {
                        label:'身体压力',
                        value:undefined,
                        small:'0-30',
                        normal:'31-70',
                        large:'71-100',
                        company:'bmp',
                    },
                    {
                        label:'精神压力',
                        value:undefined,
                        small:'0-30',
                        normal:'31-70',
                        large:'71-100',
                        company:'bmp',
                    },
                ],
                heartRate:[
                    {
                        label:'心率(hr)',
                        value:undefined,
                        reference:'50-100',
                        company:'bmp',
                    },
                    {
                        label:'血氧(ox)',
                        value:undefined,
                        reference:'95-100',
                        company:'%',
                        // conclusion:''
                    },
                    {
                        label:'灌注指数(per)',
                        value:undefined,
                        reference:'2-20',
                        company:'%',
                        // conclusion:''
                    },
                ],
                tableData: [
                    {
                        label:'RRMean',
                        value:undefined,
                        reference:'600-1200',
                        company:'ms',
                        // conclusion:''
                    },
                    {
                        label:'SDNN',
                        value:undefined,
                        reference:'25-65',
                        company:'ms',
                        // conclusion:''
                    },
                    {
                        label:'rMSSD',
                        value:undefined,
                        reference:'15-50',
                        company:'ms',
                        // conclusion:''
                    },
                    {
                        label:'NN50',
                        value:undefined,
                        reference:'--',
                        company:'个',
                        // conclusion:''
                    },
                    {
                        label:'pNN50',
                        value:undefined,
                        reference:'0-40',
                        company:'%',
                        // conclusion:''
                    },
                    {
                        label:'SDSD',
                        value:undefined,
                        reference:'--',
                        company:'ms',
                        // conclusion:''
                    },{
                        label:'CV',
                        value:undefined,
                        reference:'--',
                        company:'无',
                        // conclusion:''
                    },
                    {
                        label:'DRR',
                        value:undefined,
                        reference:'--',
                        company:'ms',
                        // conclusion:''
                    },
                ],
				age:0,
                frequency:[
                    {
                        label:'TP',
                        value:undefined,
                        reference:'500-100000',
                        company:'ms^2',
                    },
                    {
                        label:'VLF',
                        value:undefined,
                        reference:'50-50000',
                        company:'ms^2',
                    },
                    {
                        label:'LF',
                        value:undefined,
                        reference:'20-50000',
                        company:'ms2',
                    },
                    {
                        label:'HF',
                        value:undefined,
                        reference:'50-50000',
                        company:'ms^2',
                    },
                    {
                        label:'LHHFr',
                        value:undefined,
                        reference:'0.4-1.5',
                        company:'无',
                    },
                    {
                        label:'LFNorm',
                        value:undefined,
                        reference:'30-70',
                        company:'%',
                    },
                    {
                        label:'HFNorm',
                        value:undefined,
                        reference:'30-70',
                        company:'%',
                    },
                ],
	dataDetail:{

	},
 })
const { proxy } =getCurrentInstance()
onMounted(()=>{

	getReport()
})

onBeforeUnmount(()=>{
    data.dataDetail.freq=[],
    data.dataDetail.psd=[],
    data.dataDetail.eeg=[],
    data.dataDetail.rrY=[]
})
const setTofixed=(item)=>{
	return Number(item).toFixed(2)
}


const	back=()=> {
				proxy.$router.replace({
                    path:'/IotData/positiveemoTraining'
                })
			}

const getReport=()=>{
	let list={
		tenantName:getStorage("tenantName"),  
		id:proxy.$route.query.reportId
	}
	getReportDetail(list).then(res=>{
		if(res.code=='200'){
			data.dataDetail=res.data
			data.dataDetail.conclusion=res.data.conclusion.replace(/\n/g, '<br>')
			data.heartRate[0].value = res.data.hr
                    data.heartRate[1].value = res.data.ox
                    data.heartRate[2].value = res.data.per
                    data.age =new Date().getFullYear() - res.data.userVO.birthday.substring(0,4)
                    data.tableData[0].value = res.data.rrmean
                    data.tableData[1].value = res.data.sdnn
                    data.tableData[2].value = res.data.rmssd
                    data.tableData[3].value = res.data.nn50
                    data.tableData[4].value = res.data.pnn50
                    data.tableData[5].value = res.data.sdsd
                    data.tableData[6].value = res.data.cv
                    data.tableData[7].value = res.data.drr
                    data.frequency[0].value = res.data.tp
                    data.frequency[1].value = res.data.vlf
                    data.frequency[2].value = res.data.lf
                    data.frequency[3].value = res.data.hf
                    data.frequency[4].value = res.data.lfhf
                    data.frequency[5].value = res.data.lfnorm
                    data.frequency[6].value = res.data.hfnorm
                    data.spirit[0].value = res.data.bfs
                    data.spirit[1].value = res.data.bps
                    data.compressive[0].value = res.data.brpa
                    data.mentality[0].value = res.data.ems
                    data.autonomicNerve[0].value = res.data.balance
                    data.autonomicNerve[1].value = res.data.activityV
                    data.physiology[0].value = res.data.balance
                    data.physiology[1].value = res.data.sympathetic
                    data.physiology[2].value = res.data.ansState
                    data.Electroencephalogram[0].value = res.data.attension
                    data.Electroencephalogram[1].value = res.data.relax
                    data.Electroencephalogram[2].value = res.data.brainFatigure
                    data.Electroencephalogram[3].value = res.data.brainBallance
                    data.conclusion = res.data.conclusion.replace(/\n/g,"<br />")
                    data.dataDetail=res.data 
					data.username=res.data.userVO.username
					data.dataDetail.createTime =formatDate(new Date(data.dataDetail.createTime)) ;
					console.log( data.dataDetail.userVO.username)
		}
	})
}
const formatDate = (time) => {
  const date = new Date(time)
  const year = date.getFullYear()
  const mm = date.getMonth() + 1
  const month = mm < 10 ? `0${mm}` : mm
  const d = date.getDate()
  const day = d < 10 ? `0${d}` : d
  const h = date.getHours()
  const hour = h < 10 ? `0${h}` : h
  const m = date.getMinutes()
  const minute = mm < 10 ? `0${mm}` : mm
  const s = date.getSeconds()
  const second = s < 10 ? `0${s}` : s
  return `${year}-${month}-${day} ${hour}:${minute}:${second}`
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
	
    }
    const downloadPDF = async (base64Images) => {
        console.log(123)
		await	reportPdfExport({files:base64Images.value}).then(res=>{
				if(res.code==200){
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
                            console.log(img)
                            downloadPDF(img)
                        }else{
                            newimgeFour().then(res=>{
                                image4=res 
                                console.log(res,'4')
                                pdList() 
                            })  
                            
                        }
                    }else{
                            newimgeThree().then(res=>{
                                image3=res  
                                console.log(res,'3')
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
</script>

<style lang="scss" scoped>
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
	.titles{
	margin: 1.1vw  0  1vw  2vw;
	width: 583px;
	padding: 13px;
  border-radius: 5px;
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
		width: 585px;
		font-size: 14px;
		border-radius: 10px;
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
	padding-bottom: 30px;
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
.scaleTit{
	  margin-top: 15px;
 width: 90%;
 display: flex;
 font-size:18px;

}
.scaleTitle{
  margin: 1.5vw 0  0  2.6vw;
}
</style>