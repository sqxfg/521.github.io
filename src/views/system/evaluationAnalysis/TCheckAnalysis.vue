<template>
	<div class="app-container">
		<div>
			<el-steps :space="800" :active="active"  align-center>
				<el-step title="选择数据"></el-step>
				<el-step title="检验分析项"></el-step>
				<el-step title="生成分析报告"></el-step>
				<el-step title="完成"></el-step>
			</el-steps>
			<div v-if="active==1">
				<div class="title_btn" v-if="tableCheckedVal.length==0">

					<el-button style="margin-top: 30px;" type="primary" plain @click="checkVal()">选择测评数据
					</el-button>
				</div>
				<div v-else class="active1Style">
					<div style="font-size: 16px;">
						<div style="display: flex;">您已选择 ：
						<el-button size="small" type="primary" link 
							style="font-size: 16px;">
							{{taskName}}
						</el-button>
							测评活动进行T检验数据分析</div>
						<div style="margin-top: 20px;">分析量表为 ：<el-button size="small" type="primary" link 
							style="font-size: 16px;">
							{{scaleName}}
						</el-button>
						</div>
					</div>
					<el-button type="primary" link @click="checkVal()">重新选择</el-button>
				</div>
			</div>
			<div v-else-if="active==2">
				<el-form label-width="130px" :model="formVal" ref="formVal" :rules="rules" class="formVal">
					<el-form-item label="检验类型 : ">
						T检验分析
					</el-form-item>
					<el-form-item prop="inspectName" label="※检验名称 : ">
						<el-input v-model="formVal.inspectName" placeholder="请输入检验名称" class="_inputWidth" />
					</el-form-item>
					<el-form-item prop="VisType" label="※人员类型 : ">
						<el-select placeholder="请选择人员类型" v-model="formVal.VisType" multiple clearable
							class="_inputWidth">
							<el-option :label="item.typeName" :value="item.typeId" v-for="(item,index) of typeNameList"
								:key="index" />
						</el-select>
					</el-form-item>
				</el-form>
				<div v-for="(item,index) of everyForms" class="everyForms">
					<el-form :model="everyForms[index]" :ref="'everyForms'+index" class="_Form">
						<div class="textStyle">检验分析至少确保有两个样本数据进行对比分析；请按照以下要求完善检验分析数据。</div>
						<el-form-item prop="groupName">
							<el-input v-model="everyForms[index].groupName" placeholder="请输入组名称" class="_inputWidth" />
						</el-form-item>
						<el-form-item prop="sampleName1">
							<el-input v-model="everyForms[index].sampleName1" placeholder="请输入样本1名称"
								class="_inputWidth" />
							<el-button size="small" type="primary" link @click="checkSampleVal('1',index)"
								class="checkedBtn">
								选择样本数据
							</el-button>
						</el-form-item>

						<div>
							<div v-if="everyForms[index].SampleOneVal.sampleStrName" class="strVal">
								组织 ：
								<el-tooltip  effect="dark" :content="everyForms[index].SampleOneVal.sampleStrName"
									placement="top-start">
									<div class="strName">
										{{everyForms[index].SampleOneVal.sampleStrName}}
									</div>
								</el-tooltip>
							</div>
							<div v-if="everyForms[index].SampleOneVal.sexName">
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
						<div>
							<div v-if="everyForms[index].SampleTwoVal.sampleStrName" class="strVal">
								组织 ：
								<el-tooltip  effect="dark" :content="everyForms[index].SampleTwoVal.sampleStrName"
									placement="top-start">
									<div class="strName">
										{{everyForms[index].SampleTwoVal.sampleStrName}}
									</div>
								</el-tooltip>
							</div>
							<div v-if="everyForms[index].SampleTwoVal.sexName">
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
							<el-button size="default" type="primary" link @click="download">
								下载
							</el-button>
							<el-button size="default" type="primary" link @click="preview">
								预览
							</el-button>
						</div>
					</div>
				</div>
			</div>
			<div class="_btns">
				<el-button type="primary" v-if="active==1&&tableCheckedVal.length>0" @click="next">下一步</el-button>
			</div>
			<div class="reportBtn">
				<el-button type="primary" v-if="active==2" style="margin-top: 50px;" @click="produceReport">生成分析报告
				</el-button>
			</div>
		</div>
		<evaluationVal :isShow="isShow" :tableCheckedValue="tableCheckedVal"></evaluationVal>
		<sampleVal :showDialog="showDialog" :sampleNum="sampleNum" :taskIds="taskIds" :sampleIndex="sampleIndex">
		</sampleVal>
	</div>
</template>

<script>
	import {
		getPersonneTypeList,
	} from "@/api/system/orgVisitor";
	import evaluationVal from "./components/evaluationVal"
	import {
		validateInputRegular,
		validateMultipleRegular
	} from "@/utils/reg.js"
	import sampleVal from "./components/sampleVal"
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth"

	import {
		getWebInspectDatat,
	} from "@/api/system/orgTesttask";
	export default {
		data() {
			return {
				active: 1,
				isShow: false,
				tableCheckedVal: [],
				scaleName: "",
				taskName: "",
				formVal: {
					VisType: "",
					inspectName: ""
				},
				typeNameList: "",
				rules: {
					inspectName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName: "检验名称"
					}],
					VisType: [{
						type: "array",
						required: true,
						validator: validateMultipleRegular,
						trigger: 'blur',
						regName: "人员类型"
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
				taskIds: "",
				nowDate: "",
				reportId: "",
				filePath: ""
			}
		},
		components: {
			evaluationVal,
			sampleVal
		},
		methods: {
			download() {
				console.log("下载");
			},
			preview() {
				this.$router.push({
					path: "TReport",
					query: {
						id: this.reportId
					}
				});
			},
			checkSampleVal(num, index) {
				let taskIds = []
				this.tableCheckedVal.forEach(item => {
					taskIds.push(item.taskId)
				})
				this.taskIds = taskIds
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
				let taskId = [];
				this.tableCheckedVal.forEach(item => {
					data.scaleId = item.scaleId
					taskId.push(item.taskId)
				})
				data.orgId = getStorage('orgId')
				data.tenantName = getTenantName()
				data.taskIds = taskId

				data.inspectName = this.formVal.inspectName
				data.visType = this.formVal.VisType.join(',')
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
				this.everyForms.forEach(item => {
					if (!item.SampleOneVal.sampleStrId || !item.SampleTwoVal.sampleStrId) {
						this.$message.error('前完善检验分析数据!');
						return false
					}

				})
				this.$refs['formVal'].validate((valid) => {
					if (valid) {
						this.active = 3
						getWebInspectDatat(data).then(res => {
							this.reportId = res.id
							this.filePath = res.filePath
							setTimeout(res => {
								this.active = 4
							}, 2000)
						})
					}
				})

				console.log(data, this.everyForms, "？？");

			},
			next() {
				this.active += this.active
			},
			checkVal() {
				this.isShow = true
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
			let data = {
				typeKey: "org_members",
				pageNum: 1,
				pageSize: 100,
				orgId: localStorage.getItem("orgId")
			}
			getPersonneTypeList(data).then(res => {
				this.typeNameList = res.rows
					this.typeNameList =this.typeNameList.filter(item=>item.typeValue!=18)
			})
		}
	}
</script>

<style scoped>
	.strVal{
		display: flex;
		color: #666666;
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

	.formVal {
		margin-top: 50px;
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
</style>