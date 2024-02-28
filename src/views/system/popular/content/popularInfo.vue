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
		    <el-descriptions-item label="来源:">{{info.source}}</el-descriptions-item>
		    <el-descriptions-item label="作者:"> {{info.author}}</el-descriptions-item>
		    <el-descriptions-item label="封面:" >
			  <el-image style="width: 100px; height: 100px" :zoom-rate="1.2"
			   :preview-src-list="srcList"
			    :initial-index="0"
			   :src="info.coverSrc" fit="cover">
				  
			  </el-image>
			</el-descriptions-item>
			<el-descriptions-item label="正文:" width="600px" label-class-name="my-label">
				<!-- <el-input type="textarea" disabled :value="info.text"></el-input> -->
				<div  class="intriduce" v-html="info.text" style="width: 550px;"></div>
				<!-- <el-image  style="width: 300px;height: 300px;" :src="yyyy"/> -->
			</el-descriptions-item>
			<template v-if="info.type=='2'">	
				<el-descriptions-item label="视频:">
					<video width="300"   :src="info.playUrl" controls></video>
				</el-descriptions-item>
				<el-descriptions-item label="视频介绍:">
					<div class="intriduce" v-html="info.introduce"></div>
				</el-descriptions-item>
			</template>	
			<template v-if="info.type=='1'">
				<el-descriptions-item label="音频:">
					<!-- <audio  :src="info.url" controls></audio> -->
					<video width="300"  :poster="info.coverSrc"  :src="info.playUrl" controls></video>
				</el-descriptions-item>
				<el-descriptions-item label="音频介绍:">
					<div class="intriduce" v-html="info.introduce"></div>
				</el-descriptions-item>
			</template>
			
		</el-descriptions>
	</div>
</template>

<script setup >
import {getPopularInfo,getHandpickInfo} from "@/api/system/popularScience" 
import { toRefs } from '@vueuse/core';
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
		RowId:String,
		source:String
	})
	const {RowId,source} = toRefs(props)
	const getInfo=()=>{
		getPopularInfo(RowId.value).then(res=>{
			console.log(res,"9990000")
			info.value=res.data
			//options.value.src=res.data.url
			srcList.value=[]
			srcList.value.push(res.data.coverSrc)
			let texts=''
			 if(res.data.text.indexOf("img")>-1){
				res.data.text=res.data.text.replace(/<img/gi,'<img style="width:100%"')
				res.data.text=res.data.text.replace(/#image/gi,'data:image')
				if(res.data.text.indexOf("!wm")>-1){
					res.data.text=res.data.text.replace(/!wm/gi,'')
				}
			} 
		
			console.log(texts,"000")
			//info.value.text=texts
		})
	}
	const HandpickInfo=()=>{
		getHandpickInfo(RowId.value).then(res=>{
			info.value=res.data
			//options.value.src=res.data.url
			srcList.value.push(res.data.coverSrc)
		})
	}
	watchEffect(()=>{
		console.log(RowId.value,"ssss000")
		if(source.value=="handpick"){
			HandpickInfo()
		}
		if(source.value=="content"){
			getInfo()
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