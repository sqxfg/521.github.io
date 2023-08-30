<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose" @open="openDrawer" >
		<template #header>
			<span class="_title">{{!type?'添加人员':'编辑人员'}}</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="numType?rules:rules1">
			<el-form-item prop="visitorName" label="※姓名 : ">
				<el-input v-model="formVal.visitorName" placeholder="请输入姓名" class="_input" />
			</el-form-item>
			<el-form-item prop="phonenumber" label="手机号 : ">
				<el-input v-model="formVal.phonenumber" placeholder="请输入手机号" class="_input" />
			</el-form-item>
			<el-form-item prop="idNumber" label="身份证号 : ">
				<el-input v-model="formVal.idNumber" placeholder="请输入身份证号" class="_input" maxlength="50" />
			</el-form-item>
			<el-form-item prop="sex" label="性别 : ">
				<el-select placeholder="请选择性别" v-model="formVal.sex">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of sexList"
						:key="index" />
				</el-select>
			</el-form-item>

			<el-form-item prop="birthday" label="出生日期 : ">
				<el-date-picker v-model="formVal.birthday" format="YYYY/MM/DD" value-format="YYYY-MM-DD" type="date"
					placeholder="请选择出生日期" />
			</el-form-item>
			<el-form-item prop="nation" label="民族 : ">
				<el-select placeholder="请选择民族" v-model="formVal.nation">

					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of nationList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="visType" label="人员类型 : " v-if="false">

				<el-select placeholder="请选择人员类型" v-model="formVal.visType">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of nationList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="health" label="健康状态 : ">
				<el-select placeholder="请选择健康状态" v-model="formVal.health">
					<el-option label="健康" value="0" />
				</el-select>
			</el-form-item>
			<el-form-item prop="strId" label="※所属组织 : ">
				<el-select placeholder="请选择所属组织" v-model="formVal.strId">
					<el-option :label="item.label" :value="item.id" v-for="(item,index) of treeList" :key="index" />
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
			<el-button type="primary" @click="cancel('formVal')" class=" cancel" size="large">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')" size="large">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateUserName,
		validateTelNum,
		validateAffiliatedOrg,
		validateIdNumber
	} from "@/utils/reg.js"
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import {
		getStorage
	} from "@/utils/auth"
	import {
		editorgVisitor,
		orgVisitor,
		getStructureTree,
	} from "@/api/system/orgVisitor";

	import {
		getData,
	} from "@/api/dictionaryTable";
	export default {
		data() {
			const validateTelNum1 = (rule, value, callback) => {
				let reg = /^[1][3,4,5,6.7,8,9][0-9]{9}$/
				if (value && (!reg.test(value) || value.length != 11)) {
					callback(new Error('请输入规范的手机号'));
				}
				return callback();
			}
			const validateIdNumber1 = (rule, value, callback) => {
				let reg =
					/^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/
				if (value && !reg.test(value)) {
					callback(new Error('请输入规范的身份证号'));
				}
				return callback();
			}

			return {
				isShow: false, //添加是否弹出
				numType: false, //账号类型是否设置为手机号/身份证
				sexList: "",
				nationList: "",
				treeList: "",
				formVal: {
					visitorName: "",
					phonenumber: "",
					sex: "",
					idNumber: "",
					birthday: "",
					nation: "",
					visType: "",
					health: "",
					strId: "",
					joinTask: "",
				},
				structureTypeList: "",
				rules: {
					visitorName: [{
						required: true,
						validator: validateUserName,
						trigger: 'blur'
					}],
					strId: [{
						required: true,
						validator: validateAffiliatedOrg,
						trigger: 'change'
					}],
					phonenumber: [{
						required: true,
						validator: validateTelNum,
						trigger: 'blur'
					}],
					idNumber: [{
						required: true,
						validator: validateIdNumber,
						trigger: 'blur'
					}],

				},
				rules1: {
					visitorName: [{
						required: true,
						validator: validateUserName,
						trigger: 'blur'
					}],
					strId: [{
						required: true,
						validator: validateAffiliatedOrg,
						trigger: 'change'
					}],
					phonenumber: [{
						required: false,
						validator: validateTelNum1,
						trigger: 'blur'
					}],
					idNumber: [{
						required: false,
						validator: validateIdNumber1,
						trigger: 'blur'
					}],

				}
			}
		},
		props: ["rightDrawer", "type"],
		components: {
			UniversalTitle,
		},
		methods: {
			openDrawer() {

				this.$nextTick(() => {
					this.$refs['formVal'].resetFields();
				})
				this.getRow(this.row)
			},

			beforeClose() {
				this.$parent.rightDrawer = false
				this.$refs.formVal.resetFields();
			},
			getRow(val) {
				this.$nextTick(() => {
					
					if (val && this.type == "1") {
						this.formVal = JSON.parse(JSON.stringify(val))
					}
				})
			},
			// 添加/编辑框
			submitForm(formName) {
				console.log(this.formVal.birthday);
				this.$refs[formName].validate((valid) => {
					if (valid) {
						if (this.type == 1) {
							editorgVisitor(this.formVal).then(res => {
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
							orgVisitor(this.formVal).then(res => {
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
				this.$parent.rightDrawer = false
				this.$refs[formName].resetFields();
			},
			getTree() {
				let data = {}
				data.orgId = getStorage("orgId")
				getStructureTree(data).then(res => {
					this.treeList = res.data
				})
				//组织类型
				let structureData = {
					typeKeytypeKey: "org_architecture",
					orgId: getStorage("orgId")
				}

			}

		},
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},
		},
		mounted() {
			//性别
			getData("sys_user_sex").then(res => {
				this.sexList = res.data
			})
			//民族
			getData("org_nation").then(res => {
				this.nationList = res.data
			})
			// 所属组织
			this.getTree()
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
		width: 250px;
		height: 40px;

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

	:deep(.el-input__wrapper) {
		height: 40px !important;
		width: 250px;

	}
</style>
