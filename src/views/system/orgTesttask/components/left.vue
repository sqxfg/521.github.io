<template>
	<div>
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
			label-width="68px">
			<el-form-item prop="taskName">
				<el-input v-model="queryParams.taskName" placeholder="请输入活动名称" class="_input" />
			</el-form-item>

			<el-form-item prop="taskStatus">
				<el-select placeholder="请选择活动状态" v-model="queryParams.taskStatus">
					<el-option label="未开始" value="0" />
					<el-option label="进行中" value="1" />
					<el-option label="已完成" value="2" />
					<el-option label="已停用" value="3" />
					<el-option label="已结束" value="4" />
				</el-select>
			</el-form-item>
			<el-form-item prop="visType">
				<el-select placeholder="请选择人员类型" v-model="queryParams.visType">
					<el-option :label="item.typeName" :value="item.typeName" v-for="(item,index) of typeNameList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="createTime">
				<el-date-picker v-model="createTime" type="daterange" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
					range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
				</el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<el-col :span="1.5">
				<el-button class="_btn" plain type="primary" @click="addUser('')" v-hasPermi="['testtask:testtask:add']" >创建测评数据</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id" border
				:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="80" />
				<el-table-column prop="taskName" label="测评活动" show-overflow-tooltip />
				<el-table-column prop="visTypeName" label="人员类型" show-overflow-tooltip>
					<template #default="scope">
						<div>
							{{scope.row.visTypeName.length>0?scope.row.visTypeName.join(','):""}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="taskRange" label="人员范围" show-overflow-tooltip />
				<el-table-column prop="contactName" label="负责人" show-overflow-tooltip />
				<el-table-column prop="scaleName" label="量表" show-overflow-tooltip />
				<el-table-column prop="createBy" label="测评活动起止时间" show-overflow-tooltip width="200">
					<template #default="scope">
						<div>
							{{scope.row.dateStart}}~{{scope.row.dateEnd}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="taskStatus" label="活动状态" show-overflow-tooltip>
					<template #default="scope">
						<!-- 1进行中 2已完成 3已停用（停用必传） -->
						<div v-if="scope.row.taskStatus==0">
							未开始
						</div>
						<div v-else-if="scope.row.taskStatus==1">
							进行中
						</div>
						<div v-else-if="scope.row.taskStatus==2">
							已完成
						</div>
						<div v-else-if="scope.row.taskStatus==3">
							已停用
						</div>
						<div v-else>已结束</div>
					</template>
				</el-table-column>
				<el-table-column prop="status" label="报告状态" show-overflow-tooltip>
					<template #default="scope">
						{{scope.row.endNum}}/{{scope.row.testNum}}
					</template>
				</el-table-column>
				<el-table-column prop="repairState" label="补测状态" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.repairState==0">
							未补测
						</div>
						<div v-else>
							已补测
						</div>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" v-hasPermi="['system:reportDetail:index']"  link @click="goReportDetail(scope.row)">
							报告明细
						</el-button>
						<el-button size="small" type="primary" link @click="goDetail(scope.row)">团体报告
						</el-button>
						<el-dropdown size="small">
							<el-button size="small" type="primary" class="ellipsis" link>• • •</el-button>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item @click="testDetail(scope.row)">测评信息
									</el-dropdown-item>
									<el-dropdown-item v-hasPermi="['system:orgTesttask:components:TCheckAnalysis']" v-if="scope.row.taskStatus==2||scope.row.taskStatus==4"
										@click="testAnalyse(scope.row)">测评分析
									</el-dropdown-item>
									<el-dropdown-item v-if="scope.row.taskStatus!=3&&scope.row.taskStatus!=4"
										@click="NoUse(scope.row)"> 停用</el-dropdown-item>
									<el-dropdown-item v-else @click="delect(scope.row)">删除
									</el-dropdown-item>
									<el-dropdown-item @click="changeExtension(scope.row)"
										v-if="scope.row.taskStatus==1&&!scope.row.extendDay">延长测评</el-dropdown-item>
									<el-dropdown-item v-if="scope.row.taskStatus==1" @click="end(scope.row)"> 提前结束
									</el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>


				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getList" />
		</div>
		<checkDetail :checkDetail="checkDetail"  ref="checkDetail" :taskId="taskId">
		</checkDetail>
		<EvaluationInformation :EvaluationInformation="EvaluationInformation" :detailRow="detailRow" :typeNameList="typeNameList"
			ref="EvaluationInformation" >
		</EvaluationInformation>
		<!-- 点击导出 -->
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>

		<Extension :Extension="Extension" :taskId="taskId"></Extension>
	</div>
</template>

<script>
	import checkDetail from "./checkDetail"
	import EvaluationInformation from "./EvaluationInformation"
	import Dialog from "./Dialog"
	import Extension from "./Extension"
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getStorage
	} from "@/utils/auth"
	import {
		getPersonneTypeList,
	} from "@/api/system/orgVisitor";
	import {
		getTestTask,
		changeStatus,
	} from "@/api/system/orgTesttask";
	export default {
		data() {
			return {
				showSearch: true,
				queryParams: {
					taskName: "",
					taskType: "1",
					pageNum: 1,
					pageSize: 10,
					orgNature: "",
					contractPeriod: "",
					areaCode: [],
					taskStatus: "",
					status: "",
					visType: "",
					orgId: getStorage("orgId")
				}, //列表接口数据
				createTime: "",
				total: 0, //列表条数
				isNo: false,
				dialogVisible: false,
				tableData: [],
				dialogData: {}, //对话框内容
				checkDetail: false,
				loading: true,
				natureList: [],
				detailRow: "",
				dateRange: [], //日期筛选
				Extension: false,
				taskId: "",
				EvaluationInformation: false,
				typeNameList: ""
			};
		},
		components: {
			checkDetail,
			Dialog,
			Extension,
			EvaluationInformation
		},
		methods: {
			testAnalyse(row) {
				this.$router.push({
					path: "THistory",
					query: {
						taskId: row.taskId,
						scaleDateList: JSON.stringify(row.scaleDateList)
					}
				});
			},
			testDetail(row) {
				this.EvaluationInformation = true
				this.detailRow = row
			},
			search() {
				if (this.createTime) {
					this.dateRange[0] = this.createTime[0]
					this.dateRange[1] = this.createTime[1]
				} else {
					this.dateRange = []
				}
				this.getList()
			},
			reset() {
				this.$refs.queryForm.resetFields()
				this.dateRange = []
				this.createTime = ""
				this.getList()
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},


			//列表操作栏
			delect(val) {
				this.dialogVisible = true
				this.dialogData = {
					dialogTitle: "数据删除",
					dialogContent: `${val.taskName}测评活动存在已完成的报告信息，删除后，所有报告全部删除且个体报告、团体报告不可找回，您确定删除吗？ `,
					btnContent: "删除",
					isDelect: true,
					orgId: val.orgId
				}

			},
			end(row) {
				let d = new Date()
				let str = ""
				str += d.getFullYear() + '-'; //获取当前年份
				str += d.getMonth() + 1 + '-'; //获取当前月份(0--11)
				str += d.getDate() + " ";
				str += d.getHours() + ":"
				str += d.getMinutes() + ":"
				str += d.getSeconds()
				console.log(str);
				let data = {
					taskStatus: "4",
					taskId: row.taskId,
					dateEnd: str
				}
				this.$modal.confirm('是否提前结束此测评？').then(function() {
					return changeStatus(data);
				}).then(() => {
					this.getList();
					this.$modal.msgSuccess("提前结束成功");
				}).catch(() => {});

			},
			changeExtension(val) {
				this.taskId = val.taskId
				this.Extension = true
			},
			addUser(row) {
				this.$router.push({
					path: "createEvaluation",
					name: "",
					query: {
						taskType: "1"
					}
				});
			},
			goReportDetail(row) {
				this.$router.push({
					path: "reportDetail",
					query: {
						taskId: row.taskId,
						repairState:row.repairState
					}
				});
			},
			goDetail(row) {
				// 18代表游客测评
				if(row.visType=='18'){
					this.$router.push({
						path: "teamReport",
						query: {
							taskId: row.taskId,
						}
					});
				}else{
					this.taskId = row.taskId
					this.checkDetail = true
				}
			
				
			},
			NoUse(val) {
				this.dialogVisible = true
				this.dialogData = {
					dialogTitle: "停用",
					dialogContent: `你确定要停用${val.taskName}此次测评吗？   `,
					btnContent: "停用",
					isNo: true,
					taskId: val.taskId,
				}
			},
			delect(val) {
				this.dialogVisible = true
				this.dialogData = {
					dialogTitle: "数据删除",
					dialogContent: `你是否要删除${val.taskName}，删除后该测评数据将清空，不可恢复。您是否要进行删除？ `,
					btnContent: "删除",
					isDelect: true,
					taskId: val.taskId,
				}
			},
			getList() {
				this.loading = true
				getTestTask(this.addDateRange(this.queryParams, this.dateRange)).then(res => {
					this.tableData = res.rows
					this.tableData.forEach(item => {
						item.visTypeName = []
						if (item.visType) {
							item.visType.split(",").forEach(p => {
								this.typeNameList.forEach(pp => {
									if (p == pp.typeValue) {
										item.visTypeName.push(pp.typeName)
									}
								})
							})
						}
					})
					this.total = res.total
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
		},
		mounted() {
			this.getList()
			let array = [{
				key: 'apple',
				value: 1
			}, {
				key: 'banana',
				value: 2
			}, {
				key: 'orange',
				value: 3
			}];
			let obj = array.reduce((acc, {
				key,
				value
			}) => {
				acc[key] = value; // 或者使用其他适当的值
				return acc;
			}, {});
			let data = {
				typeKey: "org_members",
				pageNum: 1,
				pageSize: 100,
				orgId: localStorage.getItem("orgId")
			}
			getPersonneTypeList(data).then(res => {
				this.typeNameList = res.rows
				
			})

		}
	};
</script>
<style>



</style>
<style scoped>
	.ellipsis {
		margin: 3px 0 0 12px;

	}

	.closeBtn {
		width: 15px;
		height: 15px;
		line-height: 15px;
		border: 1px solid #aaa;
		border-radius: 50%;
		margin-left: 8px;
		cursor: pointer;
		text-align: center;
		font-size: 12px;
	}

	.numColor {
		color: #eb6100;
	}

	.conditions {
		width: 170px;
		color: #AAAAAA;
		margin-left: 20px;
		height: 40px;
		line-height: 40px;
		display: flex;
		align-items: center;
		margin-top: 10px;
	}

	:deep(.el-drawer__header) {
		margin-bottom: 0px !important;
	}

	.btn_position {
		position: absolute;
		right: 4%;
		margin-top: 10px;
	}

	.el-form-item {
		margin-bottom: 0px !important;
		margin-top: 10px;
		align-items: center;
	}

	:deep(.el-form-item__content) {
		margin-left: 0px !important;
	}
</style>