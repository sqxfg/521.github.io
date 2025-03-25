<template>
	<div class="backView">
		<backTop backTitle="科普详情"></backTop>
		<div class="app-container backfroundNone" style="position: relative">
			<el-descriptions :column="1">
				<el-descriptions-item label="标题:" labelClassName="labelClassName">
					<div>{{info.title}}</div>
				</el-descriptions-item>
				<el-descriptions-item label="标签:"
					labelClassName="labelClassName">{{info.labelNames}}</el-descriptions-item>
				<el-descriptions-item label="来源:" labelClassName="labelClassName">{{info.source}}</el-descriptions-item>
				<el-descriptions-item label="作者:" labelClassName="labelClassName">
					{{info.author}}</el-descriptions-item>
				<el-descriptions-item label="单位性质:" labelClassName="labelClassName">
					{{info.orgNatureLabels}}</el-descriptions-item>
				<el-descriptions-item label="教育阶段:" labelClassName="labelClassName" v-if="info.stageLabels">
					{{info.stageLabels}}</el-descriptions-item>
				<el-descriptions-item label="发布终端:" labelClassName="labelClassName" v-if="info.softwareBrandName">
					{{info.softwareBrandName}}</el-descriptions-item>
				<el-descriptions-item label="封面:" labelClassName="labelClassName">
					<el-image style="width: 100px; height: 100px" :zoom-rate="1.2" :initial-index="0"
						:src="info.coverSrc" fit="cover">
					</el-image>
				</el-descriptions-item>
				<template v-if="type=='0'">
					<el-descriptions-item label="正文:" width="600px" labelClassName="labelClassName">
						<div class="intriduce" v-html="info.text" style="width: 550px;"></div>
					</el-descriptions-item>
				</template>
				<template v-if="type=='2'">
					<el-descriptions-item label="视频:" labelClassName="labelClassName">
						<video width="300" v-if="source=='content'" autoplay ref="myvideo" id="myvideo"
							:src="info.playUrl" controls></video>
						<video width="300" v-else ref="myvideo" autoplay id="myvideo" :src="info.url" controls></video>
					</el-descriptions-item>
					<el-descriptions-item label="视频介绍:" labelClassName="labelClassName">
						<div class="intriduce" v-html="info.introduce"></div>
					</el-descriptions-item>
				</template>

				<template v-if="type=='1'">
					<el-descriptions-item label="音频:" labelClassName="labelClassName">
						<video v-if="source=='content'" :src="info.playUrl" width="300" autoplay ref="myvideo"
							id="myvideo" :poster="info.coverSrc" controls>
						</video>
						<video v-else width="300" :src="info.url" ref="myvideo" id="myvideo" autoplay
							:poster="info.coverSrc" controls>
						</video>
					</el-descriptions-item>
					<el-descriptions-item label="音频介绍:" labelClassName="labelClassName">
						<div class="intriduce" v-html="info.introduce"></div>
					</el-descriptions-item>

				</template>
				<el-descriptions-item label="精选:" labelClassName="labelClassName">
					<div>{{info.handpick ? '否':'是'}}</div>
				</el-descriptions-item>
			</el-descriptions>
		</div>
	</div>
</template>

<script setup>
	import {
		getPopularInfo,
		getHandpickInfo
	} from "@/api/system/popularScience";
	import {
		toRefs
	} from '@vueuse/core';

	const {
		proxy
	} = getCurrentInstance();

	const source = ref([])
	const id = ref({})
	const info = ref({})
	
	source.value = proxy.$route.query.source
	const type = ref({})
	type.value = proxy.$route.query.type
	id.value = proxy.$route.query.id
	const getDetail = () => {
		if(source.value=='content'){
			getPopularInfo(id.value).then((res) => {
				if (res.data.text) {
					if (res.data.text.indexOf("img") > -1) {
						res.data.text = res.data.text.replace(
							/<img/gi,
							'<img style="width:100%"'
						);
						res.data.text = res.data.text.replace(/#image/gi, "data:image");
						if (res.data.text.indexOf("!wm") > -1) {
							res.data.text = res.data.text.replace(/!wm/gi, "");
						}
						
					}
					
				}
				info.value=res.data;
			});
		}else{
			getHandpickInfo(id.value).then((res) => {
				if (res.data.text) {
					if (res.data.text.indexOf("img") > -1) {
						res.data.text = res.data.text.replace(
							/<img/gi,
							'<img style="width:100%"'
						);
						res.data.text = res.data.text.replace(/#image/gi, "data:image");
						if (res.data.text.indexOf("!wm") > -1) {
							res.data.text = res.data.text.replace(/!wm/gi, "");
						}
						
					}
					
				}
				info.value=res.data;
			});
		}
		
		
	}
	getDetail()
	

</script>

<style lang="scss" scoped>
	.labelClassName {
		width: 100px;
		display: block;
		background-color: red;
	}

	:deep(.el-descriptions__cell) {
		display: flex;
	}


	.el-image-viewer__canvas {
		img {
			width: 50%;
		}
	}
</style>
<style scoped>
	.el-descriptions {
		margin-top: 20px;
	}

	.intriduce {
		width: 80vw;
		display: flex;
		flex-wrap: wrap;
	}
</style>