<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose">
		<template #header>
			<span class="_title">人员补测</span>
		</template>
		<el-form label-width="140px" :model="formVal" ref="formVal" :rules="rules">
			<div class="fontStyle">单次测评只能补测一次</div>
			<el-form-item prop="checkList" label="※补测类型 : ">
				<el-checkbox-group v-model="formVal.checkList">
					<el-checkbox label="1" :disabled="validNum==0">测评无效人员</el-checkbox>
					<el-checkbox label="0" :disabled="unfinishedNum==0">测评未完成人员</el-checkbox>
				</el-checkbox-group>
			</el-form-item>
			<div class="fontStyle">当前测评无效人员有{{validNum}}人； 未完成测评人员有{{unfinishedNum}}人</div>
			<el-form-item prop="repairDate" label="※补测结束时间 : ">
				<el-date-picker v-model="formVal.repairDate" value-format="YYYY-MM-DD HH:mm:ss"
					:disabled-date="disabledDate" type="datetime" align="right" placeholder="请选择补测结束时间">
				</el-date-picker>
			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateSelectRegular,
	} from "@/utils/reg.js"

	import {
		repairTask,

	} from "@/api/system/orgTesttask";
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					repairDate: "",
					checkList: [],
					repairState: ""
				},
				rules: {
					repairDate: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "补测结束时间"
					}],
				},

			}
		},
		props: ["showRepairTest", "validNum", "unfinishedNum", "taskId"],

		methods: {
			disabledDate(time) {
				return time.getTime() < Date.now() - 8.64e7;
			},
			beforeClose() {
				this.$parent.showRepairTest = false
				this.$refs.formVal.resetFields();
			},

			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						if (this.formVal.checkList.length == 0) {
							this.$message.error('请选择补测类型!');
							return false
						}
						if (this.formVal.checkList.length == 2) {
							this.formVal.repairState = "3"
						} else {
							this.formVal.repairState = this.formVal.checkList.join(",")
						}
						this.formVal.taskId = this.taskId
						repairTask(this.formVal).then(res => {
							this.$message.success('操作成功!');
							this.beforeClose()
							this.$parent.isDisabled = true
						})
					}
				});
			},

			cancel(formName) {
				this.$parent.showRepairTest = false
				this.$refs[formName].resetFields();
			},


		},
		watch: {
			showRepairTest(val) {
				this.isShow = val
			},
		},


	}
</script>

<style scoped>
	.fontStyle {
		color: red;
		font-size: 14px;
		margin-bottom: 5px;
	}
</style>