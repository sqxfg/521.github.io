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
		delectorgVisitor,
		resetPwdAll,
		changeStatusAll
	} from "@/api/system/orgVisitor";
  import {getStorage} from "@/utils/auth";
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
					let visitorId=""
					if(this.dialogData.isBatch){
						visitorId=this.dialogData.visitorId.join(",")
					}else{
						visitorId=this.dialogData.visitorId
					}
					delectorgVisitor(visitorId).then(res => {
						if (res.code == "200") {
							this.$message({
								message: `${this.dialogData.btnContent}成功`,
								type: 'success'
							});
							this.$parent.tableCheckedVal=[]
							this.$parent.dialogVisible = false
							this.$parent.getList()
						}
					})
				} else if (this.dialogData.isNo) {
					let visitorId=""
					if(this.dialogData.isBatch){
						let data={
              tenantName: getStorage("tenantName"),
							visitorIds:this.dialogData.visitorId.join(",")
						}
						changeStatusAll(data).then(res => {
							if (res.code == "200") {
								this.$message({
									message: `${this.dialogData.btnContent}成功`,
									type: 'success'
								});
								this.$parent.dialogVisible = false
								this.$parent.getList()
								this.$parent.tableCheckedVal=[]
							}
						})
					}else{
						visitorId=this.dialogData.visitorId
						let data = {
              tenantName: getStorage("tenantName"),
							status: this.dialogData.status,
							visitorId: visitorId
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
					}
					
				} else if (this.dialogData.isChange) {
					let visitorId=""
					if(this.dialogData.isBatch){
						let data={
              tenantName: getStorage("tenantName"),
							visitorIds:this.dialogData.visitorId.join(",")
						}
						resetPwdAll(data).then(res => {
							if (res.code == "200") {
								this.$message({
									message: `${this.dialogData.btnContent}成功`,
									type: 'success'
								});
								this.$parent.tableCheckedVal=[]
								this.$parent.dialogVisible = false
								this.$parent.getList()
							}
						})
						
						
					}else{
						visitorId=this.dialogData.visitorId
						let data = {
							visitorId: visitorId,
              tenantName: getStorage("tenantName"),
							password: this.dialogData.pasword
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
