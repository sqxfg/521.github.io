<template>
	<div class="backView">
		<backTop backTitle="测评分析"></backTop>
		<div class="app-container backfroundNone">
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
				<el-form-item prop="inspectName">
					<el-input v-model="queryParams.inspectName" placeholder="请输入活动名称" />
				</el-form-item>
				<el-form-item prop="dateRange">
					<el-date-picker v-model="queryParams.dateRange" type="daterange" format="YYYY/MM/DD"
						value-format="YYYY-MM-DD" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"
						align="right">
					</el-date-picker>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="Search" @click="search">搜索</el-button>
					<el-button icon="refresh" @click="reset">重置</el-button>
				</el-form-item>
			</el-form>
			<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
				<el-col :span="1.5">
					<el-button class="_btn" plain type="primary" @click="goTanalysis()">测评分析</el-button>
				</el-col>
			</el-row>
			<div>
				<el-table :data="inspectList" v-loading="loading" style="width: 100%; margin-bottom: 20px"
					row-key="visitorId" border stripe ref="TABLE">
					<template #empty>
						<div class="empty-box">
							<img class="noDataImage" src="@/assets/images/noData.png" alt="">
							<p class='noData'>暂无数据~</p>
						</div>
					</template>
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
		</div>
	</div>
</template>

<script>
	import {

		getInspectList_T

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
					inspectName: "",
					createTime: "",
					dateRange: []
				},
				loading: true,
				inspectList: []
			}
		},
		methods: {
			search() {

				this.getList()
			},
			reset() {
				this.$refs.queryForm.resetFields()
				this.search()
			},
			goReportDetail(id) {
				this.$router.push({
					path: "_TReport",
					query: {
						id: id
					}
				});
			},
			goTanalysis() {
				this.$router.push({
					path: "TAnalyse",
					query: {
						taskId: this.$route.query.taskId
					}
				});
			},
			downLoad(row) {
				let d = new Date();
				let str = "";
				str += d.getFullYear() + "-"; //获取当前年份
				str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
				str += d.getDate() + " ";

				let data = {}
				data.orgId = getStorage('orgId')
				data.tenantName = getTenantName()
				data.id = row.id

				this.download(
					"testtask/dataCheck/exportInspect", {
						...data
					}, `${row.inspectName} ${str}.docx`
				).then(res => {
					console.log(res, "res");
				})
			},
			// 序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			getList() {
				this.queryParams.orgId = getStorage('orgId')
				this.queryParams.tenantName = getTenantName()
				this.queryParams.taskId = this.$route.query.taskId
				this.loading = true
				getInspectList_T(this.addDateRange(this.queryParams, this.queryParams.dateRange)).then(res => {
					this.inspectList = res.rows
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
	}
</script>

<style>
</style>