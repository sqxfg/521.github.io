<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px" @submit.native.prevent>
			<el-form-item prop="name">
				<el-input v-model="queryParams.name" placeholder="请输入标签名称" clearable @clear="handleClear"
					style="width: 200px;" @keyup.enter="searchFun" />
			</el-form-item>
			<el-form-item>
				<div>
					<el-button type="primary" icon="Search" @click="searchFun">搜索</el-button>
					<el-button icon="refresh" @click="resetQuery">重置</el-button>
				</div>
			</el-form-item>
			<el-row class="mb8">
				<el-button type="primary" plain @click="addFun" v-hasPermi="['system:fields:add']">添加字段</el-button>
			</el-row>
		</el-form>
		<el-table :data="tableList" style="width: 100%">
			<el-table-column prop="name" align="center" label="字段名称" />
			<el-table-column prop="types" align="center" label="控件名称">
				<template #default="scope">
					<div v-for="item in control_type">
						<div v-if="item.value == scope.row.types">
							{{item.label}}
						</div>
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="required" align="center" label="是否必填">
				<template #default="scope">
					<p v-if="scope.row.required=='0'">是</p>
					<p v-else>否</p>
				</template>
			</el-table-column>
			<el-table-column prop="createTime" align="center" label="添加时间" />
			<el-table-column label="操作" align="center" class-name="small-padding fixed-width">
				<template #default="scope">
					<div v-if="adminStatus||scope.row.enter=='1'">
						<el-button link type="primary" @click="handleUpdate(scope.row)">修改</el-button>
						<el-button link type="primary" @click="handleDelete(scope.row)">删除</el-button>
					</div>

				</template>
			</el-table-column>
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />
		<!-- 添加-->
		<el-drawer :title="title" v-model="open" size="500px" @close="handleClose" @open="openDrawer"
			modal-class="custom-drawer-modal">
			<el-form ref="formAdd" :model="addform" label-width="80px" :rules="rules">
				<el-form-item label="字段名称:" label-width="90" prop="name" required>
					<el-input v-model="addform.name" placeholder="请输入字段名称" />
				</el-form-item>
				<el-form-item label="引用控件:" label-width="90" required prop="TYPES">
					<el-select v-model="addform.TYPES" style="width: 100%;" @change="selectChange">
						<el-option v-for="dict in control_type" :key="dict.value" :value="dict.value"
							:label="dict.label">{{ dict.label }}</el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="提示说明:" label-width="90" prop="reminder">
					<el-input v-model="addform.reminder" placeholder="请输入字段名称" />
				</el-form-item>
				<el-form-item label="对应字段名:" label-width="90" prop="labelName" v-hasPermi="['system:fields:showInput']">
					<el-input v-model="addform.labelName" placeholder="请输入字段名称" />
				</el-form-item>
				<div v-if="addform.TYPES=='radio'||addform.TYPES=='checkbox'">
					<el-form-item v-for="(item,index) in optionArr" label="选择项:" label-width="90" prop="content">
						<el-input style="width:calc(100% - 50px);" v-model="item.content"
							:placeholder="'请输入选项'+(index+1)" />
						<el-button link type="primary" @click="handleDeleteSelect(index)">删除</el-button>
					</el-form-item>
					<div class="add-box">
						<el-button link type="primary" @click="handleAddSelect">添加选项</el-button>
					</div>

				</div>
				<div v-show="addform.TYPES=='date'">
					<el-form-item label="实例展示:" label-width="90">
						<el-date-picker type="date" placeholder="Pick a day" />
					</el-form-item>
				</div>
				<div v-show="addform.TYPES=='daterange'">
					<el-form-item label="实例展示:" label-width="90">
						<el-date-picker v-model="value1" type="daterange" range-separator="To" start-placeholder="开始时间"
							end-placeholder="结束时间" placeholder="Pick a day" />
					</el-form-item>
				</div>
				<div v-show="addform.TYPES=='datetime'">
					<el-form-item label="实例展示:" label-width="90">
						<el-date-picker v-model="value2" type="datetime" placeholder="Pick a day" />
					</el-form-item>
				</div>
				<div v-show="addform.TYPES=='datetimerange'">
					<el-form-item label="实例展示:" label-width="90">
						<el-date-picker v-model="value3" range-separator="To" start-placeholder="开始时间"
							end-placeholder="结束时间" type="datetimerange" placeholder="Pick a day" />
					</el-form-item>
				</div>
				<el-form-item label="是否必填:" label-width="90" prop="required">
					<el-switch v-model="required" @change="switchChange" active-text="是" inactive-text="否" />
				</el-form-item>
			</el-form>
			<div slot="footer" class="dialog-footer" style="margin-top: 100px;">
				<el-button :loading="loading" type="primary" @click="submitForm">
					<span v-if="!loading">提交</span>
					<span v-else>提交中...</span>
				</el-button>
				<el-button @click="cancel">取 消</el-button>
			</div>
		</el-drawer>

	</div>
</template>

<script setup>
	import {
		fieldList,
		addFields,
		delFields,
		updateFields
	} from "@/api/system/organ"
	import {
		getStorage
	} from "@/utils/auth"
	import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
	const adminStatus = computed(() => userStore.adminStatus)
	import {
		ref
	} from "vue";
	const {
		proxy
	} = getCurrentInstance();
	const {
		control_type
	} = proxy.useDict("control_type")

	const queryParams = ref({
		hostId: getStorage("orgId"),
		pageNum: 1,
		pageSize: 10,
		name: undefined,
		enter: 1
	})
	const value0 = ref('')
	const value1 = ref([])
	const value2 = ref('')
	const value3 = ref([])
	const title = ref("添加字段");
	const customTitle = ref("")
	const open = ref(false)
	const total = ref(0)
	const tableList = ref([]);
	const loading = ref(false)
	const selectVal = ref("")
	const optionArr = ref([])
	const required = ref(false)
	const rowId = ref('')
	const addform = ref({
		name: undefined,
		types: undefined,
		TYPES: undefined,
		reminder: undefined,
		labelName: undefined,
		required: undefined
	})
	const rules = {
		name: [{
			required: true,
			message: "字段名称不能为空",
			trigger: "blur"
		}],
		TYPES: [{
			required: true,
			message: "引用控件不能为空",
			trigger: "blur"
		}],

	}
	const handleUpdate = (e) => {
		rowId.value = e.id;
		open.value = true
		title.value = "修改字段"
		addform.value = e;
		addform.value.TYPES = e.types;
		optionArr.value = []
		let arr = []
		if (e.content) {
			arr = e.content.split("#")
			arr.forEach((item, index) => {
				if (item) {
					optionArr.value.push({
						'content': item
					})
				}
			})
		}

	}
	const handleDelete = (e) => {
		proxy.$modal.confirm('确定要删除改数据项？').then(function() {
			return delFields(e.id);
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("删除成功");
		}).catch(() => {});
	}
	const resetQuery = () => {
		proxy.resetForm("queryForm");
		getList();
	}
	const searchFun = () => {
		queryParams.value.pageNum = 1;
		getList();
	}
	const addFun = () => {
		title.value = "添加字段库"
		reset()
		open.value = true;
	}
	const switchChange = (val) => {
		addform.value.required = val ? "0" : "1";
	}
	const handleClear = () => {
		proxy.resetForm("queryForm");
		queryParams.value.pageNum = 1;
		getList();
	}
	const submitForm = () => {

		proxy.$refs["formAdd"].validate(valid => {
			if (valid) {
				const optionStr = ref('')
				let arr = []
				addform.value.hostId = getStorage("orgId")
				addform.value.types = addform.value.TYPES
				if (selectVal.value == "radio" || selectVal.value == "checkbox") {
					if (optionArr.value.length < 1) {
						proxy.$modal.msgError("选择项至少一条！")
						return false
					} else {
						optionArr.value.forEach((item, index) => {

							arr.push(item.content)
						})
					}
				}

				if (arr.filter(item => item != '').length != arr.length) {
					proxy.$modal.msgError("选择项不能为空！")
					return false
				}
				optionStr.value = arr.join("#")
				addform.value.content = optionStr.value
				if (rowId.value) {
					updateFields(addform.value).then(res => {
						proxy.$modal.msgSuccess("修改成功");
						open.value = false;
						getList()
					})
				} else {
					addFields(addform.value).then(res => {
						proxy.$modal.msgSuccess("新增成功");
						open.value = false;
						getList()
					})
				}


			}
		})
	}
	const cancel = () => {
		open.value = false;
		reset()
	}

	const openDrawer = () => {

		if (title.value == "修改字段") {

			let optionStr = []
			let arr = []
			if (addform.value.TYPES == "radio" || addform.value.TYPES == "checkbox") {
				if (optionArr.value.length < 1) {
					proxy.$modal.msgError("选择项至少一条！")
				} else {
					optionArr.value.forEach((item, index) => {
						if (!item.content) {
							proxy.$modal.msgError("选择项不能为空！")
						}
						arr.push(item.content)
					})
				}
			}
			optionStr.value = arr.join("#")
			addform.value.content = optionStr.value
			selectVal.value = addform.value.TYPES
		}

	}
	const handleClose = () => {
		open.value = false;
	}
	const selectChange = (val) => {
		nextTick(() => {
			selectVal.value = val;
			optionArr.value = [{
				'content': ''
			}]
		})
	}
	const handleDeleteSelect = (index) => {
		optionArr.value.splice(index, 1)
	}
	const handleAddSelect = () => {
		optionArr.value.push({
			'content': ''
		})
	}

	function reset() {
		addform.value = {
			name: undefined,
			types: undefined,
			TYPES: undefined,
			reminder: undefined,
			labelName: undefined,
			required: undefined
		};
		rowId.value = '';
		optionArr.value = []
		proxy.resetForm("formAdd");
	};

	function getList() {
		fieldList(queryParams.value).then(res => {
			tableList.value = res.rows
			total.value = res.total
		})
	}
	getList()
</script>

<style scoped>
	.add-box {
		width: 100%;
		display: flex;
		justify-content: center;
	}
</style>