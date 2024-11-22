<template>
	<div class="backView">
		<backTop backTitle="再次测评"></backTop>
		<div class="app-container backfroundNone">

			<el-form label-width="130px" style="position: relative;" class="el-form-height" :model="formVal"
				ref="formVal" :rules="rules">
				<el-form-item prop="checkList" label="请选择预警范围 : ">
					<el-checkbox-group v-model="formVal.checkList">
						<el-checkbox label="1" :disabled="yellowNum==0">轻度</el-checkbox>
						<el-checkbox label="2" :disabled="orangeNum==0">中度</el-checkbox>
						<el-checkbox label="3" :disabled="redNum==0">重度</el-checkbox>
					</el-checkbox-group>
				</el-form-item>
				<div class="checkTitle">
					<div class="checkTitle_div" v-if="formVal.checkList.includes('1')>0">
						<span class='fontColor'>轻度</span>人员共计<span class='fontColor'>{{yellowNum}}</span>人
					</div>
					<div class="checkTitle_div" v-if="formVal.checkList.includes('2')>0">
						<span class='fontColor'>中度</span>人员共计<span class='fontColor'>{{orangeNum}}</span>人
					</div>
					<div class="checkTitle_div" v-if="formVal.checkList.includes('3')>0">
						<span class='fontColor'>重度</span>人员共计<span class='fontColor'>{{redNum}}</span>人
					</div>
				</div>
				<el-form-item prop="contractPeriod" label="测评有效期 : ">
					<div style="width: 250px;">
						<el-date-picker v-model="formVal.contractPeriod" :disabled-date="disabledDate"
							type="datetimerange" range-separator="~" start-placeholder="开始时间" end-placeholder="结束时间"
							value-format="YYYY-MM-DD HH:mm:ss" />
					</div>

				</el-form-item>
				<el-form-item prop="isOpen" label="是否更换量表 : ">
					<el-switch v-model="formVal.isOpen"
						style="--el-switch-on-color: #13ce66; --el-switch-off-color: #C9CDD4" @change="changesWitch" />
				</el-form-item>
				<el-form-item v-if="formVal.showChangeBtn">
					<el-tag v-for="tag in tableCheckedVal" :key="tag.name" closable @close="delectScale(tag)">
						{{tag.name}}
					</el-tag>
					<el-button type="primary" v-if="formVal.showChangeBtn&&tableCheckedVal.length!=3" link
						@click="checkScale">请选择量表</el-button>
				</el-form-item>
			</el-form>
			<div class="btnBox">
				<el-button @click="cancel('0')">取消</el-button>
				<el-button type="primary" @click="submitForm('formVal')" class="margin_f_100">保存</el-button>
			</div>
		</div>
	</div>
</template>

<script>
	import useAgainTestStore from '@/store/modules/againTest'

	import {
		getAgainTestDetail,
		againTest
	} from "@/api/system/orgWarning";
	import {
		validateSelectRegular
	} from "@/utils/reg.js"
	import {
		getTenantName,
		getStorage
	} from '@/utils/auth'
	export default {
		data() {
			return {
				formVal: {
					contractPeriod: "",
					isOpen: false,
					checkList: [],
					showChangeBtn: false,
				},
				rules: {
					contractPeriod: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "测评有效期"
					}],
				},
				tableCheckedVal: [],
				taskId: "",
				yellowNum: "",
				orangeNum: "",
				redNum: "",
			}
		},
		methods: {
			disabledDate(time) {
				return time.getTime() < Date.now() - 8.64e7;
			},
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
				this.$refs[formName].validate((val) => {
					if (val) {

						if (this.formVal.checkList.length == 0) {
							this.$message({
								message: '请选择预警范围！',
								type: 'error'
							});
							return false
						}
						if (this.formVal.contractPeriod) {
							this.formVal.dateStart = this.formVal.contractPeriod[0]
							this.formVal.dateEnd = this.formVal.contractPeriod[1]
						}
						if (this.tableCheckedVal.length > 0) {
							let arr = []
							this.tableCheckedVal.forEach(item => {
								arr.push(item.id)
							})
							this.formVal.scaleIds = arr.join(",")
						}
						this.formVal.warnStatus = this.formVal.checkList.join(",")
						this.formVal.tenantName = getTenantName()
						this.formVal.taskParent = this.taskId
						this.formVal.orgId = getStorage("orgId")
						console.log(this.formVal, "@@");
						againTest(this.formVal).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '操作成功',
									type: 'success'
								});
								this.cancel('1')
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
			cancel(url) {
				if (url == '1') {
					this.$router.push({
						path: "orgWarning",
						query: {
							taskId: this.taskId,
							taskStatus: this.$route.query.taskStatus,
							taskType: this.$route.query.taskType
						}
					});
				} else {
					this.$router.push({
						path: "warningName",
						query: {
							taskId: this.taskId,
							taskStatus: this.$route.query.taskStatus,
							taskType: this.$route.query.taskType,
							taskParent: this.$route.query.taskParent
						}
					});
				}

				this.$refs.formVal.resetFields();
				this.formVal.showChangeBtn = false
				useAgainTestStore().againTestVal = this.formVal
			},
			getTaskWarningDetail() {
				let data = {}
				data.taskId = this.$route.query.taskId
				getAgainTestDetail(data).then(res => {
					this.yellowNum = res.data.yellowNum
					this.orangeNum = res.data.orangeNum
					this.redNum = res.data.redNum

				})
			}
		},
		mounted() {
			this.taskId = this.$route.query.taskId
			this.getTaskWarningDetail()
			if (Object.keys(useAgainTestStore().againTestVal).length > 0) {
				this.formVal = useAgainTestStore().againTestVal
			}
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
		},

	}
</script>

<style scoped>
	.checkTitle {
		display: flex;
		width: 400px;
		font-size: 13px;
		margin-bottom: 20px;
	}

	.checkTitle_div {
		margin-left: 20px;
	}

	.fontColor {
		color: red;
	}
</style>