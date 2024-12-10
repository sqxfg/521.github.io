<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch">
			<el-form-item prop="noticeTitle">
				<el-input v-model="queryParams.noticeTitle" placeholder="请输入公告标题" clearable
					@keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item prop="createBy">
				<el-input v-model="queryParams.createBy" placeholder="请输入操作人员" clearable @keyup.enter="handleQuery" />
			</el-form-item>
			<el-form-item prop="noticeType">
				<el-select v-model="queryParams.noticeType" placeholder="公告类型" clearable>
					<el-option v-for="dict in sys_notice_type" :key="dict.value" :label="dict.label"
						:value="dict.value" />
				</el-select>
			</el-form-item>
			<el-form-item prop="noticeType">
				<el-select v-model="queryParams.noticeType" placeholder="公告类型" clearable>
					<el-option label="未开始" value="0" />
					<el-option label="已发布" value="1" />
					<el-option label="已结束" value="2" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="Refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>

		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5">
				<el-button type="primary" plain @click="handleAdd('0')" v-hasPermi="['system:notice:add']">添加公告</el-button>
			</el-col>

			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>

		<el-table v-loading="loading" :data="noticeList" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="55" align="center" />
			<el-table-column type="index" width="50" align="center" label="序号" />
			<el-table-column label="公告名称" align="center" prop="noticeTitle" :show-overflow-tooltip="true" />
			<el-table-column label="公告类型" align="center" prop="noticeType" width="100">
				<template #default="scope">
					<dict-tag :options="sys_notice_type" :value="scope.row.noticeType" />
				</template>
			</el-table-column>
			<el-table-column label="提醒规则" align="center" show-overflow-tooltip prop="noticeContent" width="500" />
			<el-table-column label="状态" align="center" prop="status" width="100">
				<template #default="scope">
					<dict-tag :options="sys_notice_status" :value="scope.row.status" />
				</template>
			</el-table-column>
			<el-table-column label="发布时间" align="center" prop="createBy" width="100" />
			<el-table-column label="结束时间" align="center" prop="createTime" width="180" />
			<el-table-column label="状态" align="center" prop="createTime" width="180" />
			<el-table-column label="操作" align="center" class-name="small-padding fixed-width">
				<template #default="scope">
					<el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row,'2')"
						v-hasPermi="['system:notice:edit']">查看</el-button>
					<el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row,'1')"
						v-hasPermi="['system:notice:edit']">修改</el-button>
					<el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)"
						v-hasPermi="['system:notice:remove']">撤销</el-button>
				</template>
			</el-table-column>
		</el-table>

		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />

		<addNoticeView :rightDrawer="open" :type="type" :row="row"></addNoticeView>
	</div>
</template>

<script setup name="Notice">
	import {
		listNotice,
		getNotice,
		delNotice,
		addNotice,
		updateNotice
	} from "@/api/system/notice";
	import addNoticeView from "./addNotice";
	const {
		proxy
	} = getCurrentInstance();
	const {
		sys_notice_status,
		sys_notice_type
	} = proxy.useDict("sys_notice_status", "sys_notice_type");

	const noticeList = ref([]);
	const open = ref(false);
	const loading = ref(true);
	const showSearch = ref(true);
	const ids = ref([]);
	const single = ref(true);
	const multiple = ref(true);
	const total = ref(0);
	const type = ref("0"); //0为添加1编辑
	const row = ref({}); 

	const data = reactive({
		form: {},
		queryParams: {
			pageNum: 1,
			pageSize: 10,
			noticeTitle: undefined,
			createBy: undefined,
			status: undefined
		},
		rules: {
			noticeTitle: [{
				required: true,
				message: "公告标题不能为空",
				trigger: "blur"
			}],
			noticeType: [{
				required: true,
				message: "公告类型不能为空",
				trigger: "change"
			}]
		},
	});

	const {
		queryParams,
		form,
		rules
	} = toRefs(data);

	/** 查询公告列表 */
	function getList() {
		loading.value = true;
		listNotice(queryParams.value).then(response => {
			noticeList.value = response.rows;
			total.value = response.total;
			loading.value = false;
		});
	}
	/** 取消按钮 */
	function cancel() {
		open.value = false;
		reset();
	}
	/** 表单重置 */
	function reset() {
		form.value = {
			noticeId: undefined,
			noticeTitle: undefined,
			noticeType: undefined,
			noticeContent: undefined,
			status: "0"
		};
		proxy.resetForm("noticeRef");
	}
	/** 搜索按钮操作 */
	function handleQuery() {
		queryParams.value.pageNum = 1;
		getList();
	}
	/** 重置按钮操作 */
	function resetQuery() {
		proxy.resetForm("queryRef");
		handleQuery();
	}
	/** 多选框选中数据 */
	function handleSelectionChange(selection) {
		ids.value = selection.map(item => item.noticeId);
		single.value = selection.length != 1;
		multiple.value = !selection.length;
	}
	/** 新增按钮操作 */
	function handleAdd(typeVal) {
		type.value=typeVal
		reset();
		open.value = true;
	}
	/**修改按钮操作 */
	function handleUpdate(row,typeVal) {
		reset();
		open.value = true;
		row.value=row
		type.value=typeVal
		// const noticeId = row.noticeId || ids.value;
		// getNotice(noticeId).then(response => {
		// 	form.value = response.data;
		// 	open.value = true;
		// });
	}
	/** 提交按钮 */
	function submitForm() {
		proxy.$refs["noticeRef"].validate(valid => {
			if (valid) {
				if (form.value.noticeId != undefined) {
					updateNotice(form.value).then(response => {
						proxy.$modal.msgSuccess("修改成功");
						open.value = false;
						getList();
					});
				} else {
					addNotice(form.value).then(response => {
						proxy.$modal.msgSuccess("新增成功");
						open.value = false;
						getList();
					});
				}
			}
		});
	}
	/** 删除按钮操作 */
	function handleDelete(row) {
		const noticeIds = row.noticeId || ids.value
		proxy.$modal.confirm('是否确认删除公告编号为"' + noticeIds + '"的数据项？').then(function() {
			return delNotice(noticeIds);
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("删除成功");
		}).catch(() => {});
	}

	getList();
</script>