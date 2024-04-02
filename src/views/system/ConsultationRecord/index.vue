<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
			label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="请输入账号/姓名" />
			</el-form-item>
			<el-form-item prop="handleSource">
				<el-select placeholder="请选择咨询来源" v-model="queryParams.handleSource">
					<el-option :label="item.label" :value="item.value" v-for="(item,index) of consultingSource"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<el-col :span="1.5">
				<el-button class="" type="primary" plain @click="addRecord('','0')">添加咨询记录</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
				border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
				<el-table-column prop="visId" label="姓名" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="item of visitorList">
							<div v-if="scope.row.visId==item.visitorId">{{item.visitorName}}</div>
						</div>

					</template>
				</el-table-column>
				<el-table-column prop="sex" label="性别" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="item of sexList">
							<div v-if="scope.row.sex==item.dictValue">{{item.dictLabel}}</div>
						</div>

					</template>
				</el-table-column>
				<el-table-column prop="strId" label="所属组织" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="(item ,index) in treeList">
							<div v-if="item.strId==scope.row.strId">
								{{item.strName}}
							</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="userName" label="咨询师" show-overflow-tooltip />
				<el-table-column prop="createTime" label="咨询时间" show-overflow-tooltip />
				<el-table-column prop="handleSource" label="数据来源" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="(item ,index) in consultingSource">
							<div v-if="item.value==scope.row.handleSource">
								{{item.label}}
							</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="200">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="goDetail(scope.row.visId)">
							查看
						</el-button>
						<el-button size="small" type="primary" link @click="addRecord(scope.row.visId,'1')">
							添加
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination  :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
		<addRecord :rightDrawer="rightDrawer" :type="type" :consultingSource="consultingSource"
			:visitorList="visitorList" :rowId="rowId" ref="addRecord"></addRecord>
	</div>

</template>

<script>
	import addRecord from "./components/add.vue"
	
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getStorage
	} from "@/utils/auth"
	import {
		getConsultRecordList,
	} from "@/api/system/psychologicalWork";
	import {
		getStructureTree,
	} from "@/api/system/structure";
	import {
		getOrgVisitor,
	} from "@/api/system/orgVisitor";

	export default {
		data() {

			return {
				showSearch: true,
				queryParams: {
					searchValue: "",
					pageNum: 1,
					pageSize: 10,
					handleSource: ""

				}, //列表接口数据
				total: 0, //列表条数
				tableData: [],

				loading: true,
				rowId: "",
				type: "",
				visitorList: "",
				treeList: "",
				sexList: "",
				rightDrawer: false,
				consultingSource: [{
					label: "服务站咨询",
					value: "0"
				}, {
					label: "线下咨询",
					value: "1"
				}, {
					label: "预约咨询",
					value: "2"
				}],
			};
		},
		components: {
			addRecord,
		},
		methods: {
			search() {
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

			goDetail(id) {
				this.$router.push({
					path: "/testTask/consult_talk_detail",
					query: {
						detailType: "0",
						visId:id
					}
				});
			},
			addRecord(id, type) {
				// type 0是上边添加 1是针对某一行添加
				this.rowId = id
				this.type = type
				this.rightDrawer = true
			},

			getList() {
				this.loading = true
				this.queryParams.orgId=getStorage("orgId")
				getConsultRecordList(this.queryParams).then(res => {
					this.tableData = res.rows
					this.total=res.total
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
				})
				//性别
				getData("sys_user_sex").then(res => {
					this.sexList = res.data
				})
				let Data = {
					pageNum: 1,
					pageSize: 100000,
					orgId:getStorage("orgId")
				}
				getOrgVisitor(Data).then(res => {
					this.visitorList = res.rows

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
