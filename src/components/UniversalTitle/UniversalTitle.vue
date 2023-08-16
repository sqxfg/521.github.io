<template>
	<div class="_addTitle">
		<div class="_addIcon"></div>{{Title}}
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
		height: 25px;
		line-height: 25px;
		margin-bottom: 10px;
	}
	
	._addIcon {
		width: 6px;
		margin-right: 10px;
		background: #000;
	}
</style>
