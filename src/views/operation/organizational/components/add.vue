<template>
	<div class="app-container">
		<div>
			<el-descriptions title="基本信息"></el-descriptions>
			<el-form label-width="120px" :model="formVal" class="_addInputs" ref="formVal" :rules="rules">

				<el-form-item prop="orgName" label="※单位名称 : ">
					<el-input class="_inputWidth" v-model="formVal.orgName" placeholder="请输入单位名称" />
				</el-form-item>
				<el-form-item prop="orgNature" label="※单位性质 : ">
					<el-select placeholder="请选择单位性质" v-model="formVal.orgNature" @change="changeOrgNature"
						class="_inputWidth">
						<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of natureList"
							:key="index" />
					</el-select>
				</el-form-item>
				<el-form-item prop="stage" label="※教育阶段 : " v-if="orgNatureVal">
					<el-select placeholder="请选择教育阶段" v-model="formVal.stage" @change="changeStage" class="_inputWidth">
						<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of stageList"
							:key="index" />
					</el-select>
				</el-form-item>
				<el-form-item prop="educational" label="※教育学制 : " v-if="stageVal">
					<el-select placeholder="请选择教育学制" v-model="formVal.educational" class="_inputWidth">
						<el-option :label="item.dictLabel" :value="item.dictValue"
							v-for="(item,index) of educationalList" :key="index" />
					</el-select>
				</el-form-item>
				<el-form-item prop="AreaCode" label="※单位地址 : ">
					<el-cascader placeholder="请选择单位地址" v-model="formVal.AreaCode" :options="options" class="_inputWidth"
						@change="handleChange">
					</el-cascader>
				</el-form-item>
				<el-form-item prop="areaAddress" label="详细地址 : ">
					<el-input class="_inputWidth" v-model="formVal.areaAddress" placeholder="请输入详细地址" type="textarea"
						maxlength="50" />
				</el-form-item>

				<el-form-item prop="introduce" label="单位简介 : ">
					<el-input class="_inputWidth" v-model="formVal.introduce" placeholder="请大概描述您单位的简介" type="textarea"
						maxlength="50" />
				</el-form-item>
			</el-form>
		</div>
		<div>
			<el-descriptions title="账号设置"></el-descriptions>
			<el-form label-width="200px" :model="formVal" ref="formVal1" :rules="rules">
				<el-form-item prop="phonenumber" label="※登陆手机号 : ">
					<el-input class="_inputWidth" v-model="formVal.phonenumber" placeholder="请输入手机号" type="number" />

				</el-form-item>

				<el-form-item prop="nickName" label="※账号归属人 : ">
					<el-input class="_inputWidth" v-model="formVal.nickName" placeholder="请输入账号归属人" />
				</el-form-item>
				<el-form-item prop="subordinateLimitation" label="是否允许创建下属单位 : " label-width="200px">
					<el-switch v-model="formVal.subordinateLimitation" @change="changeSwitch"
						style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
				</el-form-item>
				<el-form-item prop="subordinateLevel" label="※允许创建下属层级 : " label-width="200px" v-if="showInput">
					<el-select placeholder="请下属层级数量" v-model="formVal.subordinateLevel" class="_inputWidth">
						<el-option :label="item" :value="item" v-for="(item,index) of quantityList" :key="index" />
					</el-select>
				</el-form-item>
				<el-form-item prop="subordinateNum" label="※允许创建下属个数 : " label-width="200px" v-if="showInput">
					<el-select placeholder="请下属个数" v-model="formVal.subordinateNum" class="_inputWidth">
						<el-option :label="item" :value="item" v-for="(item,index) of quantityList" :key="index" />
					</el-select>
				</el-form-item>
				<el-form-item prop="specification" label="※人员账号生成规则 : " label-width="200px">
					<el-select placeholder="请选择生成规则" v-model="formVal.specification" class="_inputWidth"
						@change="changeRule">
						<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of ruleList"
							:key="index" />
					</el-select>
				</el-form-item>
				<el-form-item prop="namePrefix" label="※人员账号前缀 : " v-if="showRuleInput">
					<el-input class="_inputWidth" v-model="formVal.namePrefix" placeholder="请输入人员账号前缀"
						onkeyup="value=value.replace(/[^a-zA-Z]/g, '')" />
				</el-form-item>
				<el-form-item prop="reportsLimitation" label="团体报告是否进行即时生成 : " label-width="200px">
					<el-switch v-model="formVal.reportsLimitation"
						style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
				</el-form-item>
				<!-- <el-form-item prop="isOpen" label="当前账号是否关联学校体系 : " label-width="200px" v-if="false">
					<el-switch v-model="formVal.isOpen"
						style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
				</el-form-item> -->
				<el-form-item prop="roleIds" label="※功能角色 : " label-width="200px">
					<el-select placeholder="请选择功能角色" v-model="formVal.roleIds" class="_inputWidth" >
						<el-option :label="item.roleName" :value="item.roleId" v-for="(item,index) of roleList"
							:key="index" />
					</el-select>
				</el-form-item>
			</el-form>
		</div>

		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')" class="">保存</el-button>
		</div>
	</div>
</template>

<script>
	import {
		validateInputRegular,
		validateSelectRegular,
		validateTelNum
	} from "@/utils/reg.js"
	import city from "@/assets/city/code.json"

	import {
		addCustomer,
	} from "@/api/system/operation_customer";
	import {
		getStructure,
	} from "@/api/system/structure";
	import {
		getStorage,
		setStorage,
		getTenantName
	} from '@/utils/auth'
	import {
		listRole,
	} from "@/api/system/role";
	import {
		getData,
		getDatabase
	} from "@/api/dictionaryTable";
	export default {
		data() {
			return {
				options: city,
				isShow: false, //添加是否弹出
				formVal: {
					orgName: "",
					orgNature: "",
					areaCode: "",
					AreaCode:'',
					areaAddress: "",
					stage: "",
					educational: "",
					introduce: "",
					phonenumber: "",
					nickName: "",
					subordinateLimitation: false,
					educational: "",
					subordinateNum: "",
					specification: "",
					namePrefix: "",
					reportsLimitation: false,
					roleIds: "",
					subordinateLevel: "",
					parentId:"",
					user:{}
				},
				natureList: "",
				quantityList: ["3", "4", "5", "6", "7", "8", "9", "10", "不限"],
				ruleList: "",
				orgNatureVal: false, //教育阶段是否展示
				stageVal: false,
				stageList: "",
				educationalList: "",
				showInput: false,
				showRuleInput: false,
				roleList: [],
				rules: {
					orgName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName: "单位名称"
					}],
					orgNature: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "单位性质"
					}],
					AreaCode: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "单位地址"
					}],
					stage: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "教育阶段"
					}],
					educational: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "教育学制"
					}],
					subordinateNum: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "下属个数"
					}],
					subordinateLevel: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "下属层级"
					}],
					specification: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "生成规则"
					}],
					namePrefix: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName: "账号前缀"
					}],
					nickName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName: "归属人"
					}],
					phonenumber: [{
						required: true,
						validator: validateTelNum,
						trigger: 'blur',
					}],
					roleIds: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "功能角色"
					}]
				},
			}
		},


		methods: {
			changeRule(e) {
				if (e == 1 || e == 0) {
					this.showRuleInput = true
				} else {
					this.showRuleInput = false
				}
			},
			changeSwitch(e) {
				if (e) {
					this.showInput = true
				} else {
					this.showInput = false
				}
			},
			changeOrgNature(e) {
				if ("0" == e) {
					this.orgNatureVal = true
				} else {
					this.orgNatureVal = false
					this.stageVal = false
				}
				this.formVal.stage = ""
			},
			changeStage(e) {
				if (e == 0 || e == 1) {
					this.stageVal = true
				} else {
					this.stageVal = false
				}


			},
			handleChange(value) {
				let areaRegion = []
				this.options.forEach(item => {
					if (value[0] == item.value) {
						areaRegion.push(item.label)
					}
					if (value[1]) {
						item.children.forEach(ITEM => {
							if (value[1] == ITEM.value) {
								areaRegion.push(ITEM.label)
							}
							if (value[2]) {
								ITEM.children.forEach(P => {
									if (value[2] == P.value) {
										areaRegion.push(P.label)
									}
								})
							}
						})
					}
				})
				this.formVal.areaRegion = areaRegion.join("-")
				getDatabase(value[0]).then(res=>{
					this.formVal.tenantName=res.data.tenantName
				})
			},

			// 添加/编辑框
			submitForm() {
				
				this.$refs['formVal'].validate((valid) => {
					if (valid) {
						this.$refs['formVal1'].validate((valid) => {
							if (valid) {
								
								if(this.formVal.reportsLimitation){
									this.formVal.reportsLimitation='0'
								}else{
									this.formVal.reportsLimitation='1'
								}
								if(this.formVal.subordinateLimitation){
									this.formVal.subordinateLimitation='0'
								}else{
									this.formVal.subordinateLimitation='1'
								}
								
								this.formVal.areaCode=this.formVal.AreaCode.join("-")
								
								this.formVal.user.nickName=this.formVal.nickName
								this.formVal.user.userName=""
								this.formVal.user.phonenumber=this.formVal.phonenumber
								addCustomer(this.formVal).then(res=>{
									if (res.code == "200") {
										this.$message({
											message: '添加成功',
											type: 'success'
										});
										setTimeout(()=>{
											this.cancel()
										},500)
									}
								})
							}
						});
					}
				})

			},

			cancel() {
				this.$router.go(-1)
			},

			getList() {
				let data = {
					pageNum: 1,
					pageSize: 100
				}
				listRole(data).then(res => {
					this.roleList = res.rows
				})
				getData("num_rule").then(res => {
					this.ruleList = res.data;
				})
				getData("org_nature").then(res => {
					this.natureList = res.data;
				})
				//教育阶段
				getData("org_stage").then(res => {
					this.stageList = res.data
				})
				//学制
				getData("org_educational").then(res => {
					this.educationalList = res.data

				})


			}

		},
		mounted() {
			this.getList()
		}

	}
</script>

<style scoped lang="scss">
	.app-container {
		display: flex;
		flex-direction: column;
		justify-content: space-around;

		._addInputs {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			width: 1200px;
		}
	}
</style>