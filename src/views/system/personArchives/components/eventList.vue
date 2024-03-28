<template>
	<div class="app-container">

		<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="visitorId" border stripe
			ref="TABLE">
			<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
				width="100" />
			<el-table-column prop="nickName" label="提交人" show-overflow-tooltip width="300" />
			<el-table-column prop="nickName" label="提交时间" show-overflow-tooltip />
			<el-table-column prop="nickName" label="事件概述" show-overflow-tooltip />
			<el-table-column prop="nickName" label="处理方案" show-overflow-tooltip />
			<el-table-column prop="nickName" label="处理结果" show-overflow-tooltip />
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />
	</div>
</template>

<script>
	import {
		getTaskTesterList,
	} from "@/api/system/personArchives";
	import {
		getTenantName
	} from '@/utils/auth'
	export default {
		data() {
			return {
				tableData: [],
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					visId: "fc9dc1b74130439b827395f6185ebc21",
					tenantName: getTenantName()
				}, //列表接口数据
				total: 0,
			}
		},

		methods: {

			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			getList() {
				//任务列表
				getTaskTesterList(this.queryParams).then(res => {
					this.tableData = res.rows
					this.total = res.total
					console.log(this.tableData, "？？tableData");
				})
			}
		},
	}
</script>

<style scoped>

</style>
