<template>
	<div class="app-container">

		<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="visitorId" border stripe
			ref="TABLE">
			<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
				width="100" />
			<el-table-column prop="visName" label="评价人员" show-overflow-tooltip width="300" />
			<el-table-column prop="createTime" label="评价时间" show-overflow-tooltip />
			<el-table-column prop="commentsTypeVal" label="评价维度" show-overflow-tooltip />
			<el-table-column prop="commentsText" label="评价描述" show-overflow-tooltip />
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />
	</div>
</template>

<script>
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getCommentsList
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
					visId: "",
					orgId:getStorage("orgId"),
					tenantName: getTenantName()
				}, //列表接口数据
				labelList:"",
				total: 0,
			}
		},
		props:["visId"],
		methods: {

			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			getList() {
				this.queryParams.visId=this.visId
				//任务列表
				getCommentsList(this.queryParams).then(res => {
					this.tableData = res.rows
					this.tableData.forEach(item => {
						let arr = []
						item.commentsType = item.commentsType.split(",")
						item.commentsType.forEach(Item => {
							this.labelList.forEach(p => {
								if (Item == p.dictValue) {
									arr.push(p.dictLabel)
								}
					
							})
						})
						item.commentsTypeVal = arr.join(',')
					})
					this.total = res.total
				})
			}
		},
		mounted() {
			getData("sys_dimension").then(res => {
				this.labelList = res.data
			})
		}
	}
</script>

<style scoped>

</style>
