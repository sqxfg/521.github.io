<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="更新发版" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent" @open="open">
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">

			<el-form-item prop="softwareBrand" label="设备类型 : ">

				<el-select placeholder="请选择设备类型" v-model="formVal.softwareBrand" class="_inputWidth">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of softwareList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="updateType" label="更新类型 : ">
				<el-select placeholder="请选择更新类型" v-model="formVal.updateType" class="_inputWidth">
					<el-option label="强制更新" value="0" />
					<el-option label="不强制更新" value="1" />

				</el-select>
			</el-form-item>
			<el-form-item prop="updateLabel" label="更新标签 : ">
				<el-radio-group v-model="formVal.updateLabel">
					<el-radio label="0">大版本</el-radio>
					<el-radio label="1">小版本</el-radio>
					<el-radio label="2">需求优化</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item prop="releaseTime" label="更新时间 : ">
				<div style="width: 250px;">
					<el-date-picker v-model="formVal.releaseTime" type="datetime" placeholder="请选择更新时间" align="right"
						class="_inputWidth" value-format="YYYY-MM-DD HH:mm:ss" :default-time="defaultTime">
					</el-date-picker>
				</div>
			</el-form-item>
			<el-form-item prop="namePrefix" label="apk文件 : ">
				<el-upload :action="uploadUrl" accept=".apk" :before-upload="handleUploadImgBefore"
					class="avatar-uploader" :headers="headers" :limit="1" :on-success="handleUploadSuccess"
					:on-exceed="on_exceed" :on-remove="handleRemove" :file-list="fileList">
					<el-button size="default">点击上传</el-button>

				</el-upload>

			</el-form-item>
			<el-form-item prop="apkVersion" label="apk版本号 : ">
				{{formVal.apkVersion}}

			</el-form-item>
			<el-form-item prop="version" label="产品版本号 : ">
				{{formVal.version}}
			</el-form-item>
			<el-form-item prop="updateUser" label="更新人 : ">
				<el-input class="_inputWidth" v-model="formVal.updateUser" placeholder="请输入更新人" clearable />
			</el-form-item>
			<el-form-item prop="content" label="更新内容 : ">
				<Editor v-model="formVal.content" :min-height="192"></Editor>
			</el-form-item>
			<el-form-item prop="note" label="注意事项 : ">
				<Editor v-model="formVal.note" :min-height="192"></Editor>
			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class="cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')" class="">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import Editor from "@/components/Editor"
	import {
		getStorage,
		getTenantName,
		getToken
	} from "@/utils/auth"
	import {
		getData,
	} from "@/api/dictionaryTable";

	import {
		addApk
	} from "@/api/system/apk";
	export default {
		data() {

			return {
				isShow: false,
				formVal: {
					softwareBrand: "",
					updateType: "",
					updateLabel: "",
					apkUrl: "",
					releaseTime: "",
					version: "",
					apkVersion: "",
					updateUser: "",
					content: null,
					note:null,
				},
				defaultTime: new Date(),
				rules: {
					softwareBrand: [{
						required: true,
						message: "请选择设备类型",
						trigger: "change"
					}],
					updateType: [{
						required: true,
						message: "请选择更新类型",
						trigger: "change"
					}],
					releaseTime: [{
						required: true,
						message: "请选择更新时间",
						trigger: "change"
					}],
					updateUser: [{
						required: true,
						message: "请输入更新人",
						trigger: "blur"
					}],
					content: [{
						required: true,
						message: "请输入更新内容",
						trigger: "change"
					}],
					note: [{
						required: true,
						message: "请输入注意事项",
						trigger: "change"
					}],
				},

				fileList: [],
				uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/uploadApk",
				headers: {
					Authorization: "Bearer " + getToken()
				},
				softwareList: [],
			}
		},
		props: ["showAddApk", ],
		components: {
			Editor
		},
		methods: {
			submitForm() {
				console.log(this.formVal,"this.formVal");
				this.$refs['formVal'].validate((val) => {
					if (val) {
						addApk(this.formVal).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '添加成功',
									type: 'success'
								});
								this.$parent.getList()
								this.cancel()
							}
						})
					}
				})
			},
			cancel() {
				this.beforeClose()
			},
			handleRemove(file, fileList) {
				this.formVal.version = ""
				this.formVal.apkVersion = ""
				this.formVal.apkUrl = ""
				this.fileList = fileList
			},

			handleUploadSuccess(res, file) {
				if (res.code === 200) {
					let data = {
						name: res.data.name,
						url: res.data.url
					}
					this.formVal.version = res.data.version
					this.formVal.apkVersion = res.data.apkVersion
					this.formVal.apkUrl = res.data.url
					this.fileList.push(data)
				}
			},
			on_exceed() {
				this.$message.error('附件最多可上传1个!');
			},

			//文件上传前
			handleUploadImgBefore(file) {

			},

			open() {
				this.getList()
				this.$refs['formVal'].resetFields();
				this.fileList = []



				console.log(this.fileList, this.formVal.content, "this.fileList");
			},



			beforeClose() {
				this.$refs['formVal'].resetFields();
				this.$parent.showAddApk = false
				
			},


			getList() {
				getData("sys_software_brand").then(res => {
					this.softwareList = res.data
				})
			},

		},
		watch: {
			showAddApk(val) {

				this.isShow = val
			}
		},
		mounted() {


		}
	}
</script>
<style scoped>
	._textareaWidth {
		width: 600px;
		height: 100px;
	}

	:deep(.el-textarea__inner) {
		height: 100%;
	}
</style>