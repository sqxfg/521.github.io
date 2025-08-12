<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" 
			label-width="68px">
			<el-form-item prop="visName">
				<el-input v-model="queryParams.visName" placeholder="请输入事件人员" class="_input" />
			</el-form-item>
			<!-- <el-form-item prop="createBy">
				<el-input v-model="queryParams.createBy" placeholder="请输入提交人" class="_input" />
			</el-form-item> -->
			<el-form-item prop="dateRange" style="margin-left: 30px;">
				<el-date-picker v-model="queryParams.dateRange" type="daterange" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
					range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
				</el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" >
			<el-col :span="1.5" v-hasPermi="['system:criticalIncident:add']">
				
				<el-button class="_btn" plain type="primary" @click="add('')">添加事件</el-button>
			</el-col>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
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
				<el-table-column prop="visName" label="事件人员" show-overflow-tooltip />
				<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
				<el-table-column prop="createBy" label="提交人" show-overflow-tooltip />
				<el-table-column prop="createTime" label="提交时间" show-overflow-tooltip />
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="detail(scope.row)">
							查看
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
	</div>
</template>

<script>
	
	import {
		getCrisisevents
	} from "@/api/system/psychologicalWork";
	import {
		getTenantName,
		getStorage,
		getToken
	} from "@/utils/auth"
	export default {
		data() {

			return {
				queryParams: {
					visName:"",
					pageNum: 1,
					pageSize: 10,
					// createBy:"",
					dateRange:[]
				}, //列表接口数据
				total: 0, //列表条数
				tableData: [],
				loading: true,
			};
		},
		components: {
		},
		methods: {
			// testtask/crisisevents/export //导出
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
			add() {
				this.$router.push({
					path: "addEvent",
					query:{
					}
				});
			},
			detail(rows){
				this.$router.push({
					path: "eventDetail",
					query:{
						id:rows.id
					}
				});
				
			},
			getList() {
				this.loading = true
				this.queryParams.orgId=getStorage("orgId")
				getCrisisevents(this.addDateRange(this.queryParams, this.queryParams.dateRange)).then(res => {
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

