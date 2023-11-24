<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		@open="openDrawer">
		<template #header>
			<span class="_title">新增干预记录</span>
		</template>

		<div style="font-size: 13px;">

			<div class="personNum" v-if="type==0">
				<div>您已选择{{tableCheckedVal.length}}人进行心理预警处理</div>
				<el-button size="small" type="primary" :text="true" @click="openPersonList">
					{{showPerson?'折叠':'展开'}}
				</el-button>
			</div>
			<div v-if="showPerson" class="_personList">
				<el-tooltip class="item" effect="dark" :content="arr.toString()" placement="top-start">
					{{arr.toString()}}
				</el-tooltip>
			</div>
		</div>
		<el-form label-width="160px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="joinTask" label="※干预方式 : ">
				<div class="_radios">
					<div class="_margin_0_auto">
						<el-radio v-model="formVal.joinTask" label="0">团体干预</el-radio>
						<el-radio v-model="formVal.joinTask" label="1">个体干预</el-radio>
					</div>
				</div>
			</el-form-item>
			<el-form-item prop="visitorName" label="※干预人 : ">
				<el-select placeholder="请选择干预人" v-model="formVal.sex">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of sexList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="remark" label="※干预记录 : ">
				<el-input v-model="formVal.remark" placeholder="请输入..." class="_textarea" maxlength="200"
					type="textarea" />
			</el-form-item>
			<el-form-item prop="joinTask" label="※预警情况 : ">
				<div class="_radios">
					<div class="_margin_0_auto">
						<el-radio v-model="formVal.joinTask" label="0">干预中</el-radio>
						<el-radio v-model="formVal.joinTask" label="1">已解除</el-radio>
					</div>
				</div>
			</el-form-item>
			<el-form-item prop="birthday" label="※干预日期 : ">
				<el-date-picker v-model="formVal.birthday" format="YYYY/MM/DD" value-format="YYYY-MM-DD" type="date"
					placeholder="请选择干预日期" />
			</el-form-item>
			<el-form-item prop="remark" label="※总结/原因 : ">
				<el-input v-model="formVal.remark" placeholder="请输入..." class="_textarea" maxlength="200"
					type="textarea" />
			</el-form-item>
			<el-form-item prop="remark" label="添加附件 : ">
				<el-upload action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
					accept=".jpg,.jpeg,.png,.pdf,.excel,.doc,.docx" :before-upload="handleUploadImgBefore"
					class="avatar-uploader" :headers="headers" :on-error="handleUploadError" list-type="picture-card"
					limit="3" :on-success="handleUploadSuccess" :on-remove="handleRemove" :show-file-list="false">
					<el-image v-if="ImageUrl" :src="ImageUrl" class="avatar" fit="cover" />
					<el-icon v-else class="avatar-uploader-icon">
						<Plus />
					</el-icon>
					<template #tip>
						<div class="el-upload__tip">
							支持上传jpg/jpeg/png/pdf/excel/doc上传文件大小不能超过10M
						</div>
					</template>
				</el-upload>

			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateSelectRegular ,
		validateInputRegular
	} from "@/utils/reg.js"

	import {
		editorgVisitor,
		orgVisitor,
	} from "@/api/system/orgVisitor";

	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getToken,
		getTenantName
	} from "@/utils/auth";
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				headers: {
					Authorization: "Bearer " + getToken(),
					Tenantname:getTenantName()
				},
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
				showPerson: false,
				rules: {
					visitorName: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur'
					}],
				},
				arr: ["李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四", "李四",
					"李四", "李四", "李四", "李四", "李四", "李四", "李四"
				],
				
			}
		},
		props: ["showWarning", "type", "row", "tableCheckedVal"],

		methods: {
			openPersonList() {
				this.showPerson = !this.showPerson
			},
			handleUploadError(res, file) {},
			handleUploadSuccess(res, file) {},
			handleRemove(res, file) {},
			//文件上传前
			handleUploadImgBefore(file) {
				const is10M = file.size / 1024 / 1024 < 10;
				if (!is10M) {
					this.$message.error('上传头像图片大小不能超过 10MB!');
				}
			},
			openDrawer() {
				if (!this.row) {
					this.$refs['formVal'].resetFields();
				}
				this.getRow(this.row)
			},

			beforeClose() {
				this.$parent.showWarning = false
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
									this.$parent.showWarning = false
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
									this.$parent.showWarning = false
									this.$parent.getList()
								}
							})
						}
					}
				});
			},

			cancel(formName) {
				this.$parent.showWarning = false
				this.$refs[formName].resetFields();
			},


		},
		watch: {
			showWarning(val) {
				this.isShow = val
			},
		},
		mounted() {



		}

	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */
	._textarea {
		width: 250px;
	}

	._personList {
		width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		margin: 20px auto;
	}

	.personNum {
		display: flex;
		justify-content: space-around;
	}

	._radios {
		display: flex;
		justify-content: center;
		flex-direction: column;
	}



	._input {
		width: 250px;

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
