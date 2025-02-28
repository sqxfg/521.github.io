<template>

	<div class="backView">
		<backTop backTitle="编辑心理课程"></backTop>
		<div class="app-container backfroundNone">
			<div class="formViewStyle">
				<el-form :model="queryParams" label-width="120px" label-position="right" ref="queryForm" :inline="true"
					class="_form el-form-height" style="height: auto;" :rules="rules">
					<el-form-item label="课程名称 :" prop="teachingPlanName">
						<el-input v-model="queryParams.teachingPlanName" class="el-drawer-input-width _textarea"
							placeholder="请输入课程名称" type="text" />
					</el-form-item>

					<el-form-item prop="description" label="课程简介 : ">
						<el-input v-model="queryParams.description" class="el-drawer-input-width _textarea"
							placeholder="请输入课程简介" maxlength="20000" type="textarea" />
					</el-form-item>
					<el-form-item label="主讲师 :" prop="author">
						<el-input v-model="queryParams.author" class="el-drawer-input-width _textarea"
							placeholder="请输入主讲师" type="text" />
					</el-form-item>
					<el-form-item prop="labelId" label="课程标签 : ">
						<el-select v-model="queryParams.labelId" multiple class="el-drawer-input-width"
							placeholder="请选择课程标签" clearable>
							<el-option v-for="item in labelList" :key="item.id" :label="item.name" :value="item.id" />
						</el-select>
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
					<el-form-item prop="coverSrc" label="封面图片 :" required>

						<el-upload v-model:file-list="queryParams.coverSrcList" accept=".jpg,.jpeg,.png,.pdf"
							list-type="picture" :action="uploadUrl" :on-success="handleUploadImgSuccess" :limit="1">
							<el-button size="default" v-if="queryParams.coverSrcList.length==0">点击上传</el-button>
						</el-upload>
					</el-form-item>
					<el-form-item prop="teachingForm" label="课程形式 : " required>

						<el-radio-group v-model="queryParams.teachingForm" @change="changeRadio">
							<el-radio-button label="0">单个上传</el-radio-button>
							<el-radio-button label="1">层级上传</el-radio-button>
						</el-radio-group>
					</el-form-item>

				</el-form>
				<el-form label-width="120px" label-position="right" :inline="true" class="_form el-form-height"
					style="height: 340px; margin: 0;padding: 0;">
					<el-form-item prop="everyForms" label="课程内容 : " required v-if="queryParams.teachingForm=='0'">
						<div class="">
							<el-form :model="everyForms[index]" v-for="(item,index) of everyForms" :rules="dataRules"
								:ref="'everyForms'+index" class="everyForms">
								<el-form-item prop="fileName" label="名称 :" required>
									<el-input v-model="everyForms[index].fileName" placeholder="请输入名称"
										class="el-drawer-input-width" />
								</el-form-item>
								<el-form-item prop="author" label="讲师 :" required>
									<el-input v-model="everyForms[index].author" placeholder="请输入讲师"
										class="el-drawer-input-width" />
								</el-form-item>
								<el-form-item prop="fileUrl" label="内容 :" required>
									<el-upload :action="uploadUrl" :accept="accept" class="avatar-uploader"
										:headers="headers" :limit="1" :on-success="handleUploadSuccess"
										:on-exceed="on_exceed" :on-remove="handleRemove"
										:file-list="everyForms[index].fileData">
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

					<el-form-item prop="planGroup" label="课程内容 : " required v-else>
						<div class="planGroup">
							<div v-for=" (pp,iindex) of planGroup">
								<div class="formView">
									<el-form style="margin-bottom: 15px;" :model="pp" :ref="'planGroup'+iindex"
										:rules="dataRules">
										<el-form-item prop="groupName" label="组名 :" required>
											<el-input v-model="pp.groupName" placeholder="请输入组名"
												class="el-drawer-input-width" />
										</el-form-item>
									</el-form>
									<el-form v-for="(item,index) of pp.everyForms" :ref="'everyForms'+iindex+index"
										:model="pp.everyForms[index]" class="everyForms" :rules="dataRules">
										<el-form-item prop="fileName" label="名称 :" required>
											<el-input v-model="pp.everyForms[index].fileName" placeholder="请输入名称"
												class="el-drawer-input-width" />
										</el-form-item>
										<el-form-item prop="author" label="讲师 :" required>
											<el-input v-model="pp.everyForms[index].author" placeholder="请输入讲师"
												class="el-drawer-input-width" />
										</el-form-item>
										<el-form-item prop="fileUrl" label="内容 :" required>
											<el-upload :action="uploadUrl" :accept="accept" class="avatar-uploader"
												:headers="headers" :limit="1" :on-success="handleUploadSuccess"
												:on-exceed="on_exceed" :on-remove="handleRemove"
												:file-list="pp.everyForms[index].fileData">
												<el-button size="default" @click="clickBtn(index,iindex)">点击上传</el-button>
											</el-upload>
										</el-form-item>

										<div class="_text_btns">
											<div v-if="index+1==pp.everyForms.length">
												<el-button size="small" type="primary" link
													@click="delSample(index,'delect',iindex)" v-if="index!=0">
													删除
												</el-button>
												<el-button size="small" v-if="pp.everyForms.length<11" type="primary"
													link @click="addSample(index,'delect',iindex)">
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
	</div>
</template>

<script>
	import {
		validateInputRegular,
		validateSelectRegular,
		validateMultipleRegular
	} from "@/utils/reg.js";
	import {
		getLabelListAll
	} from "@/api/system/scale.js";
	import {
		getData
	} from "@/api/dictionaryTable";

	import {
		getStorage,
		getTenantName,
		getToken
	} from "@/utils/auth";

	import {
		getCourse,
		updateCourse
	} from "@/api/system/psyCourse";

	export default {
		data() {
			return {
				accept: ".pdf,.ppt,.docx,.doc,.MP4,.MP3,.jpg,.jpge,.png,.ppt,.pptx",
				queryParams: {
					teachingPlanName: "",
					author: "",
					description: "",
					orgNature: [],
					labelId: [],
					educationStage: [],
					coverSrcList: [],
					teachingForm: "0",
					coverSrc: ""
				}, //列表接口数据
				labelList: [],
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
					author: "",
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
						groupNameId: "",
						author: ""
					}]
				}],
				btnIndex: "",
				groupIndex:"",
				rules: {
					teachingPlanName: [{
						required: true,
						validator: validateInputRegular,
						trigger: "blur",
						regName: "课程名称",
					}, ],
					coverSrc: [{
						required: true,
						message: '请上传封面',
						trigger: "change",
					}, ],
					author: [{
						required: true,
						validator: validateInputRegular,
						trigger: "blur",
						regName: "主讲师",
					}, ],
					educationStage: [{
						required: true,
						validator: validateMultipleRegular,
						trigger: "blur",
						regName: "教育阶段",
					}, ],
					labelId: [{
						required: true,
						validator: validateMultipleRegular,
						trigger: "blur",
						regName: "课程标签",
					}, ],

				},
				dataRules: {
					groupName: [{
						required: true,
						validator: validateInputRegular,
						trigger: "blur",
						regName: "组名",
					}, ],
					fileName: [{
						required: true,
						validator: validateInputRegular,
						trigger: "blur",
						regName: "名称",
					}, ],
					fileUrl: [{
						required: true,
						message: '请上传内容',
						trigger: "change",
					}, ],
					author: [{
						required: true,
						validator: validateInputRegular,
						trigger: "blur",
						regName: "讲师",
					}, ],
				}
			};
		},

		methods: {
			delGroup(iindex) {
				this.planGroup.splice(iindex, 1)
				this.fileList.splice(iindex, 1)
			},
			addGroup() {
				let data = {
					groupName: "",
					everyForms: [{
						fileName: "",
						fileUrl: "",
						groupName: "",
						author: "",
						groupNameId: ""
					}]
				}
				this.planGroup.push(data)
			},
			clickBtn(index,iindex) {
				this.btnIndex = index
				this.groupIndex=iindex
			},
			handleUploadImgSuccess(res, file) {
				if (res.code === 200) {
					this.queryParams.coverSrc = this.queryParams.coverSrcList[0].response.data.url
					this.$refs['queryForm'].clearValidate('coverSrc');
				}
			},
			handleRemove(file, fileList) {
				this.fileList.forEach((item, index) => {
					if (item.url == file.response.data.url) {
						this.fileList.splice(index, 1)
					}
				})
			},

			handleUploadSuccess(res, file) {
				if (res.code === 200) {
					if (this.queryParams.teachingForm == '0') {
						this.fileList[this.btnIndex] = res.data;
						if (this.fileList.length > 0) {
							this.everyForms.forEach((pp, index) => {
								if (this.fileList[index]) {
									pp.fileUrl = this.fileList[index].url
									let refs = 'everyForms' + index
									this.$refs[refs][0].clearValidate('fileUrl');
								}

							})
							this.queryParams.teachingFiles = this.everyForms
						}
					} else {
						let arr = []
						this.planGroup.forEach((item, indexx) => {
							if(indexx==this.groupIndex){
								item.everyForms[this.btnIndex].fileUrl=res.data.url
							}
							item.everyForms.forEach((pp, index) => {
								pp.groupNameId = indexx
								pp.groupName = item.groupName
								pp.everyFormsId = index
								arr.push(pp)
							})
						})
						arr.forEach((item, index) => {
							if (this.fileList[index]) {
								item.fileUrl = this.fileList[index].url
							}
							if (item.fileUrl) {
								let refs = 'everyForms' + item.groupNameId + item.everyFormsId
								this.$refs[refs][0].clearValidate('fileUrl');
							}
						})
						this.queryParams.teachingFiles = arr

					}
				}
			},
			on_exceed() {
				this.$message.error("附件最多可上传1个!");
			},


			changeRadio() {
				this.fileList = []
			},
			delSample(index, type, iindex) {

				if (type) {
					this.fileList.splice(index, 1)
					this.planGroup[iindex].everyForms.splice(index, 1)
				} else {
					this.fileList.splice(index, 1)
					this.everyForms.splice(index, 1)
				}
			},
			addSample(index, type, iindex) {
				let data = {
					fileName: "",
					fileUrl: "",
					groupName: "",
					groupNameId: "",
					author: ""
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

						if (this.queryParams.teachingForm == '0') {

							const everyFormsPromises = this.everyForms.map((item, index) => {
								const formRef = this.$refs['everyForms' + index][0];
								return new Promise((resolve) => {
									formRef.validate((valid) => {
										resolve(valid);
									});
								});

							});
							Promise.all(everyFormsPromises).then((results) => {
								setTimeout(res => {
									const allValid = results.every((valid) => valid);
									if (allValid) {
										this.queryParams.teachingFiles = this.everyForms
										this.submitFormData()
										console.log('所有表单都验证通过，执行下一步操作');
									}
								})

							})

						} else {
							const planGroupPromises = this.planGroup.map((_, index) => {

								const formRef = this.$refs['planGroup' + index][0];
								return new Promise((resolve) => {
									formRef.validate((valid) => {
										resolve(valid);
									});
								});
							});
							Promise.all(planGroupPromises).then((results) => {
								const allValid = results.every((valid) => valid);
								if (allValid) {
									const everyFormsPromises = this.planGroup.flatMap((item, index) => {

										return item.everyForms.map((itemm, indexx) => {
											const formRef = this.$refs['everyForms' +
												index + indexx][0];
											return new Promise((resolve) => {
												formRef.validate((valid) => {
													resolve(valid);
												});
											});
										})

									});
									Promise.all(everyFormsPromises).then((results) => {
										setTimeout(res => {
											const allValid = results.every((valid) =>
												valid);
											if (allValid) {
												let arr = []
												this.planGroup.forEach((item, indexx) => {
													item.everyForms.forEach((pp,
														index) => {
														pp.groupNameId =
															indexx
														pp.groupName = item
															.groupName
														pp.everyFormsId =
															index
														arr.push(pp)
													})
												})
												arr.forEach((item, index) => {
													if (this.fileList[index]) {
														item.fileUrl = this
															.fileList[index].url
													}
												})
												this.queryParams.teachingFiles = arr
												this.submitFormData()
												console.log('所有表单都验证通过，执行下一步操作');
											}
										})

									})
								} else {
									console.log('存在表单验证失败');
								}
							});



						}
					}
				})
			},
			submitFormData() {
				if (this.queryParams.educationStage) {
					this.queryParams.educationStage = this.queryParams
						.educationStage.join(",")
				}
				this.queryParams.labelId = this.queryParams
					.labelId.join(",")
				if (this.queryParams.orgNature) {
					this.queryParams.orgNature = this.queryParams.orgNature
						.join(",")
				}
				updateCourse(this.queryParams).then((res) => {
					if (res.code == "200") {
						this.$message({
							message: "添加成功",
							type: "success",
						});
						this.cancel();
					}
				});
			},
		},

		mounted() {
			//教育阶段
			getData("org_stage").then(res => {
				this.stageList = res.data
				getData("org_nature").then(res => {
					this.natureList = res.data
					let data = {
						orgId: getStorage("orgId"),
						labelType: "1"
					};
					getLabelListAll(data).then((res) => {
						this.labelList = res.rows;
						let id = this.$route.query.id
						getCourse(id).then(res => {
							let data = res.data
							this.queryParams = {
								...data
							}
							console.log(this.queryParams, this.queryParams.coverSrcList,
								"this.queryParams");
							this.$nextTick(res => {
								let imgData = {
									name: '封面图片',
									url: this.queryParams.coverSrc
								}
								this.queryParams.coverSrcList.push(imgData)
							})
							if (this.queryParams.orgNature) {
								this.queryParams.orgNature = this.queryParams.orgNature
									.split(",")
								this.showStage = this.queryParams.orgNature.some(res =>
									res == '0')
								this.queryParams.educationStage = this.queryParams
									.educationStage.split(",")
							}
							if (this.queryParams.labelId) {
								this.queryParams.labelId = this.queryParams.labelId.split(
									",")
							}


							if (this.queryParams.teachingForm == '0') {
								// everyForms
								this.everyForms = []
								let fileList = []
								data.teachingFiles.forEach(pp => {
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
								this.fileList = fileList
								console.log(this.fileList, "this.fileList");
							} else {
								//planGroup
								this.planGroup = data.groupNames
								let fileList = []
								this.planGroup.forEach((item, index) => {
									item.everyForms = data.groupNames[index]
										.teachingFiles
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
							}
						})
					});

				})
			})
		},
	};
</script>
<style scoped>
	.formViewStyle {
		height: 80vh;
		overflow-y: auto;
	}

	.avatar {
		width: 120px;
		height: 120px;
	}

	.avatar-uploader-icon {
		font-size: 28px;
		color: #8c939d;
		width: 178px;
		height: 178px;
		text-align: center;
	}

	.planGroup {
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
		/* margin-bottom: 25px; */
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
		margin-top: 20px;
	}
</style>