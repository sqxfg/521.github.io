<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="showDrawer" title="请选择测评活动" direction="rtl" size="100%"
		@closed="beforeClose" @open="beforeOpen">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="请输入量表名称/测评活动" />
			</el-form-item>
		</el-form>
		<div>
			<el-table :data="tableData" :row-class-name="rowClassName" style="width: 100%; margin-bottom: 20px" border
				stripe ref="TABLE" @select="selectVal" @select-all="getSelectAllVal" row-key="taskId">
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="80" />
				<el-table-column prop="taskName" label="测评活动" show-overflow-tooltip />
				<el-table-column prop="visType" label="人员类型" show-overflow-tooltip />
				<el-table-column prop="taskRange" label="人员范围" show-overflow-tooltip />
				<el-table-column prop="contactName" label="负责人" show-overflow-tooltip />
				<el-table-column prop="scaleName" label="量表" show-overflow-tooltip />
				<el-table-column prop="createBy" label="测评活动起止时间" show-overflow-tooltip width="200">
					<template #default="scope">
						<div>
							{{scope.row.dateStart}}~{{scope.row.dateEnd}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="taskStatus" label="活动状态" show-overflow-tooltip>
					<template #default="scope">
						<!-- 1进行中 2已完成 3已停用（停用必传） -->
						<div v-if="scope.row.taskStatus==0">
							未开始
						</div>
						<div v-else-if="scope.row.taskStatus==1">
							进行中
						</div>
						<div v-else-if="scope.row.taskStatus==2">
							已完成
						</div>
						<div v-else-if="scope.row.taskStatus==3">
							已停用
						</div>
						<div v-else>已结束</div>
					</template>
				</el-table-column>
				<el-table-column prop="status" label="报告状态" show-overflow-tooltip>
					<template #default="scope">
						{{scope.row.endNum}}/{{scope.row.testNum}}
					</template>
				</el-table-column>

			</el-table>
			<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
			<div class="_btns">
				<el-button type="primary" @click="cancel()" class=" cancel">取消</el-button>
				<el-button type="primary" @click="submitForm('queryForm')" class="">确定</el-button>
			</div>
		</div>
	</el-drawer>
</template>

<script>
	import {
		getTaskInspectList,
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
					searchValue: "",
					taskType: "1",
				},
				tableCheckedVal: [],
				tableData: []
			}
		},
		props: ['isShow', 'tableCheckedValue'],
		methods: {
			beforeClose() {
				this.$parent.isShow = false
			},
			submitForm() {
				if (this.tableCheckedVal.length > 0) {

					let scaleName = this.tableCheckedVal[0].scaleName
					let taskName = []
					this.tableCheckedVal.forEach(item => {
						taskName.push(item.taskName)
					})
					let isNo = this.tableCheckedVal.every((item, index, arr) => item.scaleId === arr[0].scaleId);
					if (!isNo) {
						this.$message.error('请选择相同量表的测评活动');
						return false
					}
					this.$parent.scaleName = scaleName
					this.$parent.taskName = taskName.join(',')
					this.$parent.tableCheckedVal = this.tableCheckedVal
					this.$parent.isShow = false
				} else {
					this.$message.error('请选择测评活动');
				}
			},
			rowClassName(row) {
				// 根据 disabled 属性动态设置行的类名
				return row.disabled ? 'disabled-row' : '';
			},
			//单选操作
			selectVal(rows, row) {
				let selected = rows.length && rows.indexOf(row) !== -1

				if (selected == true) {
					// 如果没有row的ID就添加
					if (this.tableCheckedVal.indexOf(row.taskId) < 0) {
						let data = {
							taskId: row.taskId,
							scaleId: row.scaleId,
							scaleName: row.scaleName,
							taskName: row.taskName,
						}
						this.tableCheckedVal.push(data)
					}
				} else {
					this.tableCheckedVal.forEach((item, index) => {
						if (item.taskId == row.taskId) {
							this.tableCheckedVal.splice(index, 1)
						}
					})
					// 如果有row的ID就删除

				}
			},
			//全选
			getSelectAllVal(val) {

				if (val.length == 0) {
					this.tableCheckedVal = []
				} else {
					val.forEach(item => {
						let data = {
							taskId: item.taskId,
							scaleId: item.scaleId,
							scaleName: item.scaleName,
							taskName: item.taskName,
						}
						this.tableCheckedVal.push(data)
					})
				}

			},

			// 序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			beforeOpen() {
				this.getList()
			},
			getList() {
				this.queryParams.orgId = getStorage("orgId")
				this.queryParams.tenantName = getTenantName()
				getTaskInspectList(this.queryParams).then(res => {
					this.tableData = res.rows

					this.total = res.total
					this.$nextTick(res => {
						this.tableData.forEach((item, index) => {
							this.tableCheckedValue.forEach((p, j) => {
								if (item.taskId == p.taskId) {
									this.$refs.TABLE.toggleRowSelection(item,
										true); //这步操作是让  页面显示选中的数据
								}
							})
						})
					})
				})


			},
			cancel() {
				this.$parent.isShow = false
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
	.disabled-row {
		color: #ccc;
		/* 设置禁用行的颜色 */
		pointer-events: none;
		/* 禁用鼠标事件 */
	}
</style>
<style scoped>
	._btns {
		margin-top: 100px;
	}
</style>