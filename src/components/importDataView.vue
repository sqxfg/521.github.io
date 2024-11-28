<template>
	<el-dialog class="custom-dialog-modal" v-model="isShow" :title="importData.title" width="30%" @open="open"
		@close="beforeClose">
		<span v-if="!showBtn">{{importData.content}}</span>
		<div v-else>
			<el-progress :percentage="progress"></el-progress>
			<span>正在导出数据，请您稍后....</span>
		</div>
		<template #footer class="dialog-footer">
			<div v-if="!showBtn">
				<el-button @click="beforeClose">取消</el-button>


				<el-button type="primary" @click="submit">
					确定
				</el-button>
			</div>
			<div v-else>
				<el-button type="primary" @click="beforeClose">
					后台导入
				</el-button>
			</div>

		</template>
	</el-dialog>
</template>

<script>
	export default {
		data() {
			return {
				isShow: false,
				showBtn: false,
				progress: 0,
				// 0导出报告1导出列表2导出原始数据3导出选项统计
				importType: ""
			}
		},
		props: ["importData", "showDialog"],
		methods: {
			submit() {

				if (this.importType && this.importType == this.importData.importType) {
					console.log("重复");
					this.$alert("正在执行导出任务").then(() => {
						this.beforeClose()
					});
					return false
				} else {
					this.showBtn = true
					this.importType = this.importData.importType
					console.log("不重复");
				}
				this.progress = 20;

				setTimeout(() => {
					this.progress = 60;
					this.download(
						this.importData.url, {
							...this.importData.data
						}, this.importData.fileName
					).then(res => {
						this.progress = 100;
						this.$message.success('导出完成!');
						setTimeout(res => {
							this.beforeClose()
							this.importType = ""
						}, 1500)
					})
				}, 1000)

			},
			beforeClose() {
				this.$parent.showDialog = false
			},
			open() {

				this.showBtn = false
			}
		},
		watch: {
			showDialog(val) {
				this.isShow = val
			},
		}
	}
</script>

<style>
</style>