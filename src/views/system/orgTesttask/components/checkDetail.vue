<template>
	<div class="backView">
		<backTop backTitle="团体报告"></backTop>
		<div class="app-container backfroundNone">
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
				<el-form-item prop="strName">
					<el-input v-model="queryParams.strName" placeholder="请输入组织名称" class="_input" />
				</el-form-item>
<!--        <el-form-item prop="reportStatus">-->
<!--          <el-select placeholder="请选择报告状态" v-model="queryParams.reportStatus">-->
<!--            <el-option label="未完成" value="0" />-->
<!--            <el-option label="已完成" value="1" />-->
<!--          </el-select>-->
<!--				</el-form-item>-->
				<el-form-item>
					<el-button type="primary" icon="Search" @click="search">搜索</el-button>
					<el-button icon="refresh" @click="reset">重置</el-button>
				</el-form-item>
			</el-form>
			<el-row :gutter="10" class="mb8">
				<el-col :span="1.5">
					<el-button class="_btn" plain type="primary" @click="lookReport('0')">团体报告</el-button>
<!--					<el-button class="_btn" plain type="primary" @click="exportReport()">导出报告</el-button>-->
				</el-col>
				<el-col :span="1.5">
					<!-- <el-button class="_btn" plain type="warning" @click="exportList">导出选项统计</el-button> -->
				</el-col>

				<!-- <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar> -->
			</el-row>
			<div style="display: flex;">
				<div class="_table" style="width: 100%;">
					<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px"
						row-key="strId" border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
						<template #empty>
							<div class="empty-box">
								<img class="noDataImage" src="@/assets/images/noData.png" alt="">
								<p class='noData'>暂无数据~</p>
							</div>
						</template>
						<el-table-column type="selection" width="55" />
						<el-table-column label="序号" type="index" prop="num"  show-overflow-tooltip
							width="100" />
						<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
<!--						<el-table-column prop="contactName" label="咨询师" show-overflow-tooltip />-->
<!--						<el-table-column prop="reportStatus" label="报告状态" show-overflow-tooltip>-->
<!--							<template #default="scope">-->
<!--								<div v-if="scope.row.reportStatus==0">-->
<!--									未完成-->
<!--								</div>-->
<!--								<div v-else-if="scope.row.reportStatus==1">-->
<!--									已完成-->
<!--								</div>-->
<!--							</template>-->
<!--						</el-table-column>-->
            <el-table-column prop="strStatus" label="组织状态" show-overflow-tooltip >
              <template #default="scope">
                <div v-if="scope.row.strStatus==0">
                  启用
                </div>
                <div v-else-if="scope.row.strStatus==1">
                  停用
                </div>
                <div v-else-if="scope.row.strStatus==2">
                  已毕业
                </div>
              </template>
            </el-table-column>
						<el-table-column prop="warnProportion" label="预警比例" show-overflow-tooltip>
							<template #default="scope">
								{{scope.row.warnProportion}}%
							</template>
						</el-table-column>
            <el-table-column prop="testNum" label="已完成人数/总人数" show-overflow-tooltip >
              <template #default="scope">
                {{scope.row.endNum}}/ {{scope.row.testNum}}
              </template>
            </el-table-column>
						<el-table-column label="操作" width="150">
							<template #default="scope">
								<div v-hasPermi="['system:report:teamReport']">
									<!--  v-if="scope.row.reportStatus=='1'" -->
									<el-button size="small" type="primary" v-if="scope.row.endNum!='0'" link
										@click="lookReport('1',scope.row)">
										报告详情
									</el-button>
								</div>

							</template>
						</el-table-column>
					</el-table>
					<!-- <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
						@pagination="getList" /> -->
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	import {
		queryTaskReportTaskList
	} from "@/api/system/orgTesttask";
  import {
    getStorage,
    getTenantName, setStorage
  } from "@/utils/auth"

	export default {
		data() {
			return {
				total: 0, //列表条数
				tableData: [],
				queryParams: {
					strName: "",
					// pageNum: 1,
					// pageSize: 10,
				}, //列表接口数据
				loading: "",

			}
		},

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
				).then(res => {})
			},

      lookReport(index, row) {

        if (index == 0) {
          console.log(row)
          let orgId = this.$route.query.orgId==getStorage('orgId')?'':getStorage('orgId')
          let orgName = getStorage("orgName")
          this.$router.push({
            path: "teamReport",
            query: {
              taskId: this.tableData[0].taskId,
              taskName: this.tableData[0].taskName,
              reportType:'0',
              orgId:orgId,
              strName:orgName,
            }
          })
          // if(getStorage('reportsLimitation')=='0'){
          // 	this.$router.push({
          // 		path: "teamReport",
          // 		query: {
          // 			taskId: this.tableData[0].taskId,
          // 			taskName: this.tableData[0].taskName,
          // 			strId: this.tableData[0].strId,
          // 			reportType:'0',
          // 			orgId:orgId,
          // 		}
          // 	})
          // }else if(getStorage('reportsLimitation')=='1'){
          // 	let url=this.tableData[0].reportUrl
          // 	if(url){
          // 		window.open(  `https://view.officeapps.live.com/op/view.aspx?src=${url}` )
          // 	}else{
          // 		this.
          // 		this.$message({
          // 		  message: "报告为次日生成，暂时无法查看",
          // 		  type: "warning",
          // 		});
          // 	}
          // }
        } else {
          this.$router.push({
            path: "teamReport",
            query: {
              taskId: row.taskId,
              taskName: row.taskName,
              scaleId: row.scaleId,
              strId: row.strId,
              strName:row.strName,

            }
          })
          // if(getStorage('reportsLimitation')=='0'){
          // 	this.$router.push({
          // 		path: "teamReport",
          // 		query: {
          // 			taskId: row.taskId,
          // 			taskName: row.taskName,
          // 			scaleId: row.scaleId,
          // 			strId: row.strId
          // 		}
          // 	})
          // }else if(getStorage('reportsLimitation')=='1'){
          // 	let url=row.reportUrl
          // 	if(url){
          // 		window.open(  `https://view.officeapps.live.com/op/view.aspx?src=${url}` )
          // 	}else{
          // 		this.
          // 		this.$message({
          // 		  message: "报告为次日生成，暂时无法查看",
          // 		  type: "warning",
          // 		});
          // 	}
          // }

        }

      },
      exportReport(){

      },
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			getList() {
				this.loading = true
				this.queryParams.taskId = this.$route.query.taskId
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

		mounted() {

			this.getList()
		}
	}
</script>
<style scoped>
	._table{
		height: 72vh;
		overflow-y: auto;
	}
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