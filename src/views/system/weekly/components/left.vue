<template>
	<div>
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
			label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="请输入提交人/周报名称" class="_input" />
			</el-form-item>
			<el-form-item prop="workflowStatus">
				<el-select placeholder="请选择状态" v-model="queryParams.workflowStatus">
					<!-- （1=待上级确认，2待确认，3已完成） -->
					<el-option label="待上报" value="0" />
					<el-option label="已上报" value="1" />
					
				</el-select>
			</el-form-item>

			<el-form-item prop="escalationTime">
				<el-date-picker v-model="queryParams.escalationTime" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
					align="right" placeholder="请选择提交时间">
				</el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<el-col :span="1.5">
				<el-button class="_btn" plain type="primary" @click="addWeekly()"
					v-hasPermi="['system:weekly:addWeekly']">添加心理周报</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="_btn" plain type="warning" @click="exportList('')">导出心理周报</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id" border
				:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe ref="TABLE">
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="80" />
				<el-table-column prop="reportCode" label="周报名称" show-overflow-tooltip />
				<el-table-column prop="createBy" label="提交人" show-overflow-tooltip />
				<el-table-column prop="escalationTime" label="提交时间" show-overflow-tooltip />
				<el-table-column prop="followStudent" label="特别关注对象" show-overflow-tooltip>
					<template #default="scope">
						<div>{{scope.row.followStudent?scope.row.followStudent:'暂无'}}</div>
					</template>
				</el-table-column>
				<el-table-column prop="reportStatus" label="状态" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.workflowStatus==0">{{scope.row.level=='0'?'待确认':'待上报'}}</div>
						<div v-if="scope.row.workflowStatus==1">{{scope.row.level=='0'?'已确认':'已上报'}}</div>
					</template>
				</el-table-column>
				<el-table-column prop="reviewedBy" label="审核人" show-overflow-tooltip />
				<el-table-column prop="evaluation" label="本周总结" show-overflow-tooltip />

				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="goDetail(scope.row)">
							查看
						</el-button>
						<!-- 只有待确认状态下展示 -->
						<el-button size="small" type="primary" v-if="scope.row.workflowStatus=='0'" link
							@click="operateBtn(scope.row)">{{scope.row.level=='0'?'确认':'上报'}}
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getList" />
		</div>
		<checkDetail :checkDetail="checkDetail" ref="checkDetail" :detailRow="detailRow">
		</checkDetail>


	</div>
</template>

<script>
	import checkDetail from "./checkDetail"
	import {
		getSummaryReportList,
		editSummaryReport
	} from "@/api/system/psychologicalWork";
	import {
		getStorage,
		getTenantName
	} from '@/utils/auth'
	export default {
		data() {

			return {
				showSearch: true,
				loading: false,
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					searchValue: "",
					escalationTime: "",
					workflowStatus: "",
					reportType: "0"
				}, //列表接口数据
				total: 0, //列表条数
				tableData: [],
				checkDetail: false,
				detailRow: ""
			};
		},
		components: {
			checkDetail,

		},
		methods: {
			search() {

				this.getList()
			},
			reset() {
				this.$refs.queryForm.resetFields()
				this.getList()
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			addWeekly(row) {
				this.$router.push({
					path: "addWeekly",
					name: "",
				});
			},
			operateBtn(item) {
				// this.$modal.confirm('是否确认删除心理量表名为"' + row.name + '"的数据项？').then(function() {
				// 	return delScale(ids);
				// })
				let data = {}
				data.id = item.id
				data.reportType = "0"
				data.orgId = getStorage("orgId")
				data.strId = item.strId
				data.flowId = item.flowId
				data.level = item.level
				data.tenantName = getTenantName()
				editSummaryReport(data).then(res => {
					this.$message({
						message: '上报成功',
						type: 'success'
					});
					this.getList()
				})
			},
			goDetail(row) {
				this.detailRow = row
				this.checkDetail = true
			},
			//点击导出
			exportList() {
				let d = new Date()
				let str = ""
				str += d.getFullYear() + '-'; //获取当前年份
				str += d.getMonth() + 1 + '-'; //获取当前月份(0--11)
				str += d.getDate() + " ";
				let data = {
					orgId: getStorage("orgId"),
					tenantName: getTenantName(),
					reportType: "0",
					personnelType: "0"
				}
				this.download("/testtask/summaryReport/export", {
					...data
				}, `负责人周报${str}.xlsx`).then(res => {
					this.$refs.TABLE.clearSelection();
				})
			},
			getList() {
				this.loading = true
				this.queryParams.tenantName = getTenantName()
				this.queryParams.orgId = getStorage("orgId")
				this.queryParams.personnelType = "0"
				getSummaryReportList(this.queryParams).then(res => {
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