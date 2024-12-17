<template>
	<div>
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" 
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
		<el-row :gutter="10" class="mb8" >
			
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id"
				border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<template #empty>
					<div class="empty-box">
						<img class="noDataImage" src="@/assets/images/noData.png" alt="">
						<p class='noData'>暂无数据~</p>
					</div>
				</template>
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
						<el-button size="small" type="primary" link @click="goReportDetail(scope.row)">
							报告明细
						</el-button>
						<el-button size="small" type="primary" link @click="goDetail(scope.row)">团体报告
						</el-button>
						<!-- 当前为上级创建测评时展示 -->
						<text v-if="scope.row.orgId!=queryParams.orgId">
							<el-button size="small" type="primary" link @click="testDetail(scope.row)">测评信息
							</el-button>
						</text>
						<el-dropdown size="small" v-else>
							<el-button size="small" type="primary" class="ellipsis" link>• • •</el-button>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item @click="testDetail(scope.row)">测评信息
									</el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>


				</el-table-column>
			</el-table>
			<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
	</div>
</template>

<script>
	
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
				queryParams: {
					taskName: "",
					pageNum: 1,
					pageSize: 10,
					taskStatus: "",
					status: "",
					visType: "",
					orgId : getStorage("orgId")
				}, //列表接口数据
				createTime: "",
				total: 0, //列表条数
				tableData: [],
				loading: true,
				detailRow: "",
				dateRange: [], //日期筛选
				typeNameList: ""
			};
		},
		
		methods: {

			testDetail(row) {
				this.$router.push({
					path: "EvaluationInformation",
					query: {
						detailRow: JSON.stringify(row),
					},
				});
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


			
			
			
			
			goReportDetail(row) {
				this.$router.push({
					path: "reportDetail",
					query: {
						taskId: row.taskId
					}
				});
			},
			goDetail(row) {
				// 18代表游客测评
				if (row.visType == '18') {
					this.$router.push({
						path: "teamReport",
						query: {
							taskId: row.taskId,
						}
					});
				} else {
					this.$router.push({
						path: "testtaskCheckDetail",
						query: {
							taskId: row.taskId,
						}
					});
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
			let array = [{key: 'apple', value: 1}, {key: 'banana', value: 2}, {key: 'orange', value: 3}];
			let obj = array.reduce((acc, {key, value}) => {
				console.log(acc, key,value)
			  acc[key] = value; // 或者使用其他适当的值
			  return acc;
			}, {});
			this.getList()
			let data = {
				typeKey: "org_members",
				pageNum: 1,
				pageSize: 100,
				orgId: localStorage.getItem("orgId")
			}
			getPersonneTypeList(data).then(res => {
				this.typeNameList = res.rows
				this.typeNameList =this.typeNameList.filter(item=>item.typeValue!=18)
				setTimeout(() => {
					this.loading = false
				}, 800)
			})

		}
	};
</script>
<style>



</style>
