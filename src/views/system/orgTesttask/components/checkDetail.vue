<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="团体报告" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent" @open="open">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" 
			label-width="68px">
			<el-form-item prop="strName">
				<el-input v-model="queryParams.strName" placeholder="请输入组织名称" class="_input" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<el-col :span="1.5">
				<el-button class="_btn" plain type="primary" @click="lookReport('0')">团体报告</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="_btn" plain type="primary" @click="exportList">导出选项统计</el-button>
			</el-col>
			
			<!-- <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar> -->
		</el-row>
		<div style="display: flex;">
			<div class="_table" style="width: 100%;">
				<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="strId"
					border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
					<el-table-column type="selection" width="55" />
					<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
						width="100" />
					<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
					<el-table-column prop="contactName" label="咨询师" show-overflow-tooltip />
					<el-table-column prop="reportStatus" label="报告状态" show-overflow-tooltip />
					<el-table-column prop="phonenumber" label="预警比例" show-overflow-tooltip />
					<el-table-column prop="nickName" label="预警因子" show-overflow-tooltip />
					<el-table-column prop="testNum" label="参与人数" show-overflow-tooltip />
					<el-table-column label="操作" width="150">
						<template #default="scope">
							<div v-hasPermi="['system:report:teamReport']">
								<!--  v-if="scope.row.reportStatus=='1'" -->
								<el-button size="small" type="primary" v-if="scope.row.endNum!='0'"   link @click="lookReport('1',scope.row)">
									报告详情
								</el-button>
							</div>
							
						</template>
					</el-table-column>
				</el-table>
				<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
					@pagination="getList" />
			</div>
		</div>
	</el-drawer>
</template>

<script>
	import {
		queryTaskReportTaskList
	} from "@/api/system/orgTesttask";
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth"

	export default {
		data() {
			return {
				isShow: false,
				orgTree: "",
				activities: "",
				total: 0, //列表条数
				tableData: [],
				queryParams: {
					strName: "",
					pageNum: 1,
					pageSize: 10,
				}, //列表接口数据
				treeData: [],
				loading: ""
			}
		},
		props: ["checkDetail", "taskId"],

		methods: {
			search() {
				
				this.getList()
			},
			reset() {
				this.$refs.queryForm.resetFields()
				
				this.getList()
			},
			exportList() {
				let d = new Date();
				let str = "";
				str += d.getFullYear() + "-"; //获取当前年份
				str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
				str += d.getDate() + " ";

				let data = {
					taskId: this.tableData[0].taskId,
				}
				this.download(
					"testtask/testtask/exportTestResult", {
						...data
					}, `选项统计列表${str}.xlsx`
				).then(res => {
					console.log(res, "res");
				})
			},
			open() {
				this.getList()
			},
			lookReport(index, row) {
				if (index == 0) {
					this.$router.push({
						path: "teamReport",
						query: {
							taskId: this.tableData[0].taskId,
							taskName: this.tableData[0].taskName,
							strId:this.tableData[0].strId
						}
					})
				} else {
					this.$router.push({
						path: "teamReport",
						query: {
							taskId: row.taskId,
							taskName: row.taskName,
							scaleId: row.scaleId,
							strId:row.strId
						}
					})
				}

			},

			clickTree(e) {
				console.log(e, "点击数据");
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			beforeClose() {
				this.$parent.checkDetail = false
			},

			changeVal(val) {
				val.forEach(item => {
					item.id = item.orgId
					item.label = item.orgName
					if (item.children && item.children.length > 0) {
						this.changeVal(item.children)
					}
				})
			},
			getList() {
				this.loading = true
				this.queryParams.taskId = this.taskId
				this.queryParams.tenantName = getTenantName()
				queryTaskReportTaskList(this.queryParams).then(res => {
					this.tableData = res.rows
					this.total = res.total
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
		},
		watch: {
			checkDetail(val) {

				this.isShow = val
			}
		},
		mounted() {


		}
	}
</script>
<style scoped>
	._btn_flex {
		display: flex;
		justify-content: end;
		margin: 20px 0;
	}

	._input {
		width: 90%;
	}

	._tree {
		width: 18%;
	}

	._table {
		width: 80%;
	}

	._bodyContent {
		padding: 30px;

	}
</style>