<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="危机事件" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent" @open="open">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="230px" :rules="reules">
			<UniversalTitle :Title="'基本信息'"></UniversalTitle>
			<div>
				<el-form-item label="※所属组织 :" prop="strId">
					<el-cascader :options="treeList" :props="{ checkStrictly: true,  value:'strId',label:'strName'}"
						clearable placeholder="请选择所属组织" v-model="queryParams.strId" class="_inputWidth"
						@change="changeStr"></el-cascader>
				</el-form-item>
				<el-form-item label="※姓名 :" prop="visId">
					<el-select placeholder="请选择姓名" v-model="queryParams.visId" class="_inputWidth" filterable @change="changeName">
						<el-option :label="item.visitorName" :value="item.visitorId" v-for="(item,index) of visList"
							:key="index" />
					</el-select>
				</el-form-item>
				<el-form-item label="性别 :">
					<el-select placeholder="请选择性别" v-model="queryParams.sex" class="_inputWidth" disabled>
						<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of sexList"
							:key="index" />
					</el-select>
				</el-form-item>
				<el-form-item label="人员籍贯 :">
					<el-cascader placeholder="请选择籍贯" v-model="queryParams.NativePlace" :options="options"
						@change="handleChange" class="_inputWidth"
						:props="{ emitPath: true,  value:'label',label:'label'}">
					</el-cascader>
				</el-form-item>
				<el-form-item label="家庭住址 :">
					<el-input v-model="queryParams.address" placeholder="请输入家庭住址" class="_inputWidth" />
				</el-form-item>
				<el-form-item label="相关人员 :">
					<el-input v-model="queryParams.relevantUser" placeholder="请输入相关人员" class="_inputWidth" />
				</el-form-item>
				<el-form-item label="联系方式 :">
					<el-input v-model="queryParams.phone" placeholder="请输入联系方式" class="_inputWidth" type="number" />
				</el-form-item>
			</div>
			<UniversalTitle :Title="'事件内容'"></UniversalTitle>
			<el-form-item label="※处理时间 :" prop="conversationDate">
				<el-date-picker v-model="queryParams.conversationDate" type="datetime" class="_inputWidth"
					value-format="YYYY-MM-DD HH:mm:ss" placeholder="请选择处理时间" />
			</el-form-item>
			<el-form-item prop="summary" label="※事件概述 : ">
				<el-input v-model="queryParams.summary" placeholder="请输入..." class="_textarea" maxlength="200"
					type="textarea" />
			</el-form-item>
			<el-form-item prop="programme" label="※处理方案 : ">
				<el-input v-model="queryParams.programme" placeholder="请输入..." class="_textarea" maxlength="200"
					type="textarea" />
			</el-form-item>
			<el-form-item prop="result" label="※处理结果 : ">
				<el-input v-model="queryParams.result" placeholder="请输入..." class="_textarea" maxlength="200"
					type="textarea" />
			</el-form-item>
			<el-form-item prop="happenDate" label="※发生时间 : ">
				<el-date-picker v-model="queryParams.happenDate" type="datetime" class="_inputWidth"
					value-format="YYYY-MM-DD HH:mm:ss" placeholder="请选择发生时间" />
			</el-form-item>
			<el-form-item prop="remark" label="备注 : ">
				<el-input v-model="queryParams.remark" placeholder="请输入..." class="_textarea" maxlength="200"
					type="textarea" />
			</el-form-item>
			<el-form-item prop="remark" label="上传附件 : ">
				<el-upload :action="uploadUrl" accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
					:before-upload="handleUploadImgBefore" class="avatar-uploader" :headers="headers" :limit="3"
					:on-success="handleUploadSuccess" :on-exceed="on_exceed" :on-remove="handleRemove"
					:file-list="fileList">
					<el-button size="default">点击上传</el-button>
					<template #tip>
						<div class="el-upload__tip">
							支持上传jpg/jpeg/png/pdf/xlsx/xls/doc上传文件大小不能超过10M
						</div>
					</template>
				</el-upload>

			</el-form-item>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel()" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm()" class="">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import city from "@/assets/city/code.json"
	import {
		validateInputRegular,
		validateSelectRegular,
	} from "@/utils/reg.js"
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getTenantName,
		getStorage,
		getToken
	} from "@/utils/auth"

	import {
		getStructure,
		getStructureTree
	} from "@/api/system/structure";
	import {
		addCrisisevents
	} from "@/api/system/psychologicalWork";
	import {
		getOrgVisitor
	} from "@/api/system/orgVisitor";

	export default {
		data() {
			return {
				options: city,
				isShow: false,
				queryParams: {
					strId: "",
					visId: "",
					sex: "",
					NativePlace: "",
					nativePlace:"",
					address: "",
					relevantUser: "",
					phone: "",
					conversationDate: "",
					summary: "",
					programme: "",
					happenDate: "",
					remark: "",

				}, //列表接口数据
				treeList: [],
				uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
				fileList: [],
				headers: {
					Authorization: "Bearer " + getToken()
				},
				sexList: [],
				visList: [],
				reules: {
					happenDate: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "发生时间"
					}],
					visId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "姓名"
					}],
					strId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "组织"
					}],
					conversationDate: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "处理时间"
					}],
					summary: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'change',
						regName: "事件概述"
					}],
					programme: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName: "处理方案"
					}],
					result: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName: "处理结果"
					}],

				}
			}
		},
		props: ["showAddEvent"],
		components: {
			UniversalTitle,
		},
		methods: {
			changeName(e) {
				this.queryParams.sex = ""
				this.visList.forEach(item => {
					if (item.visitorId == e) {
						this.queryParams.sex = item.sex
					}
				})
			},
			changeStr(e) {
				this.queryParams.visId=""
				let data = {}
        data.userId = getStorage("userId")
        data.orgId = getStorage("orgId")
				data.roleId = getStorage("roleId")
				data.strId = e.join(",")
				data.pageNu = 1
				data.pageSize = 100000
				getOrgVisitor(data).then(res => {
					this.visList = res.rows
				})
			},
			submitForm() {
				
				this.$refs['queryForm'].validate((val) => {
					if (val) {
						let enclosure = []
						let enclosureName = []
						if (this.fileList.length > 0) {
							this.fileList.forEach(item => {
								enclosure.push(item.url)
								enclosureName.push(item.name)
							})
						}

						this.queryParams.strId = this.queryParams.strId.join(",")
						this.queryParams.enclosure = enclosure.join(",")
						this.queryParams.enclosureName = enclosureName.join(",")
						this.queryParams.orgId = getStorage("orgId")
						let visName = this.visList.filter(item => item.visitorId == this.queryParams.visId)[0]
							.visitorName
							
						this.queryParams.visName = visName
						addCrisisevents(this.queryParams).then(res => {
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
			open() {
				let data = {}
				data.orgId = getStorage("orgId")
				if ('02' === getStorage("userType")) {
					data.userId = getStorage("userId");
					data.roleId = getStorage("roleId");
				}
				getStructure(data).then(res => {
					this.treeList = res.data
				})
				//性别
				getData("sys_user_sex").then(res => {
					this.sexList = res.data
				})
			},
			handleRemove(file, fileList) {
				this.fileList = fileList
			},

			handleUploadSuccess(res, file) {
				if (res.code === 200) {
					let data = {
						name: res.data.name,
						url: res.data.url
					}

					this.fileList.push(data)
				}
			},
			on_exceed() {
				this.$message.error('附件最多可上传3个!');
			},

			//文件上传前
			handleUploadImgBefore(file) {
				const is10M = file.size / 1024 / 1024 < 10;
				if (!is10M) {
					this.$message.error('上传附件大小不能超过 10MB!');
					return false
				}
			},
			handleChange(value) {
				let areaRegion = value
				this.queryParams.nativePlace = areaRegion.join("-")
			},
			beforeClose() {
				this.$parent.showAddEvent = false
				this.$refs.queryForm.resetFields();
			},
			cancel() {
				this.beforeClose()
			},

		},
		watch: {
			showAddEvent(val) {

				this.isShow = val
			}
		},
		mounted() {

		}
	}
</script>
<style scoped>
	._textarea {
		width: 500px;
	}

	._form {
		display: flex;
		flex-direction: column;
		align-items: baseline;
	}

	._bodyContent {
		padding: 30px;

	}
</style>