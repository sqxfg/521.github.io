<template>
	<div class="backView">
		<backTop backTitle="测评分析"></backTop>
		<div class="app-container backfroundNone">
			<div style="padding-top: 55px">
				<el-steps :space="800" :active="active" align-center>
					<el-step title="检验分析项"></el-step>
					<el-step title="生成分析报告"></el-step>
					<el-step title="完成"></el-step>
				</el-steps>
				<div v-if="active==1" class="steps1">
					<el-form label-width="130px" :model="formVal" ref="formVal" :rules="rules">
						<el-form-item label="检验类型 : ">
							T检验分析
						</el-form-item>
						<el-form-item prop="inspectName" label="检验名称 : ">
							<el-input v-model="formVal.inspectName" placeholder="请输入检验名称" class="_inputWidth" />
						</el-form-item>
						<el-form-item prop="scaleId" label="量表选择 : ">
							<el-select placeholder="请选择量表" v-loading="isLoading" element-loading-text="加载中..."  v-model="formVal.scaleId" clearable class="_inputWidth">
								<el-option :label="item.scaleName" :value="item.scaleId"
									v-for="(item,index) of scaleList" :key="index" />
							</el-select>
						</el-form-item>
					</el-form>
					<div v-for="(item,index) of everyForms" class="everyForms">
						<el-form :model="everyForms[index]" :ref="'everyForms'+index" class="_Form">
							<div class="textStyle">检验分析至少确保有两个样本数据进行对比分析；请按照以下要求完善检验分析数据。</div>
							<el-form-item prop="groupName">
								<el-input v-model="everyForms[index].groupName" placeholder="请输入组名称"
									class="_inputWidth" />
							</el-form-item>
							<el-form-item prop="sampleName1">
								<el-input v-model="everyForms[index].sampleName1" placeholder="请输入样本1名称"
									class="_inputWidth" />
								<el-button size="small" type="primary" link @click="checkSampleVal('1',index)"
									class="checkedBtn">
									选择样本数据
								</el-button>
							</el-form-item>

							<div class="mb10">
								<div v-if="everyForms[index].SampleOneVal.sampleStrName" class="strVal">
									组织 ：
									<el-tooltip effect="dark" :content="everyForms[index].SampleOneVal.sampleStrName"
										placement="top-start">
										<div class="strName">
											{{everyForms[index].SampleOneVal.sampleStrName}}
										</div>
									</el-tooltip>
								</div>
								<div v-if="everyForms[index].SampleOneVal.sexName" class="sampleTextStyle">
									性别 ： {{everyForms[index].SampleOneVal.sexName}}
								</div>
							</div>
							<el-form-item prop="sampleName2">
								<el-input v-model="everyForms[index].sampleName2" placeholder="请输入样本2名称"
									class="_inputWidth" />
								<el-button size="small" type="primary" link @click="checkSampleVal('2',index)"
									class="checkedBtn">
									选择样本数据
								</el-button>
							</el-form-item>
							<div class="mb10">
								<div v-if="everyForms[index].SampleTwoVal.sampleStrName" class="strVal">
									组织 ：
									<el-tooltip effect="dark" :content="everyForms[index].SampleTwoVal.sampleStrName"
										placement="top-start">
										<div class="strName">
											{{everyForms[index].SampleTwoVal.sampleStrName}}
										</div>
									</el-tooltip>
								</div>
								<div v-if="everyForms[index].SampleTwoVal.sexName" class="sampleTextStyle">
									性别 ： {{everyForms[index].SampleTwoVal.sexName}}
								</div>

							</div>
						</el-form>
						<div class="_text_btns">
							<div style="margin-right: 12px;">
								<el-button size="small" type="danger" link @click="empty(index)">
									清空组
								</el-button>
							</div>
							<div v-if="index+1==everyForms.length">
								<el-button size="small" type="primary" link @click="delSample(index)" v-if="index!=0">
									删除组
								</el-button>
								<el-button size="small" v-if="everyForms.length<11" type="primary" link
									@click="addSample(index)">
									添加组
								</el-button>
							</div>
						</div>
					</div>
				</div>
				<div v-else-if="active==3" class="active3">
					报告生成中请耐心等待….
				</div>
				<div v-else>
					<div style="padding: 50px;">
						<div style="font-size: 20px; font-weight: bold;">{{formVal.inspectName}}的检验报告已生成</div>
						<div style="display: flex; margin-top: 80px;justify-content: space-between;">
							<el-button size="default" type="primary" link>
								T检验报告--{{nowDate}}
							</el-button>
							<div>
								<el-button size="default" type="primary" link @click="downloadReport">
									下载
								</el-button>
								<el-button size="default" type="primary" link @click="preview">
									预览
								</el-button>
							</div>
						</div>
					</div>
				</div>
				<div class="btnBox">
					<el-button type="primary" v-if="active==1" @click="produceReport">生成分析报告
					</el-button>
				</div>
			</div>
			<sampleVal :showDialog="showDialog" :sampleNum="sampleNum" :taskId="taskId" :sampleIndex="sampleIndex">
			</sampleVal>
		</div>
	</div>
</template>

<script>
	import {
		validateInputRegular,
		validateMultipleRegular,
		validateSelectRegular
	} from "@/utils/reg.js"
	import sampleVal from "./sampleVal"
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth"
	import {
		getWebInspectDatat_T,
		getInitScaleDate
	} from "@/api/system/orgTesttask";
	export default {
		data() {
			return {
				active: 1,
				tableCheckedVal: [],
				scaleList: "",
				formVal: {
					scaleId: "",
					inspectName: ""
				},
				rules: {
					scaleId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "量表"
					}],
					inspectName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName: "检验名称"
					}],

				},
				everyForms: [{
					groupName: "组1",
					sampleName1: "样本1",
					sampleName2: "样本2",
					SampleOneVal: {

					},
					SampleTwoVal: {


					}
				}],
				showDialog: false,
				sampleNum: "",
				sampleIndex: "",
				taskId: "",
				nowDate: "",
				reportId: "",
				filePath: "",
        isLoading:true
			}
		},
		components: {
			sampleVal
		},
		methods: {
			downloadReport() {
				debugger
				let d = new Date();
				let str = "";
				str += d.getFullYear() + "-"; //获取当前年份
				str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
				str += d.getDate() + " ";

				let data = {}
				data.orgId = getStorage('orgId')
				data.tenantName = getTenantName()
				data.id = this.reportId

				this.download(
					"testtask/dataCheck/exportInspect", {
						...data
					}, `${this.formVal.inspectName} ${str}.docx`
				).then(res => {
					console.log(res, "res");
				})
			},
			preview() {
				this.$router.push({
					path: "_TReport",
					query: {
						id: this.reportId
					}
				});
			},
			checkSampleVal(num, index) {

				if (num == '2' && !this.everyForms[0].SampleOneVal.sampleStrId) {
					this.$message.error('前先选择样本1数据!');
					return false
				}
				this.showDialog = true
				this.sampleNum = num
				this.sampleIndex = index
			},
			empty(index) {
				let name = 'everyForms' + index
				this.$refs[name][0].resetFields()
				this.everyForms[index].SampleOneVal = {}
				this.everyForms[index].SampleTwoVal = {}
			},
			delSample(index) {
				this.everyForms.splice(index, 1)
			},
			addSample(index) {
				let data = {

					groupName: "组" + parseInt(index + 2),
					sampleName1: "样本1",
					sampleName2: "样本2",
					SampleOneVal: {

					},
					SampleTwoVal: {


					}
				}
				this.everyForms.push(data)
			},
			produceReport() {

				let data = {};
				data.orgId = getStorage('orgId')
				data.tenantName = getTenantName()
				data.taskId = this.$route.query.taskId
				data.scaleId = this.formVal.scaleId
				data.inspectName = this.formVal.inspectName
				data.inspectGroupList = []
				this.everyForms.forEach(item => {
					let dataArr = []
					let arr = {}
					arr.groupName = item.groupName
					dataArr.push(item.SampleOneVal)
					dataArr.push(item.SampleTwoVal)
					arr.inspectSampleList = dataArr
					data.inspectGroupList.push(arr)
				})
				this.$refs['formVal'].validate((valid) => {
					if (valid) {
						for (let i = 0; i < this.everyForms.length; i++) {
							if (!this.everyForms[i].SampleOneVal.sampleStrId || !this.everyForms[i].SampleTwoVal
								.sampleStrId) {
								this.$message.error('请完善检验分析数据!');
								return false
							}
						}
						this.active = 3
						getWebInspectDatat_T(data).then(res => {
							this.reportId = res.id
							this.filePath = res.filePath
							setTimeout(res => {
								this.active = 4
							}, 2000)
						})
					}
				})


			},
			next() {
				this.active += this.active
			},
			getSacleList() {

				let data = {
					taskId: this.taskId,
					testNum: 0
				}
				getInitScaleDate(data).then(res => {
					this.scaleList = res.scaleDateList
          this.isLoading = false
				})
			}
		},
		mounted() {
			const currentDate = new Date();

			const year = currentDate.getFullYear(); // 获取当前年份
			const month = currentDate.getMonth() + 1; // 获取当前月份，注意月份是从 0 开始的，需要加 1
			const day = currentDate.getDate(); // 获取当前日期
			this.nowDate = year + "-" + month + "-" + day
			this.everyForms.forEach(item => {
				item.SampleOneVal.sampleName = item.sampleName1
				item.SampleTwoVal.sampleName = item.sampleName2
			})
			this.taskId = this.$route.query.taskId
			this.getSacleList()
		}
	}
</script>

<style scoped>
	:deep(.el-step__icon) {
	    width: 40px;
	    height: 40px;
	    font-size: 20px;
	}
	
	:deep(.el-step__title) {
	    font-weight: 100 !important;
	}
	
	:deep(.el-step__line) {
	    left: 60% !important;
	    right: -40% !important;
	    top: 20px !important;
	}
	.sampleTextStyle {
		color: #333;
		font-size: 14px;
	}

	.strVal {
		display: flex;
		color: #333;
		font-size: 14px;
	}

	.strName {
		width: 200px;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}

	.active3 {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 500px;
		font-size: 20px;
		font-weight: bold;
	}

	.checkedBtn {
		margin-left: 30px;
	}

	.textStyle {
		font-size: 12px;
		color: red;
		margin-bottom: 10px;
	}

	.reportBtn {
		display: flex;
		justify-content: center;
	}

	.everyForms {
		margin-top: 50px;
		width: 800px;
	}


	._Form {
		padding: 18px 30px;
		border: 1px solid rgba(224, 224, 224, 1);
		border-radius: 10px;
	}

	._text_btns {
		display: flex;
		justify-content: end;
	}

	.steps1 {
		height: 62vh;
		overflow: auto;
		margin-top: 38px;
		padding-left: 245px;
	}

	.active1Style {
		display: flex;
		align-items: center;
		height: 300px;
		justify-content: space-between;
		padding: 80px;
	}

	._btns {
		position: absolute;
		bottom: 20%;
		left: 50%;
		transform: translate(-50%, -50%);
	}

	.title_btn {
		display: flex;
		justify-content: center;
		height: 500px;
		align-items: center;
	}
  ::v-deep .el-loading-spinner .circular{
    width: 20px !important;
    height: 20px !important;
  }
  ::v-deep .el-loading-spinner{
    display: flex;
    align-items: center;
  }
</style>