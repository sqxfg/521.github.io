<template>
	<div class="backView">
		<backTop backTitle="绑定推荐量表"></backTop>
		<div class="app-container backfroundNone">

			<el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px" class="mT25">
				<el-form-item prop="name">
					<el-input v-model="queryParams.name" placeholder="请输入量表名称" clearable @keyup.enter="handleQuery" />
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
					<el-button icon="refresh" @click="resetQuery">重置</el-button>
				</el-form-item>
			</el-form>

			<el-table v-loading="loading" ref="tableRef" :data="scaleList" @select="selectVal"
				@select-all="getSelectAllVal">
				<template #empty>
					<div class="empty-box">
						<img class="noDataImage" src="@/assets/images/noData.png" alt="">
						<p class='noData'>暂无数据~</p>
					</div>
				</template>
				<el-table-column type="selection" width="55" align="center" selected />
				<!-- <el-table-column label="" align="center" hidden prop="id" /> -->
				<el-table-column label="量表名称" align="center" prop="name" />
				<el-table-column label="量表介绍" align="center" prop="instruction" show-overflow-tooltip>
					<template #default="scope">
						<div v-html="scope.row.introduce"></div>
					</template>
				</el-table-column>
				<el-table-column label="量表标签" align="center" prop="labelName" />
			</el-table>

			<pagination v-show="total>0" :total="total" v-model:page.sync="queryParams.pageNum"
				v-model:limit.sync="queryParams.pageSize" @pagination="getList" />

			<div slot="footer" class="btnBox" v-if="isAdmin=='1'">
				<el-button @click="close">取 消</el-button>
				<el-button type="primary" @click="submitForm">
					提交
				</el-button>
			</div>
			<div slot="footer" class="btnBox" v-hasRole="['admin']">
				<el-button @click="close">取 消</el-button>
				<el-button type="primary" @click="submitForm">
					提交
				</el-button>
			</div>
		</div>
	</div>
</template>

<script setup>
	import {
		getRemdBindScaleList,
		bindRecommendScaleSubmit
	} from "@/api/system/scale";
	import {
		getTenantName,
		getStorage
	} from '@/utils/auth';
	const scaleList = ref([])

	const {
		proxy
	} = getCurrentInstance();
	const total = ref(0)
	const labelId = ref("")
	const isAdmin = ref("")
	isAdmin.value = proxy.$route.query.isAdmin
	labelId.value = proxy.$route.query.labelId
	const loading = ref(false)
	const selectIds = ref([])
	const queryParams = ref({
		pageNum: 1,
		pageSize: 10,
		name: undefined,
	})
	const tableRef = ref(null);

	//单选操作
	function selectVal(rows, row) {
		let selected = rows.length && rows.indexOf(row) !== -1;

		if (selected == true) {
			// 如果没有row的ID就添加
			if (selectIds.value.indexOf(row.id) < 0) {
				selectIds.value.push(row.id);
			}
		} else {
			selectIds.value.forEach((item, index) => {
				if (item == row.id) {
					selectIds.value.splice(index, 1);
				}
			});
		}
	}
	//全选
	function getSelectAllVal(val) {
		if (val.length == 0) {
			selectIds.value = [];
		} else {
			val.forEach((item) => {
				selectIds.value.push(item.id);
			});
		}
	}

	function resetQuery() {
		proxy.resetForm("queryForm");
		getList()
	}

	function handleQuery() {
		queryParams.value.pageNum = 1;
		getList()
	}

	function getRowKeys(row) {
		return row.id
	}

	function submitForm() {

		if (selectIds.value.length > 3) {
			proxy.$modal.msgError("最多绑定3个绑定量表");
			return false
		}
		let data = {
			id: labelId.value,
			scaleIds: selectIds.value.toString()
		}
		if (!data.scaleIds) {
			proxy.$modal.msgError("请选择绑定量表");
			return false
		}
		bindRecommendScaleSubmit(data).then(res => {
			proxy.$modal.msgSuccess("修改成功");
			close()
		})
	}
	/** 关闭按钮 */
	function close() {
		proxy.$router.go(-1)
		tableRef.value.clearSelection()
	};

	function getList() {
		loading.value = true
		queryParams.value.orgId = getStorage('orgId')
		queryParams.value.id = labelId.value
		getRemdBindScaleList(queryParams.value).then(res => {
			scaleList.value = res.rows;
			proxy.$nextTick(() => {
				if (selectIds.value.length == 0) {
					tableRef.value.clearSelection();
				}
				scaleList.value.forEach(item => {
					selectIds.value.forEach((p, j) => {
						if (item.id == p) {
							tableRef.value.toggleRowSelection(item,
								true); //这步操作是让  页面显示选中的数据
						}
					});
					if (item.recommendId) {
						selectIds.value.push(item.id)
						tableRef.value.toggleRowSelection(item,
							true); //这步操作是让  页面显示选中的数据
					}

				})
			})
			total.value = res.total;
			setTimeout(() => {
				loading.value = false;
			}, 800)
		})
	}
	getList()
</script>
<style lang="scss" scoped>
	.mT25 {
		margin-top: 25px;

	}
	// 表格超出问题
	:deep(.el-scrollbar) {
		max-height: 500px;
		min-height: 100%;
		overflow-y: auto;
	}
	.instructionDiv {
		width: 200px;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
</style>