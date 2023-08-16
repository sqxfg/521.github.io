<template>
	<div class="app-container">
		<el-form label-width="120px" class="_form" @submit.native.prevent>
			<el-form-item prop="orgName">
				<el-input v-model="data.orgName" placeholder="请输入单位名称" class="_input" @blur="searchVal"/>
			</el-form-item>
			<!-- icon -->
			<div class="_icon" @click="open">icon</div>
			<div class="conditions" v-if="isShowCondition">已选择<span class="numColor">{{conditionNum}}</span> 个筛选条件<span
					@click="closeBtn" class="closeBtn">x</span></div>
			<div class="btn_position">
				<el-button size="large" type="primary" @click="exportList">导出列表</el-button>
				<el-button size="large" type="primary" @click="addUser(' ','0')">添加单位</el-button>
			</div>
		</el-form>
		<!-- 点击导出 -->
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>

		<!-- 点击ICON -->
		<SearchDrawer @getCondition="getCondition($event)" :drawer="drawer" :type="'isOrg'" ref="SearchDrawer">
		</SearchDrawer>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
			:tree-props="{children: 'children', hasChildren: 'hasChildren'}" 
				stripe>
				<el-table-column prop="orgName" label="单位名称" show-overflow-tooltip />
				<el-table-column prop="userName" label="用户名" show-overflow-tooltip />
				<el-table-column prop="phonenumber" label="手机号" show-overflow-tooltip />
				<el-table-column prop="nickName" label="姓名" show-overflow-tooltip />
				<el-table-column prop="areaRegion" label="单位地址" show-overflow-tooltip />
				<el-table-column prop="createBy" label="创建者" show-overflow-tooltip />
				<el-table-column prop="orgNature" label="单位性质" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="(item ,index) in LabelList">
							<div v-if="item.dictValue==scope.row.orgNature">
								{{item.dictLabel}}
							</div>
						</div>
					</template>
				</el-table-column>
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
				<el-table-column prop="subordinateNum" label="单位人数" show-overflow-tooltip />
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" :text="true" @click="addUser(scope.row.orgId,'2')">
							添加下级
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="goDetail(scope.row)">查看
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="addUser(scope.row,'1')">编辑
						</el-button>
						<el-dropdown >
							<el-button size="small" type="primary" :text="true">更多</el-button>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item v-if="scope.row.status==1" @click="NoUse(scope.row)">启用</el-dropdown-item>
									<el-dropdown-item v-else @click="NoUse(scope.row)">禁用</el-dropdown-item>
									<el-dropdown-item v-if="scope.row.status==1" @click="delect(scope.row)">删除</el-dropdown-item>
									<!-- <el-dropdown-item @click="changePassWord">重置密码</el-dropdown-item> -->
						  </el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>


				</el-table-column>
			</el-table>
		</div>
		<addUser :rightDrawer="rightDrawer" :type="type" :row="row" ref="addUser"></addUser>
		<checkDetail :checkDetail="checkDetail" ref="checkDetail" :LabelList="LabelList" :detailRow="detailRow"></checkDetail>

	</div>
</template>

<script>
	import SearchDrawer from "@/components/OrganizationalAuthority/SearchDrawer"

	import addUser from "./components/add"
	import checkDetail from "./components/checkDetail"
	import Dialog from "./components/Dialog"
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getOrganizational,
	} from "@/api/system/organizational";
	export default {
		data() {

			return {
				data: {
					orgName: "",
				}, //列表接口数据
				isNo: false,
				
				dialogVisible: false,
				drawer: false, //筛选是否弹出
				tableData: [],
				rightDrawer: false,
				isShowCondition: "",
				conditionNum: "",
				dialogData: {}, //对话框内容
				type: "", //右侧弹出框标题
				checkDetail: false,
				searchValue: "",
				loading: true,
				LabelList: [],
				row: "",
				detailRow:""
			};
		},
		components: {
			SearchDrawer,
			checkDetail,
			addUser,
			Dialog
		},
		methods: {
			searchVal() {
				this.getList()
			},
			//列表操作栏
			delect(val) {
				this.dialogVisible = true
				console.log(val.orgId,"?");
				// if (true) {
				this.dialogData = {
					dialogTitle: "数据删除",
					dialogContent: `你是否要删除${val.orgName}，删除后该单位数据将清空，不可恢复。您是否要进行删除？ `,
					btnContent: "删除",
					isDelect: true,
					orgId: val.orgId
				}
				// 	return false
				// }
				// this.dialogData = {
				// 	dialogTitle: "数据删除",
				// 	dialogContent: `${val.orgName}单位下存在关联账号/存在人员数据不允许进行删除，请先清除账号/数据在进行操做。 `,
				// 	btnContent: "知道了",
				// 	hiddenCancel: true,
				// 	isDelect: true,
				// }
			},
			// changePassWord(val) {
			// 	this.dialogVisible = true
			// 	this.dialogData = {
			// 		dialogTitle: "重置密码",
			// 		dialogContent: `你确定要重置${val.userName}的账密码吗？重置后密码将修改为123456 `,
			// 		btnContent: "重置密码",
			// 		isChange: true
			// 	}
			// },
			addUser(row, type) {
				this.rightDrawer = true
				this.type = type
				this.row = row
			},

			goDetail(row) {
				this.checkDetail = true
				this.detailRow=row
			},
			NoUse(val) {
				this.dialogVisible = true
				if (val.status == 0) {
					this.dialogData = {
						dialogTitle: "禁用账号",
						dialogContent: `你确定要禁用${val.orgName}的账号吗？   `,
						btnContent: "禁用",
						isNo: true,
						orgId: val.orgId,
						status:1,
					}
					return false
				}
				this.dialogData = {
					dialogTitle: "启用账号",
					dialogContent: `你确定要启用${val.orgName}的账号吗？  `,
					btnContent: "启用",
					isNo: true,
					orgId: val.orgId,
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
			//点击导出
			exportList() {
				this.dialogVisible = true
				this.dialogData = {
					dialogTitle: "数据导出",
					dialogContent: "您是否要导出列表中的所有单位数据 ? ",
					btnContent: "导出"
				}

			},
			//接收子组件
			getCondition(data) {
				this.isShowCondition = data[1]
				this.conditionNum = data[0]
			},
			getList() {
				this.loading = true
				getOrganizational(this.data).then(res => {
					this.tableData = res.data
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
		},
		mounted() {
			this.getList()
			getData("org_nature").then(res => {
				this.LabelList = res.data;
			})
		}
	};
</script>
<style>
	.el-overlay-dialog {
		position: absolute !important;
	}
</style>
<style scoped>
	._input {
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
