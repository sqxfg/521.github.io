<template>
	<div class="backView">
		<backTop backTitle="报告明细"></backTop>
		<div class="app-container backfroundNone">

			<div style="display: flex;">
				<div class="_tree">
					<el-input v-model="queryParams.strName" placeholder="请输入组织名称" class="_input" clearable
						@input="searchVal" />
					<el-tree :data="treeData" class="el_tree" @node-click="clickTree">
						<template #default="{ node, data }">
							<span class="treeContent">
								<el-tooltip effect="dark" placement="top-start" :content="node.label">
									<span>{{ node.label }}</span>
								</el-tooltip>
							</span>
						</template>
					</el-tree>
				</div>
				<div class="_table">
					<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
						<el-form-item prop="searchValue">
							<el-input v-model="queryParams.searchValue" placeholder="请输入账号/姓名" />
						</el-form-item>
						<el-form-item prop="scaleName">
							<el-input v-model="queryParams.scaleName" placeholder="请输入量表名称" />
						</el-form-item>
						<el-form-item prop="sex">
							<el-select placeholder="请选择性别" v-model="queryParams.sex" style="width: 130px;">
								<el-option v-for="item in sexList" :label="item.dictLabel" :value="item.dictValue" />
							</el-select>
						</el-form-item>
						<!-- 	<el-form-item prop="valid">
					<el-select placeholder="请选择效度" v-model="queryParams.valid" style="width: 130px;">
						<el-option  label="有效" value="0" />
						<el-option  label="无效" value="1" />
					</el-select>
				</el-form-item> -->
						<el-form-item prop="status">
							<el-select placeholder="请选择报告状态" v-model="queryParams.status">
								<el-option label="未完成" value="0" />
								<el-option label="已完成" value="1" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" icon="Search" @click="search">搜索</el-button>
							<el-button icon="refresh" @click="reset">重置</el-button>
						</el-form-item>
					</el-form>
					<el-row :gutter="10" class="mb8">

						<el-col :span="1.5">
							<el-button type="primary" :disabled="isDisabled" plain
								@click="goRepairTest('')">补测</el-button>
						</el-col>
						<!-- <el-col :span="1.5">
					<el-button type="warning" plain >批量转介</el-button>
				</el-col> -->
<<<<<<< HEAD
				<el-col :span="1.5">
					<el-dropdown size="small">
						<el-button type="warning" plain>
							更多操作<el-icon class="el-icon--right">
								<arrow-down />
							</el-icon>
						</el-button>
						<template #dropdown>
							<el-dropdown-menu>
								<el-dropdown-item @click="exportView('0')">导出报告</el-dropdown-item>
								<el-dropdown-item @click="exportView('1')">导出列表</el-dropdown-item>
								<el-dropdown-item @click="exportView('2')">导出原始数据</el-dropdown-item>
								<el-dropdown-item @click="exportView('3')">导出选项统计</el-dropdown-item>
							</el-dropdown-menu>
						</template>
					</el-dropdown>
				</el-col>
				<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
			</el-row>
			<el-table :data="taskTesterListData" v-loading="loading" style="width: 100%; margin-bottom: 20px"
				row-key="id" border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
				@select="selectVal" @select-all="getSelectAllVal">
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
				<el-table-column prop="visName" label="姓名" show-overflow-tooltip />
				<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
				<el-table-column prop="sex" label="性别" align="center">
					<template #default="scope">
						<div v-for="item of sexList">
							<div v-if="scope.row.sex==item.dictValue">{{item.dictLabel}}</div>
						</div>
					</template>
				</el-table-column>
				<!-- <el-table-column prop="referStatus" label="转介状态" show-overflow-tooltip>
					转介状态（0未转介 1已转介）
					<template #default="scope">
						<div v-if="scope.row.referStatus==0">
							未转介
						</div>
						<div v-else>
							已转介
						</div>
					</template>
				</el-table-column> -->
				<el-table-column prop="status" label="报告状态" show-overflow-tooltip>
					<!-- 报告状态(0.未完成,1.已完成) -->
					<template #default="scope">
						<div v-if="scope.row.status==0">
							未完成
						</div>
						<div v-else>
							已完成
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="scaleName" label="量表名称" show-overflow-tooltip>
					<template #default="scope">
						<div class=" spanRowView" v-for="item of scope.row.scaleName">{{item}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="valid" label="测评效度" show-overflow-tooltip>
					<template #default="scope">
						<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
							<div v-if="item.valid=='0'">
								无效
							</div>
							<div v-else-if="item.valid=='1'">
								有效
							</div>
						</div>
						<div class=" spanRowView"
							v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
							暂无
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="updateTime" label="测评完成时间" show-overflow-tooltip>
					<template #default="scope">
						<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
							{{item.createTime}}

						</div>
						<div class=" spanRowView"
							v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
							暂无
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="testTime" label="测评用时" show-overflow-tooltip>
					<template #default="scope">
						<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">{{parseInt(item.testTime)}}秒

						</div>
						<div class=" spanRowView"
							v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
							暂无
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="warnStatus" label="预警状态" show-overflow-tooltip>
					<!-- 报告状态(0.正常,.轻中重) -->
					<template #default="scope">
						<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
							<div v-if="item.warnLevel==0">
								正常
							</div>
							<div v-else-if="item.warnLevel==1">
								轻度
							</div>
							<div v-else-if="item.warnLevel==2">
								中度
							</div>
							<div v-else-if="item.warnLevel==3">
								重度
							</div>

						</div>
						<div class=" spanRowView"
							v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
							暂无
						</div>

					</template>
				</el-table-column>
				<el-table-column prop="warnFactor" label="预警因子">
					<template #default="scope">
						<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
							<el-tooltip class="item" effect="dark" :content="item.factorName.toString()"
								placement="top-start">
								{{item.factorName.toString()?item.factorName.toString():'正常'}}
							</el-tooltip>
						</div>
						
					</template>
				</el-table-column>
				<el-table-column label="操作" width="120">
					<template #default="scope">

						<div class=" spanRowView" v-for="(item,index) of scope.row.orgTaskReportList">
							<el-button size="small" type="primary" v-hasPermi="['system:report:individualReport']" link
								@click="lookReport(scope.row,index)">
								报告详情
							</el-button>
						</div>
						<div class=" spanRowView"
							v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
							<el-button size="small" type="primary" v-hasPermi="['system:report:individualReport']" link
								disabled>
								报告详情
							</el-button>
						</div>
					</template>
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getList" />
		</div>
		<repairTest :showRepairTest="showRepairTest" 
			:taskId="queryParams.taskId"></repairTest>

=======
						<el-col :span="1.5">
							<el-dropdown size="small" @command="exportView" ref="dropdown" trigger="click">
								<el-button type="warning" plain>
									更多操作<el-icon class="el-icon--right">
										<arrow-down />
									</el-icon>
								</el-button>
								<template #dropdown>
									<el-dropdown-menu>
										<el-dropdown-item command="0">导出报告<el-icon v-if="showReportIcon" color="red"
												size="12px">
												<StarFilled />
											</el-icon>
										</el-dropdown-item>

										<el-dropdown-item command="1">导出列表<el-icon v-if="showListIcon" color="red"
												size="12px">
												<StarFilled />
											</el-icon></el-dropdown-item>
										<el-dropdown-item command="2">导出原始数据<el-icon v-if="showOriginalIcon" color="red"
												size="12px">
												<StarFilled />
											</el-icon></el-dropdown-item>
											
										<el-dropdown-item command="3">导出选项统计<el-icon v-if="showOptionIcon" color="red"
												size="12px">
												<StarFilled />
											</el-icon></el-dropdown-item>
									</el-dropdown-menu>
								</template>
							</el-dropdown>
						</el-col>
					</el-row>
					<el-table :data="taskTesterListData" v-loading="loading" style="width: 100%; margin-bottom: 20px"
						row-key="id" border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
						@select="selectVal" @select-all="getSelectAllVal">
						<el-table-column type="selection" width="55" />
						<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
							width="100" />
						<el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
						<el-table-column prop="visName" label="姓名" show-overflow-tooltip />
						<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
						<el-table-column prop="sex" label="性别" align="center">
							<template #default="scope">
								<div v-for="item of sexList">
									<div v-if="scope.row.sex==item.dictValue">{{item.dictLabel}}</div>
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="strName" label="是否转介" show-overflow-tooltip>
							<template #default="scope">
								<span v-if="scope.row.referStatus=='0'">否</span>
								<span v-if="scope.row.referStatus=='1'">是</span>
							</template>
						</el-table-column>
						<el-table-column prop="status" label="报告状态" show-overflow-tooltip>
							<!-- 报告状态(0.未完成,1.已完成) -->
							<template #default="scope">
								<div v-if="scope.row.status==0">
									未完成
								</div>
								<div v-else>
									已完成
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="scaleName" label="量表名称" show-overflow-tooltip>
							<template #default="scope">
								<div class=" spanRowView" v-for="item of scope.row.scaleName">{{item}}
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="valid" label="测评效度" show-overflow-tooltip>
							<template #default="scope">
								<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
									<div v-if="item.valid=='0'">
										无效
									</div>
									<div v-else-if="item.valid=='1'">
										有效
									</div>
								</div>
								<div class=" spanRowView"
									v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
									暂无
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="updateTime" label="测评完成时间" show-overflow-tooltip>
							<template #default="scope">
								<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
									{{item.createTime}}

								</div>
								<div class=" spanRowView"
									v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
									暂无
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="testTime" label="测评用时" show-overflow-tooltip>
							<template #default="scope">
								<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
									{{parseInt(item.testTime)}}秒

								</div>
								<div class=" spanRowView"
									v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
									暂无
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="warnStatus" label="预警状态" show-overflow-tooltip>
							<!-- 报告状态(0.正常,.轻中重) -->
							<template #default="scope">
								<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
									<div v-if="item.warnLevel==0">
										正常
									</div>
									<div v-else-if="item.warnLevel==1">
										轻度
									</div>
									<div v-else-if="item.warnLevel==2">
										中度
									</div>
									<div v-else-if="item.warnLevel==3">
										重度
									</div>

								</div>
								<div class=" spanRowView"
									v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
									暂无
								</div>

							</template>
						</el-table-column>
						<el-table-column prop="warnFactor" label="预警因子">
							<template #default="scope">
								<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
									<el-tooltip class="item" effect="dark" :content="item.factorName.toString()"
										placement="top-start">
										{{item.factorName.toString()?item.factorName.toString():'正常'}}
									</el-tooltip>
								</div>
								<div class=" spanRowView"
									v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
									暂无
								</div>
							</template>
						</el-table-column>
						<el-table-column label="操作" width="120">
							<template #default="scope">

								<div class=" spanRowView" v-for="(item,index) of scope.row.orgTaskReportList">
									<el-button size="small" type="primary"
										v-hasPermi="['system:report:individualReport']" link
										@click="lookReport(scope.row,index)">
										报告详情
									</el-button>
								</div>
								<div class=" spanRowView"
									v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
									<el-button size="small" type="primary"
										v-hasPermi="['system:report:individualReport']" link disabled>
										报告详情
									</el-button>
								</div>
							</template>
						</el-table-column>
					</el-table>
					<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
						@pagination="getList" />
				</div>
				<repairTest :showRepairTest="showRepairTest" :taskId="queryParams.taskId"></repairTest>
			</div>
		</div>
		<importDataView :showDialog="showDialog"  @showReportIconFun="changeShowReport"
		@showListIconFun="changeShowList" @showOriginalIconFun="changeShowOriginal"  @showOptionIconFun="changeShowOption"
			:importData="importData"></importDataView>
	</div>
</template>

<script>
	import repairTest from "./components/repairTest"
	import {
		getStorage,
		getTenantName,
		setStorage
	} from "@/utils/auth"
	import {
		taskTesterList,

	} from "@/api/system/orgTesttask";
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getStructure,
	} from "@/api/system/structure";
	export default {
		data() {
			return {
				showDialog: false,
				importData: {},
				total: 0, //列表条数
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					visName: "",
					scaleName: "",
					sex: "",
					valid: "",
					status: "",
					strName: "",
					searchValue: "",
					strId: ""
				}, //列表接口数据
				treeData: [],
				loading: false,
				tableCheckedVal: [],
				rightDrawer: false,
				showRepairTest: false,
				type: "",
				isBatch: "",
				taskTesterListData: [],
				sexList: [],
				isDisabled: true,

				showReportIcon: false,
				showListIcon: false,
				showOriginalIcon:false,
				showOptionIcon:false
			}
		},
		components: {
			repairTest,
		},
		methods: {
			
			changeShowOption(val) {
				setStorage("showOptionIcon", val)
				this.showOptionIcon = val
			},
			changeShowOriginal(val) {
				setStorage("showOriginalIcon", val)
				this.showOriginalIcon = val
			},
			changeShowList(val) {
				setStorage("showListIcon", val)
				this.showListIcon = val
			},
			changeShowReport(val) {
				setStorage("showReportIcon", val)
				this.showReportIcon = val
			},
			exportView(e) {
				this.showDialog = true
				
				if (e == '1') {
					let data = {
						taskId: this.queryParams.taskId,
						status: this.queryParams.status
					}
					
					this.importData = {
						title: "导出列表",
						content: `您是否要导出列表数据?`,
						data: data,
						url: "testtask/testtask/exportTaskTester",
						fileName: `任务列表${this.getNowData()}.xlsx`,
						importType: e,
						showEnd:this.showListIcon
					}
				} else
				if (e == '2') {


					let data = {
						taskId: this.queryParams.taskId,
					}
					this.importData = {
						title: "导出原始数据列表",
						content: `您是否要导出原始数据列表?`,
						data: data,
						url: "testtask/testtask/exportRowData",
						fileName: `原始数据列表${this.getNowData()}.xlsx`,
						importType: e,
						showEnd:this.showOriginalIcon
						
					}
				} else if (e == '3') {
					let data = {
						taskId: this.queryParams.taskId,
					}
					this.importData = {
						title: "导出选项统计列表",
						content: `您是否要导出选项统计列表?`,
						data: data,
						url: "testtask/testtask/exportTestResult",
						fileName: `选项统计列表${this.getNowData()}.xlsx`,
						importType: e,
						showEnd:this.showOptionIcon
					}
				} else {

					let reportNum = 0
					this.tableCheckedVal.forEach(item => {
						reportNum += Number(item.reportData.length)
					})
					let data = {
						taskId: this.queryParams.taskId,
						tenantName: getTenantName(),
						exportType: "0"
					}
					this.importData = {
						title: "导出报告",
						content: `你已选中${this.tableCheckedVal.length}个人，共计${reportNum}份报告。您是否要导出这些人员数据报告?`,
						data: data,
						url: "testtask/taskReport/exportAllSingle",
						fileName: `个体报告${this.getNowData()}.zip`,
						importType: e,
						showEnd:this.showReportIcon
					}
					if (this.tableCheckedVal.length == 0) {
						this.importData.content = "您是否要导出所有人员数据报告?"
					}
				}
			},
			lookReport(row, index) {
				let scaleId = row.orgTaskReportList[index].scaleId
				this.$router.push({
					path: "individualReport",
					query: {
						taskId: row.taskId,
						visitorId: row.visId,
						scaleId: scaleId,
						templateId: row.orgTesttask.templateId,
					}
				})
			},
			clickTree(e, item, index) {
				this.queryParams.strId = e.strId
				this.getList()
			},
			goRepairTest() {
				this.showRepairTest = true
			},
			searchVal(e) {
				if (e == "") {
					this.queryParams.strName = ""
					this.queryParams.strId = ""
				}
				this.getTreeList()
			},
			//单选操作
			selectVal(rows, row) {
				let selected = rows.length && rows.indexOf(row) !== -1
				if (selected == true) {
					// 如果没有row的ID就添加
					if (!this.tableCheckedVal.some(item => item.id === row.id)) {
						let p = {
							id: row.id,
							name: row.visName,
							reportData: row.orgTaskReportList
						}
						this.tableCheckedVal.push(p)
					}
				} else {
					this.tableCheckedVal.forEach((item, index) => {
						if (item.id == row.id) {
							this.tableCheckedVal.splice(index, 1)
						}
					})

				}
			},
			//全选
			getSelectAllVal(val) {
				if (val.length == 0) {
					this.tableCheckedVal = [];
				} else {
					this.tableCheckedVal = []
					val.forEach(item => {
						let p = {
							id: item.id,
							name: item.visName,
							reportData: item.orgTaskReportList
						}
						this.tableCheckedVal.push(p)
					})
				}

			},

			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			beforeClose() {
				this.$parent.reportDetail = false
			},
			changeVal(val) {
				val.forEach(item => {
					item.id = item.strId
					item.label = item.strName
					if (item.children && item.children.length > 0) {
						this.changeVal(item.children)
					}
				})
			},
			getTreeList() {
				this.queryParams.orgId = getStorage('orgId')
				getStructure(this.queryParams).then(res => {
					this.treeData = res.data

					this.changeVal(this.treeData)

				})
			},

			reset() {

				this.$refs.queryForm.resetFields()
				this.queryParams.strName = ""
				this.queryParams.strId = ""
				this.getList()
			},
			search() {
				this.getList()
			},
			getList() {
				this.loading = true
				this.queryParams.taskId = this.$route.query.taskId
				taskTesterList(this.queryParams).then(res => {
					this.taskTesterListData = res.rows
					this.total = res.total

					if (this.taskTesterListData.length > 0 && (this.taskTesterListData[0].orgTesttask.taskStatus ==
							"4" || this.taskTesterListData[0].orgTesttask.taskStatus ==
							"2") && this.$route.query.repairState == '0') {
						this.isDisabled = false
					}
					
					this.taskTesterListData.forEach(item => {
						item.scaleName = item.scaleName.split(",")
					

					})

					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			}
		},
		mounted() {
			this.getTreeList()
			this.getList()
			//性别
			getData("sys_user_sex").then(res => {
				this.sexList = res.data
			})
			
			if (this.queryParams.taskId != getStorage("reportDetailTaskId")) {
				this.showReportIcon = false
				this.showListIcon = false
				this.showOriginalIcon = false
				this.showOptionIcon=false
			} else {
				
				this.showReportIcon =(getStorage('showReportIcon')==null||getStorage('showReportIcon') === 'false') ? false : true
				this.showListIcon = (getStorage('showListIcon')==null||getStorage('showListIcon') === 'false') ? false : true
				this.showOriginalIcon = (getStorage('showOriginalIcon')==null||getStorage('showOriginalIcon') === 'false') ? false : true
				this.showOptionIcon = (getStorage('showOptionIcon')==null||getStorage('showOptionIcon') === 'false') ? false : true
				
			}
		}
	}
</script>

<style scoped>
	.treeContent {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.spanRowView {
		width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 10px 0;
	}



	.el_tree {
		width: 90%;
		margin-top: 20px;
	}






	._input {
		width: 90%;
	}

	._tree {
		width: 12%;
		padding-top: 18px;
	}

	._table {
		width: 98%;
	}
</style>