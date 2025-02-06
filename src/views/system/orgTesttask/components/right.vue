<template>
	<div>
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
			<el-form-item prop="taskRange">
				<el-input v-model="queryParams.taskRange" placeholder="请输入测评人员姓名" class="_input" />
			</el-form-item>
			<el-form-item prop="status">
				<el-select placeholder="请选择报告状态" v-model="queryParams.status">
					<el-option label="未完成" value="0" />
					<el-option label="已完成" value="1" />
				</el-select>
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
			<el-form-item prop="createTime">
				<el-date-picker v-model="createTime" type="daterange" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
					range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
				</el-date-picker>
			</el-form-item>
			<el-form-item prop="visType">
				<el-select placeholder="请选择人员类型" v-model="queryParams.visType">
					<el-option :label="item.typeName" :value="item.typeValue" v-for="(item,index) of typeNameList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5" v-hasPermi="['testtask:testtask:add']">
				<el-button class="_btn" plain type="primary" @click="addUser('')">创建测评数据</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-dropdown size="small" @command="exportView" trigger="click">
					<el-button type="warning" plain>
						更多操作<el-icon class="el-icon--right">
							<arrow-down />
						</el-icon>
					</el-button>
					<template #dropdown>
						<el-dropdown-menu>


							<el-dropdown-item command="1">导出列表<el-icon v-if="showListIcon" color="red" size="12px">
									<StarFilled />
								</el-icon></el-dropdown-item>
							<el-dropdown-item command="2">导出原始数据<el-icon v-if="showOriginalIcon" color="red"
									size="12px">
									<StarFilled />
								</el-icon></el-dropdown-item>

							<el-dropdown-item command="3">导出选项统计<el-icon v-if="showOptionIcon" color="red" size="12px">
									<StarFilled />
								</el-icon></el-dropdown-item>
						</el-dropdown-menu>
					</template>
				</el-dropdown>
			</el-col>

		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="taskId"
				border stripe @select="selectVal" ref="TABLE" @select-all="getSelectAllVal">
				<template #empty>
					<div class="empty-box">
						<img class="noDataImage" src="@/assets/images/noData.png" alt="">
						<p class='noData'>暂无数据~</p>
					</div>
				</template>
				<el-table-column type="selection" width="55" reserve-selection />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="taskRange" label="测评人员" show-overflow-tooltip>
					<template #default="scope">
						<div>{{scope.row.taskRange}}</div>
					</template>
				</el-table-column>
				<el-table-column prop="visType" label="人员类型" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="p of typeNameList">
							<div v-if="scope.row.visType==p.typeValue">{{p.typeName}}</div>
						</div>
					</template>
				</el-table-column>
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
						<div v-if="scope.row.orgTaskTester[0].status==0">
							未完成
						</div>
						<div v-else>
							已完成
						</div>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" :disabled="scope.row.orgTaskTester[0].status==0" link
							@click="lookReport(scope.row,'2')">
							查看报告
						</el-button>
						<el-button size="small" type="primary" link @click="goDetail(scope.row)">测评信息
						</el-button>
						<el-dropdown size="small">
							<el-button size="small" type="primary" class="ellipsis" link>• • •</el-button>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item v-if="scope.row.taskStatus!=3&&scope.row.taskStatus!=4"
										@click="NoUse(scope.row)"> 停用</el-dropdown-item>
									<el-dropdown-item v-else @click="delect(scope.row)">删除
									</el-dropdown-item>
									<el-dropdown-item @click="changeExtension(scope.row)"
										v-if="scope.row.taskStatus==1&&!scope.row.extendDay">延长测评</el-dropdown-item>
									<el-dropdown-item v-if="scope.row.taskStatus==1" @click="end(scope.row)">
										提前结束</el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getList" />
		</div>

		<!-- 点击导出 -->
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>

		<Extension :Extension="Extension" :taskId="taskId"></Extension>
		<importDataView :showDialog="showDialog" @showListIconFun="changeShowList"
			@showOriginalIconFun="changeShowOriginal" @showOptionIconFun="changeShowOption" :importData="importData">
		</importDataView>
	</div>
</template>
<script>
	import Dialog from "./Dialog"
	import Extension from "./Extension"
	import {
		getPersonneTypeList,
	} from "@/api/system/orgVisitor";
	import {
		getTestTask,
		changeStatus
	} from "@/api/system/orgTesttask";
	import {
		getStorage,
		setStorage
	} from "@/utils/auth"
	export default {
		data() {
			return {
				showDialog: false,
				importData: {},
				queryParams: {
					taskType: "0",
					taskRange: "",
					pageNum: 1,
					pageSize: 10,
					status: "",
					visType: "",
					taskStatus: "",
					searchValue: "",
					orgId: getStorage("orgId")
				}, //列表接口数据
				createTime: "",
				total: 0, //列表条数
				isNo: false,
				dialogVisible: false,
				tableData: [],
				dialogData: {}, //对话框内容
				loading: true,
				taskId: "",
				dateRange: [], //日期筛选
				Extension: false,
				typeNameList: "",
				tableCheckedVal: [],
				showListIcon: false,
				showOriginalIcon: false,
				showOptionIcon: false
			};
		},
		props: ["activeName"],
		components: {
			Dialog,
			Extension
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
			//单选操作
			selectVal(rows, row) {
				let selected = rows.length && rows.indexOf(row) !== -1;

				if (selected == true) {
					// 如果没有row的ID就添加
					if (this.tableCheckedVal.indexOf(row.taskId) < 0) {
						this.tableCheckedVal.push(row.taskId);
					}
				} else {
					this.tableCheckedVal.forEach((item, index) => {
						if (item == row.taskId) {
							this.tableCheckedVal.splice(index, 1);
						}
					});
					// 如果有row的ID就删除
				}
			},
			//全选
			getSelectAllVal(val) {
				if (val.length == 0) {
					this.tableCheckedVal = [];
				} else {
					val.forEach((item) => {
						this.tableCheckedVal.push(item.taskId);
					});
				}
			},
			exportView(e) {


				if (e == '1') {
					if (this.tableCheckedVal.length == 0) {
						this.$message.error('请选中测评后再导出列表数据!');
						return false
					} else {
						this.showDialog = true
						let data = {
							taskId: this.queryParams.taskId,
						}

						this.importData = {
							title: "导出列表",
							content: `您是否要导出列表数据?`,
							data: data,
							url: "testtask/testtask/exportTaskTester",
							fileName: `任务列表${this.getNowData()}.xlsx`,
							importType: e,
							showEnd: this.showListIcon
						}
					}
				} else
				if (e == '2') {
					if (this.tableCheckedVal.length == 0) {
						this.$message.error('请选中测评后再导出原始数据列表!');
						return false
					} else if (this.tableCheckedVal.length > 1) {
						this.$message.error('只可导出一条原始数据!');
						return false
					} else {
						this.showDialog = true
						let data = {
							taskId: this.tableCheckedVal[0],
						}
						this.importData = {
							title: "导出原始数据列表",
							content: `您是否要导出原始数据列表?`,
							data: data,
							url: "testtask/testtask/exportRowData",
							fileName: `原始数据列表${this.getNowData()}.xlsx`,
							importType: e,
							showEnd: this.showOriginalIcon

						}
					}

				} else if (e == '3') {
					if (this.tableCheckedVal.length == 0) {
						this.$message.error('请选中测评后再导出导出选项统计列表!');
						return false
					} else if (this.tableCheckedVal.length > 1) {
						this.$message.error('只可导出一条选项统计!');
						return false
					} else {
						this.showDialog = true
						let data = {
							taskId: this.tableCheckedVal[0],
						}
						this.importData = {
							title: "导出选项统计列表",
							content: `您是否要导出选项统计列表?`,
							data: data,
							url: "testtask/testtask/exportTestResult",
							fileName: `选项统计列表${this.getNowData()}.xlsx`,
							importType: e,
							showEnd: this.showOptionIcon
						}
					}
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
				this.createTime = ""
				this.getList()
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			searchVal() {
				this.getList()
			},
			//列表操作栏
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
			changeExtension(val) {
				this.taskId = val.taskId
				this.Extension = true
			},
			lookReport(row) {
				this.$router.push({
					path: "individualReport",
					query: {
						taskId: row.taskId,
						visitorId: row.orgTaskTester[0].visId,
						templateId: row.templateId,
						scaleIds: row.scaleId
					}
				})
				// if (getStorage('reportsLimitation') == '0') {

				// 	this.$router.push({
				// 		path: "individualReport",
				// 		query: {
				// 			taskId: row.taskId,
				// 			visitorId: row.orgTaskTester[0].visId,
				// 			templateId: row.templateId,
				// 			scaleIds: row.scaleId
				// 		}
				// 	})
				// } else if (getStorage('reportsLimitation') == '1') {
				// 	let url = row.reportUrl
				// 	if (url) {
				// 		window.open(`https://view.officeapps.live.com/op/view.aspx?src=${url}`)
				// 	} else {
				// 		this.
				// 		this.$message({
				// 			message: "报告为次日生成，暂时无法查看",
				// 			type: "warning",
				// 		});
				// 	}
				// }


			},
			addUser(row) {
				this.$router.push({
					path: "createEvaluation",
					query: {
						taskType: "0"
					}
				})

			},

			goDetail(row) {
				this.$router.push({
					path: "EvaluationInformation",
					query: {
						detailRow: JSON.stringify(row),
					},
				});
			},
			NoUse(val) {
				this.dialogVisible = true
				this.dialogData = {
					dialogTitle: "停用",
					dialogContent: `你确定要停用${val.taskName}此次测评吗？   `,
					btnContent: "停用",
					isNo: true,
					taskId: val.taskId,
					status: 1,
				}

			},


			getList() {
				this.loading = true
				getTestTask(this.addDateRange(this.queryParams, this.dateRange)).then(res => {
					this.tableData = res.rows
					this.total = res.total
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
		},
		mounted() {
			this.getList()
			let data = {
				typeKey: "org_members",
				pageNum: 1,
				pageSize: 100,
				orgId: localStorage.getItem("orgId")
			}
			getPersonneTypeList(data).then(res => {
				this.typeNameList = res.rows
				this.typeNameList = this.typeNameList.filter(item => item.typeValue != 18)
			})
			if (this.queryParams.taskId != getStorage("reportDetailTaskId")) {
				this.showReportIcon = false
				this.showListIcon = false
				this.showOriginalIcon = false
				this.showOptionIcon = false
			} else {
				this.showReportIcon = getStorage('showReportIcon') === 'false' ? false : true
				this.showListIcon = getStorage('showListIcon') === 'false' ? false : true
				this.showOriginalIcon = getStorage('showOriginalIcon') === 'false' ? false : true
				this.showOptionIcon = getStorage('showOptionIcon') === 'false' ? false : true

			}
		}
	};
</script>
<style>


</style>
<style scoped>

</style>