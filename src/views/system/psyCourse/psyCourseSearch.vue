<template>
	<div class="backView">
		<backTop backTitle="查找心理课程"></backTop>
		<div class="app-container backfroundNone">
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
					<el-button type="warning" plain @click="handleUse('')">批量引用</el-button>
				</el-col>
			</el-row>


			<el-table v-loading="loading" :data="courseList" :row-style="getRowStyle" @selection-change="selectAllVal">
				<el-table-column type="selection" width="55" :selectable="checkSelectable" align="center" />
				<el-table-column label="课程名称" align="center" prop="teachingPlanName" />
				<el-table-column label="课程简介" align="center" prop="description" />
				<el-table-column label="添加单位" align="center" prop="orgName" />
				<el-table-column label="添加时间" align="center" prop="uploadTime" width="180">
					<template #default="scope">
						<span>{{ parseTime(scope.row.uploadTime) }}</span>
					</template>
				</el-table-column>

				<el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="200px">
					<template #default="scope">
<!-- isYinyong 0 没引用 -->
						<el-button link type="primary" size="small" v-if="scope.row.isYinyong=='0'" v-hasPermi="['system:psyCourse:psyCourseDetail']"
							@click="handleDetail(scope.row)">查看</el-button>
						<el-button link type="primary" size="small" v-if="scope.row.isYinyong=='0'" @click="handleUse(scope.row)">引用</el-button>
						<el-button link type="primary" v-else size="small" >已引用</el-button>
					</template>
				</el-table-column>
			</el-table>

		
		<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
			@pagination="getList" />

		</div>
	</div>
</template>

<script>
	import {
		listCourse,
		cancelCourse,
		changeCourseStatus
	} from "@/api/system/psyCourse";
	import {
		getData
	} from "@/api/dictionaryTable";
  import {
    getStorage,
  } from '@/utils/auth'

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
				ids:[],
        stage:""
			};
		},
		created() {
      this.stage = getStorage("stage")
      if (this.stage != null && this.stage != "" && this.stage != undefined) {
        this.queryParams.educationStage = this.stage
      }
      console.log(this.stage)
			this.getList();
		},
		methods: {
			checkSelectable(row,rowIndex) {
				return row.isYinyong == 0;
			},
			getRowStyle({
				row,
				rowIndex
			}) {
				// 判断条件：当年龄大于 25 时，为该行添加背景色
				if (row.isYinyong != 0) {
					return {
						'color': '#A8A8A8'
					};
				}
				return {};
			},
			handleDetail(row) {
				
				this.$router.push({
					path: "psyCourseDetail",
					query:{
						id:row.id
					}
				});
			},

			selectAllVal(e){
				this.ids=[]
				e.forEach(item=>{
					this.ids.push(item.id)
				})
			},
			handleNoUse(row){
				this.$modal.confirm('是否确认撤销该课程?').then(function() {
					return cancelCourse(row.id);
				}).then(() => {
					this.$modal.msgSuccess("撤销成功");
					this.getList();
				}).catch(() => {});
			},
			handleUse(row) {
				if(row){
					this.$modal.confirm('是否确认引用该课程?').then(function() {
						return changeCourseStatus(row.id);
					}).then(() => {
						this.$modal.msgSuccess("引用成功");
						this.getList();
					}).catch(() => {});
				}else{
					if(this.ids.length<1){
						this.$modal.msgError("请先选中数据！");
					}else{
						let ids=this.ids.join(",")
						
						this.$modal.confirm('是否确认引用所选中的课程?').then(function() {
							return changeCourseStatus(ids);
						}).then(() => {
							this.$modal.msgSuccess("引用成功");
							this.getList();
						}).catch(() => {});
					}
				}
				
			},
			/** 查询课程列表 */
			getList() {
				this.loading = true;
				//教育阶段
				getData("org_stage").then(res => {
					this.stageList = res.data
					this.queryParams.searchValue = "yes"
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
		}
	};
</script>