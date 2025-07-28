<template>
	<el-dialog class="custom-dialog-modal" v-model="isShow" :title="dialogData.dialogTitle" width="30%" @closed="beforeClose">
		<span>{{dialogData.dialogContent}}</span>
		<template #footer>
			<span class="dialog-footer">
				<el-button v-if="!dialogData.hiddenCancel" @click="beforeClose">取消</el-button>
				<el-button type="primary" @click="submit"    >
					{{dialogData.btnContent}}
				</el-button>
			</span>
		</template>
	</el-dialog>
</template>

<script>
	import {
		delectStructure,
	} from "@/api/system/structure";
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
			filterTree(source, targetId) {
  if (!Array.isArray(source)) return [];

  return source.filter(node => {
    // 如果当前节点命中，直接干掉
    if (node.strId === targetId) return false;

    // 递归处理 children
    if (Array.isArray(node.children) && node.children.length) {
      node.children = this.filterTree(node.children, targetId);
    }

    // 保留当前节点
    return true;
  });
},
			//头部操作栏
			submit() {
				delectStructure(this.dialogData.strId).then(res => {
					if (res.code == "200") {
						this.$parent.tableData = this.filterTree(this.$parent.tableData, this.dialogData.strId) 
					console.log(this.$parent.tableData)
						this.$message({
							message: `${this.dialogData.btnContent}成功`,
							type: 'success'
						});
						this.$parent.dialogVisible = false

						// .this.$parent.tableData.filter(item => item.strId !== this.dialogData.strId)

					}
				})
			},
		},
		watch: {
			dialogVisible(val) {
				this.isShow = val
			},
		}
	}
</script>
<style>
	
</style>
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
