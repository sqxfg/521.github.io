<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" 
			label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="请输入账号/姓名" />
			</el-form-item>

			<el-form-item prop="commissioner">
				<el-cascader :options="treeList" :props="{ checkStrictly: true,  value:'strId',label:'strName'}"
					clearable placeholder="请选择所属组织" v-model="queryParams.commissioner"></el-cascader>
			</el-form-item>
			<el-form-item prop="status">
        <el-select placeholder="请选择状态" v-model="queryParams.status" style="width: 120px">
          <el-option label="启用" value="0" />
          <el-option label="停用" value="1" />
          <el-option label="已毕业" value="2" />
        </el-select>
      </el-form-item>
			<el-form-item prop="perfectType">
				<el-select placeholder="请选择是否完善" v-model="queryParams.perfectType">
					<el-option label="未完善" value="0"  />
					<el-option label="已完善" value="1"  />
				</el-select>
			</el-form-item>
			<el-form-item prop="interveneStatus">
				<el-select placeholder="请选择预警处理状态" v-model="queryParams.interveneStatus">
					<el-option label="未处理" value="0" />
					<el-option label="干预中" value="1" />
					<el-option label="已解除" value="2" />
				</el-select>

			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>

		</el-form>
		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5">
				<el-button class="_btn" type="primary" plain @click="importArchives">批量导出档案</el-button>
				<el-button class="_btn" type="warning" plain @click="sendArchives('','1')">自主完善个人信息</el-button>
				<el-button class="_btn" type="warning" plain v-hasPermi="['system:personArchives:batchPerfection']"
					@click="improveArchives">批量导入个人信息</el-button>

					<el-button class="_btn" type="warning" plain 
					@click="importVisitorFile">导出列表</el-button>


					
			</el-col>

		</el-row>

		<div>
			<el-table v-loading="loading" :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="visitorId"
				border stripe ref="TABLE" @select="selectVal" @select-all="getSelectAllVal">
				<template #empty>
					<div class="empty-box">
						<img class="noDataImage" src="@/assets/images/noData.png" alt="">
						<p class='noData'>暂无数据~</p>
					</div>
				</template>
				<el-table-column type="selection" width="55" reserve-selection />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
				<el-table-column prop="visitorName" label="姓名" show-overflow-tooltip />
				<el-table-column prop="strName" label="所属组织" show-overflow-tooltip>
					<template #default="scope">
						<div>
							{{scope.row.strName}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="visType" label="人员类型" width="100" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="item of typeNameList">
							<div v-if="scope.row.visType === item.typeValue">{{item.typeName}}</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="status" label="账号状态" width="100px" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.status == 0">启用</div>
            <div v-if="scope.row.status == 1">停用</div>
            <div v-if="scope.row.status == 2">已毕业</div>
          </template>
        </el-table-column>
				<el-table-column prop="perfectType" label="档案完善状态" width="120" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.perfectType==0">未完善</div>
						<div v-else>已完善</div>
					</template>
				</el-table-column>
				<el-table-column prop="warnLevel" label="心理健康状态" show-overflow-tooltip>
					<template #default="scope">
						<!-- 0正常 1轻度 2中度 3重度 -->
						<div v-for="(item,index) of warnLevel">
							<div v-if="scope.row.healthStatus==index">{{item}}</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="interveneStatus" label="预警处理状态" show-overflow-tooltip>
					<template #default="scope">
						<!-- interveneStatus //干预状态 0未处理 1干预中 2已解决 -->
						<div v-if="scope.row.interveneStatus==0">
							未处理
						</div>
						<div v-else-if="scope.row.interveneStatus==1">
							干预中
						</div>
						<div v-else-if="scope.row.interveneStatus==2">
							已解除
						</div>
					</template>
				</el-table-column>
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="goArchivesDetail(scope.row)">查看电子档案
						</el-button>
						<el-button size="small" type="primary" link
							@click="sendArchives(scope.row.visitorId,'0')">发送档案完善
						</el-button>
					</template>


				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getList" />
		</div>

		<!-- <checkVisitor :dialogVisible="true"></checkVisitor> -->
		<importDialog v-model:outerVisible="openImportDialog" ref="ImportDialogRef" :action="actionUrl"
			:downLoadUrl="downLoadUrl" @childEvent="getList" :upload="uploadData" :BtnText="importTitle">
		</importDialog>
		<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @open="open"
			@close="closed" title="发送档案完善" size="25%" class="el-drawer-pr">
			<div class="el-drawer-line"></div>
			<el-form label-width="155px" :model="formVal" ref="formVal" :rules="rules" class="el-form-height">
				<div style="margin-bottom: 10px;" v-if="btnType==1">
					<div class="personNum">
						<div>您已选择{{tableCheckedVal.length}}人进行批量发送</div>
						<el-button size="small" type="primary" link @click="openPersonList">
							{{showPerson?'折叠':'展开'}}
						</el-button>
					</div>
					<div v-if="showPerson" class="_personList">
						{{personList.toString()}}
					</div>
				</div>
				<el-form-item prop="temId" label="请选择完善模板 : ">
					<el-select placeholder="请选择完善模板" v-model="formVal.temId">
						<el-option :label="item.temName" :value="item.temId" v-for="item of TemList" />
					</el-select>
				</el-form-item>
			</el-form>
			<div slot="footer" class="el-drawer-btns">
				<el-button @click="cancel('formVal')">取 消</el-button>
				<el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
			</div>
		</el-drawer>
	</div>
</template>

<script>
	import importDialog from "@/components/importDialog"
	// import checkVisitor from "./components/checkVisitor"
	import {
		getToken,
		getTenantName
	} from "@/utils/auth"
	import {
		sendTem,
		getTemplateList
	} from "@/api/system/personArchives";
	import {
		getOrgVisitor,
		getPersonneTypeList,
	} from "@/api/system/orgVisitor";
	import {
		getStructureTree,
		getStructure
	} from "@/api/system/structure";
	import {
		getStorage
	} from "@/utils/auth"
	import {
		validateSelectRegular
	} from "@/utils/reg.js"
	import {
		getData,
	} from "@/api/dictionaryTable";

	export default {
		data() {
			return {
				formVal: {
					temId: "",
					persionType: '0'
				},
				rules: {
					temId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "模板"
					}],
				},
				queryParams: {
					searchValue: "",
					pageNum: 1,
					pageSize: 10,
					interveneStatus: "",
					strId: "",
					commissioner:[]
				}, //列表接口数据
				warnLevel: ["正常", " 轻度", " 中度", " 重度"],
				tableData: [],
				total: 0, //列表条数
				tableCheckedIds:[],
				tableCheckedVal: [],
				treeList: [],
				strTreeList: "",
				typeNameList: "",
				isShow: false,
				showPerson: false, //是否展开选中的人
				btnType: '',
				loading: true,
				// 导入
				openImportDialog: false,
				importTitle: "人员导入",
				uploadData: {
					// 是否显示弹出层（用户导入）
					open: false,
					// 弹出层标题（用户导入）
					title: "",
					// 是否禁用上传
					isUploading: false,
					// 是否更新已经存在的用户数据
					updateSupport: 0,
					// 设置上传的请求头部
					headers: {
						Authorization: "Bearer " + getToken(),
						Tenantname: getTenantName()
					},
					// 上传的地址
					url: import.meta.env.VITE_APP_BASE_API + "/system/orgVisitor/importData"
				},
				actionUrl: import.meta.env.VITE_APP_BASE_API + "/system/orgVisitor/importData",
				downLoadUrl: "system/orgVisitor/importTemplate", //模板下载地址
				TemList: "",
				visitorId: "",
				personList: [],
				perIds: []
			};
		},
		components: {
			importDialog
		},
		methods: {
			openPersonList() {
				this.showPerson = !this.showPerson
			},
			importVisitorFile() {

			
		let data={
			searchValue:this.queryParams.searchValue,
commissioner:this.queryParams.commissioner.join(","),
status:this.queryParams.status,
perfectType:this.queryParams.perfectType,
interveneStatus:this.queryParams.interveneStatus,
orgId:getStorage("orgId"),
			// 选中的人员ID
userId:this.tableCheckedIds.length?[...new Set(this.tableCheckedIds)].join(','):1
		}

		let d = new Date()
				let str = ""
				str += d.getFullYear() + '-'; //获取当前年份
				str += d.getMonth() + 1 + '-'; //获取当前月份(0--11)
				str += d.getDate() + " ";
				this.download("system/orgVisitor/importVisitorFile", 
					data
				, `人员档案列表${str}.xlsx`).then(res => {
					this.$refs.TABLE.clearSelection();
					this.tableCheckedVal = []
					this.tableCheckedIds = []
				})
			},
			closed() {
				// this.tableCheckedVal = []
			},
			open() {
				this.personList = []
				console.log(this.tableCheckedVal, "this.tableCheckedVal");
				this.$refs['formVal'].resetFields();
				if (this.tableCheckedVal && this.tableCheckedVal.length > 0) {
					this.tableCheckedVal.forEach(item => {
						let arr = item.split("&")
						this.personList.push(arr[1])
						this.perIds.push(arr[0])
					})
				}
				let data = {
					pageNum: 1,
					pageSize: 100,
					orgId: localStorage.getItem("orgId"),
					persionType: "0"
				}
				getTemplateList(data).then(res => {
					this.TemList = res.rows
				})
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (this.perIds.length > 0 && this.btnType == 1) {
						this.formVal.perIds = this.perIds.join("#")
					} else {
						this.formVal.perIds = this.visitorId
					}
					this.formVal.orgId = getStorage("orgId")
					if (valid) {
						sendTem(this.formVal).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '发送成功',
									type: 'success'
								});
								this.$refs.TABLE.clearSelection();
								this.tableCheckedVal=[]
								this.isShow = false
								this.getList()
							}
						})
					}
				});
			},
			// 导出
			importArchives() {
				let tableCheckedIds = []
				if (this.tableCheckedVal.length > 0) {
					this.tableCheckedVal.forEach(item => {
						tableCheckedIds.push(item.split("&")[0])
					})
				}
				let d = new Date()
				let str = ""
				str += d.getFullYear() + '-'; //获取当前年份
				str += d.getMonth() + 1 + '-'; //获取当前月份(0--11)
				str += d.getDate() + " ";
				let data = {
					visitorIds: tableCheckedIds.join(","),
					orgId: getStorage("orgId"),
					tenantName: getTenantName()
				}
				this.download("testtask/template/exportPersonnelFile", {
					...data
				}, `人员档案列表${str}.zip`).then(res => {
					this.$refs.TABLE.clearSelection();
					this.tableCheckedVal = []
				})
			},
			// 发送档案
			sendArchives(visitorId, type) {
				this.visitorId = visitorId
				this.btnType = type
				// type 0单个1批量
				if (type == 1 && this.tableCheckedVal.length < 1) {
					this.$message.error('请选择数据后再进行批量操作');
					return false
				}
				this.isShow = true
			},
			// 完善档案
			improveArchives() {
				this.$router.push({
					path: "batchPerfection",
				});
			},
			goArchivesDetail(item) {
				this.$router.push({
					path: "archivesDetail",
					query: {
						name: item.visitorName,
						visId: item.visitorId,
						temId: item.temId
					}
				});
			},
			// ***********************************//
			search() {
				this.getList()
			},
			reset() {
				this.$refs.queryForm.resetFields()
				this.getList()
			},
			selectVal(rows, row) {
				let selected = rows.length && rows.indexOf(row) !== -1
		
	
				if (selected == true) {
			
					// 如果没有row的ID就添加
					if (this.tableCheckedVal.indexOf(row.visitorId + "&" + row.visitorName) < 0) {
						this.tableCheckedIds.push(row.visitorId)
						this.tableCheckedVal.push(row.visitorId + "&" + row.visitorName)
					}
				} else {
					this.tableCheckedVal.forEach((item, index) => {
						if (item == row.visitorId + "&" + row.visitorName) {
							this.tableCheckedVal.splice(index, 1)
						}
					})
					// 如果有row的ID就删除
				}
			},
			//全选
			getSelectAllVal(val) {
				if (val.length == 0) {
					this.tableCheckedVal = []
					this.tableCheckedIds=[]
				} else {
					this.tableCheckedVal = []
					this.tableCheckedIds=[]
					val.forEach(item => {
						this.tableCheckedVal.push(item.visitorId + "&" + item.visitorName)
						this.tableCheckedIds.push(item.visitorId)
					})
				}
			},


			//序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			getList() {
				this.loading = true
				this.queryParams.orgId = getStorage("orgId")
				this.queryParams.userId = getStorage("userId")
				this.queryParams.roleId = getStorage("roleId")
				if (this.queryParams.commissioner) {
					this.queryParams.strId = this.queryParams.commissioner.join(",");
				} else {
					this.queryParams.strId = ""
				}
				getOrgVisitor(this.queryParams).then(res => {
					this.tableData = res.rows
					this.total = res.total
					setTimeout(() => {
						this.loading = false
					}, 800)
					this.$nextTick(() => {
						if (this.tableCheckedVal.length == 0) {
							this.$refs.TABLE.clearSelection();
						}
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
				getStructureTree(getStorage("orgId")).then(res => {
					this.strTreeList = res.data
				})
				getStructure(data).then(res => {
					this.treeList = res.data
				})

				// 人员类型
				let data2 = {
					typeKey: "org_members",
					pageNum: 1,
					pageSize: 100,
					orgId: localStorage.getItem("orgId"),
				};
				getPersonneTypeList(data2).then((res) => {
					this.typeNameList = res.rows;
					this.typeNameList =this.typeNameList.filter(item=>item.typeValue!=18)
				});
			},
			cancel() {
				this.isShow = false;
			}
		},
		mounted() {
			this.getList()
			this.getTree()
		}
	};
</script>

<style scoped>
	.personNum {
		display: flex;
		justify-content: space-between;
		margin-left: 34px;
		font-size: 14px;
		color: #333;
		width: 325px;
	}

	._personList {
		width: 325px;
		margin: 20px 0 0 34px;
		font-size: 13px;
		color: #606266;
		letter-spacing: 1px;
	}
</style>