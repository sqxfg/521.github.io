<template>
	<el-dialog class="custom-dialog-modal" v-model="isShow" :title="dialogData.dialogTitle" width="30%" @closed="beforeClose">
		<span>{{dialogData.dialogContent}}</span>
		<template #footer>
			<span class="dialog-footer">
				<el-button type="primary" v-if="!dialogData.hiddenCancel" @click="beforeClose">取消</el-button>
				<el-button type="primary" @click="submit" class="_btn">
					{{dialogData.btnContent}}
				</el-button>
			</span>
		</template>
	</el-dialog>
</template>

<script>
	import {
		changeStatus,
		resetPwd,
		delectorgVisitor
	} from "@/api/system/orgVisitor";
	export default {
		data() {
			return {
				isShow: false
			}
		},
		props: ["dialogData", "dialogVisible"],
		methods: {
			beforeClose() {
				this.$parent.dialogVisible = false
			},
			//头部操作栏
			submit() {
				if (this.dialogData.isDelect) {
					delectorgVisitor(this.dialogData.visitorId).then(res => {
						if (res.code == "200") {
							this.$message({
								message: `${this.dialogData.btnContent}成功`,
								type: 'success'
							});
							this.$parent.dialogVisible = false
							this.$parent.getList()
						}
					})
				} else if (this.dialogData.isNo) {
					let data = {
						status: this.dialogData.status,
						visitorId: this.dialogData.visitorId
					}
					changeStatus(data).then(res => {
						if (res.code == "200") {
							this.$message({
								message: `${this.dialogData.btnContent}成功`,
								type: 'success'
							});
							this.$parent.dialogVisible = false
							this.$parent.getList()
						}
					})
				} else if (this.dialogData.isChange) {
					let data = {
						visitorId: this.dialogData.visitorId,
						password: "123456"
					}
					resetPwd(data).then(res => {
						if (res.code == "200") {
							this.$message({
								message: `${this.dialogData.btnContent}成功`,
								type: 'success'
							});
							this.$parent.dialogVisible = false
							this.$parent.getList()
						}
					})
				} else {
					console.log("导出");
				}

			},
		},
		watch: {
			dialogVisible(val) {
				this.isShow = val
			},
		}
	}
</script>

<style scoped>

</style>
