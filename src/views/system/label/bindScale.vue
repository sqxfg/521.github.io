<template>
	<div class="app-container">
		<backTop backTitle="绑定量表"></backTop>
		<el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px" class="mT25">
			<el-form-item prop="name">
				<el-input v-model="queryParams.name" placeholder="请输入量表名称" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table v-loading="loading" ref="tableRef" :data="scaleList" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="55" align="center" selected />
			<!-- <el-table-column label="" align="center" hidden prop="id" /> -->
			<el-table-column label="量表名称" align="center" prop="name" />
			<el-table-column label="量表介绍" align="center" prop="instruction" show-overflow-tooltip>
				<template #default="scope">
					<div v-html="scope.row.instruction"></div>
				</template>
			</el-table-column>
			<el-table-column label="量表标签" align="center" prop="labelName" />

		</el-table>

		<pagination v-show="total>0" :total="total" v-model:page.sync="queryParams.pageNum"
			v-model:limit.sync="queryParams.pageSize" @pagination="getList" />
		<div slot="footer" class="btnBox">
			<el-button type="primary" @click="submitForm">
				<span>提交</span>
			</el-button>
			<el-button @click="close">取 消</el-button>
		</div>
	</div>
</template>

<script setup>
	import {
		listScale,
		bindScaleSubmit
	} from "@/api/system/scale";
	const scaleList = ref([])

	const {
		proxy
	} = getCurrentInstance();
	const total = ref(0)
	const labelId = ref("")
	labelId.value=proxy.$route.query.labelId
	const loading = ref(false)
	const selectIds = ref('')
	const queryParams = ref({
		pageNum: 1,
		pageSize: 10,
		name: undefined,
	})
	const tableRef = ref(null);

	function handleSelectionChange(val) {
		let arrIds = [];
		val.forEach((item, i) => {
			arrIds.push(item.id)
		})
		selectIds.value = arrIds.toString();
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
		let data = {
			id: labelId.value,
			scaleIds: selectIds.value
		}
		if (!data.scaleIds) {
			proxy.$modal.msgError("请选择绑定量表");
			return false
		}
		bindScaleSubmit(data).then(res => {
			proxy.$modal.msgSuccess("修改成功");
			close()
		})
	}
	/** 关闭按钮 */
	function close() {
		proxy.$router.go(-1)
	};

	function getList() {
		listScale(queryParams.value).then(res => {
			scaleList.value = res.rows;
			nextTick(() => {
				scaleList.value.forEach(row => {
					if (row.labelId.indexOf(labelId.value) > -1) {
						tableRef.value.toggleRowSelection(row, true);
					}

				})
				total.value = res.total;
				loading.value = false;
			})
		})
	}
	getList()
</script>
<style lang="scss">
	.mT25 {
		margin-top: 25px;

	}

	.instructionDiv {
		width: 200px;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
</style>