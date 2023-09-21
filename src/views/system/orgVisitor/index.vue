<template>
	<div class="app-container">
		<el-form label-width="120px" class="_form" @submit.native.prevent>
			<el-form-item>
				<el-input v-model="data.searchValue" placeholder="请输入账号/姓名"  @blur="searchVal" />
			</el-form-item>
			<!-- icon -->
			<div class="_icon" @click="open">
				<el-button size="" type="primary" ><el-icon>
					<Operation />
				</el-icon>筛选</el-button>
				
			</div>
			<div class="conditions" v-if="isShowCondition">已选择<span class="numColor">{{conditionNum}}</span> 个筛选条件
				<el-icon @click="closeBtn()">
					<Close />
				</el-icon>
			</div>
			<div class="btn_position"> 
			<!-- v-hasPermi="['system:orgVisitor:add']" -->
				<el-button class="_btn" type="primary"   @click="addUser('')" >添加人员</el-button>
				<el-dropdown style="margin-left: 12px;">
					<el-button type="primary"  >
						更多操作<el-icon class="el-icon--right">
							<arrow-down />
						</el-icon>
					</el-button>
					<template #dropdown>
						<el-dropdown-menu>
							<el-dropdown-item>数据导入</el-dropdown-item>
							<el-dropdown-item>数据导出</el-dropdown-item>
							<el-dropdown-item @click="delect('',true)">批量删除</el-dropdown-item>
							<el-dropdown-item>批量人员转移</el-dropdown-item>
							<el-dropdown-item @click="NoUse('',true)">批量禁用</el-dropdown-item>
							<el-dropdown-item @click="changePassWord('',true)">批量重置密码</el-dropdown-item>
						</el-dropdown-menu>
					</template>
				</el-dropdown>
			</div>
		</el-form>
		<!-- 点击导出 -->
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>
		<!-- 点击ICON -->
		<SearchDrawer @getCondition="getCondition($event)" :sexList="sexList" :drawer="drawer" :treeList="treeList"
			:type="'isRegister'" ref="SearchDrawer">
		</SearchDrawer>
		<div>
			<el-table v-loading="loading" :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="id" border
				stripe ref="TABLE" reserve-selection="true" @select-all="getSelectAllVal" @select="selectVal">
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="phonenumber" label="人员账号" show-overflow-tooltip />
				<el-table-column prop="visitorName" label="姓名" show-overflow-tooltip />
				<el-table-column prop="sex" label="性别" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.sex==0">
							男
						</div>
						<div v-else-if="scope.row.sex==1">
							女
						</div>
						<div v-else>
							未知
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="createTime" label="创建时间" show-overflow-tooltip />
				<el-table-column prop="strId" label="所属组织" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="(item ,index) in treeList">
							<div v-if="item.id==scope.row.strId">
								{{item.label}}
							</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="visType" label="人员类型" show-overflow-tooltip />
				<el-table-column prop="status" label="账号状态" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.status==0">
							启用
						</div>
						<div v-else>
							禁用
						</div>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="150">
					<template #default="scope">
						<!-- v-hasPermi="['system:orgVisitor:edit']" -->
						<el-button size="small" type="primary" :text="true" @click="addUser(scope.row,'1')" >编辑
						</el-button>

						<el-dropdown>
							<el-button size="small" type="primary" :text="true">• • •</el-button>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item @click="moveUser(scope.row.strId)">人员转移</el-dropdown-item>
									<el-dropdown-item v-if="scope.row.status=='1'" @click="NoUse(scope.row)">启用
									</el-dropdown-item>
									<el-dropdown-item v-else @click="NoUse(scope.row)">禁用</el-dropdown-item>
									<!-- v-hasPermi="['system:orgVisitor:remove']" -->
									<el-dropdown-item v-if="scope.row.status=='1'" @click="delect(scope.row)" >删除
									</el-dropdown-item>
									<el-dropdown-item @click="changePassWord(scope.row,'')">重置密码</el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</template>


				</el-table-column>
			</el-table>
			<el-pagination class="_pagination" @size-change="handleSizeChange" @current-change="handleCurrentChange"
				:current-page="data.pageNum" :page-sizes="[10, 100, 200, 300]" background :page-size="data.pageSize"
				layout="total, sizes, prev, pager, next, jumper" :total="total">
			</el-pagination>
		</div>
		<addUser :rightDrawer="rightDrawer" :type="type" ref="addUser" :sexList="sexList" :treeList="treeList"
			:row="row"></addUser>
		<!-- <moveUser :moveUserShow="moveUserShow" ref="moveUser" :treeList="treeList" :strId="strId"></moveUser> -->
		<!-- <checkDetail :checkDetail="checkDetail" ref="checkDetail"></checkDetail> -->
		<checkVisitor :dialogVisible="true"></checkVisitor>
	</div>
</template>

<script>
	import SearchDrawer from "@/components/orgVisitor/SearchDrawer"
	import addUser from "./components/add"
	// import moveUser from "./components/moveUser"
	// import checkDetail from "./components/checkDetail"
	import Dialog from "./components/Dialog"
	import checkVisitor from "./components/checkVisitor"
	import {
		getOrgVisitor,
		getStructureTree,
	} from "@/api/system/orgVisitor";
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getStorage
	} from "@/utils/auth"
	export default {
		data() {
			return {
				data: {
					pageNum: "",
					pageSize: "",
					searchValue: "",
					pageNum: 1,
					pageSize: 10,
					sex: "",
					status: "",
					strId: "",
				}, //列表接口数据
				isNo: false,
				isShowMore: false,
				dialogVisible: false,
				drawer: false, //筛选是否弹出
				tableData: [],
				rightDrawer: false,
				moveUserShow: false,
				isShowCondition: "",
				conditionNum: "",
				dialogData: {}, //对话框内容
				checkDetail: false,
				total: 0, //列表条数
				tableCheckedVal: [],
				type: "", //编辑还是添加
				treeList: "",
				row: "",
				loading: true,
				sexList: "",
				strId: "",
				dateRange: []
			};
		},
		components: {
			SearchDrawer,
			// checkDetail,
			addUser,
			Dialog,
			// moveUser,
			checkVisitor
		},
		methods: {
			searchVal() {
				this.getList()
			},
			moveUser(id) {
				this.strId = id
				this.moveUserShow = true
			},
			//单选操作
			selectVal(rows, row) {
				let selected = rows.length && rows.indexOf(row) !== -1
				let tableCheckedVal=this.tableCheckedVal
				if (selected == true) {
					// 如果没有row的ID就添加
					if (tableCheckedVal.indexOf(row.visitorId) < 0) {
						tableCheckedVal.push(row.visitorId)
					}
				} else {
					// 如果有row的ID就删除
					console.log(row.visitorId);
					if (tableCheckedVal.indexOf(row.visitorId) > -1) {
						tableCheckedVal.splice(tableCheckedVal.indexOf(row.visitorId), 1)
					}
					this.tableCheckedVal=tableCheckedVal
					console.log(this.tableCheckedVal,"单选");
				}
			},
			//全选
			getSelectAllVal(val) {
				if(val.length>0){
					val.forEach(item => {
						this.tableCheckedVal.push(item.visitorId)
					})
				}else{
					this.tableCheckedVal=[]
				}
				
				console.log(this.tableCheckedVal,"全选");
			},
			//序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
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
			//列表操作栏
			delect(val, isBatch) {
				this.dialogVisible = true
				if (isBatch) {
					if (true) {
						this.dialogData = {
							dialogTitle: "数据删除",
							dialogContent: `你是否要删除选中的${this.tableCheckedVal.length}人，删除后该人员数据及档案数据将清空，不可恢复。
					您是否要进行删除？ `,
							btnContent: "删除",
						}
						return false
					}

				} else {
					if (true) {
						this.dialogData = {
							dialogTitle: "数据删除",
							dialogContent: `你是否要删除${val.visitorName}的信息，删除后该人员数据及档案数据将清空，不可恢复。
					您是否要进行删除？ `,
							btnContent: "删除",
							visitorId: val.visitorId,
							isDelect: true
						}
						return false
					}

				}
			},
			changePassWord(val, isBatch) {
				this.dialogVisible = true
				if (isBatch) {
					this.dialogData = {
						dialogTitle: "重置密码",
						dialogContent: `您一共选中${this.tableCheckedVal.length}人，请确定是否要重置这些人员的账号数据。重置后密码将修改为123456`,
						btnContent: "重置密码",

					}
				} else {
					this.dialogData = {
						dialogTitle: "重置密码",
						dialogContent: `你确定要重置${val.visitorName}的账密码吗？重置后密码将修改为123456 `,
						btnContent: "重置密码",
						visitorId: val.visitorId,
						isChange: true,
					}
				}

			},
			addUser(row, type) {
				this.rightDrawer = true
				this.type = type
				this.row = row
			},

			goDetail() {
				this.checkDetail = true
			},

			NoUse(val, isBatch) {
				// isBatch 是否批量
				this.dialogVisible = true
				if (isBatch) {
					if (true) {
						this.dialogData = {
							dialogTitle: "禁用账号",
							dialogContent: `你已选择${this.tableCheckedVal.length}个账号，是否要禁用这些人员的账号数据？禁用后将不可再登录该系统   `,
							btnContent: "禁用"
						}
						return false
					}

				} else {
					if (val.status == 0) {
						this.dialogData = {
							dialogTitle: "禁用账号",
							dialogContent: `你确定要禁用${val.visitorName}的账号吗？   `,
							btnContent: "禁用",
							isNo: true,
							visitorId: val.visitorId,
							status: 1,
						}
						return false
					}
					
					this.dialogData = {
						dialogTitle: "启用账号",
						dialogContent: `你确定要启用${val.visitorName}的账号吗？  `,
						btnContent: "启用",
						isNo: true,
						visitorId: val.visitorId,
						status: 0,
					}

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
				getOrgVisitor(this.addDateRange(this.data, this.dateRange)).then(res => {
					this.tableData = res.rows
					this.total = res.total
					setTimeout(() => {
						this.loading = false
					}, 800)
					// 翻页回显示
					this.$nextTick(() => {
						this.tableData.forEach((item, index) => {
							this.tableCheckedVal.forEach((p, j) => {
								if (item.visitorId == p) {
									this.$refs.TABLE.toggleRowSelection(item,
										true); //这步操作是让  页面显示选中的数据
								}
							})
						})
					})
				})
			},
			getTree() {
				let data = {}
				data.orgId = getStorage("orgId")
				getStructureTree(data).then(res => {
					this.treeList = res.data
				})
				//性别
				getData("sys_user_sex").then(res => {
					this.sexList = res.data
				})

			}
		},
		mounted() {
			this.getList()
			this.getTree()
		}
	};
</script>
<style>

</style>
<style scoped>
	/* ------------------------- */
	:deep(.is-text) {
		width: 40px !important;
	}

	:deep(.asterisk-left) {
		margin-top: 10px !important;
	}

	/* 	:deep(.el-dialog:not(.is-fullscreen)) {
		margin-top: 30vh !important;
	}
 */
	.closeBtn {
		width: 15px;
		height: 15px;
		line-height: 11px;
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



	:deep(.el-form-item__content) {
		margin-left: 0px !important;
	}







	._more {
		color: #00BFBF;
	}

	._pointer {
		cursor: pointer;
	}
</style>
