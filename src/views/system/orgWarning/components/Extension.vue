<template>

	<el-dialog class="custom-dialog-modal" v-model="isShow" width="25%"  @closed="beforeClose"
		@open="openDrawer">
		<template #header>
			<span class="_title">延长测评时间</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" >
			<el-form-item prop="visitorName" label="※延长天数 : ">
				<el-input v-model="formVal.visitorName" placeholder="请输入天数"  class="_input" />天
			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel"  >取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')"  >确定</el-button>
		</div>
	</el-dialog>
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
		editorgVisitor,
		orgVisitor,
	} from "@/api/system/orgVisitor";

	import {
		getData,
	} from "@/api/dictionaryTable";
	export default {
		data() {
		

			return {
				isShow: false, //添加是否弹出
				numType: false, //账号类型是否设置为手机号/身份证
				
				nationList: "",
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
			
			}
		},
		props: ["Extension", "type", "treeList","row","sexList"],
		components: {
			UniversalTitle,
		},
		methods: {
			openDrawer() {
				if (!this.row) {
					this.$refs['formVal'].resetFields();
				}
				this.getRow(this.row)
			},

			beforeClose() {
				this.$parent. Extension = false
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
									this.$parent. Extension = false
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
									this.$parent.  Extension = false
									this.$parent.getList()
								}
							})
						}
					}
				});
			},

			cancel(formName) {
				this.$parent.  Extension = false
				this.$refs[formName].resetFields();
			},


		},
		watch: {
			Extension(val) {
				console.log("？？",val);
				this.isShow = val
			},
		},
		mounted() {
			
			//民族
			getData("org_nation").then(res => {
				this.nationList = res.data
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
		width: 150px;

	}

	:deep(.el-form-item__label) {
		width: 162px !important;
	}

	._title {
		color: #000;
		font-weight: bolder;
	}


</style>
