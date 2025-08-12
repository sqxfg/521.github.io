<template>
	<div class="app-container">
		<el-table :data="tableData"  @selection-change="handleSelectionChange" style="width: 100%; margin-bottom: 20px" row-key="id" border stripe ref="TABLE">
			<template #empty>
				<div class="empty-box">
					<img class="noDataImage" src="@/assets/images/noData.png" alt="">
					<p class='noData'>暂无数据~</p>
				</div>
			</template>
			<el-table-column type="selection"  :selectable="isRowSelectable" width="55" reserve-selection />
			<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
				width="100" />
			<el-table-column prop="taskName" label="测评名称" show-overflow-tooltip>
				<template #default="scope">
					<div >
						{{scope.row.orgTesttask?scope.row.orgTesttask.taskName:'个体测评'}}
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="visitorName" label="测评时间" show-overflow-tooltip width="300">
				<template #default="scope">
					<div v-if="scope.row.orgTesttask">
						{{scope.row.orgTesttask.dateStart}}-{{scope.row.orgTesttask.dateEnd}}
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="strId" label="预警处理状况" show-overflow-tooltip>
				<template #default="scope">
					<div v-if="scope.row.interveneStatus==0">
						未处理
					</div>
					<div v-else-if="scope.row.interveneStatus==1">
						干预中
					</div>
					<div v-else-if="scope.row.interveneStatus==2">
						已解除
					</div>
					<div v-else>
						未测评
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="interveneNum" label="干预次数" show-overflow-tooltip />
			<el-table-column prop="scaleName" label="量表" show-overflow-tooltip>
				<template #default="scope" >
					<div >
						<div class=" spanRowView" v-for="item of scope.row.scaleName">
							{{item}}
						</div>
					</div>
					
				</template>
			</el-table-column>

			<el-table-column prop="warnLevel" label="预警状态" show-overflow-tooltip>
				<template #default="scope">
					<div v-if="scope.row.orgTaskReportList">
						<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
							<div v-if="item.warnLevel==0">
								正常
							</div>
							<div v-else-if="item.warnLevel==1">
								轻度
							</div>
							<div v-else-if="item.warnLevel==2">
								中度
							</div>
							<div v-else-if="item.warnLevel==3">
								重度
							</div>
						</div>
						<div class=" spanRowView"
							v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
							暂无
						</div>
					</div>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="150">
				<template #default="scope">

					<div class=" spanRowView" v-for="(item,index) of scope.row.orgTaskReportList">
						<el-button size="small" type="primary" v-hasPermi="['system:report:individualReport']" link @click="lookReport(scope.row,index)">
							报告详情
						</el-button>
					</div>
					<div class=" spanRowView"
						v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length">
						<el-button size="small" type="primary" v-hasPermi="['system:report:individualReport']" link disabled>
							报告详情
						</el-button>
					</div>
				</template>
			</el-table-column>
		</el-table>
		<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
			@pagination="getList" />
	</div>
</template>

<script>
	import {
		getTaskTesterList,
	} from "@/api/system/personArchives";
	import {
		getTenantName,
		getStorage
	} from '@/utils/auth'
	export default {
		data() {
			return {
				multipleSelection:[],
				tableData: [],
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					visId: "",
					orgId: getStorage("orgId"),
					tenantName: getTenantName()
				}, //列表接口数据
				total: 0,
			}
		},
		props: ["visId"],
		methods: {
			isRowSelectable(row) {
      if(row.orgTaskReportList.length) {
        return true; // 
      }else{
        return false; // 
      }
    },
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			lookReport(row,index) {
				if (getStorage('reportsLimitation') == '0') {
					let scaleId=row.orgTaskReportList[index].scaleId
					this.$router.push({
						path: "/testTask/individualReport",
						query: {
							taskId: row.taskId,
							visitorId: row.visId,
							scaleId:scaleId,
							templateId:row.orgTesttask.templateId
						}
					})
				} else if (getStorage('reportsLimitation') == '1') {
						let url=row.orgTaskReportList[index].reportUrl
					if (url) {
						window.open(`https://view.officeapps.live.com/op/view.aspx?src=${url}`)
					} else {
						this.
						this.$message({
							message: "报告为次日生成，暂时无法查看",
							type: "warning",
						});
					}
				}
				
			
				// 查看报告
			},
			handleSelectionChange(val) {
        this.multipleSelection = val.map(item => item.taskId);
	
      },
			getList() {
				this.queryParams.visId = this.visId
				//任务列表
				getTaskTesterList(this.queryParams).then(res => {
					this.tableData = res.rows
					this.tableData.forEach(item => {
						item.scaleName = item.scaleName.split(",")
					})
					this.total = res.total
				})
			}
		},
	}
</script>

<style scoped>
	.app-container {
		height: 100%;
	}

	.spanRowView {
		width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 10px 0;
	}

	/*. {
		border-bottom: 1px solid #ebeef5;
	}*/
</style>