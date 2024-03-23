<template>
	<div>
		<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
			size="30%">
			<template #header>
				<span class="_title">模板</span>
			</template>
			<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
				<el-form-item prop="userName" label="※模板名称 : ">
					<el-input class="_inputWidth" v-model="formVal.userName" placeholder="请输入模板名称" />
				</el-form-item>
		
				<el-form-item prop="nickName" label="※请选择字段 : ">
					以下所有字段引用字段库中的所有字段及分类。请在以下字段中选择此模板包含的字段信息
				</el-form-item>
				<el-checkbox-group v-model="checkList" class="_checkBox">
					<el-checkbox :label="item.id" v-for="item of tableList" 
						>{{item.name}}</el-checkbox>
				</el-checkbox-group>
			</el-form>
			<div class="_btns">
				<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
				<el-button type="primary" @click="submitForm('formVal')" class="">保存</el-button>
			</div>
		</el-drawer>
	</div>
	
</template>

<script>
	import {
		validateInputRegular,
	} from "@/utils/reg.js"
	import {
		fieldList
	} from "@/api/system/organ"

	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					userName: "",
					nickName: "",
				},
				checkList: [],
				rules: {
					userName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName:"模板名称"
					}],
				},
			}
		},
		props: ["showTem", "type"],
		components: {},
		methods: {

			beforeClose() {
				this.$refs.formVal.resetFields();
				this.$parent.showTem = false
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						if(this.checkList.length<1){
							this.$message.error('请选择字段!');
							return false
						}
						if (this.type == 1) {

							editOrgAnizational(this.formVal).then(res => {
								if (res.code == "200") {
									this.$message({
										message: '编辑成功',
										type: 'success'
									});
									this.$parent.showTem = false
									this.$parent.getList()
								}
							})
						} else {
							orgAnizational(this.formVal).then(res => {
								if (res.code == "200") {
									this.$message({
										message: '添加成功',
										type: 'success'
									});
									this.$refs.formVal.resetFields()
									this.$parent.showTem = false
									this.$parent.getList()
								}
							})
						}
					}
				});
			},

			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.showTem = false
				this.isDisabled = false
			},


		},
		watch: {
			showTem(val) {
				this.isShow = val
			},

		},
		mounted() {

			fieldList(this.formVal).then(res => {
				this.tableList = res.rows
			})
		}
	}
</script>

<style scoped>
	._checkBox {
		display: flex;
		flex-direction: column;
	}
</style>
