<template>
	<div class="backView">
		<backTop backTitle="预警名单"></backTop>
		<div class="app-container backfroundNone">
			<el-row :gutter="10" class="mb8" style="margin-top: 25px">

				<el-col :span="1.5">
					<el-button class="" :disabled="isDisabled" v-hasPermi="['system:orgWarning:againTest']"
						type="primary" plain @click="AgainTest()">再次测评</el-button>
				</el-col>
				<el-col :span="1.5">
					<el-button class="" type="warning" plain @click="exportWarningName()">导出预警名单</el-button>
				</el-col>
				<el-col :span="1.5">
					<el-button class="" type="warning" plain @click="exportWarningReport()">导出报告</el-button>
				</el-col>
				<el-col :span="1.5">
					<el-button class="" type="warning" plain @click="goWarningProcessing('isBatch')">批量处理</el-button>
				</el-col>
				<el-col :span="1.5">

					<el-button class="" type="primary" v-if="visType!='18'" plain
						@click="AgainReferral('1')">转介</el-button>
				</el-col>
			</el-row>
			<div>
				<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
					border :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" stripe @select="selectVal"
					@select-all="getSelectAllVal" ref="TABLE">
					<template #empty>
						<div class="empty-box">
							<img class="noDataImage" src="@/assets/images/noData.png" alt="">
							<p class='noData'>暂无数据~</p>
						</div>
					</template>
					<el-table-column type="selection" width="55" />
					<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
						width="100" />
					<el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
					<el-table-column prop="visName" label="人员姓名" show-overflow-tooltip />
					<el-table-column prop="sex" label="性别" show-overflow-tooltip>
						<template #default="scope">
							<div v-for="item of sexList">
								<div v-if="scope.row.sex == item.dictValue">
									{{ item.dictLabel }}
								</div>
							</div>
						</template>
					</el-table-column>
					<el-table-column prop="interveneStatus" label="干预状态" show-overflow-tooltip>
						<template #default="scope">
							<!-- 0未处理，1干预中，2已解除） -->
							<div v-if="scope.row.interveneStatus == 0">未处理</div>
							<div v-else-if="scope.row.interveneStatus == 1">干预中</div>
							<div v-else-if="scope.row.interveneStatus == 2">已解除</div>
						</template>
					</el-table-column>


					<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
					<el-table-column prop="strName" label="是否转介" show-overflow-tooltip>
						<template #default="scope">
							<span v-if="scope.row.referStatus=='0'">否</span>
							<span v-if="scope.row.referStatus=='1'">是</span>
						</template>
					</el-table-column>
					<el-table-column prop="scaleName" label="量表名称" show-overflow-tooltip>
						<template #default="scope">
							<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
								{{ item.scaleName }}
							</div>
						</template>
					</el-table-column>
					<el-table-column prop="warnStatus" label="轻度预警" show-overflow-tooltip>
						<template #default="scope">
							<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
								<div v-if="item.warnLevel == 1">
									<el-icon color="#E6A23C" size="18">
										<WarningFilled />
									</el-icon>
								</div>
								<div v-else></div>
							</div>
							<div class=" spanRowView" v-for="item of scope.row.scaleName.split(',').length -
              scope.row.orgTaskReportList.length"></div>
						</template>
					</el-table-column>
					<el-table-column prop="warnStatus" label="中度预警" show-overflow-tooltip>
						<template #default="scope">
							<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
								<div v-if="item.warnLevel == 2">
									<el-icon color="#eb6100" size="18">
										<WarningFilled />
									</el-icon>
								</div>
								<div v-else></div>
							</div>
							<div class=" spanRowView" v-for="item of scope.row.scaleName.split(',').length -
              scope.row.orgTaskReportList.length"></div>
						</template>
					</el-table-column>
					<el-table-column prop="warnStatus" label="重度预警" show-overflow-tooltip>
						<template #default="scope">
							<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
								<div v-if="item.warnLevel == 3">
									<el-icon color="red" size="18">
										<WarningFilled />
									</el-icon>
								</div>
								<div v-else></div>
							</div>
							<div class=" spanRowView" v-for="item of scope.row.scaleName.split(',').length -
              scope.row.orgTaskReportList.length"></div>
						</template>
					</el-table-column>
					<el-table-column label="操作" width="230">
						<template #default="scope">
							<div style="display: flex">
								<div style="
                  display: flex;
                  flex-direction: column;
                  margin-right: 12px;
                ">
									<div class=" spanRowView" v-for="(item, index) of scope.row.orgTaskReportList">
										<el-button size="small" type="primary"
											v-hasPermi="['system:report:individualReport']" link
											@click="lookReport(scope.row, index)">
											查看报告
										</el-button>
									</div>
								</div>
								<el-button size="small" type="primary" v-if="scope.row.referStatus==0"
									v-hasPermi="['system:orgWarning:warningProcessing']" link
									@click="goWarningProcessing('0', scope.row)">
									预警处理
								</el-button>
								<el-button size="small" type="primary" link @click="goWarningProcessing('1', scope.row)"
									v-if="scope.row.referStatus == 1">
									查看干预记录
								</el-button>
							</div>
						</template>
					</el-table-column>
				</el-table>
				<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
					@pagination="getList" />
			</div>
			<referral :rightDrawer="rightDrawer" :type="AgainReferralType" :id="personId" ref="addUser">
			</referral>
			<warningRecord :showWarning="showWarning" ref="addUser" :type="type" :tableCheckedVal="tableCheckedVal">
			</warningRecord>
			<importDataView :showDialog="showDialog"  :importData="importData">
			</importDataView>
		</div>
	</div>
</template>

<script>
	import {
		getData
	} from "@/api/dictionaryTable";
	import {
		setStorage,
		getStorage,
		getMenuStatus,
		removeStorage,
		getTenantName
	} from "@/utils/auth";
	import {
		getWarnVisitorList,
		getAgainTestNum
	} from "@/api/system/orgWarning";
	import warningRecord from "./components/warningRecord";
	import referral from "./components/referral";


	export default {
		data() {
			return {
				showDialog: false,
				showSearch: true,
				queryParams: {
					searchValue: "",
					pageNum: 1,
					pageSize: 10,
				}, //列表接口数据
				total: 0, //列表条数
				sexList: "",
				tableData: [],
				loading: true,
				rightDrawer: false,
				showWarning: false,
				warningProcessing: false,
				type: "",
				AgainReferralType: "",
				personId: {},
				selecteds: [],
				tableCheckedVal: [],
				taskStatus: "",
				taskParent: "", //再测id
				isDisabled: false,
				visType: '',
				importData:{}
			};
		},
		components: {
			referral,
			warningRecord,
		},
		methods: {
			clearSelection() {
				this.$refs.TABLE.clearSelection();
			},
			lookReport(row, index) {
				if (getStorage('reportsLimitation') == '0') {
					let scaleId = row.orgTaskReportList[index].scaleId;
					this.$router.push({
						path: "individualReport",
						query: {
							taskId: row.taskId,
							visitorId: row.visId,
							scaleId: "",
							templateId: this.$route.query.templateId,
						},
					});
				} else if (getStorage('reportsLimitation') == '1') {
					let url = row.orgTaskReportList[index].reportUrl
					if (url) {
						window.open(`https://view.officeapps.live.com/op/view.aspx?src=${url}`)
					} else {
						this.
						this.$message({
							message: "报告为次日生成，暂时无法查看",
							type: "warning",
						});
					}
				}


			},
			indexMethod(index) {
				return (
					(this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
				);
			},

			//单选操作
			selectVal(rows, row) {
				this.selecteds = rows;
				let selected = rows.length && rows.indexOf(row) !== -1;
				if (selected == true) {
					// 如果没有row的ID就添加
					if (
						this.tableCheckedVal.indexOf(
							row.id +
							"-" +
							row.visId +
							"&" +
							row.visName +
							"&" +
							row.interveneStatus
						) < 0
					) {
						this.tableCheckedVal.push(
							row.id +
							"-" +
							row.visId +
							"&" +
							row.visName +
							"&" +
							row.interveneStatus
						);
					}
				} else {
					this.tableCheckedVal.forEach((item, index) => {
						if (
							item ==
							row.id +
							"-" +
							row.visId +
							"&" +
							row.visName +
							"&" +
							row.interveneStatus
						) {
							this.tableCheckedVal.splice(index, 1);
						}
					});
					// 如果有row的ID就删除
				}
			},
			//全选
			getSelectAllVal(val) {
				this.selecteds = val
				if (val.length == 0) {
					this.tableCheckedVal = [];
				} else {
					val.forEach((item) => {
						this.tableCheckedVal.push(
							item.id +
							"-" +
							item.visId +
							"&" +
							item.visName +
							"&" +
							item.interveneStatus
						);
					});
				}
			},
			goWarningProcessing(type, row) {
				if (type == "isBatch") {
					if (this.tableCheckedVal.length < 1) {
						this.$message.error("请先选中人员,在进行批量操作");
					} else {
						let arr = [];
						this.tableCheckedVal.forEach((item, index) => {
							arr.push(item.split("&")[2]);
						});
						if (!arr.every((val) => val === arr[0])) {
							this.$message.error("请选择相同干预状态的人员,在进行批量操作");
							return false;
						} else if (arr.indexOf("2") > -1) {
							this.$message.error("选中数据不能包含已解除状态的人员");
							return false;
						}
						this.showWarning = true;
					}
				} else {
					// type 0 预警处理 1查看记录
					this.$router.push({
						path: "warningProcessing",
						query: {
							type: type,
							interveneStatus: row.interveneStatus,
							visId: row.visId,
							taskId: row.id,
							templateId: this.$route.query.templateId,
						},
					});
				}
			},
			// 再次测评
			AgainTest() {
				this.$router.push({
					path: "againTest",
					query: {
						taskId: this.queryParams.taskId,
						taskStatus: this.taskStatus,
						taskType: this.$route.query.taskType,
						taskParent: this.$route.query.taskParent,
					},
				});
			},
			// 转介
			AgainReferral(type) {
				if (this.selecteds.length) {
					this.AgainReferralType = type;

					let idList = {
						visId: [],
						taskId: [],
					}

					for (let i = 0; i < this.selecteds.length; i++) {
						idList.visId.push(this.selecteds[i].visId)
						idList.taskId.push(this.selecteds[i].id)
						if (this.selecteds[i].referStatus == '1' || this.selecteds[i].interveneStatus == '2') {
							this.$message({
								message: '所选人员中包含已转介人员或已解除人员，请重新选择',
								type: 'error'
							});
							return
						}
					}
					this.rightDrawer = true;
					this.personId = idList


				} else {
					this.$message.error("请先选择用户");

				}


			},
			getList() {
				this.loading = true;
				this.queryParams.taskId = this.$route.query.taskId;
				this.queryParams.tenantName = getTenantName()
				getWarnVisitorList(this.queryParams).then((res) => {
					this.tableData = res.rows;
					this.total = res.total;
					setTimeout(() => {
						this.loading = false;
					}, 800);
				});
			},
			exportWarningReport() {
				let data = {}

				// data = {
				// 	taskId: this.queryParams.taskId,
				// 	status: this.queryParams.status,
				// 	orgId: getStorage("orgId")
				// }
				// this.importData = {
				// 	title: "导出预警名单报告",
				// 	content: `您是否要导出报告数据?`,
				// 	data: data,
				// 	url: "testtask/testtask/exportTaskTester",
				// 	fileName: `预警名单报告${this.getNowData()}.xlsx`,
				// 	importType: e,
				// 	showEnd: this.showListIcon
				// }
			},
			exportWarningName() {
				let d = new Date();
				let str = "";
				str += d.getFullYear() + "-"; //获取当前年份
				str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
				str += d.getDate() + " ";
				let data = {
					taskId: this.$route.query.taskId,
				};
				this.download(
					"testtask/taskWarning/export", {
						...data,
					},
					`预警名单${str}.xlsx`
				).then((res) => {
					this.$refs.TABLE.clearSelection();
				});
			},
		},
		mounted() {
			this.visType = this.$route.query.visType
			this.taskParent = this.$route.query.taskParent;
			this.taskStatus = this.$route.query.taskStatus;
			let data = {};
			data.taskParent = this.$route.query.taskId;
			data.taskType = this.$route.query.taskType;

			getAgainTestNum(data).then((res) => {
				if (res.rows.length == 1) {
					this.isDisabled = true;
					return false;
				}
				if (
					(this.taskStatus == "2" || this.taskStatus == "4") &&
					this.taskParent == null
				) {
					this.isDisabled = false;
				} else {
					this.isDisabled = true;
				}
			});

			this.getList();
			//性别
			getData("sys_user_sex").then((res) => {
				this.sexList = res.data;
			});
		},
	};
</script>

<style scoped>
	.spanRowView {
		width: 100%;
		height: 40px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 10px 0;
	}
</style>