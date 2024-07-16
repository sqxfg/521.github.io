<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		size="30%" @open="openDrawer">
		<template #header>
			<span class="_title">人员类型</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="typeName" label="※类型名称 : ">
				<el-input class="_inputWidth" v-model="formVal.typeName" placeholder="请输入类型名称"    
					 />
			</el-form-item>
			
			<el-form-item prop="remark" label="备注 : ">
				<el-input class="_inputWidth" v-model="formVal.remark" placeholder="请输入备注"    
					maxlength="50" />
			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel"    >取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')" class=""    >保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateInputRegular,
	} from "@/utils/reg.js"
	import {
		editPersonneType,
		 personneType
	} from "@/api/system/orgVisitor";

	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					typeName: "",
					remark: "",
				},
				rules: {
					typeName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
            regName: "类型名称"
					}],
				},
			}
		},
		props: ["rightDrawer", "type","row"],
		components: {
		},
		methods: {
			getRow(val) {
				this.$nextTick(() => {
					if (this.type == "1") {
						this.formVal = JSON.parse(JSON.stringify(val))
					} 
				})
			},
			openDrawer() {
				this.getRow(this.row)
			},
			beforeClose() {
				
				this.$refs.formVal.resetFields();
				this.$parent.rightDrawer = false
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						this.formVal.orgId=localStorage.getItem("orgId")
						if (this.type == 1) {
							editPersonneType(this.formVal).then(res => {
								if (res.code == "200") {
									this.$message({
										message: '编辑成功',
										type: 'success'
									});
									this.$parent.rightDrawer = false
									this.$parent.getList()
								}
							})
						} else {
							personneType(this.formVal).then(res => {
								if (res.code == "200") {
									this.$message({
										message: '添加成功',
										type: 'success'
									});
									this.$refs.formVal.resetFields()
									this.$parent.rightDrawer = false
									this.$parent.getList()
								}
							})
						}
					}
				});
			},

			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.rightDrawer = false
				this.isDisabled = false
			},
			

		},
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},

		},
		mounted() {


		}
	}
</script>

<style scoped>
	
</style>
