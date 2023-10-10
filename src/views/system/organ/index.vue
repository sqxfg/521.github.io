<template>
	<div class="app-container">
		<div class="organInfoView">
		<el-descriptions
		    :column="1"
			label-align='right'
		    direction="horizontal"
		    :style="blockMargin"
		  >
		    <el-descriptions-item label="单位名称:">{{info.orgName}}</el-descriptions-item>
		    <el-descriptions-item label="上级单位:">{{info.areaRegion}}</el-descriptions-item>
		    <el-descriptions-item label="单位性质:">{{info.instruction}}</el-descriptions-item>
		    <el-descriptions-item label="教育阶段:"> {{info.educational}}</el-descriptions-item>
		    <el-descriptions-item label="教育学制:" >{{info.educational}} </el-descriptions-item>
			<el-descriptions-item label="单位地址:">{{info.areaAddress}}</el-descriptions-item>
			<el-descriptions-item label="详细地址:">{{info.areaRegion}}</el-descriptions-item>
			<el-descriptions-item label="单位简介:">{{info.introduce}}</el-descriptions-item>
			<el-descriptions-item label="心理咨询热线:">{{info.hotline}}</el-descriptions-item>
			<el-descriptions-item label="合同期限:">{{info.contractPeriod}}</el-descriptions-item>
		</el-descriptions>
		</div>
	</div>
</template>

<script setup>
	import useUserStore from '@/store/modules/user'
	import { computed } from 'vue';
	const size = ref("medium")
	const userStore = useUserStore()
	const info =computed(()=>userStore.organInfo)
	const blockMargin = computed(() => {
	  const marginMap = {
	    large: '32px',
	    default: '28px',
	    small: '24px',
	  }
	  return {
	    marginTop: marginMap[size.value] || marginMap.default,
	  }
	})
</script>

<style lang="scss" >
	.organInfoView{
		margin-left: 120px;
		.el-descriptions__table  tr{
			display: flex;
			padding: 10px;
		}
		.el-descriptions__label{
			font-size: 15px;
			color: #666;
		}
	}
	
</style>