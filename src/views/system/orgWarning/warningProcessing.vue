<template>
	<div class="app-container" style="padding-top: 90px;">
		<div v-if="type==0">
			<el-steps :space="800" :active="active" finish-status="success" align-center>
				<el-step title="未处理"></el-step>
				<el-step title="干预中"></el-step>
				<el-step title="已解除"></el-step>
			</el-steps>
			<div v-if="active==1">
				<div class="_report">
					<el-button size="small" type="primary" :text="true" @click="lookReport">
						查看人员报告
					</el-button>
				</div>
				<div class="title_btn">
					<div>当前人员还未进行预警干预处理</div>
					<el-button style="margin-top: 30px;" type="primary" plain @click="warningRecord('0')">预警处理
					</el-button>
				</div>
			</div>
			<div v-if="active==2||active==3">

				<div class="RecordTitle" v-if="active==3">当前人员已解除预警</div>
				<UniversalTitle :Title="'干预记录'"></UniversalTitle>
				<div style="margin:20px 20px;display: flex;justify-content: flex-end;" v-if="active==2">
					<el-button type="primary" plain @click="warningRecord('1')">新增干预记录</el-button>
				</div>
				<div class="_timeline">
					<el-timeline>
						<el-timeline-item v-for="(activity, index) in activities" :key="index"
							:timestamp="activity.operTime">
							<div>
								<el-form class="_everyForm" label-position="left">
									<el-form-item label="姓名 :">
										组织
									</el-form-item>
									<el-form-item label="干预方式 :">
										学习压力
										学习压力

									</el-form-item>
									<el-form-item label="预警情况 :">
										服务站
									</el-form-item>
									<el-form-item label="附件 :">
										否
									</el-form-item>
								</el-form>
							</div>
							<div>
								干预记录 :
							</div>
							<div style="margin-top: 20px;">
								总结/原因 :
							</div>
						</el-timeline-item>
					</el-timeline>
				</div>
			</div>
			<warningRecord :showWarning="showWarning" ref="addUser"  :type="isOne"></warningRecord>
		</div>
		<div v-else>
			<UniversalTitle :Title="'干预记录'"></UniversalTitle>
			<div class="_timeline">
				<el-timeline>
					<el-timeline-item v-for="(activity, index) in activities" :key="index"
						:timestamp="activity.operTime">
						<div>
							<el-form class="_everyForm" label-position="left">
								<el-form-item label="姓名 :">
									组织
								</el-form-item>
								<el-form-item label="干预方式 :">
									学习压力
									学习压力

								</el-form-item>
								<el-form-item label="预警情况 :">
									服务站
								</el-form-item>
								<el-form-item label="附件 :">
									否
								</el-form-item>
							</el-form>
						</div>
						<div>
							干预记录 :
						</div>
						<div style="margin-top: 20px;">
							总结/原因 :
						</div>
					</el-timeline-item>
				</el-timeline>
			</div>
		</div>
		<div style="display: flex; justify-content: center;margin-top: 100px;">
			<el-button @click="close()">返回</el-button>
		</div>
	</div>

</template>

<script>
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import warningRecord from "./components/warningRecord"
	import {
		journalList
	} from "@/api/system/orgAnizational";

	export default {
		data() {
			return {
				activities: "",
				showWarning: false,
				active: 2,
				isOne: "", //单个处理
				type:"",//预警处理 /查看
				taskType:"",//团体还是个体
			}
		},
		components: {
			warningRecord,
			UniversalTitle
		},

		methods: {
			close(){
				this.$router.go(-1)
			},
			warningRecord(type) {
				this.showWarning = true
				this.isOne = type
			},
			lookReport() {
				console.log("查看报告");
			},
		},
		
		mounted() {
		this.taskType=this.$route.query.taskType
		this.type=this.$route.query.type
		
			let data = {
				operName: localStorage.getItem("userName"),
				title: "单位管理"
			}
			journalList(data).then(res => {
				this.activities = res.rows
			})

		}
	}
</script>
<style scoped>
	.RecordTitle {
		margin: 20px 0;
		font-size: 20px;
		font-weight: bold;
	}

	._everyForm {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
	}

	.title_btn {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 100px;
	}

	._report {
		width: 1300px;
		text-align: right;
		margin: 0 auto;
		margin-top: 35px;
	}

	._timeline {
		height: 500px;
		overflow-y: auto;
		padding: 10px;
	}



	._bodyContent {
		padding: 30px;

	}
</style>
