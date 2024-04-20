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
			 <el-descriptions-item label="单位性质:"> {{info.orgNatureLabels}}</el-descriptions-item>
			<el-descriptions-item label="教育阶段:" v-if="info.stageLabels"> {{info.stageLabels}}</el-descriptions-item>
			<el-descriptions-item label="发布终端:"> {{info.softwareBrandName}}</el-descriptions-item>
		    <el-descriptions-item label="封面:" >
			  <el-image style="width: 100px; height: 100px" :zoom-rate="1.2"
			   :preview-src-list="srcList"
			    :initial-index="0"
			   :src="info.coverSrc" fit="cover">
				  
			  </el-image>
			</el-descriptions-item>
			<template v-if="info.type=='0'">
			<el-descriptions-item  label="正文:" width="600px" label-class-name="my-label">
				<!-- <el-input type="textarea" disabled :value="info.text"></el-input> -->
				<div  class="intriduce" v-html="info.text" style="width: 550px;"></div>
				<!-- <el-image  style="width: 300px;height: 300px;" :src="yyyy"/> -->
			</el-descriptions-item>
			</template>	
			<template v-if="info.type=='2'">	
				<el-descriptions-item label="视频:">
					<video width="300" v-if="source=='content'" autoplay  ref="myvideo" id="myvideo"   :src="info.playUrl" controls></video>
					<video width="300" v-else ref="myvideo" autoplay id="myvideo"   :src="info.url" controls></video>
				</el-descriptions-item>
				<el-descriptions-item label="视频介绍:">
					<div class="intriduce"  v-html="info.introduce"></div>
				</el-descriptions-item>
			</template>	
			<template v-if="info.type=='1'">
				<el-descriptions-item label="音频:">
					<!-- <audio  :src="info.url" controls></audio> -->
					<video v-if="source=='content'" :src="info.playUrl"  width="300" autoplay ref="myvideo" id="myvideo"   :poster="info.coverSrc"  controls>
					</video>
					<video v-else width="300" :src="info.url" ref="myvideo" id="myvideo"  autoplay  :poster="info.coverSrc"  controls>
					</video>
				</el-descriptions-item>
				<el-descriptions-item label="音频介绍:">
					<div class="intriduce" v-html="info.introduce"></div>
				</el-descriptions-item>
				
			</template>
			<el-descriptions-item label="精选:">
				<div>{{info.handpick ? '否':'是'}}</div>
			</el-descriptions-item>
		</el-descriptions>
	</div>
</template>

<script setup >
import { toRefs } from '@vueuse/core';
import { onMounted } from "vue";
import { watchEffect } from "vue";
const { proxy } = getCurrentInstance();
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
	//const myvideo=ref({})
	const srcList =ref([]) 
	const props=defineProps({
		source:String,
		opened:Boolean,
		info:{
			type:Object
		}
	})
	const {source,opened,info} = toRefs(props);
	console.log(source,"source")
	/* watchEffect(()=>{
		if(info.value.type!=0){
			if(!opened.value){
				proxy.$refs.myvideo.pause()
			} 
		}	
		
		
	}) */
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