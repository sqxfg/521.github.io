<template>
	<div class="backView">
		<backTop backTitle="查看人员"></backTop>
		<div class="app-container backfroundNone" style="position: relative">
			<el-descriptions class="el-descriptions-style" border column="2">
				<div v-for="item of labelList">
					<el-descriptions-item :label="item.label + '：'" v-if="item.value">
						{{item.value}}
					</el-descriptions-item>
				</div>
			</el-descriptions>
			<el-tabs v-model="activeName" @tab-click="changeTabs">
				<el-tab-pane label="测评任务报告" name="left">
					<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
						<el-form-item prop="dateRange">
							<el-date-picker v-model="queryParams.dateRange" type="daterange" format="YYYY/MM/DD"
								value-format="YYYY-MM-DD" range-separator="至" start-placeholder="测评时间"
								end-placeholder="测评时间" align="right">
							</el-date-picker>
						</el-form-item>
						<el-form-item prop="warnStatus">
							<el-select placeholder="请选择预警状态" v-model="queryParams.warnStatus">
								<el-option label="正常" value="0" />
								<el-option label="轻度" value="1" />
								<el-option label="中度" value="2" />
								<el-option label="重度" value="3" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" icon="Search" @click="search('0')">搜索</el-button>
							<el-button icon="refresh" @click="reset('0', 'queryForm')">重置</el-button>
						</el-form-item>
					</el-form>
					<el-table v-loading="loading" :data="taskList" style="width: 100%; margin-bottom: 20px" row-key="id"
						border stripe ref="TABLE">
						<el-table-column type="selection" width="55" reserve-selection />
						<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
							width="100" />
						<el-table-column prop="nickName" label="测评名称" show-overflow-tooltip>
							<template #default="scope">
								<div>
									{{
                  scope.row.orgTesttask.taskName
                    ? scope.row.orgTesttask.taskName
                    : "个体测评"
                }}
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="scaleName" label="量表名称" show-overflow-tooltip>
							<template #default="scope">
								<div class="border_t spanRowView" v-for="item of scope.row.orgTaskReportList">
									{{ item.scaleName }}
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="updateBy" label="咨询师" show-overflow-tooltip>
							<template #default="scope">
								<div>
									{{ scope.row.orgTesttask.contactName }}
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="visitorName" label="测评活动时间" show-overflow-tooltip>
							<template #default="scope">
								<div>
									{{ scope.row.orgTesttask.dateStart }}-{{
                  scope.row.orgTesttask.dateEnd
                }}
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="sex" label="测评用时" show-overflow-tooltip>
							<template #default="scope">
								<div class="border_t spanRowView" v-for="item of scope.row.orgTaskReportList">
									{{ item.testTime }}秒
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="warnStatus" label="预警因子">
							<template #default="scope">
								<div class="border_t spanRowView" v-for="item of scope.row.orgTaskReportList">
									<el-tooltip class="item" effect="dark"
										:content="item.factorName.toString().slice(0, -1)" placement="top-start">
										{{ item.factorName.toString().slice(0, -1) }}
									</el-tooltip>
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="" label="心理健康状态" show-overflow-tooltip>
							<template #default="scope">
								<!-- 0正常 1轻度 2中度 3重度 -->
								<div v-for="(item, index) of warnLevel">
									<div v-for="p of scope.row.orgTaskReportList">
										<div class="border_t spanRowView" v-if="p.warnLevel == index">
											{{ item }}
										</div>
									</div>
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="warnStatus" label="预警状态" show-overflow-tooltip>
							<template #default="scope">
								<!-- 0正常 1轻度 2中度 3重度 -->
								<div v-for="(item, index) of warnLevel">
									<div v-if="scope.row.warnStatus == index">{{ item }}</div>
								</div>
							</template>
						</el-table-column>


						<el-table-column label="操作" width="150">
							<template #default="scope">
								<div class="border_t spanRowView" v-for="(item,index) of scope.row.orgTaskReportList">
									<el-button size="small" type="primary"
										v-hasPermi="['system:report:individualReport']" link
										@click="userReport(scope.row, '0',index)">
										报告详情
									</el-button>
								</div>
								<div class="border_t spanRowView" v-hasPermi="['system:report:individualReport']"
									v-for="item of scope.row.scaleName.split(',').length - scope.row.orgTaskReportList.length">
									<el-button size="small" type="primary" link disabled>
										报告详情
									</el-button>
								</div>
							</template>
						</el-table-column>
					</el-table>
					<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
						@pagination="getList('0')" />
				</el-tab-pane>
				<el-tab-pane label="自主测评报告" name="right">
					<el-form :model="queryParams" ref="queryForm2" :inline="true" class="_form" label-width="68px">
						<el-form-item prop="dateRange">
							<el-date-picker v-model="queryParams.dateRange" type="daterange" format="YYYY/MM/DD"
								value-format="YYYY-MM-DD" range-separator="至" start-placeholder="测评时间"
								end-placeholder="测评时间" align="right">
							</el-date-picker>
						</el-form-item>
						<el-form-item prop="warnLevel">
							<el-select placeholder="请选择心理健康状态" v-model="queryParams.warnLevel">
								<el-option label="正常" value="0" />
								<el-option label="轻度" value="1" />
								<el-option label="中度" value="2" />
								<el-option label="重度" value="3" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" icon="Search" @click="search('1')">搜索</el-button>
							<el-button icon="refresh" @click="reset('1', 'queryForm2')">重置</el-button>
						</el-form-item>
					</el-form>
					<el-table v-loading="loading" :data="selfList" style="width: 100%; margin-bottom: 20px" row-key="id"
						border stripe ref="TABLE">
						<el-table-column type="selection" width="55" reserve-selection />
						<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
							width="100" />
						<el-table-column prop="nickName" label="量表名称" show-overflow-tooltip>
							<template #default="scope">
								<div>{{ scope.row.pesScale.name }}</div>
							</template>
						</el-table-column>
						<el-table-column prop="visitorName" label="测评时间" show-overflow-tooltip>
							<template #default="scope">
								<div>
									{{ scope.row.createTime }}
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="sex" label="测评用时" show-overflow-tooltip>
							<template #default="scope">
								<div>{{ scope.row.testTime }}秒</div>
							</template>
						</el-table-column>
						<el-table-column prop="factorName" label="预警因子">
							<template #default="scope">
								<el-tooltip class="item" effect="dark"
									:content="scope.row.factorName.toString().slice(0, -1)" placement="top-start">
									{{ scope.row.factorName.toString().slice(0, -1) }}
								</el-tooltip>
							</template>
						</el-table-column>
						<el-table-column prop="" label="预警状态" show-overflow-tooltip>
							<template #default="scope">
								<!-- 0正常 1轻度 2中度 3重度 -->
								<div v-for="(item, index) of warnLevel">
									<div v-if="scope.row.warnLevel == index">{{ item }}</div>
								</div>
							</template>
						</el-table-column>


						<el-table-column label="操作" width="150">
							<template #default="scope">
								<div class="border_t spanRowView" v-for="(item,index) of scope.row.orgTaskReportList">
									<el-button size="small" type="primary"
										v-hasPermi="['system:report:individualReport']" link
										@click="userReport(scope.row, '0',index)">
										报告详情
									</el-button>
								</div>
								<div class="border_t spanRowView" v-hasPermi="['system:report:individualReport']"
									v-for="item of scope.row.scaleName.split(',').length - scope.row.orgTaskReportList.length">
									<el-button size="small" type="primary" link disabled>
										报告详情
									</el-button>
								</div>
							</template>
						</el-table-column>
					</el-table>
					<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
						@pagination="getList('0')" />
				</el-tab-pane>
				<el-tab-pane label="自主测评报告" name="right">
					<el-form :model="queryParams" ref="queryForm2" :inline="true" class="_form" label-width="68px">
						<el-form-item prop="dateRange">
							<el-date-picker v-model="queryParams.dateRange" type="daterange" format="YYYY/MM/DD"
								value-format="YYYY-MM-DD" range-separator="至" start-placeholder="测评时间"
								end-placeholder="测评时间" align="right">
							</el-date-picker>
						</el-form-item>
						<el-form-item prop="warnLevel">
							<el-select placeholder="请选择心理健康状态" v-model="queryParams.warnLevel">
								<el-option label="正常" value="0" />
								<el-option label="轻度" value="1" />
								<el-option label="中度" value="2" />
								<el-option label="重度" value="3" />
							</el-select>
						</el-form-item>
						<el-form-item>
							<el-button type="primary" icon="Search" @click="search('1')">搜索</el-button>
							<el-button icon="refresh" @click="reset('1', 'queryForm2')">重置</el-button>
						</el-form-item>
					</el-form>
					<el-table v-loading="loading" :data="selfList" style="width: 100%; margin-bottom: 20px" row-key="id"
						border stripe ref="TABLE">
						<el-table-column type="selection" width="55" reserve-selection />
						<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
							width="100" />
						<el-table-column prop="nickName" label="量表名称" show-overflow-tooltip>
							<template #default="scope">
								<div>{{ scope.row.pesScale.name }}</div>
							</template>
						</el-table-column>
						<el-table-column prop="visitorName" label="测评时间" show-overflow-tooltip>
							<template #default="scope">
								<div>
									{{ scope.row.createTime }}
								</div>
							</template>
						</el-table-column>
						<el-table-column prop="sex" label="测评用时" show-overflow-tooltip>
							<template #default="scope">
								<div>{{ scope.row.testTime }}秒</div>
							</template>
						</el-table-column>
						<el-table-column prop="factorName" label="预警因子">
							<template #default="scope">
								<el-tooltip class="item" effect="dark"
									:content="scope.row.factorName.toString().slice(0, -1)" placement="top-start">
									{{ scope.row.factorName.toString().slice(0, -1) }}
								</el-tooltip>
							</template>
						</el-table-column>
						<el-table-column prop="" label="预警状态" show-overflow-tooltip>
							<template #default="scope">
								<!-- 0正常 1轻度 2中度 3重度 -->
								<div v-for="(item, index) of warnLevel">
									<div v-if="scope.row.warnLevel == index">{{ item }}</div>
								</div>
							</template>
						</el-table-column>

						<el-table-column label="操作" width="150">
							<template #default="scope">
								<el-button size="small" type="primary" v-hasPermi="['system:report:individualReport']"
									link @click="userReport(scope.row, '1')">

									报告详情
								</el-button>
							</template>
						</el-table-column>
					</el-table>
					<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
						@pagination="getList('1')" />
				</el-tab-pane>
			</el-tabs>
		</div>
	</div>
</template>

<script>
	import {
		taskTesterList,
		getSelfTaskList
	} from "@/api/system/orgTesttask";
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth";
	import {
		getPersonneTypeList
	} from "@/api/system/orgVisitor";
	import {
		getData
	} from "@/api/dictionaryTable";
	export default {
		data() {
			return {
				activeName: "left",
				typeNameList: [],
				detail: "",
				labelList: "",
				nationList: "",
				taskList: [],
				selfList: [],
				total: 0,
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					warnStatus: "",
					dateRange: [],
				},
				warnLevel: ["正常", " 轻度", " 中度", " 重度"],
				loading: true,
			};
		},
		methods: {
			back() {
				this.$router.go(-1)
			},
			search(index) {
				this.getList(index);
			},
			reset(index, queryForm) {
				this.$refs[queryForm].resetFields();
				console.log(this.queryParams, "？");
				this.getList(index);
			},

			userReport(row, type, index) {
				if (type == '0') {
					let scaleId = row.orgTaskReportList[index].scaleId
					this.$router.push({
						path: "/testTask/individualReport",
						query: {
							taskId: row.taskId,
							visitorId: row.visId,
							scaleId: scaleId,
							templateId: row.orgTesttask.templateId,
							id: row.id
						},
					});
				} else {
					this.$router.push({
						path: "/testTask/individualReport",
						query: {
							visitorId: row.visId,
							scaleId: row.scaleId,
							id: row.id
						},
					});
				}

			},
			getList(e) {
				if (e == 0) {
					this.queryParams.visId = this.detail.visitorId;
					this.queryParams.tenantName = getTenantName();
					this.queryParams.status = "1";
					this.loading = true;
					taskTesterList(
						this.addDateRange(this.queryParams, this.queryParams.dateRange)
					).then((res) => {
						this.total = res.total;

						this.taskList = res.rows;
						setTimeout(() => {
							this.loading = false;
						}, 800);
					});
				} else {
					let data = {};
					data.pageNum = this.queryParams.pageNum;
					data.pageSize = this.queryParams.pageSize;
					data.visId = this.detail.visitorId;
					data.warnLevel = this.queryParams.warnLevel;
					data.tenantName=getTenantName()
					this.loading = true;
					getSelfTaskList(
						this.addDateRange(data, this.queryParams.dateRange)
					).then((res) => {
						this.total = res.total;
						this.selfList = res.rows;
						setTimeout(() => {
							this.loading = false;
						}, 800);
					});
				}
			},
			//序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
			indexMethod(index) {
				return (
					(this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
				);
			},
			changeTabs(e) {
				this.queryParams.pageNum = 1
				if (e.props.name == "left") {
					this.getList("0");
				} else {
					this.getList("1");
				}
			},
			getInfo(detail) {
				console.log(detail, "detail");
				let sex = "";
				let nation = "";
				let health = "";
				let visType = "";
				if (detail.health == "0") {
					health = "良好";
				} else if (detail.health == "1") {
					health = "健康";
				} else if (detail.health == "2") {
					health = "不良";
				}
				if (detail.sex == "0") {
					sex = "男";
				} else if (detail.sex == "1") {
					sex = "女";
				} else if (detail.sex == "2") {
					sex = "未知";
				}
				this.nationList.forEach((item) => {
					if (detail.nation == item.dictValue) {
						nation = item.dictLabel;
					}
				});
				this.typeNameList.forEach((i) => {
					if (detail.visType == i.typeValue) {
						visType = i.typeName;
					}
				});

				let arr = [{
						label: "姓名",
						value: detail.visitorName,
					},
					{
						label: "手机号",
						value: detail.phonenumber,
					},
					{
						label: "身份证号",
						value: detail.identity,
					},
					{
						label: "人员账号",
						value: detail.nickName,
					},
					{
						label: "性别",
						value: sex,
					},
					{
						label: "民族",
						value: nation,
					},
					{
						label: "出生日期",
						value: detail.birthday,
					},
					{
						label: "人员类型",
						value: visType,
					},
					{
						label: "健康状态",
						value: health,
					},
					{
						label: "所属组织",
						value: detail.strName,
					},
					{
						label: "账号状态",
						value: detail.status == "0" ? "启用" : "禁用",
					},
					{
						label: "创建时间",
						value: detail.createTime,
					},
				];
				this.labelList = arr;
			},
			
		},
		mounted() {
			this.detail = JSON.parse(this.$route.query.detail);
			this.getList("0");

			// 人员类型
			let data2 = {
				typeKey: "org_members",
				pageNum: 1,
				pageSize: 1000,
				orgId: getStorage("orgId"),
			};
			getPersonneTypeList(data2).then((res) => {
				this.typeNameList = res.rows;
				this.typeNameList =this.typeNameList.filter(item=>item.typeValue!=18)
				this.getInfo(this.detail);
			});
			//民族
			getData("org_nation").then((res) => {
				this.nationList = res.data;
				this.getInfo(this.detail);
			});
		},
	};
</script>

<style scoped>
	
	.spanRowView {
		width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 10px 0;
	}

	

	
</style>