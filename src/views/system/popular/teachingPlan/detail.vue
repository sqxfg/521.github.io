<template>
	<div class="backView">
		<backTop backTitle="查看心理教案"></backTop>
		<div class="app-container backfroundNone">
			<el-descriptions class="el-descriptions-style" border :column="3">

				<el-descriptions-item :label="item.key" v-for="item of tableData">
					{{item.val}}
				</el-descriptions-item>
			</el-descriptions>
			<!-- <div>教案内容</div> -->
			<el-collapse v-model="activeName" accordion v-if="detail.teachingForm=='1'">
				<el-collapse-item :title="pp.groupName" :name="index" v-for="(pp,index) of subject">
					<div v-for="(ii,indexx) of pp.teachingFiles" class="everyCourse">
						<div class="courseName">
							{{ii.fileName}}
						</div>
						<div>
							{{detail.createBy}}
						</div>
						<video width="300" autoplay :ref="'GroupMyvideo'+indexx" style="display: none;" id="myvideo"
							:src="ii.fileUrl" controls></video>
						<el-button size="small" type="primary" link @click="lookCourse(ii,indexx)">
							查看教案
						</el-button>
					</div>

				</el-collapse-item>
			</el-collapse>
			<div v-for="(pp,index) of subject" v-else>
				<div class="everyCourse noGroupName">
					<div class="courseName">
						{{pp.fileName}}
					</div>
					<div>
						{{detail.createBy}}
					</div>
					<video width="300" :ref="'myvideo'+index" style="display: none;" :src="pp.fileUrl" controls></video>
					<el-button size="small" type="primary" link @click="lookCourse(pp,index)">
						查看教案
					</el-button>
				</div>

			</div>

		</div>
	</div>
</template>

<script>
	import {
		getData
	} from "@/api/dictionaryTable";
	import {
		getTeachingPlan
	} from "@/api/system/teachingPlan";
	export default {
		data() {
			return {
				tableData: [],
				activeName: 0,
				subject: [],
				detail: ""
			};
		},

		methods: {
			lookCourse(e, indexx) {
				let fileUrlName = e.fileUrlName.substr(-4)
				if (fileUrlName == ".mp3" || fileUrlName == ".MP3" || fileUrlName == ".MP4" || fileUrlName == ".mp4") {
					let video = ""
					if (this.detail.teachingForm == '1') {
						video = this.$refs['GroupMyvideo' + indexx][0];
					} else {
						video = this.$refs['myvideo' + indexx][0];
					}
					video.style.display = video.style
						.display === 'none' ? 'block' : 'none';
					if (video.style.display == 'none') {
						video.pause();
					} else {
						if (video.requestFullscreen) {
							video.requestFullscreen();
						} else if (video.webkitRequestFullscreen) { // Safari
							video.webkitRequestFullscreen();
						} else if (video.msRequestFullscreen) { // IE11
							video.msRequestFullscreen();
						}
						video.play();
					}
				} else if (fileUrlName == ".ppt" || fileUrlName == "pptx" || fileUrlName == "docx" || fileUrlName ==
					".doc") {
					window.open(
						"http://view.officeapps.live.com/op/view.aspx?src=" + e.fileUrl
					);
				} else if (fileUrlName == ".pdf") {
					window.open(
						e.fileUrl
					);
				}



			},
		},

		mounted() {
			//教育阶段
			let id = this.$route.query.id
			getTeachingPlan(id).then(res => {
				let detail = res.data
				this.detail = res.data
				let arr = [{
					key: "教案名称 :",
					val: detail.teachingPlanName
				}, {
					key: "教案描述 :",
					val: detail.description
				}, {
					key: "单位性质 :",
					val: detail.orgNatureName
				}, {
					key: "教育阶段 :",
					val: detail.educationStageName
				}, {
					key: "教案形式 :",
					val: detail.teachingForm == '1' ? '层级上传' : '单个上传'
				}, {
					key: "添加类型 :",
					val: detail.addType
				}, {
					key: "添加单位 :",
					val: detail.orgName
				}, {
					key: "添加人 :",
					val: detail.createBy
				}, {
					key: "添加时间 :",
					val: detail.createTime
				}]
				this.tableData = arr


				if (detail.teachingForm == '1') {
					this.subject = detail.groupNames
				} else {
					this.subject = detail.teachingFiles
				}

				getData("org_stage").then(res => {
					this.stageList = res.data
					getData("org_nature").then(res => {
						this.natureList = res.data
					})
				})
			})

		},
	};
</script>
<style scoped>
	:deep(.el-collapse-item__header) {
		font-size: 25px;
	}

	.courseName {
		width: 500px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.noGroupName {
		width: 100% !important;
	}

	.everyCourse {
		display: flex;
		width: 90%;
		margin: 0 auto;
		justify-content: space-between;
		padding: 10px;
		font-size: 14px;
		color: #303133;
	}
</style>