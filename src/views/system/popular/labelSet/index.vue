<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryFormRef" :inline="true" v-show="showSearch" label-width="68px"
			@submit.native.prevent>
			<el-form-item prop="name">
				<el-select v-model="queryParams.name" placeholder="请选择标签">
					<el-option v-for="item in labelList" :key="item.id" :label="item.name" :value="item.name" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row class="mb8">
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<el-table :data="tableList" style="width: 100%" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="50" align="center" />
			<el-table-column type="index" width="50" align="center" label="序号" />
			<el-table-column prop="name" align="center" label="标签">
			</el-table-column>
			<el-table-column prop="typeLabel" align="center" label="来源">
			</el-table-column>
			<el-table-column prop="note" align="center" label="备注" />
			<el-table-column prop="top" align="center" label="标签状态">
				<template #default="scope">
					<p v-for="(item,index) in sys_popular_science_enable">{{item.value==scope.row.enable?item.label:''}}
					</p>
				</template>
			</el-table-column>
			<el-table-column label="操作" align="center" width="200" class-name="small-padding fixed-width">
				<template #default="scope">
					<el-switch v-model="scope.row.enableStatus" @change="handleSwitchChange(scope.row)"></el-switch>
				</template>
			</el-table-column>
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />
	</div>
</template>

<script setup>
	import {
		getLabelList
	} from "@/api/system/scale"
	import {
		getlabelSetList,
		labelDisabled,
		labelEnable
	} from "@/api/system/popularScience"
	import {
		getStorage,
		getToken
	} from '@/utils/auth'
	import popularInfo from "../content/popularInfo"
	const {
		proxy
	} = getCurrentInstance();
	const {
		popular_science_type,
		sys_software_brand,
		popular_science_top,
		sys_popular_science_enable,
		org_nature
	} = proxy.useDict("popular_science_type", "sys_software_brand", "org_nature", "popular_science_top",
		"sys_popular_science_enable")
	const queryParams = ref({
		pageNum: 1,
		pageSize: 10,
		name: undefined,
	})
	const addform = ref({
		title: undefined,
		orgId: getStorage("orgId"), //单位ID
	})
	const InfoSource = ref("handpick")
	const openInfo = ref(false)
	const tableRowId = ref('')
	const pickerVal = ref('')
	const addHandpickList = ref([])
	const labelList = ref([])
	const total = ref(0)
	const open = ref(false)
	const showSearch = ref(true)
	const tableList = ref([])
	const handpickIds = ref([])
	const loading = ref(false)
	//方法区域========================================================
	const inputClear = () => {
		proxy.resetForm("queryFormRef");
		queryParams.value.pageNum = 1;
		getList();
	}
	const handleQuery = () => {
		queryParams.value.pageNum = 1;
		getList();
	}
	const resetQuery = () => {
		proxy.resetForm("queryFormRef");
		queryParams.value.pageNum = 1;
		getList();
	}
	const handleSelectionChange = () => {

	}
	const reset = () => {
		addform.value = {
			title: undefined,
			orgId: getStorage("orgId")
		}
		proxy.resetForm("addformRef");
	}
	const handleSwitchChange = (el) => {
		let data = {
			labelId: el.labelId, //标签ID
			orgId: getStorage('orgId') //单位ID
		}
		if (el.enable == '0') {
			proxy.$modal.confirm('确认禁用该标签？').then(function() {
				return labelDisabled(data)
			}).then(() => {
				getList();
				proxy.$modal.msgSuccess("禁用成功");
			}).catch(() => {
				getList();
			});

		} else {
			proxy.$modal.confirm('确认启用该标签？').then(function() {
				return labelEnable(el.id)
			}).then(() => {
				getList();
				proxy.$modal.msgSuccess("启用成功");
			}).catch(() => {
				getList();
			});
		}

	}
	const handleLook = (e) => {
		tableRowId.value = e.id
		openInfo.value = true;

	}
	const handleCloseInfo = () => {
		openInfo.value = false;
	}
	const getLabelLists = () => {
		let data = {
			orgId: getStorage('orgId')
		}
		getLabelList(data).then(res => {
			labelList.value = res.rows
		})
	}
	const getList = () => {
		getlabelSetList(queryParams.value).then(res => {
			total.value = res.total
			tableList.value = res.rows
			res.rows.forEach(item => {
				item.enableStatus = item.enable == '0' ? true : false

			})
		})
	}
	getList()
	getLabelLists()
</script>

<style>
</style>