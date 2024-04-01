<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" v-show="showSearch"
			label-width="68px">
			<el-form-item prop="fileName">
				<el-input v-model="queryParams.fileName" placeholder="请输入人员名称/账号" class="_input" />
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
		<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="visitorId" border stripe
			ref="TABLE">
			<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
				width="100" />
			<el-table-column prop="birthday" label="文件名称" show-overflow-tooltip width="300" />
			<el-table-column prop="nickName" label="上传时间" show-overflow-tooltip />
			<el-table-column prop="nickName" label="上传人" show-overflow-tooltip />
			<el-table-column prop="nickName" label="附件来源" show-overflow-tooltip />
			<el-table-column prop="nickName" label="附件" show-overflow-tooltip />
			<el-table-column label="操作" width="250">
				<template #default="scope">
					<!-- <el-button size="small" type="primary" link @click="goDetail(scope.row)">
						查看
					</el-button> -->
					<el-button size="small" type="primary" link @click="download(scope.row,index)">下载
					</el-button>

				</template>


			</el-table-column>
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />

		<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true">
			<template #header>
				<span class="_title">添加附件</span>
			</template>
			<el-form label-width="100px" :model="formVal" ref="formVal" :rules="rules">
				<el-form-item prop="fileName" label="※附件名称 : ">
					<el-input v-model="formVal.fileName" placeholder="请输入附件名称" class="_inputWidth" />
				</el-form-item>
				<el-form-item label="※添加附件 : " prop="fileList">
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
			<div class="_btns">
				<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
				<el-button type="primary" @click="submitForm('formVal')">保存</el-button>
			</div>
		</el-drawer>
	</div>
</template>

<script>
	import {
		getTaskTesterList,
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
					fileName: "",
					fileList:[]
				},
				rules: {
					fileName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur'
					}],
					
				},
				isShow: false,
				tableData: [],
				showSearch: true,
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					visId: "fc9dc1b74130439b827395f6185ebc21",
					tenantName: getTenantName(),
					fileName: ""
				}, //列表接口数据
				total: 0,
			}
		},

		methods: {
			download(item,index) {
				window.open(item.enclosure[index], '_personArchives_file')
			},
			
			search() {
				this.getList()
			},
			reset() {
				this.search()
			},
			// 添加/编辑框
			submitForm(formName) {

				this.$refs[formName].validate((valid) => {
					if (valid) {
						
						let enclosure = []
						let enclosureName = []
						if (this.formVal.fileList.length > 0) {
							this.formVal.fileList.forEach(item => {
								enclosure.push(item.url)
								enclosureName.push(item.name)
							})
						}else{
							this.$message({
								message: '请上传附件',
								type: 'error'
							});
							return false
						}
						this.formVal.enclosure = enclosure.join(",")
						this.formVal.enclosureName = enclosureName.join(",")
						this.formVal.orgId = localStorage.getItem("orgId")

						addRecord(this.formVal).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '添加成功',
									type: 'success'
								});

								this.isShow = false
								this.getList()
							}
						})

					}
				});
			},

			cancel(formName) {
				this.isShow = false
				this.$refs[formName].resetFields();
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

			exportTalk() {
				// 查看报告
			},
			getList() {
				//任务列表
				getTaskTesterList(this.queryParams).then(res => {
					this.tableData = res.rows
					this.total = res.total
					console.log(this.tableData, "？？tableData");
				})
			}
		},
	}
</script>

<style scoped>
	.exportTalk {
		display: flex;
		justify-content: right;
		margin-bottom: 20px;
	}
</style>
