<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		size="25%" @open="open()">
		<template #header>
			<span class="_title">添加人员记录</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="visId" label="※选择人员 : " v-if="type==0">
				<!-- <el-select-v2 v-model="formVal.visId" :options="visitorList" placeholder="Please select" filterable /> -->
				  <el-select-v2
				    v-model="formVal.visId"
				    :options="visitorList"
				    placeholder="请选择人员"
					filterable
				  />
			</el-form-item>
			<el-form-item prop="HandleType" label="※咨询维度 : ">
				<el-select placeholder="请选择咨询维度" v-model="formVal.HandleType" multiple>
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of labelList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item label="心理状况处理 : ">
				<el-radio-group v-model="formVal.handleStatus" @input="checkSituation">
					<el-radio label="0">正常</el-radio>
					<el-radio label="1">干预</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item prop="warnStatus" label="※预警程度 : " v-if="showWarning">
				<el-select placeholder="请选择预警程度" v-model="formVal.warnStatus">
					<el-option label="轻度" value="1" />
					<el-option label="中度" value="2" />
					<el-option label="重度" value="3" />
				</el-select>
			</el-form-item>

			<el-form-item prop="handleSource" label="※数据来源 : ">
				<el-select placeholder="请选择数据来源" v-model="formVal.handleSource">
					<el-option :label="item.label" :value="item.value" v-for="(item,index) of consultingSource"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="handleText" label="咨询记录 : ">
				<el-input v-model="formVal.handleText" placeholder="请输入..." class="_textarea" maxlength="20000"
					 type="textarea" />
			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')" class="">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateSource,
		validateWarning,
		validateDimension,
		validateInputRegular,
		validateMultipleRegular
	} from "@/utils/reg.js"
	import {
		addConsultRecord
	} from "@/api/system/psychologicalWork";
	
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getTenantName
	} from '@/utils/auth'
	export default {
		data() {
			return {
				
				isShow: false, //添加是否弹出
				formVal: {
					handleType:"",
					HandleType:"",
					visId:[],
					handleStatus:"0",
					warnStatus:"",
					handleSource:"",
					handleText:""
				},
				labelList: "",
				showWarning: false, //预警程度是否展示
				rules: {
					visId: [{
						type: "array",
						required: true,
						validator: validateMultipleRegular,
						trigger: 'blur',
						regName:"人员"
					}],
					HandleType: [{
						type: "array",
						required: true,
						validator: validateDimension,
						trigger: 'blur',
					}],
					warnStatus: [{
						required: true,
						validator: validateWarning,
						trigger: 'change',
					}],
					handleSource: [{
						required: true,
						validator: validateSource,
						trigger: 'change'
					}],
					handleText: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'change',
						regName:"咨询记录"
					}],
					

				},
			}
		},
		props: ["rightDrawer", "type", "rowId", "consultingSource","visitorList"],
		methods: {
			open(){
				this.visitorList.forEach(item => {
					item.label = item.visitorName
					item.value = item.visitorId
				})
			},
			checkSituation(e) {
				let index = e.target._value
				if (index == 0) {
					this.showWarning = false
				} else {
					this.showWarning = true
				}
			},
			beforeClose() {
				this.$refs.formVal.resetFields();
				this.$parent.rightDrawer = false
				
				this.formVal.handleStatus='0'
				this.showWarning= false //预警程度是否展示
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						if(this.type==1){
							this.formVal.visId=this.rowId
						}
						this.formVal.handleType=this.formVal.HandleType.join(',')
						this.formVal.tenantName=getTenantName()
						addConsultRecord(this.formVal).then(res => {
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
			
			getData("sys_dimension").then(res => {
				this.labelList = res.data
			})
		}
	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */
	._btns {
		margin-top: 20px;
		display: flex;
		justify-content: center;
		position: absolute;
		bottom: 10%;
		left: 50%;
		transform: translate(-50%, -50%);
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
