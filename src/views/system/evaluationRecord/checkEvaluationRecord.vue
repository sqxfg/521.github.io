<template>
	<div class="app-container">

		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="请输入被评价人员账号/姓名" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8">
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" row-key="orgId" border
				:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<template #empty>
					<div class="empty-box">
						<img class="noDataImage" src="@/assets/images/noData.png" alt="">
						<p class='noData'>暂无数据~</p>
					</div>
				</template>
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="userNick" label="被评价人员账号" show-overflow-tooltip />
				<el-table-column prop="visName" label="被评价人姓名" show-overflow-tooltip />
				<el-table-column prop="sex" label="被评价人性别" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="item of sexList">
							<div v-if="scope.row.sex==item.dictValue">{{item.dictLabel}}</div>
						</div>

					</template>
				</el-table-column>
				<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
				<el-table-column prop="visType" label="人员类型" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="item of typeNameList">
							<div v-if="scope.row.visType === item.typeValue">
								{{ item.typeName }}
							</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="createTime" label="被评价时间" show-overflow-tooltip />
				<el-table-column prop="status" label="审核状态" show-overflow-tooltip>
					<!-- status; //审核状态（0待审核 1审核通过 2审核失败） -->
					<template #default="scope">
						<div v-if="scope.row.status=='0'">待审核</div>
						<div v-if="scope.row.status=='1'">审核通过</div>
						<div v-if="scope.row.status=='2'">审核失败</div>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="200">
					<template #default="scope">
						<el-button size="small" type="primary" v-if="scope.row.status=='0'" link
							@click="check(scope.row)">
							审核
						</el-button>
						<el-button size="small" type="primary" v-if="scope.row.status=='2'" link
							@click="delectRecord(scope.row.id,'1')">
							删除
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getList" />
		</div>
		<!-- 上报 -->
		<el-dialog class="custom-dialog-modal" v-model="showDialog" width="45%">
			<template #header>
				<span class="_title">评价审核</span>
			</template>
			<div>{{rows.userName}}对{{rows.visName}}评价了：</div>
			<div>{{rows.commentsText}}</div>
			<div class="_btns" style="margin-top: 50px;">
				<el-button type="primary" @click="cancel()" class=" cancel">取消</el-button>
				<el-button type="primary" @click="submitForm('0')">不予通过</el-button>
				<el-button type="primary" @click="submitForm('1')">审核通过</el-button>
			</div>
		</el-dialog>
	</div>

</template>

<script>
	import {
		getPersonneTypeList,
	} from "@/api/system/orgVisitor";
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth"
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getCommentsList,
		checkComments,
		deleteComments
	} from "@/api/system/psychologicalWork";
	export default {
		data() {

			return {
				queryParams: {
					searchValue: "",
					pageNum: 1,
					pageSize: 10,
				}, //列表接口数据
				total: 0, //列表条数
				showDialog: false,
				rows: "",
				tableData: [],
				sexList: "",
				loading: true,
				typeNameList: "",
			};
		},

		methods: {
			submitForm(e) {
				let data = {}
				if (e == '0') {
					data = {
						id: this.rows.id,
						status: "2"
					}
				} else {
					data = {
						id: this.rows.id,
						status: "1"
					}

				}
				checkComments(data).then(res => {
					this.$message({
						message: '操作成功',
						type: 'success'
					});
					this.cancel()
					this.getList()
				})
			},
			cancel(e) {
				this.showDialog = false
			},
			search() {
				if (this.queryParams.strId) {
					this.queryParams.strId = this.queryParams.strId.slice(-1).join(",")
				}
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

			check(item) {
				this.showDialog = true
				this.rows = item
				console.log(this.rows);
			},
			delectRecord(id) {
				this.$modal.confirm('是否确认删除该评价？').then(function() {
					return deleteComments(id);
				}).then(() => {
					this.$message({
						message: '删除成功',
						type: 'success'
					});
					this.getList()

				}).catch(() => {});
			},
			getList() {
				this.loading = true
				this.queryParams.orgId = getStorage("orgId")
				this.queryParams.examine = "1"
				this.queryParams.tenantName = getTenantName()
				getCommentsList(this.queryParams).then(res => {
					this.tableData = res.rows
					this.total = res.total
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
			getTree() {

				//性别
				getData("sys_user_sex").then(res => {
					this.sexList = res.data
				})
				let data = {
					typeKey: "org_members",
					pageNum: 1,
					pageSize: 100,
					orgId: localStorage.getItem("orgId")
				}
				getPersonneTypeList(data).then(res => {
					this.typeNameList = res.rows
					this.typeNameList = this.typeNameList.filter(item => item.typeValue != 18)
				})
			}
		},
		mounted() {
			this.getTree()
			this.getList()

		}
	};
</script>
<style>



</style>
<style scoped>

</style>