<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form"
			label-width="68px">
			<el-form-item prop="uploadName">
				<el-input v-model="queryParams.uploadName" placeholder="请输入附件名称" class="_input" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8" style="margin-top: 10px;">
			<el-col :span="1.5">
				<el-button plain type="primary" @click="addfile">添加附件</el-button>
			</el-col>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<el-table :data="tableData" row-key="visitorId" border stripe ref="TABLE">
			<template #empty>
				<div class="empty-box">
					<img class="noDataImage" src="@/assets/images/noData.png" alt="">
					<p class='noData'>暂无数据~</p>
				</div>
			</template>
			<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
				width="100" />
			<el-table-column prop="uploadName" label="文件名称" show-overflow-tooltip width="300" />
			<el-table-column prop="createTime" label="上传时间" show-overflow-tooltip />
			<el-table-column prop="commissioner" label="上传人" show-overflow-tooltip />
			<el-table-column prop="uploadName" label="附件" show-overflow-tooltip />
			<el-table-column label="操作" width="250">
				<template #default="scope">
					<el-button size="small" type="primary" link @click="delFile(scope.row)">
						删除
					</el-button>
					<el-button size="small" type="primary" link @click="download(scope.row,index)">下载
					</el-button>

				</template>


			</el-table-column>
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />

		<el-drawer modal-class="custom-drawer-modal" v-model="isShow" size="25%" class="el-drawer-pr" direction="rtl"
			:modal="true" title="添加附件">
			<div class="el-drawer-line"></div>
			<el-form label-width="100px" :model="formVal" ref="formVal" :rules="rules" class="el-form-height">
				<el-form-item prop="uploadName" label="附件名称 : ">
					<el-input v-model="formVal.uploadName" placeholder="请输入附件名称" class="el-drawer-input-width" />
				</el-form-item>
				<el-form-item label="添加附件 : " required>
					<el-upload :action="uploadUrl" accept=".jpg,.jpeg,.png,.pdf,.excel,.doc,.docx"
						:before-upload="handleUploadImgBefore" class="avatar-uploader" :headers="headers" :limit="1"
						:on-success="handleUploadSuccess" :on-exceed="on_exceed" :on-remove="handleRemove"
						:file-list="formVal.fileList">
						<el-button size="default">点击上传</el-button>
						<template #tip>
							<div class="el-upload__tip">
								支持上传jpg/jpeg/png/pdf/excel/doc上传文件大小不能超过10M
							</div>
						</template>
					</el-upload>

				</el-form-item>
			</el-form>
			<div slot="footer" class="el-drawer-btns">
				<el-button @click="cancel('formVal')">取 消</el-button>
				<el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
			</div>
		</el-drawer>
	</div>
</template>

<script>
	import {
		getFileList,
		addFile,
		delFile,
	} from "@/api/system/personArchives";
	import {
		getTenantName,
		getToken
	} from '@/utils/auth'
	import {
		validateInputRegular,
		validateSelectRegular
	} from "@/utils/reg.js"
	export default {
		data() {
			return {
				headers: {
					Authorization: "Bearer " + getToken(),
					Tenantname: getTenantName()
				},
				uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
				formVal: {
					uploadName: "",
					fileList: []
				},
				rules: {
					uploadName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName:"附件名称"
					}],
				},
				isShow: false,
				tableData: [],
				showSearch: true,
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					uploadName: ""
				}, //列表接口数据
				total: 0,
			}
		},
		props: ["visId"],
		methods: {
			download(item, index) {
				window.open(item.uploadFile, '_personArchives_file')
			},

			search() {
				this.getList()
			},
			reset() {
				this.$refs.queryForm.resetFields()
				this.search()
			},
			delFile(row) {
				let id = row.fileId
				this.$modal
					.confirm("是否确认删除选中附件记录？")
					.then(function() {
						return delFile(id);
					}).then(() => {
						this.getList();
						this.$modal.msgSuccess("删除成功");
					})

			},
			// 添加/编辑框
			submitForm(formName) {

				this.$refs[formName].validate((valid) => {
					if (valid) {

						let enclosure = []
						if (this.formVal.fileList.length > 0) {
							this.formVal.fileList.forEach(item => {
								enclosure.push(item.url)
							})
						} else {
							this.$message({
								message: '请上传附件',
								type: 'error'
							});
							return false
						}
						this.formVal.uploadFile = enclosure.join(",")
						this.formVal.visId = this.visId

						addFile(this.formVal).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '添加成功',
									type: 'success'
								});

								this.cancel(formName)
								this.getList()
							}
						})

					}
				});
			},

			cancel(formName) {
				this.isShow = false
				this.$refs[formName].resetFields();
				this.formVal.fileList=[]
			},

			handleRemove(file, fileList) {
				this.formVal.fileList = fileList
			},

			handleUploadSuccess(res, file) {
				if (res.code === 200) {
					let data = {
						name: res.data.name,
						url: res.data.url
					}

					this.formVal.fileList.push(data)
				}
			},
			on_exceed() {
				this.$message.error('附件最多可上传1个!');
			},

			//文件上传前
			handleUploadImgBefore(file) {
				const is10M = file.size / 1024 / 1024 < 10;
				if (!is10M) {
					this.$message.error('上传附件大小不能超过 10MB!');
					return false
				}
			},
			addfile() {
				this.isShow = true
			},
			// 表格序号
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},


			getList() {
				//任务列表
				this.queryParams.visId = this.visId
				getFileList(this.queryParams).then(res => {
					this.tableData = res.rows
					this.total = res.total
				})
			}
		},
	}
</script>

<style scoped>
	:deep(.el-form-item) {
		align-items: flex-start;
	}
</style>