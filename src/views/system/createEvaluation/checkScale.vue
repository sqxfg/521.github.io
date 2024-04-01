<template>
	<div class="app-container">
		<el-form class="_form" @submit.native.prevent>
			<el-form-item>
				<el-input v-model="queryParams.name" placeholder="请输入量表名称" @blur="searchVal" />
			</el-form-item>
		</el-form>
		<el-table :data="scaleList" style="width: 100%; margin-bottom: 20px" border @select="selectVal"
			@select-all="getSelectAllVal" row-key="id" :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
			stripe v-loading="loading" ref="TABLE">
			<el-table-column type="selection" width="55" reserve-selection />
			<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
				width="100" />
			<el-table-column prop="subjectNum" label="题目数量" show-overflow-tooltip />
			<el-table-column prop="name" label="量表名称" show-overflow-tooltip />
			<el-table-column prop="labelName" label="量表标签" show-overflow-tooltip />
			<el-table-column prop="instruction" label="量表介绍" show-overflow-tooltip>
				<template #default="scope">
					<div v-html="scope.row.instruction">

					</div>
				</template>
			</el-table-column>
			<el-table-column prop="status" label="显示状态" show-overflow-tooltip>
				<template #default="scope">
					<p v-show="scope.row.status=='0'">未发布</p>
					<p v-show="scope.row.status=='1'">已发布</p>
					<p v-show="scope.row.status=='2'">已撤回</p>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="250">
				<template #default="scope">
					<el-button size="small" type="primary" link @click="handleLook(scope.row)">
						查看量表
					</el-button>
				</template>


			</el-table-column>
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />
		<div class="_btns">
			<el-button type="primary" @click="cancel" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm" class="">确定</el-button>
		</div>
	</div>
</template>

<script>
	import {
		listScale
	} from "@/api/system/scale"
	export default {
		data() {
			return {
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					name: null
				},
				loading: false,
				total: 0, //列表条数
				isShow: false,
				tableCheckedVal: [],
				scaleList: []
			}
		},


		methods: {
			//单选操作
			selectVal(rows, row) {
				let selected = rows.length && rows.indexOf(row) !== -1
				if (selected == true) {
					// 如果没有row的ID就添加
					if (this.tableCheckedVal.indexOf(row.id) < 0) {
						let p = {
							id: row.id,
							name: row.name
						}
						this.tableCheckedVal.push(p)
					}
				} else {
					this.tableCheckedVal.forEach((item, index) => {
						if (item.id == row.id) {
							this.tableCheckedVal.splice(index, 1)
						}
					})
					// 如果有row的ID就删除

				}
				console.log(this.tableCheckedVal,"this.tableCheckedVal");
			},
			//全选
			getSelectAllVal(val) {
				if (val.length == 0) {
					this.tableCheckedVal = []
				} else {
					val.forEach(item => {
						let p = {
							id: item.id,
							name: item.name
						}
						this.tableCheckedVal.push(p)
					})
				}
				
			},
			submitForm() {
				let arr = []
				if (this.tableCheckedVal.length > 0) {
					if (this.tableCheckedVal.length <= 3) {
						this.tableCheckedVal.forEach(item => {
							let p = {
								id: item.id,
								name: item.name
							}
							arr.push(p)
						})
					} else {
						this.$message.error('最多可选择三个量表!');
						return false
					}


				}
				if (this.$route.query.backType == 0) {
					this.$router.push({
						path: "createEvaluation",
						query: {
							pageNum: this.queryParams.pageNum,
							tableCheckedVal: JSON.stringify(arr)
						}
					});
				} else {
					this.$router.push({
						path: "againTest",
						query: {
							tableCheckedVal: JSON.stringify(arr),
							taskId: this.$route.query.taskId
						}
					});
				}
			},
			cancel() {
				let tableCheckedVal = this.$route.query.tableCheckedVal.length == 0 ? this.$route.query.tableCheckedVal :
					JSON.stringify(JSON.parse(this.$route.query.tableCheckedVal))
				if (this.$route.query.backType == 0) {
					this.$router.push({
						path: "createEvaluation",
						query: {
							pageNum: this.queryParams.pageNum,
							tableCheckedVal: tableCheckedVal
						}
					});
				} else {
					this.$router.push({
						path: "againTest",
						query: {
							tableCheckedVal: tableCheckedVal,
							taskId: this.$route.query.taskId
						}
					});
				}
			},
			handleLook(row) {
				const tableId = row.id;
				this.$router.push({
					path: "/scale/scaleInfo",
					query: {
						pageNum: this.queryParams.pageNum,
						id: tableId,
						isCreateTask: "1",
					}
				});
			},
			searchVal() {
				this.getList()
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			getList() {
				this.loading = true;
				
				listScale(this.queryParams).then(response => {
					this.scaleList = response.rows;
					this.total = response.total;
					setTimeout(() => {
						this.loading = false
					}, 800)
					this.$nextTick(() => {
						this.scaleList.forEach((item, index) => {
							this.tableCheckedVal.forEach((p, j) => {
								if (item.id == p.id) {
									this.$refs.TABLE.toggleRowSelection(item,
										true); //这步操作是让  页面显示选中的数据
								}
							})
						})
					})
				});


			},
		},
		mounted() {

			this.getList()
			if (JSON.parse(this.$route.query.tableCheckedVal)) {
				this.tableCheckedVal = JSON.parse(this.$route.query.tableCheckedVal)
			}
		}
	}
</script>
<style scoped>
	._btns {
		margin-top: 50px;
	}

	._timeline {
		height: 500px;
		overflow-y: auto;
		padding: 10px;
	}

	:deep(.el-drawer) {
		height: 100% !important;
	}

	:deep(.el-form-item__content) {
		width: 200px;
	}

	._everyForm {
		display: flex;
		justify-content: space-between;
		width: 80%;
		flex-wrap: wrap;
		margin-left: 50px;
	}

	._bodyContent {
		padding: 30px;

	}
</style>