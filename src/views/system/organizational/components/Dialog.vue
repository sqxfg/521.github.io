<template>
	<el-dialog class="custom-dialog-modal" v-model="isShow" :title="dialogData.dialogTitle" width="30%" @closed="beforeClose">
		<span>{{dialogData.dialogContent}}</span>
		<template #footer>
			<span class="dialog-footer">
				<el-button v-if="!dialogData.hiddenCancel" @click="beforeClose"    >取消</el-button>
				<el-button type="primary" @click="submit"     >
					{{dialogData.btnContent}}
				</el-button>
			</span>
		</template>
	</el-dialog>
</template>

<script>
	import {
		delectOrganizational,
		changeStatus,
		 resetPwd
	} from "@/api/system/orgAnizational";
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
					delectOrganizational(this.dialogData.orgId).then(res => {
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
						orgId: this.dialogData.orgId
					}
					changeStatus(data).then(res => {
						console.log(res);
						if (res.code == "200") {
							this.$message({
								message: `${this.dialogData.btnContent}成功`,
								type: 'success'
							});
							this.$parent.dialogVisible = false
							this.$parent.getList()
						}
					})
				}else if(this.dialogData.isChange){
					
					let data = {
						userId: this.dialogData.userId,
						password: this.dialogData.pasWord.substring(this.dialogData.pasWord.length-6)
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
				}else{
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
	._btn {
		background-color: rgba(0, 191, 191, 1);
		color: white;
		width: 110px;
		height: 40px;
		border-radius: 8%;
	}

	._btns {
		margin-top: 50px;
		display: flex;
		justify-content: center;
	}
</style>
