<template>
	<div class="app-container">
		<el-alert title="自主测评数据为单位人员通过小程序自主发起的测评活动，后台统计出了测评报告及测评数据，仅供参考。" type="success" show-icon />
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
			label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="单位人员账号/姓名" class="_input" />
			</el-form-item>
			<el-form-item prop="createTime">
				<el-date-picker v-model="createTime" type="daterange" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
					range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
				</el-date-picker>
			</el-form-item>

			<el-form-item prop="warnLevel">
				<el-select placeholder="请选择预警状态" v-model="queryParams.warnLevel">
					<el-option :label="item" :value="index" v-for="(item,index) of warnLevel" :key="index" />
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
				border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
				<el-table-column prop="visitorName" label="人员姓名" show-overflow-tooltip />
				<el-table-column prop="visType" label="人员类型" show-overflow-tooltip>
					<template #default="scope">
						<div>
							{{scope.row.visTypeName&&scope.row.visTypeName.length>0?scope.row.visTypeName.join(','):""}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="phonenumber" label="手机号" show-overflow-tooltip />
				<el-table-column prop="areaRegion" label="量表" show-overflow-tooltip>
					<template #default="scope">
						<div>
							{{scope.row.pesScale.name}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="createTime" label="测评时间" show-overflow-tooltip />
				<el-table-column prop="sourceType" label="来源" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="(item,index) of tyleList">
							<div v-if="scope.row.sourceType==item.dictValue">{{item.dictLabel}}</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="status" label="报告预警" show-overflow-tooltip>
					<template #default="scope">
						<!-- 0正常 1轻度 2中度 3重度 -->
						<div v-for="(item,index) of warnLevel">
							<div v-if="scope.row.warnLevel==index">{{item}}</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="100">
					<template #default="scope">
						<el-button size="small" type="primary" v-hasPermi="['system:report:individualReport']"
 link @click="lookReport(scope.row)">
							查看报告
						</el-button>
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
		getPersonneTypeList,
	} from "@/api/system/orgVisitor";
	import {
		getSelfTaskList,
	} from "@/api/system/orgTesttask";
	export default {
		data() {

			return {
				showSearch: true,
				queryParams: {
					searchValue: "",
					pageNum: 1,
					pageSize: 10,
					warnLevel: "",
				}, //列表接口数据
				warnLevel: ["正常", " 轻度", " 中度", " 重度"],
				createTime: "",
				total: 0, //列表条数
				tableData: [],
				loading: true,
				dateRange: [], //日期筛选
				tyleList: [],
				typeNameList:""
			};
		},
		components: {

		},
		methods: {
			lookReport(row, index) {
				this.$router.push({
					path: "individualReport",
					query: {
						taskId: row.taskId,
						visitorId: row.visId,
						scaleId: row.scaleId,
						id: row.id
					}
				})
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
			goDetail() {
				console.log("查看报告");
			},
			getList() {
				this.loading = true
				let data = {
					typeKey: "org_members",
					pageNum: 1,
					pageSize: 100,
					orgId: localStorage.getItem("orgId")
				}
				getPersonneTypeList(data).then(res => {
					this.typeNameList = res.rows
					this.queryParams.orgId = localStorage.getItem("orgId")
					getSelfTaskList(this.addDateRange(this.queryParams, this.dateRange)).then(res => {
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
						console.log(this.tableData,"this.tableData");
						this.total = res.total
						setTimeout(() => {
							this.loading = false
						}, 800)
					})
				})
				
			},
		},
		mounted() {
			getData("self_submit_type").then(res => {
				this.tyleList = res.data
			})
			
			getData("org_nature").then(res => {
				this.natureList = res.data;
			})
			
			this.getList()
		}
	};
</script>
<style>



</style>
<style scoped>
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