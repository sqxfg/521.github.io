<template>
	<div class="app-container">
		<el-form label-width="120px" class="_form">
			<el-form-item>
				<el-input v-model="data.strName" placeholder="请输入组织名称"  @blur="searchVal"/>
			</el-form-item>
			<el-form-item style="margin-left: 30px;">
				<el-select placeholder="请选择组织类型" v-model="data.typeName"  @change="searchVal">
					<el-option label="请选择" value="请选择" />
					<el-option :label="item.typeName" v-show="item.typeName" :value="item.typeName" v-for="(item,index) of architectureList"
						:key="index" />
				</el-select>
			</el-form-item>
			<div class="btn_position">
				<!-- v-hasPermi="['system:structure:add']" -->
				<el-button class="" type="primary"     @click="add('','0')" >添加组织</el-button>
				<el-button class=" " type="primary"     @click="add('','3')" >编辑组织类型</el-button>
			</div>
		</el-form>
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="strId" border
				stripe>
				<el-table-column prop="strName" label="组织名称" show-overflow-tooltip />
				<el-table-column prop="strType" label="组织类型" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="(item ,index) in architectureList">
							<div v-if="item.typeValue==scope.row.strType">
								{{item.typeName}}
							</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="orgNum" label="人员数量" show-overflow-tooltip />
				<el-table-column prop="headUser" label="负责人" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="(item ,index) in userTreeList">
							<div v-if="item.id==scope.row.headUser">
								{{item.label}}
							</div>
						</div>
					</template>
				</el-table-column>
				
				<el-table-column label="操作" width="300">
					<template #default="scope">
						<!-- v-hasPermi="['system:structure:add']" -->
						<el-button size="small" type="primary" :text="true" @click="add(scope.row.strId,'2')" >添加下级
						</el-button>
						<!-- v-hasPermi="['system:structure:edit']" -->
						<el-button size="small" type="primary" :text="true" @click="add(scope.row,'1')" >编辑
						</el-button>
						<!-- v-hasPermi="['system:structure:remove']" -->
						<el-button size="small" type="primary" :text="true" @click="delect(scope.row)" >删除 
						</el-button>
					</template>
				</el-table-column>
			</el-table>
		</div>
		<addOrg :rightDrawer="rightDrawer" ref="addOrg" :type="type" :userTreeList="userTreeList" :treeList="treeList" :row="row">
		</addOrg>

	</div>
</template>

<script>
	import {
		getStorage
	} from "@/utils/auth"
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getStructureTree,
		getStructure,
		getUserTree,
		structureType 
	} from "@/api/system/structure";
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import addOrg from "./components/add"
	import Dialog from "./components/Dialog"
	export default {
		data() {
			return {
				orgName: "",
				orgType: "",
				dialogVisible: false,
				tableData: "",
				rightDrawer: false,
				dialogData: {}, //对话框内容
				type: "",
				row: "",
				loading: true,
				treeList: "",
				userTreeList: "",
				architectureList: "",
				data: {
					pageNum: 1,
					pageSize: 10,
					typeName: "",
					strName: ""
				}, //列表接口数据
			};
		},
		components: {
			UniversalTitle,
			addOrg,
			Dialog
		},
		methods: {
			searchVal() {
				this.getList()
			},
			//列表操作栏
			delect(val) {
				this.dialogVisible = true
				if (true) {
					this.dialogData = {
						dialogTitle: "数据删除",
						dialogContent: `你是否要删除${val.strName}，删除后该单位数据将清空，不可恢复。您是否要进行删除？ `,
						btnContent: "删除",
						strId: val.strId
					}
					return false
				}
				this.dialogData = {
					dialogTitle: "数据删除",
					dialogContent: "该组织下存在人员信息无法删除，请先清楚该组织下的人员信息",
					btnContent: "知道了",
					hiddenCancel: true,
				}
			},
			add(row, type) {

				this.rightDrawer = true
				this.type = type
				this.row = row
			},


			getList() {
				this.loading = true
				getStructure(this.data).then(res => {
					this.tableData = res.data
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
			getTree() {
				let data = {}
				data.orgId = getStorage("orgId")
				getStructureTree(getStorage("orgId")).then(res => {
					this.treeList = res.data
					console.log(this.treeList,"？？");
				})
				getUserTree(data).then(res => {
					this.userTreeList = res.data
				})
			},
			getArchitecture(){
				//组织类型
				let data={
					typeKeytypeKey:"org_architecture",
					orgId:getStorage("orgId")
				}
				structureType(data).then(res => {
					this.$nextTick(()=>{
						this.architectureList = res.data
					})
				})
			}
		},
		mounted() {
			this.getArchitecture()
			this.getList()
			this.getTree()
			
		}
	};
</script>

<style scoped>
	/* ------------------------- */
	/* :deep(.is-text) {
		width: 40px !important;
	} */

	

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
