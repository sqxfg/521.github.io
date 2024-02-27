<template>
	<div class="popularinfo" style="width:$base-leaderbar-width;">
		<el-descriptions
		    :column="1"
		    :size="size"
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
					
					<!-- <el-input type="textarea" disabled :value="info.text"></el-input> -->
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
					<video width="300"  :poster="info.coverSrc"  :src="info.playUrl" controls></video>
				</el-descriptions-item>
			</template>
			
		</el-descriptions>
	</div>
</template>

<script setup >
import {getInfo} from "@/api/system/mentalTraining" 
import { toRefs } from '@vueuse/core';
const { proxy } = getCurrentInstance();
const emit=defineEmits();
const {sys_mental_training_type}=proxy.useDict("sys_mental_training_type")
import { watchEffect } from "vue";
	const size = ref('')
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
	let base64="aHR0cHM6Ly9kdHhsLm9zcy1jbi1xaW5nZGFvLmFsaXl1bmNzLmNvbS8yMDIzLzExLzE3L+W+ruS/oeWbvueJh18yMDIzMTAyNjE0NTIyN18yMDIzMTExNzA4NTQxN0EwMDIucG5n"
	let yyyy='data:image/png;base64,'+base64
	const srcList =ref([]) 
	const info=ref({})
	const props=defineProps({
		Open:Boolean,
		RowId:String,
		source:String,
		videoCurrentTime:Number
	})
	const timer=ref({})
	const videoProcessTime=ref(0);
	const {RowId,source,Open,videoCurrentTime} = toRefs(props)
	const getInfoFun=()=>{
		info.value=''
		getInfo(RowId.value).then(res=>{
			info.value=res.data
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
	watchEffect(()=>{
		console.log(RowId.value,"ssss000")
		if(source.value=="content"){
			getInfoFun()
		}
		
	})
</script>

<style lang="scss">
	.popularinfo{
		.el-descriptions__cell{
			display:flex;
		}
	}
	.el-image-viewer__canvas{
		img{
			width: 50%;
		}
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