<template>
	<div class="app-container">
		<el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
			<el-tab-pane label="本单位科普" name="0" v-if="!adminStatus">
				<organPopular></organPopular>
			</el-tab-pane>
			<el-tab-pane  label="上级科普" name="1" v-if="!adminStatus&&(level!=0)">
				<superiorPopular v-if="activeName=='1'"></superiorPopular>
			</el-tab-pane>
		    <el-tab-pane label="平台科普" name="2">
				<platformPopular></platformPopular>
			</el-tab-pane>
		</el-tabs>
	</div>
</template>

<script setup>
	import organPopular from "./organPopular"
	import superiorPopular from "./superiorPopular"
	import platformPopular from "./platformPopular"
	import useUserStore from '@/store/modules/user'
	import {
		getStorage
	} from "@/utils/auth"
	const userStore = useUserStore()
	const adminStatus = computed(() => userStore.adminStatus)
	const level = getStorage('level')
	console.log(level,"level");
	const activeName = ref('0')

	if (adminStatus.value) {
		activeName.value = '2'
	} else {
		activeName.value = '0'
	}
	const handleClick = (tab, event) => {
		console.log(tab, event)
	}
</script>

<style>
</style>