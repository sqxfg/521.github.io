<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
			label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="请输入单位名称/账号" class="_input" />
			</el-form-item>

			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5">
				<el-button type="primary" plain @click="addClient(' ','0')">添加客户</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="warning" plain @click="exportList">数据导出</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="warning" plain @click="moveClient">客户迁移</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
				border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<el-table-column prop="orgName" label="单位名称" show-overflow-tooltip />
				<el-table-column prop="userName" label="超管账号" show-overflow-tooltip />
				<el-table-column prop="nickName" label="联系人" show-overflow-tooltip />
				<el-table-column prop="phonenumber" label="联系方式" show-overflow-tooltip />
				<el-table-column prop="createBy" label="添加人" show-overflow-tooltip />

				<el-table-column prop="status" label="启用状态" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.status==0">
							启用
						</div>
						<div v-else>
							停用
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="createTime" label="创建时间" show-overflow-tooltip />
				<el-table-column label="操作" width="300">
					<template #default="scope">

						<el-button size="small" type="primary" link @click="goDetail(scope.row)">查看
						</el-button>
						<!-- v-hasPermi="['system:organizational:edit']" -->
						<el-button size="small" type="primary" link @click="editClient(scope.row,'1')">编辑
						</el-button>
						<el-dropdown size="small">
							<el-button size="small" type="primary" class="ellipsis" link>• • •</el-button>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item v-if="scope.row.status==1"
										@click="changeStatus('启用',scope.row,'0')">启用
									</el-dropdown-item>
									<el-dropdown-item v-else
										@click="changeStatus('禁用',scope.row,'1')">禁用</el-dropdown-item>
									<!-- v-hasPermi="['system:organizational:remove']" -->
									<el-dropdown-item v-if="scope.row.status==1"
										@click="changeStatus('删除',scope.row,'2')">删除
									</el-dropdown-item>
									<el-dropdown-item
										@click="changeStatus('重置密码',scope.row,'3')">重置密码</el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>


				</el-table-column>
			</el-table>
		</div>
	</div>
</template>

<script>
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth"
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getCustomer,
	} from "@/api/system/operation_customer";
	export default {
		data() {
			return {
				showSearch: true,
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					searchValue: "",
				}, //列表接口数据
				tableData: [],
				loading: true,

			};
		},

		methods: {
			changeStatus(title, item, index) {
				// if(){

				// }
				this.$modal.confirm(`是否确认${title}选中单位？`).then(function() {
					return delScale(ids);
				}).then(() => {
					this.getList();
					this.$modal.msgSuccess(`${title}成功`);
				}).catch(() => {});
			},
			search() {

				this.getList()
			},
			reset() {
				this.$refs.queryForm.resetFields()
				this.getList()
			},

			addClient(row, type) {
				this.$router.push({
					path: "addOrganizational",
				});
			},
			editClient() {
				this.$router.push({
					path: "editOrganizational",
				});
			},
			moveClient(){
				this.$router.push({
					path: "newBuild_transfer",
				});
			},
			goDetail(row) {
				this.$router.push({
					path: "organizationalDetail",
				});
			},

			//点击导出
			exportList() {
				let d = new Date()
				let str = ""
				str += d.getFullYear() + '-'; //获取当前年份
				str += d.getMonth() + 1 + '-'; //获取当前月份(0--11)
				str += d.getDate() + " ";
				let data = {
					orgId: getStorage("orgId")
				}

				this.download("system/organizational/export", {
					...data
				}, `单位列表${str}.xlsx`).then(res => {
					console.log("成功");
				})


			},

			getList() {
				this.loading = true
				this.queryParams.ancestors = localStorage.getItem("orgId") == "100" ? '' : localStorage.getItem("orgId")

				getCustomer(this.queryParams).then(res => {
					this.tableData = res.data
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
<style>

</style>
<style scoped>
	.ellipsis {
		margin: 3px 0 0 12px;

	}

	._input {
		width: 200px;
	}

	.closeBtn {
		width: 15px;
		height: 15px;
		line-height: 15px;
		border: 1px solid #aaa;
		border-radius: 50%;
		margin-left: 8px;
		cursor: pointer;
		text-align: center;
		font-size: 12px;
	}

	.numColor {
		color: #eb6100;
	}

	.conditions {
		width: 170px;
		color: #AAAAAA;
		margin-left: 20px;
		height: 40px;
		line-height: 40px;
		display: flex;
		align-items: center;
		margin-top: 10px;
	}

	:deep(.el-drawer__header) {
		margin-bottom: 0px !important;
	}

	.btn_position {
		position: absolute;
		right: 4%;
		margin-top: 10px;
	}

	.el-form-item {
		margin-bottom: 0px !important;
		margin-top: 10px;
		align-items: center;
	}

	:deep(.el-form-item__content) {
		margin-left: 0px !important;
	}
</style>