<template>
	<div class="backView">
		<backTop backTitle="编辑心理教案"></backTop>
		<div class="app-container backfroundNone">
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form el-form-height" :rules="rules">
				<el-form-item label="教案名称 :" prop="teachingPlanName">
					<el-input v-model="queryParams.teachingPlanName" class="el-drawer-input-width _textarea"
						placeholder="请输入教案名称" type="text" />
				</el-form-item>

				<el-form-item prop="description" label="教案描述 : ">
					<el-input v-model="queryParams.description" class="el-drawer-input-width _textarea"
						placeholder="请输入教案描述" maxlength="20000" type="textarea" />
				</el-form-item>
				<el-form-item prop="orgNature" label="单位性质 : ">
					<el-select v-model="queryParams.orgNature" @change="changeNature" multiple
						class="el-drawer-input-width" placeholder="请选择单位性质" clearable>
						<el-option v-for="item in natureList" :key="item.dictValue" :label="item.dictLabel"
							:value="item.dictValue" />
					</el-select>
				</el-form-item>
				<el-form-item prop="educationStage" label="教育阶段 : " v-if="showStage">
					<el-select v-model="queryParams.educationStage" multiple class="el-drawer-input-width"
						placeholder="请选择教育阶段" clearable>
						<el-option v-for="item in stageList" :key="item.dictValue" :label="item.dictLabel"
							:value="item.dictValue" />
					</el-select>
				</el-form-item>
				<el-form-item prop="teachingForm" label="教案形式 : " required>

					<el-radio-group v-model="queryParams.teachingForm" @change="changeRadio">
						<el-radio-button label="0">单个上传</el-radio-button>
						<el-radio-button label="1">层级上传</el-radio-button>
					</el-radio-group>
				</el-form-item>
				<el-form-item prop="everyForms" label="课程内容 : " v-if="queryParams.teachingForm=='0'">
					<div class="">

						<el-form :model="everyForms[index]" v-for="(item,index) of everyForms" :ref="'everyForms'+index"
							class="everyForms">
							<el-form-item prop="fileName" label="名称 :">
								<el-input v-model="everyForms[index].fileName" placeholder="请输入名称"
									class="el-drawer-input-width" />
							</el-form-item>
							<el-form-item prop="sampleName" label="内容 :">
								<el-upload :action="uploadUrl" accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
									:before-upload="handleUploadImgBefore" class="avatar-uploader" :headers="headers"
									:limit="1" :on-success="handleUploadSuccess" :on-exceed="on_exceed"
									:on-remove="handleRemove" :file-list="everyForms[index].fileData">
									<el-button size="default" @click="clickBtn(index)">点击上传</el-button>
								</el-upload>
							</el-form-item>
							<div class="_text_btns">
								<div v-if="index+1==everyForms.length">
									<el-button size="small" type="primary" link @click="delSample(index)"
										v-if="index!=0">
										删除
									</el-button>
									<el-button size="small" v-if="everyForms.length<11" type="primary" link
										@click="addSample(index)">
										添加
									</el-button>
								</div>
							</div>
						</el-form>

					</div>
				</el-form-item>
				<el-form-item prop="perception" label="教案内容 : " v-else>
					<div class="planGroup">
						<div v-for=" (pp,iindex) of planGroup">
							<div class="formView">
								<el-form style="margin-bottom: 15px;">
									<el-form-item prop="groupName" label="组名 :">
										<el-input v-model="pp.groupName" placeholder="请输入组名"
											class="el-drawer-input-width" />
									</el-form-item>
								</el-form>
								<el-form v-for="(item,index) of pp.everyForms" :ref="'everyForms'+index"
									:model="pp.everyForms[index]" class="everyForms">
									<el-form-item prop="fileName" label="名称 :">
										<el-input v-model="pp.everyForms[index].fileName" placeholder="请输入名称"
											class="el-drawer-input-width" />
									</el-form-item>
									<el-form-item prop="sampleName" label="内容 :">
										<el-upload :action="uploadUrl"
											accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
											:before-upload="handleUploadImgBefore" class="avatar-uploader"
											:headers="headers" :limit="1" :on-success="handleUploadSuccess"
											:on-exceed="on_exceed" :on-remove="handleRemove"
											:file-list="pp.everyForms[index].fileData">
											<el-button size="default" @click="clickBtn(index)">点击上传</el-button>
										</el-upload>
									</el-form-item>
									<div class="_text_btns">
										<div v-if="index+1==pp.everyForms.length">
											<el-button size="small" type="primary" link
												@click="delSample(index,'delect',iindex)" v-if="index!=0">
												删除
											</el-button>
											<el-button size="small" v-if="pp.everyForms.length<11" type="primary" link
												@click="addSample(index,'delect',iindex)">
												添加
											</el-button>
										</div>
									</div>
								</el-form>
							</div>
							<div class="_text_btns">
								<div>
									<el-button size="small" type="primary" link @click="delGroup(iindex)"
										v-if="iindex!=0">
										删除组
									</el-button>
									<el-button size="small" type="primary" link @click="addGroup(iindex)">
										添加组
									</el-button>
								</div>
							</div>
						</div>
					</div>

				</el-form-item>
			</el-form>
			<div class="btnBox">
				<el-button @click="cancel('queryForm')">取消</el-button>
				<el-button type="primary" @click="submitForm('queryForm')" class="margin_f_20">保存</el-button>
			</div>
		</div>
	</div>
</template>

<script>
	import {
		validateInputRegular,
		validateSelectRegular,
		validateMultipleRegular
	} from "@/utils/reg.js";

	import {
		getData
	} from "@/api/dictionaryTable";

	import {
		getStorage,
		getTenantName,
		getToken
	} from "@/utils/auth";

	import {
		updateTeachingPlan,
		getTeachingPlan
	} from "@/api/system/teachingPlan";
	export default {
		data() {
			return {
				queryParams: {
					teachingPlanName: "",
					description: "",
					orgNature: [],
					educationStage: [],
					teachingForm: "1"
				}, //列表接口数据
				uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
				headers: {
					Authorization: "Bearer " + getToken(),
					Tenantname: getTenantName(),
				},
				stageList: [],
				natureList: [],
				showStage: false,
				everyForms: [{
					fileName: "",
					fileUrl: "",
					groupName: "",
					groupNameId: ""
				}],
				fileList: [],
				planGroup: [{
					groupName: "",
					everyForms: [{
						fileName: "",
						fileUrl: "",
						groupName: "",
						groupNameId: ""
					}]
				}],
				btnIndex: "",
				rules: {
					teachingPlanName: [{
						required: true,
						validator: validateInputRegular,
						trigger: "blur",
						regName: "教案名称",
					}, ],
					description: [{
						required: true,
						validator: validateInputRegular,
						trigger: "blur",
						regName: "教案描述",
					}, ],
					orgNature: [{
						required: true,
						validator: validateMultipleRegular,
						trigger: "blur",
						regName: "单位性质",
					}, ],
					educationStage: [{
						required: true,
						validator: validateMultipleRegular,
						trigger: "blur",
						regName: "教育阶段",
					}, ],

				},
			};
		},

		methods: {
			delGroup(iindex) {
				this.planGroup.splice(iindex, 1)
			},
			addGroup() {
				let data = {
					groupName: "",
					everyForms: [{
						fileName: "",
						fileUrl: "",
						groupName: "",
						groupNameId: ""
					}]
				}
				this.planGroup.push(data)

			},
			clickBtn(index) {
				this.btnIndex = index
			},
			handleRemove(file, fileList) {
				this.fileList.forEach((item, index) => {
					if (file.response) {
						if (item.url == file.response.data.url) {
							this.fileList.splice(index, 1)
						}
					} else {
						if (item.url == file.url) {
							this.fileList.splice(index, 1)
						}
					}

				})
			},

			handleUploadSuccess(res, file) {
				if (res.code === 200) {
					this.fileList.splice(this.btnIndex, 0, res.data);
				}
			},
			on_exceed() {
				this.$message.error("附件最多可上传1个!");
			},

			//文件上传前
			handleUploadImgBefore(file) {
				const is10M = file.size / 1024 / 1024 < 10;
				if (!is10M) {
					this.$message.error("上传附件大小不能超过 10MB!");
					return false;
				}
			},
			changeRadio() {
				this.fileList = []
			},
			delSample(index, type, iindex) {
				if (type) {
					this.planGroup[iindex].everyForms.splice(index, 1)
				} else {

					this.everyForms.splice(index, 1)
				}
			},
			addSample(index, type, iindex) {
				let data = {
					fileName: "",
					fileUrl: "",
					groupName: "",
					groupNameId: ""
				}
				if (type) {
					this.planGroup[iindex].everyForms.push(data)
				} else {

					this.everyForms.push(data)
				}

			},
			changeNature(e) {
				this.showStage = e.some(item => item == '0')
			},
			cancel() {
				this.$router.go(-1);
			},
			submitForm(queryForm) {
				this.$refs[queryForm].validate((val) => {

					if (val) {
						console.log(this.everyForms, "this.queryParams");
						if (this.queryParams.teachingForm == '0') {
							if (this.everyForms.length != this.fileList.length) {
								this.$message({
									message: "请上传对应的内容",
									type: "error",
								})
								return false
							}
							this.everyForms.forEach((pp, index) => {
								pp.fileName = this.fileList[index].name
								pp.fileUrl = this.fileList[index].url
							})
							this.queryParams.teachingFiles = this.everyForms

						} else {
							let arr = []
							this.planGroup.forEach((item, indexx) => {
								item.everyForms.forEach((pp, index) => {
									pp.groupNameId = indexx
									pp.groupName = item.groupName
									arr.push(pp)
								})
							})
							arr.forEach((item, index) => {
								item.fileUrl = this.fileList[index].url
							})
							this.queryParams.teachingFiles = arr
							if (arr.length != this.fileList.length) {
								this.$message({
									message: "请上传对应的内容",
									type: "error",
								})
								return false
							}
						}
						if (this.queryParams.educationStage) {
							this.queryParams.educationStage = this.queryParams.educationStage.join(",")
						}
						this.queryParams.orgNature = this.queryParams.orgNature.join(",")
						updateTeachingPlan(this.queryParams).then((res) => {
							if (res.code == "200") {
								this.$message({
									message: "编辑成功",
									type: "success",
								});
								this.cancel();
							}
						});
					}
				});
			},
		},

		mounted() {
			let id = this.$route.query.id
			getTeachingPlan(id).then(res => {
				let data = res.data
				this.queryParams = {
					...data
				}
				if (this.queryParams.orgNature) {
					this.queryParams.orgNature = [this.queryParams.orgNature]
				}
				if (this.queryParams.educationStage) {
					this.queryParams.educationStage = [this.queryParams.educationStage]
				}
				if (this.queryParams.teachingForm == '0') {
					// everyForms
					this.everyForms = []
					let fileList = []
					data.groupNames.forEach(item=>{
						item.teachingFiles.forEach(pp=>{
							let data = [{
								name: pp.fileUrlName,
								url: pp.fileUrl,
							}]
							pp.fileData = data
							let obj = {
								name: pp.fileUrlName,
								url: pp.fileUrl,
							}
							fileList.push(obj)
							this.everyForms.push(pp)
						})
					})
					this.fileList = fileList
					console.log(this.everyForms, fileList,"this.queryParams");

				} else {
					//planGroup
					this.planGroup = data.groupNames
					let fileList = []
					this.planGroup.forEach((item, index) => {
						item.everyForms = data.groupNames[index].teachingFiles
						item.everyForms.forEach(pp => {
							let data = [{
								name: pp.fileUrlName,
								url: pp.fileUrl,
							}]
							pp.fileData = data
							let obj = {
								name: pp.fileUrlName,
								url: pp.fileUrl,
							}
							fileList.push(obj)
						})
					})
					this.fileList = fileList
					console.log(this.planGroup, fileList, "this.planGroup");
				}
				//教育阶段
				getData("org_stage").then(res => {
					this.stageList = res.data
					getData("org_nature").then(res => {
						this.natureList = res.data
					})
				})
			})

		},
	};
</script>
<style scoped>
	.planGroup {
		height: 45vh;
		overflow-y: auto;
		padding: 10px;
	}

	.formView {
		padding: 20px 30px;
		border: 1px solid #9FCEFF;
		border-radius: 5px;
		background-color: #EBF5FF;
	}

	._textarea {
		width: 500px;
	}

	.everyForms {
		margin-bottom: 10px;
	}

	:deep(.el-upload-list) {
		margin: 0 !important;
	}

	:deep(.el-upload-list__item) {
		margin: 0 !important;
	}

	:deep(.el-upload-list__item-info) {
		width: 300px !important;
	}

	:deep(.el-upload-list__item-status-label) {
		right: -20px !important;
	}

	:deep(.avatar-uploader) {
		display: flex;
	}

	:deep(.el-form-item) {
		align-items: baseline;
	}

	._form {
		display: flex;
		flex-direction: column;
		align-items: baseline;
	}

	._text_btns {
		display: flex;
		justify-content: end;
	}
</style>