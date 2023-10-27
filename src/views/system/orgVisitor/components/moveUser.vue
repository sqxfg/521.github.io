<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose" @open="openDrawer">
		<template #header>
			<span class="_title">人员转移</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="oldStrId" label="所属组织 : ">
				<el-select placeholder="请选择所属组织" v-model="formVal.strId" disabled>
					<el-option :label="item.strName" :value="item.strId" v-for="(item,index) of treeList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="newStrId" label="※转移后组织 : ">
				<el-select placeholder="请选择所属组织" v-model="formVal.newStrId">
					<el-option :label="item.strName" :value="item.strId" v-for="(item,index) of treeList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="joinTask">
				<div class="_radios">
					<div class="_text _margin_0_auto">当前组织内有测评任务，新添加人员是否加入此次测评任务？</div>
					<div class="_margin_0_auto">
						<el-radio v-model="formVal.joinTask" label="0">加入</el-radio>
						<el-radio v-model="formVal.joinTask" label="1">不加入</el-radio>
					</div>
				</div>
			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel" >取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')" >保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateSelectRegular
	} from "@/utils/reg.js"
	import {
		addRole,
		editRoletUser
	} from "@/api/system/orgRole";
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					strId: "",
					newStrId:""
				},
				rules: {
					newStrId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change'
					}],
				}
			}
		},
		props: ["moveUserShow", "treeList","row"],
		methods: {
			openDrawer() {
				this.formVal.strId=this.row.strId
			},
			beforeClose() {
				this.$parent.moveUserShow = false
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						addRole(this.formVal).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '添加成功',
									type: 'success'
								});
								this.$refs.formVal.resetFields()
								this.$refs.tree.setCheckedKeys([]) //取消树的选中
								this.$parent.moveUserShow = false
								this.$parent.getList()
							}
						})
					}
				});


			},

			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.moveUserShow = false
			},
		},

		watch: {
			moveUserShow(val) {
				this.isShow = val
			},

		},

	}
</script>

<style scoped>
	._radios {
		width: 100%;
		display: flex;
		justify-content: center;
		flex-direction: column;
	}

	/* --------添加弹出框--------------- */
	:deep(.el-input--suffix) {
		height: 100% !important;
	}

	.cancel {
		background-color: rgba(242, 242, 242, 1) !important;
		color: #7F7F7F !important;
		border: none;
	}



	._input {
		width: 250px;

	}





	._title {
		color: #000;
		font-weight: bolder;
	}






	
</style>
