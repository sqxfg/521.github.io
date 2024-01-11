<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="团体报告" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent">
		<div style="display: flex;">
			<div class="_tree">
				<el-input v-model="queryParams.orgName" placeholder="请输入组织名称" class="_input" @input="searchVal" />
				<el-tree :data="treeData" class="el_tree" @node-click="clickTree"></el-tree>
			</div>
			<div class="_table">
				<div class="_btn_flex">
					<el-button class="_btn" type="primary" @click="addOrg('')">团体报告</el-button>
					<el-button class="_btn" type="primary" @click="addOrg('')">导出选项统计</el-button>
				</div>
				<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
					border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
					<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
						width="100" />
					<el-table-column prop="orgName" label="所属组织" show-overflow-tooltip />
					<el-table-column prop="userName" label="咨询师" show-overflow-tooltip />
					<el-table-column prop="phonenumber" label="报告状态" show-overflow-tooltip />
					<el-table-column prop="phonenumber" label="预警比例" show-overflow-tooltip />
					<el-table-column prop="nickName" label="预警因子" show-overflow-tooltip />
					<el-table-column prop="areaRegion" label="参与人数" show-overflow-tooltip />

					<el-table-column label="操作" width="150">
						<template #default="scope">
							<el-button size="small" type="primary" :text="true"
								@click="lookReport(scope.row.orgId,'2')">
								报告详情
							</el-button>
						</template>
					</el-table-column>
				</el-table>
				<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
					v-model:limit="queryParams.pageSize" @pagination="getList" />
			</div>
		</div>
	</el-drawer>
</template>

<script>
	import {

		getOrganizational
	} from "@/api/system/orgAnizational";
	export default {
		data() {
			return {
				isShow: false,
				orgTree: "",
				activities: "",
				total: 0, //列表条数
				tableData: [],
				queryParams: {
					orgName: "",
					pageNum: 1,
					pageSize: 10,
					orgNature: "",
					contractPeriod: "",
					areaCode: [],
					status: "",
					searchValue: ""
				}, //列表接口数据
				treeData: [],
			}
		},
		props: ["checkDetail"],

		methods: {
			lookReport() {
				this.$router.push({
					path: "teamReport",
				})
			},

			clickTree(e) {
				console.log(e, "点击数据");
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},

			beforeClose() {
				this.$parent.checkDetail = false
			},
			getTreeList() {
				getOrganizational(this.queryParams).then(res => {
					this.treeData = res.data
					this.changeVal(this.treeData)
				})
			},
			changeVal(val) {
				val.forEach(item => {
					item.id = item.orgId
					item.label = item.orgName
					if (item.children && item.children.length > 0) {
						this.changeVal(item.children)
					}
				})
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
		watch: {
			checkDetail(val) {

				this.isShow = val
			}
		},
		mounted() {
			this.getList()
			this.getTreeList()

		}
	}
</script>
<style scoped>
	._btn_flex {
		display: flex;
		justify-content: end;
		margin: 20px 0;
	}

	._input {
		width: 90%;
	}

	._tree {
		width: 18%;
	}

	._table {
		width: 80%;
	}

	._bodyContent {
		padding: 30px;

	}
</style>
