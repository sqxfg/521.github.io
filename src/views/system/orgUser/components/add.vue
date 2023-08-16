<template>

	<el-drawer v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose" @open="openDrawer">
		<template #header>
			<span class="_title">{{!type?'添加用户':'编辑用户'}}</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="phonenumber" label="※手机号 : ">
				<el-input v-model="formVal.phonenumber" type="number" placeholder="请输入手机号" class="_input" />
			</el-form-item>
			<el-form-item prop="nickName" label="※姓名 : ">
				<el-input v-model="formVal.nickName" placeholder="请输入姓名" class="_input" />
			</el-form-item>

			<el-form-item prop="RoleIds" label="※分配角色 : ">
				<el-select placeholder="请选择分配的角色" v-model="formVal.RoleIds" @change="changeRole">
					<el-option :label="item.roleName" :value="item.roleId" v-for="(item,index) of rowsList"
						:key="index" />
				</el-select>
			</el-form-item>
			<!-- 等同院系年级班级 -->
			<el-form-item prop="menuIds" label="※分配数据权限 : " v-if="false">
				<el-select placeholder="请选择数据权限" v-model="formVal.menuIds">
					<el-option label="Zone one" value="shanghai" />
					<el-option label="Zone two" value="beijing" />
				</el-select>
			</el-form-item>
			<el-form-item prop="attendantId" label="坐席工号 : " v-if="isAttendantId">
				<el-input v-model="formVal.attendantId" placeholder="请输入坐席工号" class="_input" />
			</el-form-item>


			<el-form-item prop="introduce" label="※咨询师介绍 : " v-if="isIntroduce">
				<el-input v-model="formVal.introduce" placeholder="请输入咨询师介绍" class="_textarea" type="textarea" />
			</el-form-item>
			<el-form-item prop="remark" label="备注 : ">
				<el-input v-model="formVal.remark" placeholder="请输入..." class="_textarea" maxlength="200"
					type="textarea" />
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
		validateRole,
		validateDataPower,
		validateJobNumber,
		validateCounselorIntroduce
	} from "@/utils/reg.js"
	import {

		RoletUser,
		editRoletUser
	} from "@/api/system/orgUser";
	export default {
		data() {
			return {
				isIntroduce: false, //显示咨询师介绍
				isAttendantId: false, //显示坐席工号
				isShow: false, //添加是否弹出
				formVal: {
					phonenumber: "",
					nickName: "",
					RoleIds: "",
					roleIds: [],
					menuIds: "",
					attendantId: "",
					introduce: "",
					remark: "",
				},
				rules: {
					nickName: [{
						required: true,
						validator: validateUserName,
						trigger: 'blur'
					}],
					phonenumber: [{
						required: true,
						validator: validateTelNum,
						trigger: 'blur'
					}],
					RoleIds: [{
						required: true,
						validator: validateRole,
						trigger: 'change'
					}],
					menuIds: [{
						required: true,
						validator: validateDataPower,
						trigger: 'change'
					}],
					attendantId: [{
						required: true,
						validator: validateJobNumber,
						trigger: 'blur'
					}],
					introduce: [{
						required: true,
						validator: validateCounselorIntroduce,
						trigger: 'blur'
					}],
				},
			}
		},
		props: ["rightDrawer", "type", "rowsList", "row"],
		methods: {
			changeRole(e) {
				var obj = {}
				obj = this.rowsList.find(function(i) {
					return i.roleId === e
				});
				if (e == "109") {
					this.isIntroduce = true
				} else {
					this.isIntroduce = false
				}
				if (obj.paging == 0) {
					this.isAttendantId = true
				} else {
					this.isAttendantId = false
				}
			},
			beforeClose() {
				this.$parent.rightDrawer = false
			},
			openDrawer() {
				if (!this.row) {
					this.$refs.formVal.resetFields();
				}
				this.getRow(this.row)
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((val) => {
					if (val) {
						this.formVal.orgId = localStorage.getItem("orgId")
						this.formVal.userName = this.formVal.phonenumber
						console.log(this.formVal,"this.formVal");
						if (this.formVal.roleIds.length == 0) {
							this.formVal.roleIds.push(this.formVal.RoleIds)
						}
						if (this.type == 1) {
							editRoletUser(this.formVal).then(res => {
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
							RoletUser(this.formVal).then(res => {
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
			},
			getRow(val) {
				this.$nextTick(() => {
					if (val && this.type == "1") {
						this.formVal = JSON.parse(JSON.stringify(val))
						if(this.formVal.roles[0]){
							this.formVal.RoleIds = this.formVal.roles[0].roleId
						}
						if(this.formVal.attendantId){
							this.isAttendantId=true
						}else{
							this.isAttendantId=false
						}
						this.formVal.roleIds = []
					}
				})
			}
		},
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},
			
		},

	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */
	:deep(.el-input--suffix) {
		height: 100% !important;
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

	:deep(.el-input__wrapper) {
		height: 40px !important;
		width: 250px;
	}
</style>
