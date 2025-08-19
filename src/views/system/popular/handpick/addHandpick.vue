<template>
	<div class="backView">
		<backTop backTitle="添加精选"></backTop>
		<div class="app-container backfroundNone">

			<el-form :model="addform" ref="queryFormRef" :inline="true" v-show="showSearch" label-width="68px"
				class="mt20" @submit.native.prevent>

				<el-form-item prop="title">
					<el-input v-model="addform.title" placeholder="请输入标题名称" clearable @keyup.enter="handleAddQuery" />
				</el-form-item>
				<el-form-item>
					<el-button type="primary" icon="Search" @click="handleAddQuery">搜索</el-button>
					<el-button icon="refresh" @click="resetQuery">重置</el-button>
				</el-form-item>
			</el-form>
			<el-row class="mb8">
				<right-toolbar v-model:showSearch="showSearch" @queryTable="getAddhandpickList"></right-toolbar>
			</el-row>
			<el-table :data="addHandpickList" style="width: 100%">
				<el-table-column prop="title" label="标题" />
				<el-table-column prop="typeLabel" label="类型" />
				<el-table-column prop="createTime" label="时间" />
				<el-table-column prop="city" label="是否加入">
					<template #default="scope">
						<el-switch v-model="scope.row.handpickStatus"
							@change="handleSwitchChange(scope.row)"></el-switch>
					</template>
 
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="addform.pageNum" v-model:limit="addform.pageSize"
				@pagination="getAddhandpickList" />
			<div slot="footer" class="btnBox">

				<el-button @click="cancel">取 消</el-button>
				<el-button type="primary" @click="submitForm">保存
				</el-button>
			</div>
		</div>
	</div>
</template>

<script setup>
	import {
		addhandpickList,
		addPopularHandpick
	} from "@/api/system/popularScience"
	import {
		getStorage,
		getToken
	} from '@/utils/auth'
	const {
		proxy
	} = getCurrentInstance();

	const showSearch = ref(true)
	const total = ref(0)
	const handpickIds = ref([])
	const addform = ref({
		title: undefined,
		orgId: getStorage("orgId"), //单位ID
		pageNum: 1,
		pageSize: 10
	})
	const addHandpickList = ref([])
	const handleSwitchChange = (el) => {
		el.handpickval = el.handpick == '1' ? '0' : '1'
		handpickIds.value.push(el)
	}
	const cancel = () => {
		proxy.$router.go(-1)
	}
	const submitForm = () => {
		let Arr = Array.from(new Set(handpickIds.value))
		let sendData = []
		Arr.forEach(item => {
			sendData.push({
				id: item.id,
				orgId: getStorage("orgId"),
				handpick: item.handpickval
			})
		})
		let array = JSON.stringify(sendData)
		addPopularHandpick(array).then(res => {
			proxy.$modal.msgSuccess("添加成功");
			handpickIds.value = []
			getAddhandpickList()
			setTimeout(res => {
				cancel()
			}, 1500)
		})
	}
	const resetQuery = () => {
		proxy.$refs.queryFormRef.resetFields();
		getAddhandpickList()
	}
	const handleAddQuery = () => {
		getAddhandpickList()
	}
	//获取添加精选的列表
	const getAddhandpickList = () => {
		let data = {
			orgId: addform.value.orgId,
			title: addform.value.title
		}
		data.orgNature = getStorage("orgNature")
		data.stage = getStorage("stage") ? getStorage("stage") : ""
		let userObj = JSON.parse(getStorage("userObj"))
		data.usePlatformArticle = userObj.usePlatformArticle
		data.usePlatformAudio = userObj.usePlatformAudio
		data.usePlatformVideo = userObj.usePlatformVideo

		addhandpickList(data).then(res => {
			res.rows.forEach(item => {
				item.handpickStatus = item.handpick == '1' ? true : false
			})
			total.value = res.total;
			addHandpickList.value = res.rows
		})
	}
</script>

<style>

</style>