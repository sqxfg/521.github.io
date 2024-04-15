<template>
	<div class="app-container">
		 <el-descriptions
		    title="量表信息"
		    :column="1"
		    :size="size"
			label-align='right'
		    direction="horizontal"
		    :style="blockMargin"
		  >
		    <el-descriptions-item label="量表名称:">{{info.name}}</el-descriptions-item>
		    <el-descriptions-item label="量表标签:">{{info.labelName}}</el-descriptions-item>
		    <el-descriptions-item label="量表介绍:">
				<span  class="intriduce" v-html="info.instruction"></span>
			</el-descriptions-item>
		    <el-descriptions-item label="量表指导语:"> 
				<span  class="intriduce" v-html="info.introduce"></span>
			</el-descriptions-item>
		    <el-descriptions-item label="阅读须知:" >
				<span  class="intriduce" v-html="info.readingnotes"></span>
			</el-descriptions-item>
			<el-descriptions-item label="量表说明:">{{info.scaleexplain}}</el-descriptions-item>
			<el-descriptions-item label="适合最小年龄:">{{info.minage}}</el-descriptions-item>
			<el-descriptions-item label="适合最大年龄:">{{info.maxage}}</el-descriptions-item>
			<el-descriptions-item label="量表字典:">{{info.typevalue}}</el-descriptions-item>
			<el-descriptions-item label="量表总分设置:">{{info.scorenum}}</el-descriptions-item>
			<el-descriptions-item label="是否为预警量表:">{{info.iswarning==0?"是":"否"}}</el-descriptions-item>
			<el-descriptions-item label="是否为总分类型:">{{info.istotalscore==0?"是":"否"}}</el-descriptions-item>
			<el-descriptions-item label="量表类型:">{{info.scaletype==0?'总分量表':'平均分量表'}}</el-descriptions-item>
			<el-descriptions-item label="是否为效度量表:">{{info.isvalid==0?"是":"否"}}</el-descriptions-item>
		</el-descriptions>

	</div>
</template>

<script setup>
	
	const props = defineProps({
	   info: {
	     type: Object,
	     default: null
	   }
	});
	const {info} =toRefs(props)
	/* const info=props.value.info */
	const size = ref('')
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

<style scoped>
.el-descriptions {
  margin-top: 20px;
}
.intriduce{
	text-indent: 2rem;
}
</style>