<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
			label-width="68px">
			<el-form-item prop="userName">
				<el-input v-model="queryParams.userName" placeholder="请输入姓名" class="_input" />
			</el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5">
				<el-button class="" type="primary" plain @click="back()">返回</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="primary" plain @click="addCommissioner()" v-hasPermi="['testtask:commissioner:add']" >添加心理委员</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="orgId"
				border :tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
					width="80" />
				<el-table-column prop="userName" label="姓名" show-overflow-tooltip />
        <el-table-column prop="strName" label="所属组织机构" show-overflow-tooltip />
        <el-table-column prop="memberNames" label="负责成员" show-overflow-tooltip width="400" />
				<el-table-column prop="talkNum" label="谈话上报数量" show-overflow-tooltip />
				<el-table-column prop="weeklyNum" label="周报上报数量" show-overflow-tooltip />
        <el-table-column prop="createTime" label="添加时间" show-overflow-tooltip width="200" />
				<el-table-column label="操作" width="200">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="remove(scope.row.userId)">
							移除
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination  :total="total" v-model:page="queryParams.pageNum"
				v-model:limit="queryParams.pageSize" @pagination="getList" />
		</div>
		<addUser :rightDrawer="rightDrawer" ></addUser>
	</div>
</template>
<script>
	import addUser from "./components/add"
	import {
		listCommissioner,
		delCommissioner
	} from "@/api/system/commissioner";
	import {
		getStorage
	} from "@/utils/auth"
	export default {
		data() {

			return {
				showSearch: true,
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					userName: "",
				}, //列表接口数据
				total:0,
				tableData: [],
				rightDrawer: false,
				loading: true,
			};
		},
		components: {
			addUser,
		},
		methods: {
      handleQuery() {
        this.queryParams.pageNum = 1;
				this.getList()
			},
      resetQuery() {
        this.$refs.queryForm.resetFields();
        this.getList()
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			//列表操作栏
			addCommissioner() {
				this.rightDrawer = true
			},
			remove(userId) {
        console.log(userId)
				this.$modal.confirm('是否移除此心理委员？').then(function() {
					return delCommissioner(userId);
				}).then(() => {
					this.getList();
					this.$modal.msgSuccess("移除成功");
				}).catch(() => {});
				
			},

			getList() {
				this.loading = true
				this.queryParams.orgId=getStorage('orgId');
        this.queryParams.userId=getStorage('userId');
        this.queryParams.roleId=getStorage('roleId');
				listCommissioner(this.addDateRange(this.queryParams, this.dateRange)).then(res => {
					this.tableData = res.rows
					this.total=res.total
					setTimeout(() => {
						this.loading = false
					}, 800)
				})
			},
			back() {
				this.$router.go(-1)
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
	._input {
		width: 200px;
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
