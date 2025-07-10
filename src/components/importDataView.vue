<template>
	<el-dialog class="custom-dialog-modal" v-model="isShow" :title="importData.title" width="30%" @open="open"
		@close="beforeClose">

		<div v-if="importData.showEnd">
			<el-progress :percentage="100" status="success"></el-progress>
			<span>数据导出成功</span>
		</div>
		<div v-else>
			<span v-if="!showBtn">{{importData.content}}</span>
			<div v-else>
				<el-progress :percentage="progress"></el-progress>
				<span>正在导出数据，请您稍后....</span>
			</div>
		</div>
		<template #footer class="dialog-footer">
			<div v-if="importData.showEnd">
				<el-button type="primary" @click="closeDialog">
					关闭
				</el-button>
			</div>
			<div v-else>
				<div v-if="!showBtn">
					<el-button @click="beforeClose">取消</el-button>


					<el-button type="primary" @click="submit">
						确定
					</el-button>
				</div>
				<div v-else>
					<el-button type="primary" @click="backstageImport">
						后台导出
					</el-button>
				</div>
			</div>
		</template>
	</el-dialog>
</template>

<script>
	import {
		getStorage,
		setStorage
	} from "@/utils/auth"
	export default {
		data() {
			return {
				isShow: false,
				showBtn: false,
				progress: 0,
				// 0导出报告1导出列表2导出原始数据3导出选项统计
				importType: "",
				isBackImport: false, //是否点击的后台导入
			}
		},
		props: ["importData", "showDialog", ],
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
				console.log(this.importData);
				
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
							setStorage("reportDetailTaskId", this.importData.data.taskId)
							if (this.isBackImport) {
								if (this.importData.importType == '0') {
									setStorage("showReportIcon", true)
									this.$emit('showReportIconFun', true)
								} else if (this.importData.importType == '1') {
									setStorage("showListIcon", true)
									this.$emit('showListIconFun', true)
								}else if(this.importData.importType == '2'){
									setStorage("showOriginalIcon", true)
									this.$emit('showOriginalIconFun', true)
								}else if(this.importData.importType == '3'){
									setStorage("showOptionIcon", true)
									this.$emit('showOptionIconFun', true)
								}

							}
						}, 1000)
						setTimeout(res => {
							this.beforeClose()
							this.importType = ""
						}, 1500)
					})
				}, 1000)

			},
			closeDialog() {
				this.beforeClose()
				if (this.importData.importType == '0') {
					setStorage("showReportIcon", false)
					this.$emit('showReportIconFun', false)
				} else if (this.importData.importType == '1') {
					setStorage("showListIcon", false)
					this.$emit('showListIconFun', false)
				} else if (this.importData.importType == '2') {
					setStorage("showOriginalIcon", false)
					this.$emit('showOriginalIconFun', false)
				} else if (this.importData.importType == '3') {
					setStorage("showOptionIcon", false)
					this.$emit('showOptionIconFun', false)
				}

				this.isBackImport = false
			},
			backstageImport() {
				this.beforeClose()
				this.isBackImport = true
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