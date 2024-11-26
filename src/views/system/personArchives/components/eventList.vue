<template>
	<div class="app-container">

		<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="visitorId" border stripe
			ref="TABLE">
			<template #empty>
				<div class="empty-box">
					<img class="noDataImage" src="@/assets/images/noData.png" alt="">
					<p class='noData'>暂无数据~</p>
				</div>
			</template>
			<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
				width="100" />
			<el-table-column prop="createBy" label="提交人" show-overflow-tooltip />
			<el-table-column prop="createTime" label="提交时间" show-overflow-tooltip />
			<el-table-column prop="summary" label="事件概述" show-overflow-tooltip />
			<el-table-column prop="programme" label="处理方案" show-overflow-tooltip />
			<el-table-column prop="result" label="处理结果" show-overflow-tooltip />
			
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />
	</div>
</template>

<script>
	import {
		getCrisisevents
	} from "@/api/system/psychologicalWork";
	import {
		getTenantName,
		getStorage
	} from '@/utils/auth'
	export default {
		data() {
			return {
				tableData: [],
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					tenantName: getTenantName()
				}, //列表接口数据
				total: 0,
			}
		},
props: ["visId"],
		methods: {

			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			getList() {
				this.loading = true
				this.queryParams.visId = this.visId
				this.queryParams.orgId=getStorage("orgId")
				getCrisisevents(this.addDateRange(this.queryParams, this.queryParams.dateRange)).then(res => {
					this.tableData = res.rows
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
		},
	}
</script>

<style scoped>

</style>
