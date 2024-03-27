<template>
	<div class="app-container">
		<el-form label-width="130px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="checkList" label="请选择预警范围 : ">
				<el-checkbox-group v-model="formVal.checkList">
					<el-checkbox label="1">轻度</el-checkbox>
					<el-checkbox label="2">中度</el-checkbox>
					<el-checkbox label="3">重度</el-checkbox>
				</el-checkbox-group>
			</el-form-item>
			<el-form-item prop="ContracrDate" label="※测评有效期 : ">
				<div style="width: 250px;">
					<el-date-picker v-model="formVal.ContracrDate" type="daterange" range-separator="~"
						format="YYYY/MM/DD" value-format="YYYY-MM-DD" start-placeholder="开始时间" end-placeholder="结束时间"
						style="width: 100%;" />
				</div>
			</el-form-item>
			<el-form-item prop="isOpen" label="是否更换量表 : ">
				<el-switch v-model="formVal.isOpen"
					style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" @change="changesWitch" />
			</el-form-item>
			<el-form-item v-if="formVal.showChangeBtn">
				<el-tag v-for="tag in tableCheckedVal" :key="tag.name" closable @close="delectScale(tag)">
					{{tag.name}}
				</el-tag>
				<el-button type="primary" v-if="formVal.showChangeBtn&&tableCheckedVal.length!=3" :text="true"
					@click="checkScale">请选择量表</el-button>
			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">保存</el-button>
		</div>
	</div>
</template>

<script>
	import useAgainTestStore from '@/store/modules/againTest'
	import {
		validateSelectRegular
	} from "@/utils/reg.js"
	export default {
		data() {
			return {
				formVal: {
					ContracrDate: "",
					isOpen: false,
					checkList: [],
					showChangeBtn: false,
				},
				rules: {
					ContracrDate: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "测评有效期"
					}],
				},
				tableCheckedVal: [],
				taskId: ""
			}
		},
		methods: {
			delectScale(item) {
				this.tableCheckedVal.forEach((p, i) => {
					if (p.id == item.id) {
						this.tableCheckedVal.splice(i, 1)
					}
				})
			},
			checkScale() {
				useAgainTestStore().setAgainTestVal(this.formVal);
				this.$router.push({
					path: "checkScale",
					query: {
						tableCheckedVal: JSON.stringify(this.tableCheckedVal),
						backType: "1",
						taskId: this.taskId
					}
				});
			},
			submitForm(formName) {
				console.log(this.formVal, this.tableCheckedVal, "??");
				this.$refs[formName].validate((val) => {
					if (val) {
						if (this.formVal.checkList.length == 0) {
							this.$message({
								message: '请选择预警范围！',
								type: 'error'
							});
							return false
						}
						editRoletUser(this.formVal).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '编辑成功',
									type: 'success'
								});
								this.cancel()
							}
						})


					}
				});
			},
			changesWitch(e) {
				if (e) {
					this.formVal.showChangeBtn = true
				} else {
					this.formVal.showChangeBtn = false
				}
			},
			cancel(formName) {
				this.$router.push({
					path: "warningName",
					query: {
						taskId: this.taskId
					}
				});
				this.$refs.formVal.resetFields();
				this.formVal.showChangeBtn = false
				useAgainTestStore().againTestVal = this.formVal
			},
		},
		mounted() {
			this.taskId = this.$route.query.taskId
			this.formVal = useAgainTestStore().againTestVal
			console.log(this.formVal, "this.taskId");
			if (!this.formVal.showChangeBtn) {
				this.tableCheckedVal = []
				return false
			}
			if (this.$route.query.tableCheckedVal) {
				this.tableCheckedVal = JSON.parse(this.$route.query.tableCheckedVal)
			}
			if (this.tableCheckedVal.length > 0) {
				this.formVal.showChangeBtn = true
			}
		}
	}
</script>

<style>
</style>