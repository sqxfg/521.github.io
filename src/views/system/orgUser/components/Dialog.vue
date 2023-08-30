<template>
	<el-dialog custom-class="custom-dialog-modal" v-model="isShow" :title="dialogData.dialogTitle" width="30%" @closed="beforeClose">
		<span>{{dialogData.dialogContent}}</span>
		<template #footer>
			<span class="">
				<el-button v-if="!dialogData.hiddenCancel" type="primary" @click="beforeClose" size="large">取消</el-button>
				<el-button type="primary" @click="submit" size="large">
					{{dialogData.btnContent}}
				</el-button>
			</span>
		</template>
	</el-dialog>
</template>

<script>
	import {
		delectRoletUser,
		changeStatus,
		resetPwd
	} from "@/api/system/orgUser";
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
				console.log(this.dialogData.isNo, "？？");

				if (this.dialogData.isDelect) {
					delectRoletUser(this.dialogData.userId).then(res => {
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
						userId: this.dialogData.userId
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
				}else{
					//重置密码
					let data={
						userId: this.dialogData.userId,
						password:"123456"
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
