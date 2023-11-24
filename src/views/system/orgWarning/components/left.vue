<template>
	<div>
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
				label-width="68px">
			<el-form-item prop="orgName">
				<el-input v-model="queryParams.orgName" placeholder="请输入活动名称" class="_input"  />
			</el-form-item>
			<el-form-item prop="createTime" style="margin-left: 30px;">
				<el-date-picker v-model="queryParams.createTime" type="daterange" format="YYYY/MM/DD"
					value-format="YYYY-MM-DD" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"
					align="right">
				</el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
				border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
				<el-table-column prop="orgName" label="测评活动" show-overflow-tooltip />
				<el-table-column prop="userName" label="发起人" show-overflow-tooltip />
				<el-table-column prop="phonenumber" label="测评师" show-overflow-tooltip />
				<el-table-column prop="phonenumber" label="量表" show-overflow-tooltip />
				<el-table-column prop="createBy" label="测评活动起止时间" show-overflow-tooltip />
				<el-table-column prop="orgNature" label="预警状态" show-overflow-tooltip>
					<template #default="scope">
						<div v-for="(item ,index) in natureList">
							<div v-if="item.dictValue==scope.row.orgNature">
								{{item.dictLabel}}
							</div>
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="nickName" label="预警人数" show-overflow-tooltip />
				<el-table-column prop="nickName" label="解除预警" show-overflow-tooltip />
				<el-table-column prop="nickName" label="干预中" show-overflow-tooltip />
				<el-table-column prop="nickName" label="未处理" show-overflow-tooltip />
				<el-table-column label="操作" width="200">
					<template #default="scope">
						<el-button size="small" type="primary" :text="true" @click="goWarningName()">
							预警名单
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="goDetail(scope.row)">团体报告
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
		<checkDetail :checkDetail="checkDetail" ref="checkDetail" :natureList="natureList" :detailRow="detailRow">
		</checkDetail>
		<!-- 点击导出 -->
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>


		<Extension :Extension="Extension"></Extension>
	</div>
</template>

<script>
	import checkDetail from "./checkDetail"
	import Dialog from "./Dialog"
	import Extension from "./Extension"

	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getOrganizational,
	} from "@/api/system/orgAnizational";
	export default {
		data() {
			return {
				showSearch:true,
				queryParams: {
					orgName: "",
					pageNum: 1,
					pageSize: 10,
					orgNature: "",
					contractPeriod: "",
					areaCode: [],
					status: "",
					searchValue: "",
					createTime: ""
				}, //列表接口数据
				total: 0, //列表条数
				isNo: false,
				dialogVisible: false,
				drawer: false, //筛选是否弹出
				tableData: [],
				isShowCondition: "",
				conditionNum: "",
				dialogData: {}, //对话框内容
				checkDetail: false,
				searchValue: "",
				loading: true,
				natureList: [],
				detailRow: "",
				dateRange: [], //日期筛选
				Extension: false,
			};
		},
		components: {
			checkDetail,
			Dialog,
			Extension
		},
		methods: {
			search() {
				if (this.createTime) {
					this.dateRange[0] = this.createTime[0]
					this.dateRange[1] = this.createTime[1]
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
		
			//列表操作栏
			delect(val) {
				this.dialogVisible = true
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
			changeExtension(val) {
				this.Extension = true
			},
			goWarningName(row) {
				this.$router.push({
					path: "warningName",
				});
			},

			goDetail(row) {
				this.checkDetail = true
				this.detailRow = row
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
						status: 1,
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
			
			getList() {
				this.loading = true
				getOrganizational(this.addDateRange(this.queryParams, this.dateRange)).then(res => {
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
				this.natureList = res.queryParams;
			})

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
