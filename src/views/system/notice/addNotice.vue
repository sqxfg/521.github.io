<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		@open="openDrawer" class="el-drawer-pr" size="25%" :title="title">

		<div class="el-drawer-line"></div>


		<el-form ref="addformRef" :model="addform" :rules="addrules" class="el-form-height" label-width="100px">
			<el-form-item label="公告名称:" prop="noticeTitle" required>
				<el-input v-model="addform.noticeTitle" placeholder="请输入标题" :readonly="props.type==2" clearable class="el-drawer-input-width" />
			</el-form-item>
			<el-form-item label="公告类型:" prop="noticeType" required>
				<el-select v-model="addform.noticeType" placeholder="请选择标签" :disabled="props.type==2" class="el-drawer-input-width">
					<el-option v-for="item in sys_notice_type" :label="item.label"  :value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item label="公告规则:" prop="noticeRule" required>
				<el-select v-model="addform.noticeRule" placeholder="请选择规则" :disabled="props.type==2" class="el-drawer-input-width">
					<el-option v-for="item in sys_notice_rule" :label="item.label" :value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item label="发布时间 : " prop="startTime">

				<el-date-picker v-model="addform.startTime" type="datetime" :disabled="props.type==2" class="el-drawer-input-width"
					value-format="YYYY-MM-DD HH:mm:ss" placeholder="请选择发布时间" />
			</el-form-item>
			<el-form-item label="结束时间 : " prop="endTime">

				<el-date-picker v-model="addform.endTime" type="datetime" :disabled="props.type==2" class="el-drawer-input-width"
					value-format="YYYY-MM-DD HH:mm:ss" placeholder="请选择结束时间" />
			</el-form-item>


			<el-form-item label="发布终端" prop="terminal" required>
				<el-radio-group v-model="addform.terminal" :disabled="props.type==2">
					<el-radio-button label="2">客户端</el-radio-button>
					<el-radio-button label="3">用户端</el-radio-button>
				</el-radio-group>
			</el-form-item>
			<el-form-item label="消息内容:" prop="noticeContent" required>
				<Editor v-model="addform.noticeContent"  :min-height="192"  class="el-drawer-input-width"></Editor>
			</el-form-item>
			<el-form-item label="附件 : " required>
				<el-upload :action="uploadUrl" accept=".jpg,.jpeg,.png,.pdf,.excel,.doc,.docx" v-if="props.type!=2"
					:before-upload="handleUploadImgBefore" class="avatar-uploader" :headers="headers" :limit="3"
					:on-success="handleUploadSuccess" :on-exceed="on_exceed" :on-remove="handleRemove"
					:file-list="addform.fileList">
					<el-button size="default">点击上传</el-button>
					<template #tip>
						<div class="el-upload__tip">
							支持上传jpg/jpeg/png/pdf/excel/doc上传文件大小不能超过10M
						</div>
					</template>
				</el-upload>
				<div v-else>
					<el-button size="small" type="primary" style="margin: 0"
						v-for="(item, index) of addform.noticeFilesName" :key="index" link
						@click="downLoad(item, index)">{{ item }}</el-button>
				</div>
			</el-form-item>
		</el-form>
		<div slot="footer" class="el-drawer-btns" v-if="props.type != 2">
			<el-button @click="cancel">取 消</el-button>
			<el-button type="primary" @click="submitForm">
				<span>提交</span>
			</el-button>
		</div>
	</el-drawer>
</template>

<script setup>
	import {
		updateNotice,
		addNotice,
	} from "@/api/system/notice";
	import {
		getTenantName,
		getToken
	} from '@/utils/auth'
	const isShow = ref(false);
	const title = ref("");
	const addform = ref({
		noticeTitle: "",
		noticeType: "",
		noticeRule: "",
		startTime: "",
		endTime: "",
		terminal: "2",
		noticeContent: null,
		fileList: [],
	});
	const addrules = {
		noticeTitle: [{
			required: true,
			message: "公告名称不可为空",
			trigger: "blur",
		}, ],
		noticeType: [{
			required: true,
			message: "请选择公告类型",
			trigger: "blur",
		}, ],
		noticeRule: [{
			required: true,
			message: "请选择公告规则",
			trigger: "blur",
		}, ],

		startTime: [{
			required: true,
			message: "请选择开始时间",
			trigger: "blur",
		}, ],
		endTime: [{
			required: true,
			message: "请选择结束时间",
			trigger: "blur",
		}, ],
		noticeContent: [{
			required: true,
			message: "消息内容不可为空",
			trigger: "blur",
		}, ],
		

	};
	const {
		proxy
	} = getCurrentInstance();
	const emit = defineEmits(['notice:show']);
	const {
		sys_notice_type,
		sys_notice_rule
	} = proxy.useDict("sys_notice_type", "sys_notice_rule");
	
	const headers = ref({
		Authorization: "Bearer " + getToken(),
		Tenantname: getTenantName()
	})
	const uploadUrl = ref(import.meta.env.VITE_APP_BASE_API + "/file/upload")

	const props = defineProps({

		rightDrawer: {
			type: Boolean,
			default: false
		},
		type: {
			type: String,
		},
		rowVal:  Object
	

	})
	const downLoad=(item,index)=> {
		
		window.open(addform.value.noticeFiles[index], "_self");
	};
	const cancel = () => {
		proxy.$refs["addformRef"].resetFields();
		emit('notice:show', false);
	};
	const submitForm = () => {
		proxy.$refs["addformRef"].validate((valid) => {
			if (valid) {

				let enclosure = []
				let enclosureName = []
				if (addform.value.fileList.length > 0) {
					addform.value.fileList.forEach(item => {
						enclosure.push(item.url)
						enclosureName.push(item.name)
					})
				}else{
					proxy.$message.error('请上传附件!');
					return false
				}
				addform.value.noticeFiles = enclosure.join(",")
				addform.value.noticeFilesName = enclosureName.join(",")

				if (props.type == "0") {
					addNotice(addform.value).then(res=>{
						proxy.$message({
							message: '添加成功',
							type: 'success'
						});
						cancel()
					})
				} else if (props.type == "1") {
						updateNotice(addform.value).then(res=>{
						proxy.$message({
							message: '编辑成功',
							type: 'success'
						});
						cancel()
					})
				}
			}
		})
	}

	function handleRemove(file, fileList) {
		addform.value.fileList = fileList
	}

	function handleUploadSuccess(res, file) {
	
		if (res.code === 200) {
			let data = {
				name: res.data.name,
				url: res.data.url
			}

			addform.value.fileList.push(data)
		}
	}

	function on_exceed() {
		this.$message.error('附件最多可上传3个!');
	}

	//文件上传前
	function handleUploadImgBefore(file) {
		const is10M = file.size / 1024 / 1024 < 10;
		if (!is10M) {
			this.$message.error('上传附件大小不能超过 10MB!');
			return false
		}
	}

	function beforeClose() {
		cancel()
	}


	function openDrawer() {
		proxy.$refs["addformRef"].resetFields();
		if (props.type == "0") {
			title.value = "添加公告"
		} else if (props.type == "1") {
			title.value = "编辑公告"
			addform.value={...addform.value,...props.rowVal}
			addform.value.noticeFiles = addform.value.noticeFiles.split(",");
			addform.value.noticeFilesName = addform.value.noticeFilesName.split(",");
			addform.value.fileList=[]
			addform.value.noticeFilesName.forEach((item,index)=>{
				let data = {
					name: item,
					url: addform.value.noticeFiles[index]
				}
				addform.value.fileList.push(data)
			})
		} else {
			title.value = "查看公告"
			addform.value={...props.rowVal}
			addform.value.noticeFiles = addform.value.noticeFiles.split(",");
			addform.value.noticeFilesName = addform.value.noticeFilesName.split(",");
		}
	}
	watch(() => props.rightDrawer, (val) => {
		isShow.value = val
	})
</script>

<style scoped>
	:deep(.el-form-item) {
		align-items: flex-start;
	}
</style>