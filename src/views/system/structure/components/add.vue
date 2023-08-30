<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose" size="25%">
		<template #header>
			<span class="_title">{{type==0?'添加组织':'编辑类型'}}</span>
		</template>
		<el-form v-if="type==0" label-width="170px" class="_addInputs" :model="formVal" ref="formVal"
			:rules="rules">
			<el-form-item prop="superiorOrg" label="※上级组织 : ">
				<el-input v-model="formVal.superiorOrg" placeholder="请输入上级组织" class="_input" />
			</el-form-item>
			<el-form-item prop="orgName" label="※组织名称 : ">
				<el-input v-model="formVal.orgName" placeholder="请输入组织名称" class="_input" />
			</el-form-item>

			<el-form-item prop="orgType" label="※组织类型 : ">
				<el-select placeholder="请选择组织类型" v-model="formVal.orgType">
					<el-option label="Zone one" value="shanghai" />
					<el-option label="Zone two" value="beijing" />
				</el-select>
			</el-form-item>
			<el-form-item prop="orgPeople" label="※组织负责人 : ">
				<el-select placeholder="请选择组织负责人" v-model="formVal.orgPeople">
					<el-option label="Zone one" value="shanghai" />
					<el-option label="Zone two" value="beijing" />
				</el-select>
				<!-- <div>当前负责人未关联管理员角色，请及时关联对应账号角色</div> -->
			</el-form-item>
			<el-form-item prop="subordinateLimitation" label="是否跟随平台进行升级 : " v-if="isSchool">
				<el-switch v-model="formVal.subordinateLimitation"
					style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
			</el-form-item>
		</el-form>
		<el-form v-else label-width="120px" class="_addInputs" :model="formVal" ref="formVal">
			<el-form-item label="字段名称">
				部门类型
			</el-form-item>
			<el-form-item label="字段类型">
				选项
			</el-form-item>
			<el-form-item label="字段选项">
			</el-form-item>
			<div v-for="(item,index) in formVal.EidtVal" :key="index" class="_everyFormItem">
				<el-form-item :prop="item.inputVal">
					<el-input v-model="item.inputVal" :readonly="item.type" placeholder="请输入字段选项"
						class="_input m-l-input" />
				</el-form-item>
				<el-form-item>
					<el-button type="primary" v-if="!item.type" @click="delecElement(index)" class=" cancel" size="large">删除
					</el-button>
				</el-form-item>
			</div>
		</el-form>
		<el-form-item>
			<el-button type="primary" v-if="isAdd" @click="addElement" class=" " size="large">添加</el-button>
		</el-form-item>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel" size="large">取消</el-button>
			<el-button v-if="drawerTitle=='0'" @click="submitForm('formVal','0')" type="primary" class="" size="large">保存</el-button>
			<el-button v-else @click="submitForm('formEditVal','1')" type="primary" size="large">保存</el-button>
		</div>

	</el-drawer>
</template>

<script>
	import {
		editStructure, addStructure
	} from "@/api/system/structure";
	import {
		validateSuperiorOrg,
		validateOrgName,
		validateOrgType,
		validateOrgPeople
	} from "@/utils/reg.js"
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				isAdd: true, //是否添加
				isSchool:false,//是否显示升级按钮
				formVal: {
					superiorOrg: "",
					orgName: "",
					orgType: "",
					orgPeople: "",
					subordinateLimitation:true,
					EidtVal: [{
							inputVal: "部门",
							type: true
						},
						{
							inputVal: "事业部",
							type: true
						},
						{
							inputVal: "子公司",
							type: true
						},
						{
							inputVal: "组",
							type: true
						},
					],
				},
				rules: {
					superiorOrg: [{
						required: true,
						validator: validateSuperiorOrg,
						trigger: 'blur'
					}],
					orgName: [{
						required: true,
						validator: validateOrgName,
						trigger: 'blur'
					}],
					orgType: [{
						required: true,
						validator: validateOrgType,
						trigger: 'blur'
					}],
					orgPeople: [{
						required: true,
						validator: validateOrgPeople,
						trigger: 'blur'
					}],
				},
			}
		},
		props: ["rightDrawer", "type"],
		methods: {
			addElement() {
				this.formVal.EidtVal.push({
					inputVal: ""
				})
				if (this.formVal.EidtVal.length == 20) {
					this.isAdd = false
					return false
				}

			},
			delecElement(index) {
				this.formVal.EidtVal.splice(index, 1);
			},
			beforeClose() {
				this.$parent.rightDrawer = false
			},
			// 添加/编辑框
			submitForm(formName) {
				
					this.$refs[formName].validate((valid) => {
						if (valid) {
							if (type == 0) {
								addStructure(this.formVal).then(res => {
									if (res.code == "200") {
										this.$message({
											message: '添加成功',
											type: 'success'
										});
										this.$parent.rightDrawer = false
										this.$parent.getList()
									}
								})
							}else{
								editStructure(this.formVal).then(res => {
									if (res.code == "200") {
										this.$message({
											message: '编辑成功',
											type: 'success'
										});
										this.$parent.rightDrawer = false
										this.$parent.getList()
									}
								})
							}
						} else {
							console.log('error submit!!');
							return false;
						}
					});
				
			},

			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.rightDrawer=false
			},
		},
	
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},
			type(val){
				if (val == 1) {
					this.isAdd = true
				}else if(val == "0"){
					this.isAdd = false
				}else{
					this.isAdd = false
				}
			}
		}
	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */
	._everyFormItem {
		display: flex;
	}

	.cancel {
		background-color: rgba(242, 242, 242, 1) !important;
		color: #7F7F7F !important;
		border: none;
	}

	._addInputs {
		align-items: center;
	}

	.m-l-input {
		margin-left: 55px;
	}

	._input {
		width: 250px;
		height: 40px;
	}

	:deep(.asterisk-left) {
		margin-top: 10px !important;
		margin-right: 35px !important;
	}

	


	._title {
		color: #000;
		font-weight: bolder;
	}

	._btn {
		background-color: rgba(0, 191, 191, 1);
		color: white;
		width: 110px;
		height: 40px;
		border-radius: 8%;
	}

	._btns {
		margin-top: 20px;
		display: flex;
		justify-content: center;
	}


	:deep(.el-tooltip__trigger) {
		width: 250px !important;
	}

	:deep(.el-input__wrapper) {
		height: 40px !important;
		width: 250px;
	}
</style>
