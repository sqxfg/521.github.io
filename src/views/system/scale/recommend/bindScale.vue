<template>
	<el-drawer :model-value="opening" size="calc(100%)" title="量表绑定" modal-class="custom-drawer-modal" @close="close">
		<el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px">
			<el-form-item prop="name">
				<el-input v-model="queryParams.name" placeholder="请输入量表名称" clearable @keyup.enter="handleQuery"
					style="width: 200px" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table v-loading="loading" ref="tableRef" :data="scaleList" @select="selectVal"
			@select-all="getSelectAllVal" row-key="id">
			<el-table-column type="selection" width="55" align="center"   reserve-selection/>
			<!-- <el-table-column label="" align="center" hidden prop="id" /> -->
			<el-table-column label="量表名称" align="center" prop="name" />
			<el-table-column label="量表标签" align="center" prop="labelName" />
			<el-table-column label="量表介绍" align="center" prop="instruction">
				<template #default="scope">
					<el-popover effect="light" trigger="hover" placement="top" width="300">
						<template #default>
							<div>{{ scope.row.instruction }}</div>
						</template>
						<template #reference>
							<div class="instructionDiv">{{ scope.row.instruction }}</div>
						</template>
					</el-popover>
				</template>
			</el-table-column>
		</el-table>

		<Pagination v-if="total>0" :total="total" v-model:page.sync="queryParams.pageNum"
			v-model:limit.sync="queryParams.pageSize" @pagination="getList" />
		<div slot="footer" class="dialog-footer" style="margin-top: 100px;display: flex;justify-content: end;">
			<el-button :loading="loading" type="primary" @click="submitForm">
				<span v-if="!loading">提交</span>
				<span v-else>提交中...</span>
			</el-button>
			<el-button @click="close">取 消</el-button>
		</div>
	</el-drawer>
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
	const props = defineProps({
		opening: Boolean,
		labelId: String
	})
	const emit = defineEmits(['update:opening'])
	const {
		proxy
	} = getCurrentInstance();
	const total = ref(0)
	const {
		opening,
		labelId
	} = toRefs(props)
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
		emit('update:opening', !opening)
		tableRef.value.clearSelection()
	};

	function getList() {
		queryParams.value.orgId = getStorage('orgId')
		queryParams.value.id = labelId.value
		getRemdBindScaleList(queryParams.value).then(res => {
			scaleList.value = res.rows;
			total.value = res.total;
			loading.value = false;
			proxy.$nextTick(() => {
				if (selectIds.value.length == 0) {
					tableRef.value.clearSelection();
				}
				scaleList.value.forEach(item => {
					selectIds.value.forEach((p, j) => {
						console.log(item.id, p, "value");
						if (item.id == p) {
							tableRef.value.toggleRowSelection(item,
								true); //这步操作是让  页面显示选中的数据
						}
					});
					if (item.recommendId ) {
						tableRef.value.toggleRowSelection(item,
							true); //这步操作是让  页面显示选中的数据
					}
					
				})
			})


		})
	}
	// getList()
	watchEffect(() => {
		if (labelId.value) {
			getList()
		}
	})
</script>
<style lang="scss">
	.addScaleForm {

		.el-input,
		.el-textarea {
			width: 350px;
		}
	}

	.instructionDiv {
		width: 200px;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
</style>