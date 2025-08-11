<template>
	<div class="backView">
		<backTop backTitle="查找心理教案"></backTop>
		<div class="app-container backfroundNone">
			<el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px">
				<el-form-item prop="teachingPlanName">
					<el-input v-model="queryParams.teachingPlanName" placeholder="请输入教案名称" clearable />
				</el-form-item>

<!--				<el-form-item prop="educationStage">-->
<!--					<el-select v-model="queryParams.educationStage" placeholder="请选择教育阶段" clearable>-->
<!--						<el-option v-for="item in stageList" :key="item.dictValue" :label="item.dictLabel"-->
<!--							:value="item.dictValue" />-->
<!--					</el-select>-->
<!--				</el-form-item>-->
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


			<el-table v-loading="loading" :data="teachingPlanList" :row-style="getRowStyle" @selection-change="selectAllVal">
				<el-table-column type="selection" :selectable="checkSelectable" width="55" align="center" />
				<el-table-column label="教案名称" align="center" prop="teachingPlanName" />
				<el-table-column label="教案描述" align="center" prop="description" />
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
						<!-- isYinyong 0 没引用 -->
						<el-button link type="primary" size="small" v-if="scope.row.isYinyong=='0'"
							v-hasPermi="['system:popular:teachingPlan:detail']"
							@click="handleDetail(scope.row)">查看</el-button>
						<el-button link type="primary" size="small" v-if="scope.row.isYinyong=='0'"
							@click="handleUse(scope.row)">引用</el-button>
						<el-button link type="primary" v-else size="small" disabled>已引用</el-button>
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
		listTeachingPlan,
		cancelTeachingPlan,
		changeTeachingPlanStatus
	} from "@/api/system/teachingPlan";
	import {
		getData
	} from "@/api/dictionaryTable";
  import {
    getStorage,
  } from '@/utils/auth'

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
					// educationStage: null,
				},
				createTime: "",
				ids: [],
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
					path: "teachingPlanDetail",
					query: {
						id: row.id
					}
				});
			},

			selectAllVal(e) {
				this.ids = []
				console.log(e,"??");
				e.forEach(item => {
					this.ids.push(item.id)
				})
			},
			handleNoUse(row) {
				this.$modal.confirm('是否确认撤销该教案?').then(function() {
					return cancelTeachingPlan(row.id);
				}).then(() => {
					this.$modal.msgSuccess("撤销成功");
					this.getList();
				}).catch(() => {});
			},
			handleUse(row) {
				if (row) {
					this.$modal.confirm('是否确认引用该教案?').then(function() {
						return changeTeachingPlanStatus(row.id);
					}).then(() => {
						this.$modal.msgSuccess("引用成功");
						this.getList();
					}).catch(() => {});
				} else {
					if (this.ids.length < 1) {
						this.$modal.msgError("请先选中数据！");
					} else {
						let ids = this.ids.join(",")
						console.log(this.ids, this.ids.join(","), "this.ids");
						this.$modal.confirm('是否确认引用所选中的教案?').then(function() {
							return changeTeachingPlanStatus(ids);
						}).then(() => {
							this.$modal.msgSuccess("引用成功");
							this.getList();
						}).catch(() => {});
					}
				}

			},
			/** 查询教案列表 */
			getList() {
				this.loading = true;
				//教育阶段
				getData("org_stage").then(res => {
					this.stageList = res.data
					this.queryParams.searchValue = "yes"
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
		}
	};
</script>