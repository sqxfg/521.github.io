<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		@open="openDrawer">
		<template #header>
			<span class="_title">{{title}}</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="numType?rules:rules1">
			<el-form-item prop="visitorName" label="※姓名 : ">
				<el-input v-model="formVal.visitorName" placeholder="请输入姓名" class="_input" :readonly="isRead" />
			</el-form-item>
			<el-form-item prop="phonenumber" label="手机号 : ">
				<el-input v-model="formVal.phonenumber" placeholder="请输入手机号" class="_input" type="number"
					:readonly="isRead" />
			</el-form-item>
			<el-form-item prop="idNumber" label="身份证号 : ">
				<el-input v-model="formVal.idNumber" placeholder="请输入身份证号" class="_input" maxlength="50"
					:readonly="isRead" />
			</el-form-item>
			<el-form-item prop="sex" label="※性别 : ">
				<el-select placeholder="请选择性别" v-model="formVal.sex" :disabled="isRead">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of sexList"
						:key="index" />
				</el-select>
			</el-form-item>

			<el-form-item prop="birthday" label="出生日期 : ">
				<el-date-picker v-model="formVal.birthday" :disabled="isRead" format="YYYY/MM/DD"
					value-format="YYYY-MM-DD" type="date" placeholder="请选择出生日期" />
			</el-form-item>
			<el-form-item prop="nation" label="民族 : ">
				<el-select placeholder="请选择民族" v-model="formVal.nation" :disabled="isRead">

					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of nationList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="visType" label="人员类型 : ">

				<el-select placeholder="请选择人员类型" v-model="formVal.visType" :disabled="isRead">
					<el-option :label="item.typeName" :value="item.typeName" v-for="(item,index) of typeNameList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="health" label="健康状态 : ">
				<el-select placeholder="请选择健康状态" v-model="formVal.health" :disabled="isRead">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of healthList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="StrId" label="※所属组织 : ">
				<el-cascader :options="treeList" :props="{ checkStrictly: true,  value:'strId',label:'strName'}"
					clearable  :disabled="isRead" placeholder="请选择所属组织" v-model="formVal.StrId"></el-cascader>
			</el-form-item>
			<el-form-item prop="joinTask" v-if="!type">
				<div class="_radios">
					<div class="_text _margin_0_auto">当前组织内有测评任务，新添加人员是否加入此次测评任务？</div>
					<div class="_margin_0_auto">
						<el-radio v-model="formVal.joinTask" label="0">加入</el-radio>
						<el-radio v-model="formVal.joinTask" label="1">不加入</el-radio>
					</div>
				</div>
			</el-form-item>
		</el-form>
		<div class="_btns" v-if="type!=2">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateUserName,
		validateTelNum,
		validateAffiliatedOrg,
		validateIdNumber,
		validateSelectRegular
	} from "@/utils/reg.js"
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"

	import {
		editorgVisitor,
		orgVisitor,
	} from "@/api/system/orgVisitor";
	import {
		getPersonneTypeList,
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
				isRead: false,
				isShow: false, //添加是否弹出
				numType: false, //账号类型是否设置为手机号/身份证
				tableData: [],
				nationList: "",
				title: "",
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
					StrId:"",
					joinTask: "",
				},
				healthList: "",
				structureTypeList: "",
				typeNameList: "",
				rules: {
					visitorName: [{
						required: true,
						validator: validateUserName,
						trigger: 'blur'
					}],
					sex: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "性别"
					}],
					StrId: [{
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
					sex: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "性别"
					}],
					StrId: [{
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

				},
			}
		},
		props: ["rightDrawer", "type", "treeList", "row", "sexList"],
		components: {
			UniversalTitle,
		},
		methods: {

			openDrawer() {
				this.isRead = false
				if (this.type == 0) {
					this.title = '添加人员'
				} else if (this.type == 1) {
					this.title = '编辑人员'
				} else {
					this.title = '查看'
					this.isRead = true
				}
				if (!this.row) {
					this.$refs['formVal'].resetFields();
				}
				this.getRow(this.row)
			},

			beforeClose() {
				this.$parent.rightDrawer = false
				this.$refs.formVal.resetFields();
			},
			getRow(val) {
				this.$nextTick(() => {
					if (val) {
						if (this.type == "1" || this.type == "2") {
							this.formVal = JSON.parse(JSON.stringify(val))
							this.formVal.StrId = val.strId
						}
					}
				})
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						this.formVal.orgId = localStorage.getItem("orgId")
						if(Array.isArray(this.formVal.StrId)){
							this.formVal.strId=this.formVal.StrId.slice(-1).join(",")
						}else{
							this.formVal.strId=this.formVal.StrId
						}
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


		},
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},
		},
		mounted() {

			getData("sys_health").then(res => {
				this.healthList = res.data
			})
			//民族
			getData("org_nation").then(res => {
				this.nationList = res.data
			})
			let data = {
				typeKey: "org_members",
				pageNum: 1,
				pageSize: 1000,
				orgId: localStorage.getItem("orgId")
			}
			getPersonneTypeList(data).then(res => {
				this.typeNameList = res.data

			})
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
		width: 250px;

	}
</style>