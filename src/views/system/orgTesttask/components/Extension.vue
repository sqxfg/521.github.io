<template>

	<el-dialog class="custom-dialog-modal" v-model="isShow" width="25%" @closed="beforeClose" @open="beforeOpen">
		<template #header>
			<span class="_title">延长测评时间</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="extendDay" label="※延长天数 : ">
				<el-input v-model="formVal.extendDay" placeholder="请输入天数" class="_input" />天
			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">确定</el-button>
		</div>
	</el-dialog>
</template>

<script>
	import {
		validateInputRegular
	} from "@/utils/reg.js"

	import {
		changeStatus,
	} from "@/api/system/orgTesttask";
	export default {
		data() {


			return {
				isShow: false, //添加是否弹出
				formVal: {
					extendDay: ""
				},
				rules: {
					extendDay: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName:"天数"
					}],
				}
			}
		},
		props: ["Extension", "taskId"],
		components: {},
		methods: {

			beforeOpen() {
				this.$nextTick(() => {
					this.formVal.extendDay = ""
				})
			},
			beforeClose() {
				this.$parent.Extension = false
				this.formVal.extendDay = ""
			},

			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						let data = {
							extendDay: this.formVal.extendDay,
							taskId: this.taskId
						}
						changeStatus(data).then(res => {
							if (res.code == "200") {
								this.$message({
									message: `延长成功`,
									type: 'success'
								});
								this.$parent.Extension = false
								this.$parent.getList()
							}
						})
					}
				})
				

			},

			cancel(formName) {
				this.$parent.Extension = false
				this.$refs[formName].resetFields();
			},


		},
		watch: {
			Extension(val) {
				this.isShow = val
			},
		},
		mounted() {



		}

	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */

	._radios {
		width: 100%;
		display: flex;
		justify-content: center;
		flex-direction: column;
	}

	.cancel {
		background-color: rgba(242, 242, 242, 1) !important;
		color: #7F7F7F !important;
		border: none;
	}

	._addInputs {
		align-items: center;
	}

	._input {
		width: 150px;

	}

	:deep(.el-form-item__label) {
		width: 162px !important;
	}

	._title {
		color: #000;
		font-weight: bolder;
	}
</style>
