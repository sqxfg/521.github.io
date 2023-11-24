<template>
	<div class="app-container">
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<el-col :span="1.5">
				<el-button class="" type="primary" plain @click="back()">返回</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="" type="primary" plain @click="AgainReferral('0')">再次测评</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="" type="warning" plain @click="addUser('','0')">导出预警名单</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="" type="warning" plain @click="goWarningProcessing('isBatch')">批量处理</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="" type="primary" plain @click="AgainReferral('1')">转介</el-button>
			</el-col>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
				border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
				@selection-change="getSelectChange">
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="orgName" label="人员账号" show-overflow-tooltip />
				<el-table-column prop="userName" label="人员姓名" show-overflow-tooltip />
				<el-table-column prop="phonenumber" label="性别" show-overflow-tooltip />
				<el-table-column prop="nickName" label="干预状态" show-overflow-tooltip />
				<el-table-column prop="areaRegion" label="所属组织" show-overflow-tooltip />
				<el-table-column prop="createBy" label="量表名称" show-overflow-tooltip />
				<el-table-column prop="createBy" label="轻度预警" show-overflow-tooltip />
				<el-table-column prop="createBy" label="中度预警" show-overflow-tooltip />
				<el-table-column prop="createBy" label="重度预警" show-overflow-tooltip />
				<el-table-column label="操作" width="200">
					<template #default="scope">
						<el-button size="small" type="primary" :text="true" @click="goDetail(scope.row)">
							查看报告
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="goWarningProcessing('0')">
							预警处理
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="goWarningProcessing('1')">
							查看干预记录
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
		<AgainReferral :rightDrawer="rightDrawer" :rowsList="rowsList" :row="row" :type="type" ref="addUser">
		</AgainReferral>
		<warningRecord :showWarning="showWarning" ref="addUser" :row="row" :type="type"
			:tableCheckedVal="tableCheckedVal"></warningRecord>
	</div>
</template>

<script>
	import warningRecord from "./components/warningRecord"
	import AgainReferral from "./components/Again_Referral"
	import {
		getOrganizational,
	} from "@/api/system/orgAnizational";
	export default {
		data() {
			return {
				showSearch: true,
				queryParams: {
					searchValue: "",
					pageNum: 1,
					pageSize: 10,

				}, //列表接口数据
				total: 0, //列表条数
				tableData: [],
				loading: true,
				rightDrawer: false,
				showWarning: false,
				warningProcessing: false,
				type: "",
				row: "",
				tableCheckedVal: []
			};
		},
		components: {
			AgainReferral,
			warningRecord
		},
		methods: {
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			//表格勾选
			getSelectChange(val) {
				this.tableCheckedVal = val
			},
			goWarningProcessing(type) {
				if (type == 'isBatch') {
					if (this.tableCheckedVal.length < 1) {
						this.$message.error('请先选中人员,在进行批量操作');
					} else {
						this.showWarning = true
					}
				} else {
					// type 0 预警处理 1查看记录
					this.$router.push({
						path: "warningProcessing",
						query: {
							type: type
						}
					});
				}

			},
			AgainReferral(type) {
				this.type = type
				this.rightDrawer = true
			},
			getList() {
				this.loading = true
				getOrganizational(this.queryParams).then(res => {
					this.tableData = res.data
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
			back() {
				this.$router.go(-1)
			}
		},
		mounted() {
			this.getList()
		}
	}
</script>

<style>
</style>
