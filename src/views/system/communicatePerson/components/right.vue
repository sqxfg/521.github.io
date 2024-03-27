<template>
	<div>
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
			label-width="68px">
			<el-form-item prop="orgName">
				<el-input v-model="queryParams.orgName" placeholder="请输入上报人/谈话对象" class="_input" />
			</el-form-item>
			<el-form-item prop="createTime">
				<el-date-picker v-model="createTime" format="YYYY/MM/DD" value-format="YYYY-MM-DD" align="right"
					placeholder="请选择上报时间">
				</el-date-picker>
			</el-form-item>
			<el-form-item prop="createTime">
				<el-date-picker v-model="createTime" format="YYYY/MM/DD" value-format="YYYY-MM-DD" align="right"
					placeholder="请选择谈话时间">
				</el-date-picker>
			</el-form-item>
			<el-form-item prop="status">
				<el-select placeholder="请选择当前心理状态" v-model="queryParams.status">
					<el-option label="正常" value="0" />
					<el-option label="异常" value="1" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<el-col :span="1.5">
				<el-button class="_btn" plain type="warning" @click="addUser('')">导出谈话记录</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="_btn" plain type="primary" @click="goList('')">心理委员列表</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
				border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<el-table-column type="selection" width="55" />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="100" />
					<el-table-column prop="userName" label="上报人" show-overflow-tooltip />
				<el-table-column prop="userName" label="谈话对象" show-overflow-tooltip />
				<el-table-column prop="phonenumber" label="上报时间" show-overflow-tooltip />
				<el-table-column prop="phonenumber" label="谈话时间" show-overflow-tooltip />
				<el-table-column prop="nickName" label="学生心理状态" show-overflow-tooltip />
				<el-table-column prop="areaRegion" label="数据状态" show-overflow-tooltip />
				<el-table-column prop="areaRegion" label="谈话内容" show-overflow-tooltip />
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" :text="true" @click="goDetail()">
							查看
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="operateBtn('0')">干预
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="operateBtn('1')">上报
						</el-button>
						<el-button size="small" type="primary" :text="true" @click="operateBtn('2')">调整
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
		<checkDetail :checkDetail="checkDetail" ref="checkDetail">
		</checkDetail>
		<Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>

	</div>
</template>

<script>
	import checkDetail from "./checkDetail"
	import Dialog from "./Dialog"

	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getOrganizational,
	} from "@/api/system/orgAnizational";
	export default {
		data() {

			return {
				showSearch: true,
				queryParams: {
					orgName: "",
					pageNum: 1,
					pageSize: 10,
					orgNature: "",
					contractPeriod: "",
					areaCode: [],
					status: "",
				}, //列表接口数据
				createTime: "",
				total: 0, //列表条数
				tableData: [],
				dialogData: {},
				dialogVisible: false,
				checkDetail: false,
				loading: true,
				dateRange: [], //日期筛选
			};
		},
		components: {
			checkDetail,
			Dialog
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
			operateBtn(type) {
				// 干预上报调整
				this.dialogVisible = true
				if (type == 0) {
					this.dialogData = {
						dialogTitle: "数据干预",
						btnContent: "干预",
					}
				} else if (type == 1) {
					this.dialogData = {
						dialogTitle: "数据上报",
						btnContent: "上报",
					}
				} else {
					this.dialogData = {
						dialogTitle: "数据调整",
						btnContent: "确定",
					}
				}
				this.dialogData.type = type

			},
			goDetail(row) {
				this.checkDetail = true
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
			goList(){
				this.$router.push({
					path: "psychologyStuList",
					name: ""
				
				});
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
