<template>
	<div class="app-container">
		<el-form label-width="120px" class="_form" @submit.native.prevent>
			<el-form-item>
				<el-input v-model="data.roleName" placeholder="请输入角色名称" class="_select" @blur="searchVal" />
			</el-form-item>
			<div class="btn_position">
				<el-button class="_btn" type="primary" @click="addOrg('')" size="large">新增角色</el-button>
			</div>
		</el-form>
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="roleId"
				ref="tableData" border stripe > 
			
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="roleName" label="角色名称" show-overflow-tooltip />
				<el-table-column prop="relationshipNumber" label="关联账号" show-overflow-tooltip>
					<template #default="scope">
						<div @click="showNum(scope.row.userList)" class="_showNum">
							{{scope.row.userList.length=="0"?"":scope.row.userList.length}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="menuNames" label="分配权限" show-overflow-tooltip />

				<el-table-column prop="remark" label="备注" show-overflow-tooltip />
				<el-table-column label="操作" width="200">
					<template #default="scope">
						<!-- <el-button size="small" type="primary" :text="true" @click="goDetail(scope.row)">查看</el-button> -->
						<el-button size="small" type="primary" :text="true" @click="addOrg(scope.row,'1')">编辑
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="delect(scope.row)">删除
						</el-button>
					</template>
				</el-table-column>
			</el-table>
		</div>
		<el-pagination class="_pagination" @size-change="handleSizeChange" @current-change="handleCurrentChange"
			:current-page="data.pageNum" :page-sizes="[10, 100, 200, 300]" background :page-size="data.pageSize"
			layout="total, sizes, prev, pager, next, jumper" :total="total">
		</el-pagination>
		<addUser :rightDrawer="rightDrawer" :treeList="treeList" :row="row" :type="type" ref="addUser"></addUser>
		<!-- 关联账号弹出框 -->
		<el-dialog title="关联账号" v-model="showDialogNum" width="30%">
			<el-table :data="userList" style="width: 100%; margin-bottom: 20px" row-key="id" border stripe height="300px">
				<el-table-column prop="nickName" label="姓名" show-overflow-tooltip width="150" />
				<el-table-column prop="userName" label="用户名" show-overflow-tooltip width="150" />
				<el-table-column prop="phonenumber" label="手机号" show-overflow-tooltip />
			</el-table>
			<span>共计关联了{{userList.length}}个账号</span>
			<template #footer>
				<span class="">
					<el-button type="primary" @click="understand" size="large">
						知道了
					</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>

<script>
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import Dialog from "./components/Dialog"
	import addUser from "./components/add"
	import {
		getOrgRole,
		getTrees
	} from "@/api/system/orgRole";
	export default {
		data() {
			return {
				userList: [

				],
				showDialogNum: false,
				dialogVisible: false,
				tableData: [],
				data: {
					pageNum: 1,
					pageSize: 10,
					searchValue: "",
					createTime: "",
					roleName: ""
				}, //列表接口数据
				dialogData: {}, //对话框内容
				total: "", //列表条数
				loading: false,
				rightDrawer: false,
				treeList: "",
				row: "",
				type: "",
				
			};
		},
		components: {
			UniversalTitle,
			Dialog,
			addUser
		},
		methods: {
		
			//关联账号弹出框
			understand() {
				this.showDialogNum = false
			},
			showNum(userList) {
				this.userList = userList
				this.showDialogNum = true
			},
			// 表格序号
			indexMethod(index) {
				return (this.data.pageNum - 1) * this.data.pageSize + index + 1;
			},
			//分页页码发生变化
			handleCurrentChange(val) {
				this.data.pageNum = val
				this.getList()
			},
			handleSizeChange(val) {
				this.data.pageSize = val
				this.getList()
			},
			searchVal() {
				this.getList()
			},
			//列表操作栏
			delect(val) {
				this.dialogVisible = true
				if (true) {
					this.dialogData = {
						dialogTitle: "数据删除",
						dialogContent: `你确定要删除${val.roleName}这个角色吗？ `,
						btnContent: "删除",
						isDelect: true,
						roleId: val.roleId
					}
					return false
				}
				this.dialogData = {
					dialogTitle: "数据删除",
					dialogContent: "当前角色已被%账号%引用，暂时无法删除此角色。",
					btnContent: "知道了",
					hiddenCancel: true,
					isDelect: true,
					roleId: val.roleId
				}
			},

			addOrg(row, type) {
				
				this.rightDrawer = true
				this.type = type
				this.row = row
			},

			goDetail() {
				console.log("查看");
			},

			getList() {
				this.loading = true
				getOrgRole(this.addDateRange(this.data, this.dateRange)).then(res => {
					this.tableData = res.rows
					this.total = res.total
					setTimeout(() => {
						this.loading = false
					}, 800)
					

				})
			},
			getTree() {
				getTrees().then(res => {
					this.treeList = res.data
				})
			},
		},
		mounted() {
			this.getTree()
			this.getList()

		}
	};
</script>

<style scoped>
	/* ------------------------- */
	._showNum {
		color: #00BFBF;
		cursor: pointer;
	}

	:deep(.is-text) {
		width: 40px !important;
	}

	:deep(.el-dialog:not(.is-fullscreen)) {
		margin-top: 30vh !important;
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
	}

	:deep(.el-overlay) {
		position: absolute !important;
	}

	:deep(.asterisk-left) {
		margin-top: 10px !important;
	}

	:deep(.el-drawer__body) {
		padding: 10px 20px;
	}






	:deep(.el-drawer__header) {
		margin-bottom: 0px !important;
	}

	._icon {
		width: 60px;
		height: 40px;
		margin-left: 20px;
		z-index: 2031;
		text-align: center;
		line-height: 40px;
		border: 1px solid #000;
		cursor: pointer;
		margin-top: 10px;
	}

	._select {
		height: 40px;
	}

	.btn_position {
		position: absolute;
		right: 4%;
		margin-top: 10px;
	}

	.el-form-item {
		margin-bottom: 0px !important;
		margin-top: 20px;
		align-items: center;
	}

	:deep(.el-select .el-input) {
		height: 40px;
	}

	:deep(.el-form-item__content) {
		margin-left: 0px !important;
	}



	:deep(.el-popper.is-light) {
		background-color: rgba(242, 242, 242, 1) !important;
	}

	:deep(.el-popover.el-popper) {
		min-width: 80px !important;
	}

	._more {
		color: #00BFBF;
	}

	._pointer {
		cursor: pointer;
	}
</style>
