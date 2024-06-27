<template>
	<div>
		<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="设置" direction="rtl" size="91vw"
			@closed="beforeClose" class="_bodyContent" @open="beforeOpen">
			<div v-if="setType==0">
				<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
					label-width="68px">
					<el-form-item prop="typeName">
						<el-input v-model="queryParams.typeName" placeholder="请输入人员类型" class="_input" />
					</el-form-item>
					<el-form-item>
						<el-button type="primary" icon="Search" @click="search">搜索</el-button>
						<el-button icon="refresh" @click="reset">重置</el-button>
					</el-form-item>
				</el-form>
				<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
					<el-col :span="1.5">
						<el-button class="_btn" plain type="primary" @click="addType('0')">添加类型</el-button>
					</el-col>
					<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
				</el-row>
				<div>
					<el-table :data="typeNameList" v-loading="loading" style="width: 100%; margin-bottom: 20px"
						row-key="orgId" border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
						<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
							width="80" />
						<el-table-column prop="typeName" label="人员类型" show-overflow-tooltip />
						<el-table-column prop="remark" label="备注" show-overflow-tooltip />

						<el-table-column label="操作" width="250">
							<template #default="scope">
								<el-button v-if="scope.row.increaseType=='1'" size="small" type="primary" link @click="addType('1',scope.row)">
									编辑
								</el-button>
								<el-button size="small" v-if="scope.row.increaseType=='1'" type="primary" link
									@click="delectType(scope.row.typeId)">删除
								</el-button>
							</template>
						</el-table-column>
					</el-table>
					
				</div>
				<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
					v-model:limit="queryParams.pageSize" @pagination="getList" />
			</div>
			<div v-else>
				<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
					label-width="68px">
					<el-form-item prop="temName">
						<el-input v-model="queryParams.temName" placeholder="请输入模板名称" class="_input" />
					</el-form-item>
					<el-form-item>
						<el-button type="primary" icon="Search" @click="search">搜索</el-button>
						<el-button icon="refresh" @click="reset">重置</el-button>
					</el-form-item>
				</el-form>
				<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
					<el-col :span="1.5">
						<el-button class="_btn" plain type="primary" @click="operateTem('0')">添加模板</el-button>
					</el-col>
					<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
				</el-row>
				<div>
					<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px"
						row-key="temId" border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
						<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
							width="80" />
						<el-table-column prop="temName" label="模板名称" show-overflow-tooltip />
						<el-table-column prop="fieldIdNum" label="字段数量" show-overflow-tooltip />

						<el-table-column label="操作" width="250">
							<template #default="scope">
								<el-button size="small" type="primary" link @click="operateTem('1',scope.row)">
									编辑
								</el-button>
								<el-button size="small" type="primary" link @click="delectTem(scope.row.temId)">删除
								</el-button>
							</template>
						</el-table-column>
					</el-table>
					<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
						v-model:limit="queryParams.pageSize" @pagination="getList" />
				</div>
			</div>
		</el-drawer>
	</div>
	<addType :rightDrawer="rightDrawer" :type="type" :row="row"></addType>
	<addTem :showTem="showTem" :type="temType" :row="row"></addTem>
</template>

<script>
	import addType from "./addType"
	import addTem from "./addTem"
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getTemplateList,
		deleteTemplate 
	} from "@/api/system/orgTesttask";
	import {
		getPersonneTypeList,
		delectPersonneType
	} from "@/api/system/orgVisitor";
	export default {
		data() {
			return {
				isShow: false,
				showSearch: true,
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					typeName: "",
					temName: "",
					orgId: ""
				}, //列表接口数据
				tableData: [],
				total: 0,
				loading: true,
				rightDrawer: false,
				showTem: false,
				type: "",
				temType: "",
				typeNameList: [],
				row: "",
				
			};
		},
		components: {
			addType,
			addTem
		},
		props: ["showSetUp", "setType"],
		methods: {
			beforeOpen() {
				this.getList()
			},
			addType(type, row) {
				this.rightDrawer = true
				this.type = type
				this.row = row
			},
			delectType(typeId) {
				let data={
					typeId:typeId,
					orgId:localStorage.getItem("orgId")
				}
				delectPersonneType(data).then(res => {
					if (res.code == "200") {
						this.$message({
							message: `删除成功`,
							type: 'success'
						});
						this.getList()
					}
				})
			},
			delectTem(id) {
				deleteTemplate(id).then(res => {
					if (res.code == "200") {
						this.$message({
							message: `删除成功`,
							type: 'success'
						});
						this.getList()
					}
				})
			},
			operateTem(type, row) {
				this.showTem = true
				this.temType = type
				this.row = row
			},
			beforeClose() {
				this.$refs.queryForm.resetFields();
				this.$parent.showSetUp = false
				this.$parent.getList()
			},
			search() {
				if (this.createTime) {
					this.dateRange[0] = this.createTime[0]
					this.dateRange[1] = this.createTime[1]
				} else {
					this.dateRange = []
				}
				this.getList()
			},
			reset() {
				this.$refs.queryForm.resetFields()
				this.dateRange = []
				this.createTime = ""
				this.getList()
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			getList() {
				this.queryParams.orgId = localStorage.getItem("orgId")
				this.loading = true
				if (this.setType == '0') {
					this.queryParams.typeKey = "org_members";
					getPersonneTypeList(this.queryParams).then(res => {
						this.typeNameList = res.rows
						this.total = res.total
						setTimeout(() => {
							this.loading = false
						}, 800)
					})
				} else {
					this.queryParams.persionType="0"
					getTemplateList(this.queryParams).then(res => {
						this.tableData = res.rows
						this.total = res.total
						setTimeout(() => {
							this.loading = false
						}, 800)
					})


				}
			},
		},
		mounted() {},
		watch: {
			showSetUp(val) {
				this.isShow = val
			},

		},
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