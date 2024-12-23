<template>
	<div class="_addTitle">
			<el-button type="primary"  class=" _addIcon" size="small"></el-button>
		{{Title}}
	</div>
</template>

<script>
	export default {
		props: ["Title"],
	}
</script>

<style scoped>
	
	._addTitle {
		display: flex;
		height: 20px;
		line-height: 20px;
		margin-bottom: 10px;
	}
	
	._addIcon {
		padding: 0;
		width: 4px;
		margin-right: 10px;
		height: 100%;
		display: block;
	}
</style>
