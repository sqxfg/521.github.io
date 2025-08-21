<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px">
			<el-form-item prop="teachingPlanName">
				<el-input v-model="queryParams.teachingPlanName" placeholder="请输入教案名称" clearable />
			</el-form-item>

			<el-form-item prop="educationStage">
				<el-select v-model="queryParams.educationStage" placeholder="请选择教育阶段" clearable>
					<el-option v-for="item in stageList" :key="item.dictValue" :label="item.dictLabel"
						:value="item.dictValue" />
				</el-select>
			</el-form-item>
			<el-form-item prop="addType">
				<el-select v-model="queryParams.addType" placeholder="请选择添加类型" clearable>
					<el-option label="原创" value="0" />
					<el-option label="引用" value="1" />
				</el-select>
			</el-form-item>
			<el-form-item prop="createTime">
				<el-date-picker v-model="createTime" type="daterange" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
					range-separator="至" start-placeholder="添加时间" end-placeholder="添加时间" align="right">
				</el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="Refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>

		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5">
				<el-button type="primary" plain @click="handleSearch"
					v-hasPermi="['system:popular:teachingPlan:search']">查找心理教案</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="primary" plain @click="handleAdd"
					v-hasPermi="['system:popular:teachingPlan:add']">添加教案</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="primary" plain @click="clickSyn" v-if="userName == 'admin'">一键同步</el-button>
			</el-col>
		</el-row>

		<el-table v-loading="loading" :data="teachingPlanList" @select="selectVal" @select-all="getSelectAllVal">
			<el-table-column type="selection" width="55" align="center" />
			<el-table-column label="教案名称" align="center" prop="teachingPlanName" />
			<el-table-column label="教案描述" align="center" prop="description" width="300" show-overflow-tooltip/>
			<el-table-column label="教育阶段" align="center" prop="educationStageName" />
			<el-table-column label="添加单位" align="center" prop="orgName" />
			<el-table-column label="添加类型" align="center" prop="addType" />
			<el-table-column label="添加人" align="center" prop="createBy" />
			<el-table-column label="添加时间" align="center" prop="uploadTime" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.uploadTime) }}</span>
				</template>
			</el-table-column>
			<el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="200px">
				<template #default="scope">
					
					<el-button link type="primary" size="small" v-hasPermi="['system:popular:teachingPlan:detail']" @click="handleDetail(scope.row)">查看</el-button>
					<el-button link type="primary" size="small" v-if="scope.row.addType!='原创'" @click="handleCancel(scope.row)">撤销</el-button>
						<el-button link type="primary" v-if="scope.row.addType=='原创'"  size="small" @click="handleUpdate(scope.row)"
							v-hasPermi="['system:popular:teachingPlan:edit']">编辑</el-button>
						<el-button link type="primary" v-if="scope.row.addType=='原创'" size="small" @click="handleDelete(scope.row)"
							v-hasPermi="['popular:teachingPlan:remove']">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
			@pagination="getList" />

	</div>
</template>

<script>
	import {
		listTeachingPlan,
		cancelTeachingPlan,
		delTeachingPlan,
	} from "@/api/system/teachingPlan";
	import {
		getData
	} from "@/api/dictionaryTable";
	import { teachingPlanSynchronize } from "@/api/system/psyCourse";
	import { ElMessageBox } from 'element-plus'
	import { getStorage, setStorage } from "@/utils/auth"
	export default {
		name: "TeachingPlan",
		dicts: ['org_stage'],
		data() {
			return {
				stageList: "",
				// 遮罩层
				loading: true,
				// 总条数
				total: 0,
				// 教案表格数据
				teachingPlanList: [],
				// 查询参数
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					teachingPlanName: null,
					educationStage: null,
				},
				createTime: "",
				tableCheckVal:[],
				userName:getStorage('userName')
			};
		},
		created() {
			this.getList();
		},
		methods: {
			selectVal(rows, row) {
				this.tableCheckVal = rows
			},
			//全选
			getSelectAllVal(val) {
				this.tableCheckVal = val
			},
			clickSyn() {
				let title = ''
				if(this.tableCheckVal.length == 0){
					title = '确认同步所有数据？'
				} else{
					title = '确认同步选择的数据？'
				}
				ElMessageBox.confirm(
					title,
					{
					confirmButtonText: '确认',
					cancelButtonText: '取消',
					type: 'warning',
					}
				).then(() => {
					const idArr = []
					if(this.tableCheckVal.length > 0 ){
						this.tableCheckVal.forEach(item => {
							idArr.push(item.id)
						})
					}
					const ids = idArr.join(',')
					teachingPlanSynchronize({ids:ids}).then(res => {
						this.$message.success('同步成功')
					})
				}).catch(() => {
					title = ''
				})
				
			},
			handleDetail(row){
				this.$router.push({
					path: "teachingPlanDetail",
					query:{
						id:row.id
					}
				});
			},
			handleCancel(row) {
				this.$modal.confirm('是否确认撤销该教案?').then(function() {
					return cancelTeachingPlan(row.id);
				}).then(() => {
					
					this.$modal.msgSuccess("撤销成功");
					this.getList();
				}).catch(() => {});
			},
			
			handleDelete(row) {
				this.$modal.confirm('是否确认删除该教案?').then(function() {
					return delTeachingPlan(row.id);
				}).then(() => {
				
					this.$modal.msgSuccess("删除成功");
						this.getList();
				}).catch(() => {});
			},
			/** 查询教案列表 */
			getList() {
				this.loading = true;

				//教育阶段
				getData("org_stage").then(res => {
					this.stageList = res.data
					listTeachingPlan(this.addDateRange(this.queryParams, this.createTime)).then(response => {
						this.teachingPlanList = response.rows;
						this.total = response.total;
						this.loading = false;
					});
				})


			},


			/** 搜索按钮操作 */
			handleQuery() {
				this.queryParams.pageNum = 1;
				this.getList();
			},
			/** 重置按钮操作 */
			resetQuery() {
				this.resetForm("queryForm");
				this.createTime = []
				this.handleQuery();
			},
			handleSearch(){
				this.$router.push({
					path: "teachingPlanSearch",
					
				});
			},
			/** 新增按钮操作 */
			handleAdd() {
				this.$router.push({
					path: "addTeachingPlan",
					query:{
						type:"0"
					}
				});
				// 
			},
			/** 修改按钮操作 */
			handleUpdate(row) {
				this.$router.push({
					path: "editTeachingPlan",
					query:{
						id:row.id
					}
				});
			},
			/** 提交按钮 */
			submitForm() {
				this.$refs["form"].validate(valid => {
					if (valid) {
						if (this.form.id != null) {
							updateTeachingPlan(this.form).then(response => {
								this.$modal.msgSuccess("修改成功");
								this.open = false;
								this.getList();
							});
						} else {
							addTeachingPlan(this.form).then(response => {
								this.$modal.msgSuccess("新增成功");
								this.open = false;
								this.getList();
							});
						}
					}
				});
			},



		}
	};
</script>