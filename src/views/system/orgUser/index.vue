<template>
	<div class="app-container">
		<el-form label-width="120px" class="_form" @submit.native.prevent>
			<el-form-item>
				<el-input v-model="data.searchValue" placeholder="请输入姓名/用户名/手机号" class="_input" @blur="searchVal" />
			</el-form-item>

			<!-- icon -->
			<div class="_icon" @click="open">icon</div>
			<div class="conditions" v-if="isShowCondition">已选择<span class="numColor">{{conditionNum}}</span> 个筛选条件<span
					@click="closeBtn" class="closeBtn">x</span></div>
			<div class="btn_position">
				<el-button class="_btn" type="primary" @click="addUser('')" size="large">添加用户</el-button>
			</div>
		</el-form>
		<!-- 点击导出 -->
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>

		<SearchDrawer @getCondition="getCondition($event)" :drawer="drawer" :type="'isUser'" ref="SearchDrawer">
		</SearchDrawer>
		<el-table :data="tableData" v-loading="loading" style=" margin-bottom: 20px" border stripe>
			<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip width="100" />
			<el-table-column prop="nickName" label="姓名" show-overflow-tooltip />
			<el-table-column prop="userName" label="用户名" show-overflow-tooltip />
			<el-table-column prop="phonenumber" label="手机号" show-overflow-tooltip />
			<el-table-column prop="roleName" label="角色名称" show-overflow-tooltip>
				<template #default="scope">
					<div v-for="item of scope.row.roles">
						<div v-if="item.roleName">
							{{item.roleName}}
						</div>
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="dataPower" label="数据权限" show-overflow-tooltip />
			<el-table-column prop="status" label="账号状态" show-overflow-tooltip>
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
			<el-table-column prop="remark" label="备注" show-overflow-tooltip />
			<el-table-column label="操作" width="300">
				<template #default="scope">
					<el-button size="small" type="primary" :text="true" @click="addUser(scope.row,'1')">编辑
					</el-button>
					<el-button size="small" type="primary" v-if="scope.row.status==1" :text="true"
						@click="NoUse(scope.row)">启用</el-button>
					<el-button size="small" type="primary" v-else :text="true" @click="NoUse(scope.row)">禁用
					</el-button>
					<el-button size="small" type="primary" v-if="scope.row.status==1" :text="true"
						@click="delect(scope.row)">删除
					</el-button>
					<el-button size="small" type="primary"  :text="true"
						@click="changePassWord(scope.row)">重置密码
					</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination class="_pagination" @size-change="handleSizeChange" @current-change="handleCurrentChange"
			:current-page="data.pageNum" :page-sizes="[10, 100, 200, 300]" background :page-size="data.pageSize"
			layout="total, sizes, prev, pager, next, jumper" :total="total">
		</el-pagination>
		<addUser :rightDrawer="rightDrawer" :rowsList="rowsList" :row="row" :type="type" ref="addUser"></addUser>

	</div>
</template>

<script>
	import SearchDrawer from "@/components/OrganizationalAuthority/SearchDrawer"
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import addUser from "./components/add"
	import Dialog from "./components/Dialog"
	import {
		getListUser,
	} from "@/api/system/orgUser";
	export default {
		data() {

			return {
				isShowMore: false,
				educatioNName: "",
				dialogVisible: false,
				drawer: false, //筛选是否弹出
				inputVal: "",
				tableData: [],
				rightDrawer: false,
				isShowCondition: "",
				conditionNum: "",
				dialogData: {}, //对话框内容
				type: "",
				data: {
					pageNum: 1,
					pageSize: 10,
					searchValue: "",
					createTime: "",

					roleName: ""
				}, //列表接口数据
				rowsList: "", //角色列表
				row: "", //编辑回显对象
				loading: true,
				total: "", //列表条数
				dateRange: [],//日期筛选
				
					
			};
		},
		components: {
			SearchDrawer,
			UniversalTitle,
			addUser,
			Dialog
		},

		methods: {
			//序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
			indexMethod(index){
			    return (this.data.pageNum-1)*this.data.pageSize +index+1;
			},
			searchVal() {
				this.getList()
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
			//列表操作栏
			delect(val) {
				this.dialogVisible = true
				if (true) {
					this.dialogData = {
						dialogTitle: "数据删除",
						dialogContent: `你确定要删除${val.userName}的账号吗？`,
						btnContent: "删除",
						isDelect: true,
						userId: val.userId
					}
					return false
				}
				this.dialogData = {
					dialogTitle: "数据删除",
					dialogContent: "当前用户已关联对应的角色暂时无法删除 ",
					btnContent: "知道了",
					hiddenCancel: true,
					isDelect: true,
				}
			},
			changePassWord(val) {
				this.dialogVisible = true
				this.dialogData = {
					dialogTitle: "重置密码",
					dialogContent: `你确定要重置${val.userName}的账密码吗？重置后密码将修改为123456 `,
					btnContent: "重置密码",
					isChange: true,
					userId: val.userId
				}
			},
			addUser(row, type) {
				this.rightDrawer = true
				this.type = type
				this.row = row
			},

			NoUse(val) {
				this.dialogVisible = true
				if (val.status == 0) {
					this.dialogData = {
						dialogTitle: "禁用账号",
						dialogContent: `你确定要禁用${val.userName}的账号吗？`,
						btnContent: "禁用",
						isNo: true,
						userId: val.userId,
						status: 1,
					}
					return false
				}
				this.dialogData = {
					dialogTitle: "启用账号",
					dialogContent: `你确定要启用${val.userName}的账号吗？`,
					btnContent: "启用",
					isNo: true,
					userId: val.userId,
					status: 0,
				}

			},
			closeBtn() {
				this.$refs.SearchDrawer.reset()
				this.conditionNum = 0
				this.isShowCondition = false
			},
			open() {
				this.drawer = !this.drawer;
			},
			//接收子组件
			getCondition(data) {
				this.isShowCondition = data[1]
				this.conditionNum = data[0]
			},
			getList() {
				this.loading = true
				getListUser(this.addDateRange(this.data, this.dateRange)).then(res => {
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

	};
</script>

<style scoped>
	._input {
		width: 250px;
		height: 40px;
	}

	
	/* ------------------------- */
	:deep(.is-text) {
		width: 40px !important;
	}

	:deep(.asterisk-left) {
		margin-top: 10px !important;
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
		margin-top: 10px;
	}

	:deep(.el-overlay) {
		position: absolute !important;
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
