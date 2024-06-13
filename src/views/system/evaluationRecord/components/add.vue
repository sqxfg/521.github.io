<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		size="25%">
		<template #header>
			<span class="_title">添加评价</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="visId" label="※选择人员 : " v-if="type==0">
				<el-select placeholder="请选择人员" v-model="formVal.visId" filterable>
					<el-option :label="item.visitorName" :value="item.visitorId"  v-for="(item,index) of visitorList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="commentsType" label="※评价维度 : ">
				<el-select placeholder="请选择评价维度" v-model="formVal.commentsType" multiple>
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of labelList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="commentsText" label="※评价描述 : ">
				<el-input v-model="formVal.commentsText" placeholder="请输入..." class="_textarea" maxlength="20000"
					type="textarea" size="large" />
			</el-form-item>
			<el-form-item prop="disclosureStatus" label="是否公开此评价 : ">
				<el-switch v-model="formVal.disclosureStatus"
					style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
			</el-form-item>
			<div class="_text _margin_0_auto">公开后此评价将在公开面板中进行展示</div>
			<el-form-item prop="anonymityStatus" label="是否匿名评价 : ">
				<el-switch v-model="formVal.anonymityStatus"
					style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
			</el-form-item>
			<div class="_text _margin_0_auto">评价后将不展示您的真实姓名及头像</div>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')" class="">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		getTenantName,
		getStorage
	} from '@/utils/auth'
	import {
		validateDescribe,
		validatePersonnel,
		validateDimension,
		validateMultipleRegular
	} from "@/utils/reg.js"
	import {
		getOrgVisitor,
	} from "@/api/system/orgVisitor";
	import {
		addComments
	} from "@/api/system/psychologicalWork";

	import {
		getData,
	} from "@/api/dictionaryTable";
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					visId: [],
					commentsText: '',
					commentsType: "",
					disclosureStatus: true,
					anonymityStatus: true
				},
				labelList: "",
				visitorList: "",
				orgTree: "",
				rules: {
					visId: [{
						type: "array",
						required: true,
						validator: validateMultipleRegular,
						trigger: 'blur',
						regName:"人员"
					}],
					commentsType: [{
						type: "array",
						required: true,
						validator: validateDimension,
						trigger: 'blur'
					}],

					commentsText: [{
						required: true,
						validator: validateDescribe,
						trigger: 'change'
					}],


				},
			}
		},
		props: ["rightDrawer", "type", "rowId"],
		methods: {

			beforeClose() {
				this.$refs.formVal.resetFields();
				this.$parent.rightDrawer = false
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						
						if (this.type == 1) {
							this.formVal.visId = this.rowId
						}
						if (this.formVal.disclosureStatus) {
							this.formVal.disclosureStatus = 0
						} else {
							this.formVal.disclosureStatus = 1
						}
						if (this.formVal.anonymityStatus) {
							this.formVal.anonymityStatus = 0
						} else {
							this.formVal.anonymityStatus = 1
						}
						this.formVal.tenantName = getTenantName()
						this.formVal.commentsType = this.formVal.commentsType.join(',')
						addComments(this.formVal).then(res => {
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
				});
			},

			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.rightDrawer = false
			},
		},
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},

		},
		mounted() {
			let data = {
				pageNum: 1,
				pageSize: 300,
				orgId: getStorage("orgId"),
        userId: getStorage("userId"),
        roleId: getStorage("roleId")
			}
			getOrgVisitor(data).then(res => {
				this.visitorList = res.rows
				this.visitorList.forEach(item => {
					item.label = item.visitorName
					item.value = item.visitorId
				})
			})
			getData("sys_dimension").then(res => {
				this.labelList = res.data
			})

		}
	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */

	._textarea {
		width: 250px;
	}


	:deep(.el-form-item__label) {
		width: 162px !important;
	}



	._title {
		color: #000;
		font-weight: bolder;
	}



	:deep(.el-tooltip__trigger) {
		width: 250px !important;
	}
</style>
