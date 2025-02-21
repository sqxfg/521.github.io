<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px">
			<el-form-item prop="teachingPlanName">
				<el-input v-model="queryParams.teachingPlanName" placeholder="请输入课程名称" clearable />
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
					v-hasPermi="['system:psyCourse:psyCourseSearch']">查找心理课程</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button type="primary" plain @click="handleAdd"
					v-hasPermi="['system:psyCourse:addPsyCourse']">添加课程</el-button>
			</el-col>


		</el-row>

		<el-table v-loading="loading" :data="courseList" >
			<el-table-column type="selection" width="55" align="center" />
			<el-table-column label="课程名称" align="center" prop="teachingPlanName" />
			<el-table-column label="课程简介" align="center" prop="description" width="300" show-overflow-tooltip/>

			<el-table-column label="添加单位" align="center" prop="orgName" />
			<el-table-column label="课程类型" align="center" prop="addType" />
			<el-table-column label="添加人" align="center" prop="createBy" />
			<el-table-column label="添加时间" align="center" prop="uploadTime" width="180">
				<template #default="scope">
					<span>{{ parseTime(scope.row.uploadTime) }}</span>
				</template>
			</el-table-column>

			<el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="200px">
				<template #default="scope">
					
					<el-button link type="primary" size="small" v-hasPermi="['system:psyCourse:psyCourseDetail']" @click="handleDetail(scope.row)">查看</el-button>
					<el-button link type="primary" size="small" v-if="scope.row.addType!='原创'" @click="handleCancel(scope.row)">撤销</el-button>
						<el-button link type="primary" v-if="scope.row.addType=='原创'"  size="small" @click="handleUpdate(scope.row)"
							v-hasPermi="['system:psyCourse:editPsyCourse']">编辑</el-button>
						<el-button link type="primary" v-if="scope.row.addType=='原创'" size="small" @click="handleDelete(scope.row)"
							>删除</el-button>
				</template>
			</el-table-column>
		</el-table>

		<pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
			@pagination="getList" />

	</div>
</template>

<script>
	import {
		listCourse,
		cancelCourse,
		delCourse,
	} from "@/api/system/psyCourse";
	import {
		getData
	} from "@/api/dictionaryTable";

	export default {
		data() {
			return {
				stageList: "",
				// 遮罩层
				loading: true,
				// 总条数
				total: 0,
				// 课程表格数据
				courseList: [],
				// 查询参数
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					teachingPlanName: null,
				},
				createTime: "",

			};
		},
		created() {
			this.getList();
		},
		methods: {
			handleDetail(row){
				this.$router.push({
					path: "psyCourseDetail",
					query:{
						id:row.id
					}
				});
			},
			handleCancel(row) {
				this.$modal.confirm('是否确认撤销该课程?').then(function() {
					return cancelCourse(row.id);
				}).then(() => {
					
					this.$modal.msgSuccess("撤销成功");
					this.getList();
				}).catch(() => {});
			},
			
			handleDelete(row) {
				this.$modal.confirm('是否确认删除该课程?').then(function() {
					return delCourse(row.id);
				}).then(() => {
				
					this.$modal.msgSuccess("删除成功");
						this.getList();
				}).catch(() => {});
			},
			/** 查询课程列表 */
			getList() {
				this.loading = true;

				//教育阶段
				getData("org_stage").then(res => {
					this.stageList = res.data
					listCourse(this.addDateRange(this.queryParams, this.createTime)).then(response => {
						this.courseList = response.rows;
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
					path: "psyCourseSearch",
					
				});
			},
			/** 新增按钮操作 */
			handleAdd() {
				this.$router.push({
					path: "addPsyCourse",
					query:{
						type:"0"
					}
				});
				// 
			},
			/** 修改按钮操作 */
			handleUpdate(row) {
				this.$router.push({
					path: "editPsyCourse",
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
							updateCourse(this.form).then(response => {
								this.$modal.msgSuccess("修改成功");
								this.open = false;
								this.getList();
							});
						} else {
							addCourse(this.form).then(response => {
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