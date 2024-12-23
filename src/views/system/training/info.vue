<template>
	<div class="backView" >
		<backTop backTitle="科普详情"></backTop>
		<div class="app-container backfroundNone" style="position: relative">
		<div class="infoTip">基本信息</div>
		<el-descriptions
		    :column="1"
			label-align='right'
		    direction="horizontal"
		    :style="blockMargin"
		  >
		    <el-descriptions-item label="标题:">{{info.title}}</el-descriptions-item>
		    <el-descriptions-item label="标签:">{{info.labelNames}}</el-descriptions-item>
		    <el-descriptions-item label="训练说明:">{{info.trainingExplain}}</el-descriptions-item>
			 <el-descriptions-item label="训练要求:">{{info.trainingRequire}}</el-descriptions-item>
		    <el-descriptions-item label="训练类型:"> 
				<span v-for="(item,index) in sys_mental_training_type">{{item.value==info.type?item.label:''}}</span>
			</el-descriptions-item>
			<el-descriptions-item label="上传方式:"> {{info.uploadWayLabel}}</el-descriptions-item>
			<el-descriptions-item label="发布终端:"> {{info.softwareBrandlabels}}</el-descriptions-item>
			<el-descriptions-item label="单位性质:" v-if="info.orgNatureLabels"> {{info.orgNatureLabels}}</el-descriptions-item>
			<el-descriptions-item label="教育阶段:" v-if="info.stageLabels"> {{info.stageLabels}}</el-descriptions-item>
			<el-descriptions-item label="当前状态:"> {{info.statusLabel}}</el-descriptions-item>
			<el-descriptions-item label="发布时间:"> {{info.updateTime}}</el-descriptions-item>
		    <el-descriptions-item label="封面:" >
			  <el-image style="width: 100px; height: 100px" :zoom-rate="1.2"
			   :preview-src-list="srcList"
			    :initial-index="0"
			   :src="info.coverSrc" fit="cover">
			  </el-image>
			</el-descriptions-item>
			<template v-if="info.uploadWay=='0'">
				<el-descriptions-item label="正文:" >
					<div class="intriduce" v-html="info.texts"></div>
				</el-descriptions-item>
			</template>
			
			<template v-if="info.uploadWay=='2'">	
				<el-descriptions-item label="视频:">
					<video ref="videoRef"  width="300" :currentTime="videoCurrentTime" @play="playHandle"  @timeupdate="timeupdate" @pause="pauseHandle"  :src="info.playUrl" controls='true'></video>
				</el-descriptions-item>
			</template>	
			<template v-if="info.uploadWay=='1'">
				<el-descriptions-item label="音频:">
					<!-- <audio  :src="info.url" controls></audio>   -->
					<video ref="videoRef" width="300"  :poster="info.coverSrc"  :src="info.playUrl" controls></video>
				</el-descriptions-item>
			</template>
			
		</el-descriptions>
		<div class="infoTip">数据信息</div>
		<div class="dataType">
			<div class="dataTypeItem" @click="handleDataType(1)">
				<span>引用单位：</span><span class="dataNum">{{orgNum}}</span>
			</div>
			<div class="dataTypeItem" @click="handleDataType(2)">
				<span>总训练人数：</span><span class="dataNum">{{trainnerNum}}</span>
			</div>
		</div>
		<div class="tabList">
			<div style="color: #333;">青少年心理训练动态图</div>	
			<div :class="typeVal==i?'tabed':''" @click="tabClick(i)" v-for="(item,i) in tabList" :key="i">{{item}}</div>
		</div>
		<v-chart class="chart"  :option="optionData" autoresize />
		<el-dialog
		    v-model="DialogVisible"
		    :title="dialogTitle"
		    width="50vw"
		    destroy-on-close
		    left
			@close="dialogClose"
		  >
		    <div class="trainInfoTable">
				<el-form :model="queryParams" ref="queryFormRef" :inline="true" label-width="68px"  @submit.native.prevent>
					<el-form-item  prop="orgName">
						<el-input v-model="queryParams.keyword" :placeholder="placeholder" clearable 
							@keyup.enter="handleQuery" @clear="handleIptClear"  style="width: 200px"/>
					</el-form-item>
					<el-form-item prop="sex" v-if="dataTypeIndex==2">
						<el-select v-model="queryParams.sex"  placeholder="请选择性别" :clearable="true"
						 @clear="handleSelectClear" @change="handleSelectChange">
							<el-option v-for="item in sys_user_sex" :key="item.value" :label="item.label"
								:value="item.value" />
						</el-select>
					</el-form-item>
				</el-form>	
				<el-table :data="tableList" style="width: 100%" v-if="dataTypeIndex==1">
					 <el-table-column type="index" width="50" align="center" label="序号"/>
					 <el-table-column prop="orgName" align="center" label="单位名称" />
					 <el-table-column prop="userName" align="center" label="账号" />
				</el-table>
				<el-table :data="tableList" style="width: 100%" v-if="dataTypeIndex==2">
					 <el-table-column type="index" width="50" align="center" label="序号"/>
					 <el-table-column prop="name" align="center" label="姓名" />
					 <el-table-column prop="sexLabel" align="center" label="性别" />
					 <el-table-column prop="orgName" align="center" label="单位名称" />
					 <el-table-column prop="loginName" align="center" label="账号" />
				</el-table>
		    </div>
			<template #footer>
				<div class="dialog-footer" style="display: flex;justify-content: center;">
					<el-button  type="primary" @click="DialogVisible = false">知道了</el-button>
				</div>
			</template>
		  </el-dialog>
		</div>
	</div>
</template>

<script setup >
import {getInfo,getEchartsData,getTableOrgList,getTableTainnerList} from "@/api/system/mentalTraining" 
import {getStorage,getToken} from '@/utils/auth'
import { toRefs } from '@vueuse/core';
import { onMounted } from "vue";
const { proxy } = getCurrentInstance();
const emit=defineEmits();
const {sys_mental_training_type,sys_user_sex}=proxy.useDict("sys_mental_training_type","sys_user_sex")
console.log(sys_user_sex)
import { watchEffect } from "vue";
	const size = ref('90vw')
		const blockMargin = computed(() => {
	    const marginMap = {
			large: '32px',
			default: '28px',
			small: '24px',
	   }
	  return {
		marginTop: marginMap[size.value] || marginMap.default,
		fontSize: marginMap[size.value] || marginMap.default,
	  }
	})
	const queryParams=ref({
		orgName:'',// 单位名称
		mentalTrainingId:'',// 心理训练ID
		keyword:'',// 搜索关键字
		sex:'',// 性别
		orgId:'',// 单位ID（平台端不传）
	})
	const placeholder=ref("单位名称/账号")
	const tabList=ref(["七天","15天","一个月","半年","一年"])
	const dialogTitle=ref("")
	const dataTypeIndex=ref(0)
	const DialogVisible=ref(false);
	const echartX=ref([]);
	const echartY=ref([]);
	const orgNum=ref(0)
	const trainnerNum=ref(0)
	const srcList =ref([]) 
	const info=ref({})
	// const props=defineProps({
	// 	RowId:String,
	// 	source:String,
	// 	videoCurrentTime:Number
	// })
	const tableList=ref([]);
	const timer=ref({})
	const videoProcessTime=ref(0);
	const RowId = ref()
	const source = ref()
	const videoCurrentTime = ref()
	const typeVal=ref(0)// 0七天 1 半个月 2 一个月 3 半年 4 一年
	onMounted(()=>{
		RowId.value=proxy.$route.query.RowId
		source.value=proxy.$route.query.source
		videoCurrentTime.value=proxy.$route.query.videoCurrentTime
		getInfoFun()
		getData()
	})
	function handleDataType(e){
		console.log(e,"erere")
		if(e==1){
			dialogTitle.value=`引用单位 ${orgNum.value} 个`;
			placeholder.value="单位名称/账号"
		}else{
			dialogTitle.value=`训练总人数${trainnerNum.value}人`;
			placeholder.value="姓名/单位名称/账号"
		}
		dataTypeIndex.value=e;
		DialogVisible.value=true;
		getTableList()
	}
	function tabClick(i){
		typeVal.value=i;
		getData();
	}
	function getTableList(){
		if(dataTypeIndex.value==1){
			console.log(queryParams.value)
			getTableOrgList(queryParams.value).then(res=>{
				tableList.value=res.rows;
			})
		}else{
			getTableTainnerList(queryParams.value).then(res=>{
				tableList.value=res.rows;
			})
		}
	}
	function dialogClose(){
		queryParams.value.keyword='';
		queryParams.value.sex='';
	}
	function handleQuery(){
		console.log(queryParams.value)
		getTableList()
	}
	function handleIptClear(){
		getTableList()
	}
	function handleSelectClear(){
		getTableList()
	}
	function handleSelectChange(){
		getTableList()
	}
	
	const getInfoFun=()=>{
		info.value=''
		getInfo(RowId.value).then(res=>{
			info.value=res.data
			queryParams.value.mentalTrainingId=res.data.id;
			//options.value.src=res.data.url
			srcList.value=[]
			srcList.value.push(res.data.coverSrc)
			let texts=''
			if(res.data.text){
				texts=res.data.text.replace(/#image/g, 'data:image')
				texts=texts.replace(/<img/gi,'<img width="400" height="auto" ');
				info.value.texts=texts
			}
			
			//info.value.text=texts
		})
	}

	const optionData=ref({
		/* title:{
			text:'青少年心理训练动态图'
		}, */
		legend: {
		    data: ['训练人数'],
			show:false
		  },
		tooltip: {
		    trigger: 'axis'
		},
		xAxis:{
			type:'category',
			data:[]//echartX
		},
		yAxis:{
			type:'value'
		},
		series:[{
			  name: '训练人数',
			type:'line',
			 smooth: true,
			data:[]//echartY
		}]
	})
	
	const getData=()=>{
		getEchartsData(RowId.value,typeVal.value).then(res=>{
			console.log(res)
			orgNum.value=res.data.orgNum;
			trainnerNum.value=res.data.participants;
			optionData.value.xAxis.data=res.data.date
			optionData.value.series[0].data=res.data.data
			//echartX.value=res.data.date;
			echartY.value=res.data.data;
		})
	}

	const playHandle=(e)=>{
		//setIntervalFun()
	}
	const setIntervalFun=()=>{
		/* timer.value=setInterval(()=>{
			videoCurrentTime.value=videoProcessTime.value
		},10000) */
		
	}
	const timeupdate=(e)=>{
		videoProcessTime.value=e.target.currentTime;
		console.log(videoProcessTime.value)
	}
	const pauseHandle=(e)=>{
		//clearInterval(timer.value)
		videoCurrentTime.value=videoProcessTime.value
		emit("update:videoCurrentTime",videoCurrentTime.value)
	}
	/* watchEffect(()=>{
		getInfoFun()
		getData()
		
	}) */
</script>

<style lang="scss">
	.el-descriptions{
		max-width: 70vw;	
	}
	.popularinfo{
		.el-descriptions__cell{
			display:flex;
		}
		.el-descriptions__label{
			min-width: 70px;
		}
	}
	.el-image-viewer__canvas{
		img{
			width: 50%;
		}
	}
	
	.infoTip{
		font-size: 16px;
		font-weight: 800;
		color: #333;
	}
	.tabList{
		display: flex;
		width: 50vw;
		justify-content: center;
		margin-top: 30px;
		div{
			color: #008DFF;
			padding: 0 15px;
			cursor: pointer;
		}
		.tabed{
			color: coral;
		}
	}
	.chart{
		width: 50vw;
		height: 400px;
	}
	.dataType{
		display: flex;
		color: #555;
		margin-top: 30px;
		.dataNum{
			color: #008DFF;
			cursor: pointer;
		}
		.dataTypeItem:last-child{
			margin-left: 40px;
		}
		
	}
	.trainInfoTable .el-scrollbar__wrap{
		max-height: 60vh!important;
		overflow-y: auto;
	}
</style>
<style scoped>
	
.el-descriptions {
  margin-top: 20px;
}

.intriduce{
	width: 80vw;
	display: flex;
	flex-wrap: wrap;
}
</style>