<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="showDrawer" title="历史检验报告" direction="rtl" size="100%"
		@closed="beforeClose" @open="open">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="请输入活动名称" />
			</el-form-item>
			<el-form-item prop="createTime">
				<el-date-picker v-model="createTime" type="daterange" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
					range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
				</el-date-picker>
			</el-form-item>
		</el-form>
		<div>
			<el-table :data="inspectList" style="width: 100%; margin-bottom: 20px" row-key="visitorId" border stripe
				ref="TABLE">
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="80" />
				<el-table-column prop="inspectName" label="活动名称" show-overflow-tooltip />
				<el-table-column prop="createTime" label="生成时间" show-overflow-tooltip />
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="goReportDetail(scope.row.id)">
							查看报告
						</el-button>
						<el-button size="small" type="primary" link @click="downLoad(scope.row)">下载报告
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
	</el-drawer>
</template>

<script>
	import {
		getInspectList,
	} from "@/api/system/orgTesttask";
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth"
	export default {
		data() {
			return {
				showDrawer: false,
				total: 0,
				queryParams: {
					pageNum: 1,
					pageSize: 10,
				},

				inspectList: []
			}
		},
		props: ['isShow'],
		methods: {
			beforeClose() {

				this.$parent.isShow = false

			},
			open() {
				this.getList()
			},
			goReportDetail(id) {
				this.$router.push({
					path: "TReport",
					query: {
						id: id
					}
				});
			},
			downLoad() {},


			// 序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			getList() {
				let data = {}


				data.orgId = getStorage('orgId')
				data.tenantName = getTenantName()
				getInspectList(data).then(res => {
					this.inspectList = res.rows
					this.total = res.total

				})
			},
		},

		watch: {

			isShow(val) {
				this.showDrawer = val
			}
		},
	}
</script>

<style>
</style>