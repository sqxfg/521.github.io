<template>
	<div class="organpopular">
		<el-form :model="queryParams" ref="queryFormRef" :inline="true" v-show="showSearch" label-width="68px"
			@submit.native.prevent>
			<el-form-item prop="title">
				<el-input v-model="queryParams.title" placeholder="请输入科普标题" clearable @keyup.enter="handleQuery"
					style="width: 200px" />
			</el-form-item>
			<el-form-item prop="type">
				<el-select v-model="queryParams.type" placeholder="请选择科普类别">
					<el-option v-for="item in popular_science_type" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item prop="labelId">
				<el-select v-model="queryParams.labelId" placeholder="请选择标签">
					<el-option v-for="item in labelList" :key="item.labelId" :label="item.name" :value="item.labelId" />
				</el-select>
			</el-form-item>
			<el-form-item prop="pickerVal">
				<el-date-picker @change="pickerChange" v-model="pickerVal" type="daterange" value-format="YYYY-MM-DD"
					start-placeholder="最新发布开始时间" end-placeholder="最新发布结束时间" />
			</el-form-item>
			<!-- <el-form-item prop="status" >
				<el-select v-model="queryParams.status"  placeholder="请选择上架状态">
					<el-option v-for="item in sys_popular_science_status" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item> -->
			<el-form-item prop="top">
				<el-select v-model="queryParams.top" placeholder="请选择置顶状态">
					<el-option v-for="item in popular_science_top" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh" @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row class="mb8">
			<el-button type="primary" plain @click="handleAddFun" v-if="adminStatus"
				v-hasPermi="['popular:content:add']">添加科普内容</el-button>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<el-table :data="tableList" style="width: 100%" @selection-change="handleSelectionChange">
			<el-table-column type="selection" width="50" align="center" />
			<el-table-column type="index" width="50" align="center" label="序号" />
			<el-table-column prop="testOrder" align="center" label="内容类别">
				<template #default='scope'>
					<template v-for="item in popular_science_type">
						<p v-if="item.value==scope.row.type">{{item.label}}</p>
					</template>
				</template>
			</el-table-column>
			<el-table-column prop="coverSrc" align="center" label="封面图片">
				<template #default="scope">
					<div style="display: flex;align-items: center;height: 100%;justify-content: center;">
						<img :src="scope.row.coverSrc" width="90" height="50" alt="封面图">
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="title" align="center" label="标题" />
			<el-table-column prop="labelNames" align="center" label="标签">
				<template #default="scope">
					<div v-for="item in scope.row.labelNameArr">
						{{item}}
					</div>
				</template>
			</el-table-column>
			<el-table-column prop="source" align="center" label="来源">
			</el-table-column>
			<el-table-column prop="author" align="center" label="上传人/作者" />
			<el-table-column prop="publishTime" align="center" label="最新发布时间" />
			<el-table-column prop="createTime" align="center" label="创建时间" />
			<el-table-column prop="status" align="center" label="上架状态" v-if="adminStatus">
				<template #default="scope">
					<p v-for="(item,index) in sys_popular_science_status">{{item.value==scope.row.status?item.label:''}}
					</p>
				</template>
			</el-table-column>
			<el-table-column prop="status" align="center" label="启用禁用状态" v-if="!adminStatus">
				<template #default="scope">
					<p v-for="(item,index) in sys_popular_science_enable">{{item.value==scope.row.enable?item.label:''}}
					</p>
				</template>
			</el-table-column>
			<el-table-column prop="top" align="center" label="是否置顶">
				<template #default="scope">
					<p v-for="(item,index) in popular_science_top">{{item.value==scope.row.top?item.label:''}}</p>
				</template>
			</el-table-column>
			<el-table-column label="操作" align="center" width="150" class-name="small-padding fixed-width">
				<template #default="scope">
					<el-button link type="primary" @click="handleLook(scope.row)">查看</el-button>

					<el-button link type="primary" v-hasPermi="['popular:content:edit']" v-if="adminStatus"
						@click="handleUpdate(scope.row)">编辑</el-button>
					<el-button type='primary' class="custom-btn-more" link>
						<el-popover effect="light" trigger="click" placement="left" width="90px"
							popper-style="text-align:center;min-width:90px;">
							<template #default>
								<div class="custom-btn-more-div">
									<el-button type='primary' link v-hasPermi="['popular:content:cancelTop']"
										v-if="scope.row.top=='1'" @click="handleCancelTop(scope.row)">取消置顶</el-button>
									<el-button type='primary' link v-hasPermi="['popular:content:setTop']" v-else
										@click="handleSetTop(scope.row)">置顶</el-button>
								</div>
								<div class="custom-btn-more-div" v-if="adminStatus">
									<el-button type='primary' link v-hasPermi="['popular:content:setShelf']"
										v-if="scope.row.status=='1'" @click="handleOffShelf(scope.row)">下架</el-button>
									<el-button type='primary' link v-hasPermi="['popular:content:cancelShelf']" v-else
										@click="handleStatus(scope.row)">上架</el-button>
								</div>
								<div class="custom-btn-more-div" v-else>
									<el-button type='primary' link v-hasPermi="['popular:content:setShelf']"
										v-if="scope.row.enable=='0'" @click="handleDisabled(scope.row)">禁用</el-button>
									<el-button type='primary' link v-hasPermi="['popular:content:cancelShelf']" v-else
										@click="handleEnable(scope.row)">启用</el-button>
								</div>
								<div class="custom-btn-more-div">
									<el-button link type="primary" v-hasPermi="['popular:content:remove']"
										v-if="scope.row.status!='1'" @click="handleDelete(scope.row)">删除</el-button>
								</div>
							</template>
							<template #reference>
								<div>
									<span>•</span>
									<span>•</span>
									<span>•</span>
								</div>
							</template>
						</el-popover>

					</el-button>
				</template>
			</el-table-column>
		</el-table>
		<pagination v-show="total > 0" :total="total" v-model:page="queryParams.pageNum"
			v-model:limit="queryParams.pageSize" @pagination="getList" />
		<!-- 添加子题目-->
		<el-drawer :title="title" v-model="open" @close="handleClose" size="700px" modal-class="custom-drawer-modal">
			<el-form ref="addformRef" :model="addform" :rules="addrules" class="el-form" label-width="100px">
				<el-form-item label="内容类别:" prop="type" required>
					<el-radio-group v-model="addform.type" @change="radioChange">
						<el-radio v-for="(item,index) in popular_science_type" size="large"
							:label="item.value">{{item.label}}</el-radio>
					</el-radio-group>
				</el-form-item>
				<el-form-item label="标题:" prop="title" required>
					<el-input v-model="addform.title" placeholder="请输入标题" clearable />
				</el-form-item>
				<el-form-item label="标签:" prop="labelIds_" required>
					<el-select v-model="addform.labelIds_" multiple placeholder="请选择标签" :multiple-limit='5'
						style="width: 100%;">
						<el-option v-for="item in labelList" :key="item.labelId" :label="item.name"
							:value="item.labelId" />
					</el-select>
				</el-form-item>
				<el-form-item label="来源:" prop="source" required>
					<el-input v-model="addform.source" placeholder="请输入来源" clearable />
				</el-form-item>
				<el-form-item label="作者:" prop="author" required>
					<el-input v-model="addform.author" placeholder="请输入作者" clearable />
				</el-form-item>
				<!-- <el-form-item label="设备类型:" prop="softwareBrand" style="display: none;">
					<el-checkbox-group v-model="addform.softwareBrand" >
						<el-checkbox v-for="(item,index) in sys_software_brand"  size="large" :label="item.value" >{{item.label}}</el-checkbox>
					</el-checkbox-group>
				</el-form-item> -->
				<el-form-item label="封面:" prop="coverSrc" required>
					<el-upload :action="upload.url" accept="image/#" :before-upload="handleUploadImgBefore"
						class="avatar-uploader" :headers="upload.headers" :on-success="handleUploadSuccess"
						:show-file-list="false">
						<el-image v-if="addform.coverSrc" :src="addform.coverSrc" class="avatar" fit="cover" />
						<el-icon v-else class="avatar-uploader-icon">
							<Plus />
						</el-icon>
					</el-upload>
				</el-form-item>
				<div v-if="addform.type=='1'">
					<el-form-item label="音频文件:" prop="fileName" required>
						<uploadALY ref="uploadALYRef" v-model:ImageUrl="addform.coverSrc" v-model:btntitle='btnTitle'
							v-model:FileName="addform.fileName" @sendVideoId="getVideoId" v-model:videoIds="videoId"
							v-model:typeVal="addform.type" v-model:filename="addform.fileName"
							v-model:Title="addform.title">
						</uploadALY>
					</el-form-item>
					<el-form-item label="音频介绍:" prop="introduce" required>
						<el-input v-model="addform.introduce" type="textarea" placeholder="请输入音频介绍" clearable />
					</el-form-item>
				</div>
				<div v-if="addform.type=='2'">
					<el-form-item label="视频文件:" prop="fileName" required>
						<uploadALY ref="uploadALYRef" v-model:ImageUrl="addform.coverSrc" v-model:btntitle='btnTitle'
							v-model:FileName="addform.fileName" @sendVideoId="getVideoId" v-model:videoIds="videoId"
							v-model:typeVal="addform.type" v-model:filename="addform.fileName"
							v-model:Title="addform.title">
						</uploadALY>
					</el-form-item>
					<el-form-item label="视频介绍:" prop="introduce" required>
						<el-input v-model="addform.introduce" type="textarea" placeholder="请输入视频介绍" clearable />
					</el-form-item>
				</div>
				<template v-if="addform.type=='0'">
					<el-form-item label="正文:" prop="text" required>
						<Editor v-model="addform.text" :min-height="192"></Editor>
					</el-form-item>
				</template>
				<el-form-item label="发布终端:" prop="softwareBrands" required v-if="adminStatus">
					<el-checkbox-group v-model="addform.softwareBrands" style="margin-top: -4px;">
						<el-checkbox v-for="(item,index) in sys_software_brand" size="large"
							:label="item.value">{{item.label}}</el-checkbox>
					</el-checkbox-group>
				</el-form-item>
				<el-form-item label="单位性质:" prop="orgNatures" required v-if="org_nature_list.length">
					<el-checkbox-group v-model="addform.orgNatures" @change="orgNatureChange">
						<el-checkbox v-for="(item,index) in org_nature_list" :key="index" size="large"
							:label="item.dictValue">{{item.dictLabel}}</el-checkbox>
					</el-checkbox-group>
				</el-form-item>
				<template v-if="orgNatureArr.includes('0')">
					<el-form-item label="教育阶段:" prop="stages" required>
						<el-select v-model="addform.stages" multiple placeholder="请选择教育阶段">
							<el-option v-for="item in org_stage" :key="item.value" :label="item.label"
								:value="item.value" />
						</el-select>
					</el-form-item>
				</template>
				<el-form-item label="是否加入精选:" prop="handpicks">
					<el-switch v-model="addform.handpicks" active-text="是" inactive-text="否" @change="switchChange" />
				</el-form-item>
				<p style="color: #999;font-size: 12px;margin-top: -5px;">加入精选后可在小程序首页“心理精选”栏目中看到。</p>
			</el-form>
			<div slot="footer" class="dialog-footer" style="margin-top: 100px;">
				<el-button :loading="loading" type="primary" @click="submitForm">
					<span v-if="!loading">提交</span>
					<span v-else>提交中...</span>
				</el-button>
				<el-button @click="cancel">取 消</el-button>
			</div>
		</el-drawer>
		<!-- 科普详情 -->
		<el-drawer destroy-on-close title="科普详情" v-model="openInfo" @close="handleCloseInfo" :size="drawerOverWidth"
			modal-class="custom-drawer-modal custom-drawer-modal1">
			<popularInfo v-model:info="dataInfo" v-model:opened="openInfoStatus" v-model:source="InfoSource">
			</popularInfo>
		</el-drawer>
	</div>
</template>

<script setup>
	import {
		getLabelList
	} from "@/api/system/scale"
	import {
		getStorage
	} from '@/utils/auth'
	import {
		getPopularList,
		addPopularContent,
		popularDelete,
		popularGrounding,
		getPopularInfo,
		editPopular,
		popularEnable,
		popularDisabled,
		popularSelectLabelList,
		popularOffShelf,
		popularCancelTop,
		popularSetTop
	} from "@/api/system/popularScience"
	import {
		getOrgNatureList
	} from "@/api/system/dict/type"
	import popularInfo from "./popularInfo.vue"
	import {
		getToken
	} from "@/utils/auth";
	import Editor from "@/components/Editor"
	import uploadALY from "@/components/uploadALY"
	import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
	const adminStatus = computed(() => userStore.adminStatus)
	import variables from '@/assets/styles/variables.module.scss'
	import useSettingsStore from '@/store/modules/settings'
	const settingsStore = useSettingsStore()
	const drawerOverWidth = computed(() => settingsStore.drawerOverspreadWidth)
	const {
		proxy
	} = getCurrentInstance();
	const {
		sys_popular_science_enable,
		sys_file_type,
		org_stage,
		popular_science_type,
		sys_software_brand,
		popular_science_top,
		sys_popular_science_status
	} = proxy.useDict("org_stage", "sys_popular_science_enable", "sys_file_type", "popular_science_type",
		"sys_software_brand", "popular_science_top", "sys_popular_science_status")
	const queryParams = ref({
		pageNum: 1,
		pageSize: 10,
		title: undefined,
		selectType: '2', //筛选类型 0本单位科普、1上级科普、2平台科普
		type: undefined, //类型 0 文章、1音频、2视频、3动漫
		status: undefined, //状态(0，未上架,1，上架中2，已下架）
		labelId: undefined,
		top: undefined, //置顶(1,是 0,否）
		mode: undefined, //添加方式0,平台端 1,
		orgId: undefined, //单位ID
		params: {
			beginTime: undefined,
			endTime: undefined
		}, //{beginTime:发布开始时间，endTime：发布结束时间}
	})
	const orgNatureArr = ref([])
	const dataInfo = ref({})
	const org_nature_list = ref([])
	const editorRef = ref(null)
	const InfoSource = ref("content")
	const pickerVal = ref('')
	const tableRowId = ref()
	const openInfo = ref(false)
	const openInfoStatus = ref(true)
	const uploadALYRef = ref()
	const btnTitle = ref('')
	const radioVal = ref('')
	const showSearch = ref(true);
	const tableList = ref([])
	const total = ref(0)
	const title = ref("添加科普内容")
	const open = ref(false)
	const addform = ref({
		type: undefined, //类型 0 文章、1音频、2视频、3动漫
		title: undefined, //标题
		labelIds_: undefined, //标签ID多个以，分隔----后台需要的字符串
		author: undefined, //作者
		source: undefined, //来源
		softwareBrands: undefined, //软件类型多个以，分隔
		coverSrc: undefined, //封面图片
		fileName: undefined, //文件名（只有音视频上传时才有）
		text: undefined, //文章正文、动漫图片
		introduce: undefined, //科普介绍
		orgId: undefined, //单位ID(只有单位添加的时候才有)
		handpick: 0, //是否加入精选0否、1是 ---后台需要的字段
		handpicks: 0, //是否加入精选0否、1是---前端需要操作的数据
		orgNatures: undefined, //单位性质（只有平台添加的才有，多个以，分隔
		id: undefined,
		stages: undefined, // 教育阶段
	})
	const addrules = {
		type: [{
			required: true,
			message: "内容类别不能为空",
			trigger: "blur"
		}],
		title: [{
			required: true,
			message: "标题不能为空",
			trigger: "blur"
		}],
		labelIds_: [{
			required: true,
			message: "标签不能为空",
			trigger: "blur"
		}],
		author: [{
			required: true,
			message: "作者不能为空",
			trigger: "blur"
		}],
		source: [{
			required: true,
			message: "来源不能为空",
			trigger: "blur"
		}],
		softwareBrands: [{
			required: true,
			message: "发布终端不能为空",
			trigger: "blur"
		}],
		coverSrc: [{
			required: true,
			message: "封面不能为空",
			trigger: "blur"
		}],
		text: [{
			required: true,
			message: "正文不能为空",
			trigger: "blur"
		}],
		orgNatures: [{
			required: true,
			message: "单位性质不能为空",
			trigger: "blur"
		}],
		introduce: [{
			required: true,
			message: "介绍不能为空",
			trigger: "blur"
		}],
		fileName: [{
			required: true,
			message: "请选择文件",
			trigger: "blur"
		}],
		stages: [{
			required: true,
			message: "教育阶段不能为空",
			trigger: "blur"
		}],
	}
	const loading = ref(false)
	const labelList = ref([])
	const upload = reactive({
		// 设置上传的请求头部
		headers: {
			Authorization: "Bearer " + getToken()
		},
		// 上传的地址
		url: import.meta.env.VITE_APP_BASE_API + "/file/upload"
	})
	const videoId = ref('')
	const getVideoId = (val) => {
		sys_file_type.value.forEach(item => {
			if (item.value == '0') {
				videoId.value = val;
			} else {
				addform.url = val
			}
		})
	}
	const radioChange = (val) => {
		console.log(val)
		radioVal.value = val
		if (val == 1) {
			btnTitle.value = '选择音频文件'
		}
		if (val == 2) {
			btnTitle.value = '选择视频文件'
		}
		addform.value.fileName = ''
	}
	const switchChange = (val) => {}
	const reset = () => {
		addform.value = {
			type: undefined, //类型 0 文章、1音频、2视频、3动漫
			title: undefined, //标题
			labelIds_: undefined, //标签ID多个以，分隔--前端操作的数组
			author: undefined, //作者
			source: undefined, //来源
			softwareBrands: undefined, //软件类型多个以，分隔
			coverSrc: undefined, //封面图片
			fileName: undefined, //文件名（只有音视频上传时才有）
			text: undefined, //文章正文、动漫图片
			introduce: undefined, //科普介绍
			orgId: undefined, //单位ID(只有单位添加的时候才有)
			handpick: 0, //是否加入精选0否、1是 ---后台需要的字段
			handpicks: 0, //是否加入精选0否、1是---前端需要操作的数据
			orgNatures: undefined, //单位性质（只有平台添加的才有，多个以，分隔
			id: undefined
		}
		proxy.resetForm("addformRef");
	}

	//禁用popularEnable
	const handleDisabled = (e) => {
		let rowId = e.id
		let orgId = getStorage('orgId')
		proxy.$modal.confirm('确认禁用此科普？').then(function() {
			return popularDisabled(rowId, orgId)
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
	//启用
	const handleEnable = (e) => {
		let rowId = e.id
		let orgId = getStorage('orgId')
		proxy.$modal.confirm('确认启用此科普？').then(function() {
			return popularEnable(rowId, orgId)
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
	//时间选择监听
	const pickerChange = (val) => {
		console.log(val)
		if (val) {
			//queryParams.value.params={
			queryParams.value.params.beginTime = val[0]
			queryParams.value.params.endTime = val[1]
			//}
		} else {
			//queryParams.value.params={
			queryParams.value.params.beginTime = undefined
			queryParams.value.params.endTime = undefined
			//}
		}
		console.log(queryParams.value.params.beginTime, "sss")
	}
	//编辑
	const handleUpdate = (e) => {
		title.value = "编辑科普内容";
		reset()
		let rowId = e.id
		orgNatureArr.value = []
		getPopularInfo(rowId).then(res => {
			let labelIdStr = res.data.labelIds;
			let orgNatureStr = res.data.orgNature;
			addform.value = res.data;
			addform.value.labelIds_ = labelIdStr.split(",")
			if (res.data.orgNature) {
				addform.value.orgNatures = orgNatureStr.split(",")
				orgNatureArr.value = addform.value.orgNatures
			}
			if (res.data.stage) {
				addform.value.stages = res.data.stage.split(",")

			}
			if (res.data.softwareBrand) {
				addform.value.softwareBrands = res.data.softwareBrand.split(",")
			}
			addform.value.handpicks = res.data.handpick == '1' ? true : false
			open.value = true;
			addform.value.id = rowId
			if (addform.value.type == "1") {
				btnTitle.value = "选择音频文件"
			}
			if (addform.value.type == "2") {
				btnTitle.value = "选择视频文件"
			}
		})
	}
	//查看详情
	const handleLook = (e) => {
		getPopularInfo(e.id).then(res => {
			if (res.data.text) {
				if (res.data.text.indexOf("img") > -1) {
					res.data.text = res.data.text.replace(/<img/gi, '<img style="width:100%"')
					res.data.text = res.data.text.replace(/#image/gi, 'data:image')
					if (res.data.text.indexOf("!wm") > -1) {
						res.data.text = res.data.text.replace(/!wm/gi, '')
					}
				}
			}
			dataInfo.value = res.data;
			openInfo.value = true;
			openInfoStatus.value = true;
		})

	}
	const handleCloseInfo = () => {
		openInfo.value = false
		openInfoStatus.value = false;
	}
	//删除
	const handleDelete = (e) => {
		let rowId = e.id
		proxy.$modal.confirm('确认删除此科普？').then(function() {
			return popularDelete(rowId)
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
	//取消-置顶
	const handleCancelTop = (e) => {
		let rowId = e.id
		proxy.$modal.confirm('确认取消置顶该科普？').then(function() {
			return popularCancelTop(rowId)
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
		/* popularTop(e.id).then(res=>{
			proxy.$modal.msgSuccess("操作成功");
		}) */
	}
	//置顶
	const handleSetTop = (e) => {
		let rowId = e.id
		proxy.$modal.confirm('确认置顶该科普？').then(function() {
			return popularSetTop(rowId)
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
		/* popularTop(e.id).then(res=>{
			proxy.$modal.msgSuccess("操作成功");
		}) */
	}
	//下架
	const handleOffShelf = (e) => {
		let rowId = e.id
		proxy.$modal.confirm('确认下架该科普').then(function() {
			return popularOffShelf(rowId)
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
	//上架
	const handleStatus = (e) => {
		console.log(e)
		let rowId = e.id
		proxy.$modal.confirm('确认上架该科普？').then(function() {
			return popularGrounding(rowId)
		}).then(() => {
			getList();
			proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
	const orgNatureChange = (val) => {
		orgNatureArr.value = val
	}
	const handleQuery = () => {
		queryParams.value.pageNum = 1;
		console.log(queryParams.value)
		getList();
	}
	const resetQuery = () => {
		queryParams.value.params = {
			beginTime: undefined,
			endTime: undefined
		}
		pickerVal.value = ''
		proxy.resetForm("queryFormRef");
		queryParams.value.pageNum = 1;
		getList();
	}
	const handleAddFun = () => {
		title.value = "添加科普内容";
		reset()
		open.value = true;
	}
	const fileType = ref(['png', 'jpg', 'jpeg', "JPG"])
	const handleUploadImgBefore = (file) => {
		const fileName = file.name.split('.');
		const fileExt = fileName[fileName.length - 1];
		const isTypeOk = fileType.value.indexOf(fileExt) >= 0;
		if (!isTypeOk) {
			proxy.$modal.msgError(`文件格式不正确, 请上传${fileType.value.join("/")}格式文件!`);
			return false;
		}
	}
	const handleUploadSuccess = (res, file) => {
		if (res.code === 200) {
			addform.value.coverSrc = res.data.url;
		}

	}
	const handleSelectionChange = () => {

	}
	const handleClose = () => {
		reset()
		radioVal.value = ''
		open.value = false;
	}
	const cancel = () => {
		open.value = false;
		radioVal.value = ''
		reset();
	}
	const submitForm = () => {
		/*  */
		if (addform.value.text) {
			addform.value.text = addform.value.text.replace(/\"/g, "'");
			addform.value.text = addform.value.text.replace(/\t/g, "&nbsp;&nbsp;&nbsp;&nbsp;");
		}
		proxy.$refs['addformRef'].validate(valid => {
			addform.value.handpick = addform.value.handpicks ? '1' : '0'
			if (addform.value.orgNatures) {
				addform.value.orgNature = addform.value.orgNatures.join(',')
			}
			if (addform.value.stages) {
				addform.value.stage = addform.value.stages.toString()
			}
			if (addform.value.softwareBrands) {
				addform.value.softwareBrand = addform.value.softwareBrands.join(',')
			}
			if (addform.value.labelIds_) {
				addform.value.labelIds = addform.value.labelIds_.join(',')
			}
			if (valid) {
				if (radioVal.value == '1' || radioVal.value == "2") {
					addform.value.url = videoId.value;
					console.log(addform.value, "9")
					addform.value.orgId = getStorage("orgId")
				}
				addContent()

			}
		})
	}
	const addContent = () => {
		addform.value.orgId = getStorage("orgId")
		if (!addform.value.id) {
			addPopularContent(addform.value).then(res => {
				proxy.$modal.msgSuccess("添加成功");
				open.value = false;
				getList();
			})
		} else {
			editPopular(addform.value).then(res => {
				proxy.$modal.msgSuccess("修改成功");
				open.value = false;
				getList();
			})
		}

	}
	const getList = () => {
		queryParams.value.orgNature= getStorage("orgNature")
		queryParams.value.stage=getStorage("stage")
		getPopularList(queryParams.value).then(res => {
			tableList.value = res.rows
			total.value = res.total
			res.rows.forEach(item => {
				let labelNameStr = item.labelNames
				if (labelNameStr) {
					item.labelNameArr = labelNameStr.split(",")
				}

			})

		})
	}
	const getOrgNature = () => {
		let orgId = getStorage("orgId");
		getOrgNatureList(orgId).then(res => {
			org_nature_list.value = res.data
		})
	}
	getOrgNature()
	/* 获取量表标签 */
	const getLabelLists = () => {
		let orgId = getStorage("orgId")
		/* getLabelList(orgId).then(res=>{
			labelList.value=res.rows;
		}) */
		popularSelectLabelList(orgId).then(res => {
			labelList.value = res.data;
		})
		
	}
	getList()
	getLabelLists()
</script>

<style lang="scss">
	.organpopular {
		padding: 0 0 20px;

		.el-form-item {
			align-items: center;
		}
	}
</style>
<style scoped>
	.avatar-uploader .avatar {
		width: 120px;
		height: 120px;
		display: block;
	}
</style>
<style>
	.avatar-uploader .el-upload {
		border: 1px dashed var(--el-border-color);
		border-radius: 6px;
		cursor: pointer;
		position: relative;
		overflow: hidden;
		transition: var(--el-transition-duration-fast);
	}

	.avatar-uploader .el-upload:hover {
		border-color: var(--el-color-primary);
	}

	.el-icon.avatar-uploader-icon {
		font-size: 28px;
		color: #8c939d;
		width: 120px;
		height: 120px;
		text-align: center;
	}
</style>