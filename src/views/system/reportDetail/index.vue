<template>
	<div style="display: flex;" class="app-container">
		<div class="_tree">
			<el-input v-model="strName" placeholder="请输入组织名称" class="_input" @input="searchVal" />
			<el-tree :data="treeData" class="el_tree" @node-click="clickTree"></el-tree>
		</div>
		<div class="_table">
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
				label-width="68px">
				<el-form-item prop="searchValue">
					<el-input v-model="queryParams.searchValue" placeholder="请输入账号/姓名" />
				</el-form-item>
				<el-form-item prop="scaleName">
					<el-input v-model="queryParams.scaleName" placeholder="请输入量表名称" />
				</el-form-item>
				<el-form-item prop="sex">
					<el-select placeholder="请选择性别" v-model="queryParams.sex" style="width: 130px;">
						<el-option v-for="item in sexList" :label="item.dictLabel" :value="item.dictValue" />
					</el-select>
				</el-form-item>
				<el-form-item prop="status">
					<el-select placeholder="请选择报告状态" v-model="queryParams.status">
						<el-option label="未完成" value="0" />
						<el-option label="已完成" value="1" />
					</el-select>
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="Search" @click="search">搜索</el-button>
					<el-button icon="refresh" @click="reset">重置</el-button>
				</el-form-item>
			</el-form>
			<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
				<el-col :span="1.5">
					<el-button class="" type="primary" plain @click="back()">返回</el-button>
				</el-col>
				<el-col :span="1.5">
					<el-button type="primary" plain @click="goRepairTest('')">补测</el-button>
				</el-col>
				<el-col :span="1.5">
					<el-button type="warning" plain @click="AgainReferral('1',true)">批量转介</el-button>
				</el-col>
				<el-col :span="1.5">
					<el-dropdown size="small">
						<el-button type="warning" plain>
							更多操作<el-icon class="el-icon--right">
								<arrow-down />
							</el-icon>
						</el-button>
						<template #dropdown>
							<el-dropdown-menu>
								<el-dropdown-item>导出报告</el-dropdown-item>
								<el-dropdown-item>导出列表</el-dropdown-item>
								<el-dropdown-item>导出原始数据</el-dropdown-item>
								<el-dropdown-item>导出选项统计</el-dropdown-item>
							</el-dropdown-menu>
						</template>
					</el-dropdown>
				</el-col>
				<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
			</el-row>
			<el-table :data="taskTesterListData" v-loading="loading" style="width: 100%; margin-bottom: 20px"
				row-key="orgId" border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
				@select="selectVal" @select-all="getSelectAllVal">
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
				<el-table-column prop="visName" label="姓名" show-overflow-tooltip />
				<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
				<el-table-column prop="sex" label="性别" align="center">
					<template #default="scope">
						<div v-for="item of sexList">
							<div v-if="scope.row.sex==item.dictValue">{{item.dictLabel}}</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="referStatus" label="转介状态" show-overflow-tooltip>
					<!-- 转介状态（0未转介 1已转介） -->
					<template #default="scope">
						<div v-if="scope.row.referStatus==0">
							未转介
						</div>
						<div v-else>
							已转介
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="status" label="报告状态" show-overflow-tooltip>
					<!-- 报告状态(0.未完成,1.已完成) -->
					<template #default="scope">
						<div v-if="scope.row.status==0">
							未完成
						</div>
						<div v-else>
							已完成
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="scaleName" label="量表名称" show-overflow-tooltip />
				<!-- <el-table-column prop="phonenumber" label="测评真伪" show-overflow-tooltip /> -->
				<el-table-column prop="updateTime" label="测评完成时间" show-overflow-tooltip />
				<el-table-column prop="testTime" label="测评用时" show-overflow-tooltip />
				<el-table-column prop="warnStatus" label="心理健康状态" show-overflow-tooltip>
					<!-- 报告状态(0.正常,.轻中重) -->
					<template #default="scope">
						<div v-if="scope.row.warnStatus==0">
							正常
						</div>
						<div v-else-if="scope.row.warnStatus==1">
							轻度
						</div>
						<div v-else-if="scope.row.warnStatus==2">
							中度
						</div>
						<div v-else>
							重度
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="warnFactor" label="预警因子" show-overflow-tooltip />
				<el-table-column label="操作" width="120">
					<template #default="scope">
						<el-button size="small" type="primary" :text="true" @click="addUser(scope.row.orgId,'2')">
							报告详情
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
		<repairTest :showRepairTest="showRepairTest"></repairTest>
		<AgainReferral :rightDrawer="rightDrawer" :type="type" :isBatch="isBatch" :tableCheckedVal="tableCheckedVal">
		</AgainReferral>
	</div>
</template>

<script>
	import repairTest from "./components/repairTest"
	import AgainReferral from "../orgWarning/components/Again_Referral"
	import {
		getStorage
	} from "@/utils/auth"
	import {
		taskTesterList,
	} from "@/api/system/orgTesttask";
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getStructure,
	} from "@/api/system/structure";
	export default {
		data() {
			return {
				showSearch: true,
				isShow: false,
				total: 0, //列表条数
				tableData: [],
				queryParams: {
					visName: "",
					pageNum: 1,
					pageSize: 10,
					visName: "",
					scaleName: "",
					sex: "",
					status: "",
					strName: "",
					searchValue: ""
				}, //列表接口数据
				strName: "",
				treeData: [],
				loading: false,
				tableCheckedVal: [],
				rightDrawer: false,
				showRepairTest: false,
				type: "",
				isBatch: "",
				taskTesterListData: [],
				sexList: [],
			}
		},
		components: {
			repairTest,
			AgainReferral
		},
		methods: {
			clickTree(e) {
				this.queryParams.strName = e.strName
				console.log(e, "点击数据");
				this.getList()
			},
			goRepairTest() {
				this.showRepairTest = true
			},
			searchVal() {
				this.getTreeList()
			},
			//单选操作
			selectVal(rows, row) {
				let selected = rows.length && rows.indexOf(row) !== -1
				if (selected == true) {
					// 如果没有row的ID就添加
					if (this.tableCheckedVal.indexOf(row.id) < 0) {
						let p = {
							id: row.id,
							name: row.visName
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
			},
			//全选
			getSelectAllVal(val) {
				val.forEach(item => {
					let p = {
						id: row.id,
						name: row.visName
					}
					this.tableCheckedVal.push(p)
				})
			},
			AgainReferral(type, isBatch) {
				if (isBatch) {
					if (this.tableCheckedVal.length < 1) {
						this.$message.error('请先选中人员,在进行批量操作');
					} else {
						this.type = type
						this.rightDrawer = true
						this.isBatch = isBatch

					}
				}
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			beforeClose() {
				this.$parent.reportDetail = false
			},
			changeVal(val) {
				val.forEach(item => {
					item.id = item.strId
					item.label = item.strName
					if (item.children && item.children.length > 0) {
						this.changeVal(item.children)
					}
				})
			},
			getTreeList() {
				this.queryParams.strName = this.strName
				getStructure(this.queryParams).then(res => {
					this.treeData = res.data

					this.changeVal(this.treeData)

				})
			},
			back() {
				this.$router.go(-1)
			},
			reset() {
				this.$refs.queryForm.resetFields()
				this.getList()
			},
			search() {
				this.getList()
			},
			getList() {
				this.loading = true
				this.queryParams.taskId = this.$route.query.taskId
				taskTesterList(this.queryParams).then(res => {
					this.taskTesterListData = res.rows
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			}
		},
		mounted() {
			this.getTreeList()
			this.getList()
			//性别
			getData("sys_user_sex").then(res => {
				this.sexList = res.data
			})

		}
	}
</script>
<style scoped>
	.el_tree {
		width: 90%;
		margin-top: 20px;
	}

	._pagination {
		margin-left: 800px !important;
	}

	._form {
		padding: 20px 0;
	}

	._btn_flex {
		display: flex;
		justify-content: end;
		margin: 20px 0;
	}

	._input {
		width: 90%;
	}

	._Input {
		width: 200px;
	}

	._tree {
		width: 12%;
	}

	._table {
		width: 98%;
		height: 85vh;
	}

	._bodyContent {
		padding: 30px;

	}
</style>
