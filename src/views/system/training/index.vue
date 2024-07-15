<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryFormRef" :inline="true" v-show="showSearch" label-width="68px"  @submit.native.prevent>
			<el-form-item  prop="title">
				<el-input v-model="queryParams.title" placeholder="请输入标题" clearable 
					@keyup.enter="handleQuery"   style="width: 200px"/>
			</el-form-item>
			<el-form-item prop="labelId" >
				<el-select v-model="queryParams.labelId"  placeholder="请选择标签">
					<el-option v-for="item in labelList" :key="item.labelId" :label="item.name"
						:value="item.labelId" />
				</el-select>
			</el-form-item>
			<el-form-item prop="top" >
				<el-select v-model="queryParams.top"  placeholder="请选择置顶状态">
					<el-option v-for="item in popular_science_top" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item prop="status" >
				<el-select v-model="queryParams.status"  placeholder="请选择状态">
					<el-option v-for="item in sys_popular_science_enable" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item prop="softwareBrand">
				<el-select v-model="queryParams.softwareBrand"  placeholder="请选择上传终端">
					<el-option v-for="item in sys_software_brand" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item>
			
			<el-form-item prop="pickerVal">
				<el-date-picker
					@change="pickerChange"
				      v-model="pickerVal"
				      type="daterange"
					 value-format="YYYY-MM-DD"
				      start-placeholder="最新发布开始时间"
				      end-placeholder="最新发布结束时间"
				    />
			</el-form-item>
			<el-form-item>
				<el-button type="primary"  icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh"  @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row class="mb8" >
			<el-button type="primary" plain @click="handleAddFun" v-hasPermi="['system:training:add']">添加训练</el-button>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList" ></right-toolbar>
		</el-row>
		<el-table :data="tableList" style="width: 100%" @selection-change="handleSelectionChange">
			 <el-table-column type="selection" width="50" align="center" />
			 <el-table-column type="index" width="50" align="center" label="序号"/>
		    <el-table-column prop="coverSrc" align="center" label="封面图片" >
				<template #default="scope">
					<div style="display: flex;align-items: center;height: 100%;justify-content: center;">
						<el-image :src="scope.row.coverSrc" style="width: 90px;height: 50px;" alt="封面图" fit="fill"/>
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
				<el-table-column prop="uploadWayLabel" align="center" label="类别" ></el-table-column>
		   <el-table-column prop="createTime" align="center" label="发布时间" >
			</el-table-column>   
			<el-table-column prop="top" align="center" label="置顶">
			    <template #default="scope">
					<p v-for="(item,index) in popular_science_top">{{item.value==scope.row.top?item.label:''}}</p>
			    </template>
			</el-table-column>  
		   <el-table-column prop="statusLabel" align="center" label="状态" >
		   </el-table-column>  
		  <el-table-column prop="statusLabel" align="center" label="发布终端" >
			<template #default="scope">
				<div v-for="item in scope.row.softwareBrandArr">
					{{item}}
				</div>
			</template>
		  </el-table-column>
		   <el-table-column label="操作" align="center" width="150"  class-name="small-padding fixed-width">
		      <template #default="scope">
				<el-button link type="primary"   @click="handleLook(scope.row)">查看</el-button>
				
		        <el-button link type="primary"  v-hasPermi="['system:training:edit']"  @click="handleUpdate(scope.row)">编辑</el-button>
		        <el-button  type='primary' class="custom-btn-more" link  >
		        	<el-popover effect="light" trigger="click"
		        		 placement="left" width="90px"
		        		 popper-style="text-align:center;min-width:90px;">
		        		<template #default>
		        			<div class="custom-btn-more-div">
		        				<el-button  type='primary' link v-hasPermi="['system:training:cancelTop']" v-if="scope.row.top=='1'" @click="handleSetTop(scope.row)">取消置顶</el-button>
		        				<el-button  type='primary' link v-hasPermi="['system:training:setTop']" v-else @click="handleSetTop(scope.row)">置顶</el-button>
		        			</div>
							<div class="custom-btn-more-div">
								<el-button  type='primary' link v-hasPermi="['system:training:setStatus']" v-if="scope.row.status=='1'" @click="handleStatus(scope.row)">启用</el-button>
								<el-button  type='primary' link v-hasPermi="['system:training:setStatus']" v-else @click="handleStatus(scope.row)">禁用</el-button>
							</div>
		        			<div class="custom-btn-more-div">
		        				<el-button link type="primary"  v-hasPermi="['system:training:remove']" v-if="scope.row.status!='0'" @click="handleDelete(scope.row)">删除</el-button>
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
		 <pagination
		    v-show="total > 0"
		    :total="total"
		    v-model:page="queryParams.pageNum"
		    v-model:limit="queryParams.pageSize"
		    @pagination="getListFun"
		 />
		 <!-- 添加-->
		 <el-drawer ref="addDrawerRef" :lock-scroll="false" @opened="scrollToTop" :append-to-body="true"  :title="title" v-model="open"  @close="handleClose"  size="700px" modal-class="custom-drawer-modal">
			<el-form ref="addformRef" :model="addform" :rules="addrules" class="el-form" label-width="100px">
		 		<el-form-item label="标题:" prop="title" required >
		 			<el-input v-model="addform.title" placeholder="请输入标题" clearable />
		 		</el-form-item>
				<el-form-item label="封面:" prop="coverSrc" required>
					<el-upload :action="upload.url" accept="image/#"
						:before-upload="handleUploadImgBefore" 
						class="avatar-uploader"
						:headers="upload.headers"
						:on-success="handleUploadSuccess"
						:show-file-list="false">
						<el-image v-if="addform.coverSrc" :src="addform.coverSrc" class="avatar" fit="cover" />
						<el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon> 
					</el-upload>
				</el-form-item>
				<el-form-item label="训练要求:" prop="trainingRequire"  required>
					<el-input v-model="addform.trainingRequire " type="textarea"  placeholder="请输入训练要求" clearable />
				</el-form-item>
				<el-form-item label="训练说明:" prop="trainingExplain"  required>
					<el-input v-model="addform.trainingExplain" type="textarea" placeholder="请输入训练说明" clearable />
				</el-form-item>
				<el-form-item label="训练标签:" prop="labelIds_"  required>
					<el-checkbox-group v-model="addform.labelIds_" >
						<el-checkbox v-for="(item,index) in labelList" :key="item.labelId" :label="item.labelId" >{{item.name}}</el-checkbox>	
					</el-checkbox-group>	
				</el-form-item>
				
				<el-form-item label="上传类别:" prop="type" required  style="display: flex;align-items: center;">
					<el-radio-group v-model="addform.type"> 
						<el-radio v-for="(item,index) in sys_mental_training_type" v-show="index<1"  size="large" :label="item.value" >{{item.label}}</el-radio>
					</el-radio-group>
				</el-form-item>
				
				<el-form-item label="上传方式:" prop="uploadWay" required  style="display: flex;align-items: center;">
					<el-radio-group v-model="addform.uploadWay" @change="radioChange">
						<el-radio v-for="(item,index) in mental_training_upload_way"  size="large" :label="item.value" >{{item.label}}</el-radio>
					</el-radio-group>
				</el-form-item>
				<div v-if="addform.uploadWay=='1'">
					<el-form-item label="音频文件:" prop="fileName" required>
						<uploadALY ref="uploadALYRef"  v-model="addform.fileName"
							v-model:ImageUrl="addform.coverSrc" v-model:btntitle='btnTitle'  v-model:FileName="addform.fileName"
								@sendVideoId="getVideoId" v-model:videoIds="videoId" v-model:typeVal="addform.uploadWay"
							v-model:filename="addform.fileName" v-model:Title="addform.title"> 
						</uploadALY>
					</el-form-item>
					<!-- <el-form-item label="音频介绍:" prop="introduce" required >
						<el-input v-model="addform.introduce" type="textarea" placeholder="请输入音频介绍" clearable />
					</el-form-item> -->
				</div>
				<div v-if="addform.uploadWay=='2'">
					<el-form-item label="视频文件:" prop="fileName" required>
						<uploadALY ref="uploadALYRef"
							v-model:ImageUrl="addform.coverSrc" v-model:btntitle='btnTitle' v-model:FileName="addform.fileName"
								@sendVideoId="getVideoId" v-model:videoIds="videoId" v-model:typeVal="addform.uploadWay"
							v-model:filename="addform.fileName" v-model:Title="addform.title"> 
						</uploadALY>
					</el-form-item>
					<!-- <el-form-item label="视频介绍:" prop="introduce"  required>
						<el-input v-model="addform.introduce" type="textarea" placeholder="请输入视频介绍" clearable />
					</el-form-item> -->
				</div>
				<template v-if="addform.uploadWay=='0'" >
					<el-form-item label="文章内容:" prop="text" required>
						<Editor v-model="addform.text" :min-height="192"></Editor>
					</el-form-item>
				</template>
				
				<el-form-item label="发布终端:" prop="softwareBrands" required >
					<el-checkbox-group v-model="addform.softwareBrands" style="margin-top: -4px;">
						<el-checkbox v-for="(item,index) in sys_software_brand"  size="large" :label="item.value" >{{item.label}}</el-checkbox>
					</el-checkbox-group>
				</el-form-item>
				<el-form-item label="单位性质:" prop="orgNatures" required style="display: flex;align-items: center;">
					<el-checkbox-group v-model="addform.orgNatures" @change="orgNatureChange">
						<el-checkbox v-for="(item,index) in org_nature"  size="large" :label="item.value" >{{item.label}}</el-checkbox>
					</el-checkbox-group>
				</el-form-item>
				<template v-if="orgNatureArr.includes('0')">
					<el-form-item label="教育阶段:" prop="stages"  required>
						<el-select v-model="addform.stages" multiple  placeholder="请选择教育阶段">
							<el-option v-for="item in org_stage" :key="item.value" :label="item.label"
								:value="item.value" />
						</el-select>
					</el-form-item>
				</template>
				
				
		 		<el-form-item label="心情记录:" prop="moodRecord" >
		 			<el-switch v-model="addform.moodRecord" />
					<p style="color: #999;font-size: 12px;margin-left: 15px;">若开启则心情记录将为必填选项，需用户主动选择自己的训练心情。</p>
		 		</el-form-item>
		 		<el-form-item label="感受记录:" prop="feelRecord" >
		 			<el-switch v-model="addform.feelRecord" />
					<p style="color: #999;font-size: 12px;margin-left: 15px;">若开启则感受记录将为必填选项，需用户主动填写自己的感受记录。</p>
		 		</el-form-item>
				
		 		
		 	</el-form>
		 	<div slot="footer" class="dialog-footer" style="margin-top: 100px;">
		 		<el-button :loading="loading" type="primary" @click="submitForm">
		 			<span v-if="!loading">提交</span>
		 			<span v-else>提交中...</span>
		 		</el-button>
		 		<el-button @click="cancel">取 消</el-button>
		 	</div>
		 </el-drawer>
		 <!-- 详情 -->
		 <el-drawer title="训练详情" destroy-on-close v-model="openInfo" @close="handleClose" :size="drawerOverWidth" modal-class="custom-drawer-modal custom-drawer-modal1">
		 	<info v-model:RowId="tableRowId"  v-model:videoCurrentTime="videoCurrentTime" v-model:source="InfoSource"></info>
		 </el-drawer>
	</div>
</template>

<script setup>
	import {getList,addData,getInfo,deleteData,selectLabelList,editData,setUpData,setTopData} from "@/api/system/mentalTraining"
	import info from "./info.vue"
	import {getStorage,getToken} from '@/utils/auth'
	import Editor from "@/components/Editor"
	import uploadALY from "@/components/uploadALY"
	import useSettingsStore from '@/store/modules/settings'
	const drawerOverWidth=computed(()=> useSettingsStore().drawerOverspreadWidth)
import { nextTick } from "vue"
	const { proxy } = getCurrentInstance();
	const {
		sys_file_type,
		mental_training_upload_way,
		sys_software_brand,
		popular_science_top,
		sys_popular_science_enable,
		org_stage,
		sys_popular_science_status,
		sys_mental_training_type,
		org_nature}=proxy.useDict("sys_popular_science_enable","sys_mental_training_type","org_stage","sys_file_type","mental_training_upload_way","sys_software_brand","org_nature","popular_science_top","sys_popular_science_status")
	const queryParams=ref({
		pageNum: 1,
		pageSize: 10,
		title: undefined,
		uploadWay: undefined,//上传方式 0 文章、1音频、2视频
		type:undefined,// 类型 0 内容型训练、1流程性训练
		status:undefined,// 状态(0，启用,1，禁用）
		labelId:undefined,
		softwareBrands:undefined,//终端类型
		top:undefined,//置顶(1,是 0,否）
		orgId:undefined,//单位ID
		beginTime:undefined,endTime:undefined,//{beginTime:发布开始时间，endTime：发布结束时间}
	})
	const addform=ref({
		id:undefined,
		title:undefined, //标题
		trainingRequire:undefined,// 训练要求
		trainingExplain:undefined,// 训练说明
		labelIds_:undefined,// 标签ID多个用，分隔
		type:'0',// 类型 0 内容型训练、1流程性训练
		uploadWay:undefined,// 上传方式 0 文章、1音频、2视频
		coverSrc:undefined,// 封面图片
		softwareBrands:undefined,// 终端类型，多个以，分隔
		orgNatures:undefined,// 单位性质
		stages:undefined,// 教育阶段
		moodRecord:undefined,// 心情记录 0开启1关闭
		feelRecord:undefined,// 感受记录 0开启1关闭
		url:null,// 音视频路径
		text:undefined,// 文章内容
		fileName:undefined,//文件名（只有音视频上传时才有）
	})
	const addrules={
		type: [{ required: true, message: "训练类型不能为空", trigger: "blur" }],
		title: [{ required: true, message: "标题不能为空", trigger: "blur" }],
		text: [{ required: true, message: "文章内容不能为空", trigger: "blur" }],
		labelIds_: [{ required: true, message: "标签不能为空", trigger: "blur" }],
		trainingRequire: [{ required: true, message: "训练要求不能为空", trigger: "blur" }],
		trainingExplain: [{ required: true, message: "训练说明不能为空", trigger: "blur" }],
		coverSrc: [{ required: true, message: "封面不能为空", trigger: "blur" }],
		uploadWay: [{ required: true, message: "上传方式不能为空", trigger: "blur" }],
		softwareBrands: [{ required: true, message: "发布终端不能为空", trigger: "blur" }],
		stages:[{required: true, message: "教育阶段不能为空", trigger: "blur" }],
		orgNatures: [{ required: true, message: "单位性质不能为空", trigger: "blur" }],
		fileName:[{required: true, message: "文件名称不能为空", trigger: "blur" }]
	}
	const upload=reactive({
		// 设置上传的请求头部
		headers: { Authorization: "Bearer " + getToken() },
		// 上传的地址
		url: import.meta.env.VITE_APP_BASE_API + "/file/upload"
	})
	const addDrawerRef=ref({})
	const videoCurrentTime=ref(0)
	const openInfo=ref(false)
	const InfoSource=ref("content")
	const loading=ref(false)
	const title=ref("添加训练")
	const btnTitle=ref('')
	const total=ref(0)
	const orgNatureArr=ref([])
	const showSearch = ref(true);
	const open=ref(false)
	const tableList=ref([])
	const labelList=ref([])
	const pickerVal = ref('')
	const tableRowId=ref();
	const handleClose=()=>{
		reset();
		open.value=false;
	}
	const scrollToTop=()=>{
		console.log(proxy,"7777",window)
		//proxy.$refs.addDrawerRef.value.fullscreen=true
	}
	
	const orgNatureChange=(val)=>{
		orgNatureArr.value=val
	}
	const handleQuery=()=>{
		  queryParams.value.pageNum = 1;
		  getListFun();
	}
	const resetQuery=()=>{
		  pickerVal.value=''
		  proxy.resetForm("queryFormRef");
		  queryParams.value.pageNum = 1;
		  queryParams.value.beginTime=null
		  queryParams.value.endTime=null
		  getListFun();
	}
	const videoId=ref()
	const getVideoId=(val)=>{
		console.log(val,"00000000000000",sys_file_type.value)
		/* sys_file_type.value.forEach(item=>{
			if(item.value=='0'){
				videoId.value=val;
			}else{
			
			}
		}) */
			addform.value.url=val
		console.log(addform.value,"ooooo")
	}
	const handleAddFun=()=>{
		title.value="添加训练"
		reset()
		open.value=true;
	}
	const radioChange=(val)=>{
		console.log(val)
		if(val==1){
			btnTitle.value='选择音频文件'
		}
		if(val==2){
			btnTitle.value='选择视频文件'
		}
		addform.value.fileName=''
	}
	//时间选择监听
	const pickerChange=(val)=>{
		if(val){
			//queryParams.value.params={
			queryParams.value.beginTime=val[0]
			queryParams.value.endTime=val[1]
			//}
		}else{
			//queryParams.value.params={
			queryParams.value.beginTime=undefined
			queryParams.value.endTime=undefined
			//}
		}
		
	}
	const fileType=ref(['png', 'jpg', 'jpeg',"JPG"])
	const handleUploadImgBefore=(file)=>{
		const fileName = file.name.split('.');
		const fileExt = fileName[fileName.length - 1];
		const isTypeOk = fileType.value.indexOf(fileExt) >= 0;
		if (!isTypeOk) {
		  proxy.$modal.msgError(`文件格式不正确, 请上传${fileType.value.join("/")}格式文件!`);
		  return false;
		} 
		 
	}
	const handleUploadSuccess=(res, file)=>{
		if (res.code === 200) {
			addform.value.coverSrc=res.data.url;
		}
		
	}
	const handleSelectionChange=()=>{
		
	}
	//置顶
	const handleSetTop=(e)=>{
		let status=e.status||'';
		if(status=='1'){
			proxy.$modal.msgError("请先启用再置顶！");
			return
		}
		let id=e.id || ''
		let top=e.top =='0'?'1':'0'
		let tip=e.top=='0'?'确认置顶该心理训练？':'确认取消置顶该心理训练？'
		proxy.$modal.confirm(tip).then(function () {
		  return setTopData(id,top)
		}).then(() => {
		  getListFun();
		  proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
		
	}
	//启用禁用
	const handleStatus=(e)=>{
		let top=e.top||'';
		if(top=='1'){
			proxy.$modal.msgError("请先取消置顶再下架！");
			return
		}
		let id=e.id || ''
		let status=e.status=="0"?'1':'0'
		let tip=e.status=='0'?'确认禁用该心理训练？':'确认启用该心理训练？'
		proxy.$modal.confirm(tip).then(function () {
		  return setUpData(id,status)
		}).then(() => {
		  getListFun();
		  proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
	//删除
	const handleDelete=(e)=>{
		let rowId=e.id
		proxy.$modal.confirm('确认删除此心理训练？').then(function () {
		  return deleteData(rowId)
		}).then(() => {
		  getListFun();
		  proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
	//查看详情
	const handleLook=(e)=>{
		openInfo.value=true
		tableRowId.value=e.id
		//proxy.$router.push({ path: "traininginfo" });
	}
	const handleCloseInfo=()=>{
		openInfo.value=false
	}
	//编辑
	const handleUpdate=(e)=>{
		reset()
		title.value="编辑训练"
		let rowId=e.id
		getInfo(rowId).then(res=>{
			console.log(res,"rrr")
			orgNatureArr.value=[]
			addform.value=res.data
			if(res.data.labelIds){
				addform.value.labelIds_=res.data.labelIds.split(",")
			}
			if(res.data.stage){
				addform.value.stages=res.data.stage.split(",")
			}
			if(res.data.orgNature){
				addform.value.orgNatures=res.data.orgNature.split(",");
				orgNatureArr.value=addform.value.orgNatures
			}
			if(res.data.softwareBrand){
				addform.value.softwareBrands=res.data.softwareBrand.split(",")
			}
			if(res.data.text){
				addform.value.text=res.data.text.replace(/#image/g, 'data:image')
			}
			addform.value.moodRecord =res.data.moodRecord =='0'?true:false;
			addform.value.feelRecord =res.data.feelRecord=='0'?true:false;
			open.value=true;
			addform.value.id=rowId
			
			if(addform.value.uploadWay=="1"){
				btnTitle.value="选择音频文件"
			}
			if(addform.value.uploadWay=="2"){
				btnTitle.value="选择视频文件"
			}
			
		})
		
	}
	const cancel=() =>{
		open.value = false;
		reset();
	}
	const submitForm=()=>{
		console.log(addform.value,"33333333")
		if(addform.value.text){
			addform.value.text=addform.value.text.replace(/\"/g, "'");
			addform.value.text=addform.value.text.replace(/\t/g,"&nbsp;&nbsp;&nbsp;&nbsp;");
		}
		proxy.$refs['addformRef'].validate(valid=>{
			if (valid) {
				addform.value.labelIds=addform.value.labelIds_.toString();
				addform.value.orgNature=addform.value.orgNatures.toString();
				addform.value.softwareBrand=addform.value.softwareBrands.toString();
				addform.value.moodRecord=addform.value.moodRecord?'0':'1'
				addform.value.feelRecord=addform.value.feelRecord?'0':'1' 
				if(addform.value.stages){
					addform.value.stage=addform.value.stages.toString()
				}
				/* if(addform.value.uploadWay=='1'||addform.value.uploadWay=="2"){
					addform.value.url=videoId.value;
				} */
				if(addform.value.id){//修改编辑
				console.log(addform.value)
					editData(addform.value).then(res=>{
						proxy.$modal.msgSuccess("修改成功");
						open.value = false;
						getListFun();
					})
					
				}else{//添加
					addData(addform.value).then(res=>{
						proxy.$modal.msgSuccess("添加成功");
						open.value = false;
						getListFun();
					}).catch(res=>{
						console.log( addform.value.labelIds,"9999")
						/* addform.value.labelIds=addform.value.labelIds.join(",");
						addform.value.orgNature=addform.value.orgNature.join(",");
						addform.value.softwareBrand=addform.value.softwareBrand.join(","); */
					})
				}	
			}
			
		})
	}
	const reset=()=>{
		addform.value={
			title:undefined, //标题
			fileName:undefined,//文件名（只有音视频上传时才有）
			trainingRequire:undefined,// 训练要求
			trainingExplain:undefined,// 训练说明
			labelIds:undefined,// 标签ID多个用，分隔
			type:'0',// 类型 0 内容型训练、1流程性训练
			uploadWay:undefined,// 上传方式 0 文章、1音频、2视频
			coverSrc:undefined,// 封面图片
			softwareBrand:undefined,// 终端类型，多个以，分隔
			orgNature:undefined,// 单位性质
			stage:undefined,// 教育阶段
			moodRecord:undefined,// 心情记录 0开启1关闭
			feelRecord:undefined,// 感受记录 0开启1关闭
			url:undefined,// 音视频路径
			text:undefined,// 文章内容
		}
		proxy.resetForm("addformRef");
	}
	const getListFun=()=>{
		getList(queryParams.value).then(res=>{
			tableList.value=res.rows;
			total.value=res.total
			res.rows.forEach(item=>{
				let labelNameStr=item.labelNames
				let softwareBrandStr=item.softwareBrandlabels;
				if(labelNameStr){
					item.labelNameArr=labelNameStr.split(",")
				}
				if(softwareBrandStr){
					item.softwareBrandArr=softwareBrandStr.split(",")
				}
				
			})
		})
	}
	/* 获取量表标签 */
	const getLabelLists=()=>{
		let orgId=getStorage("orgId")
		selectLabelList(orgId).then(res=>{
			labelList.value=res.data;
		})
	}
	getListFun()
	getLabelLists()
</script>

<style>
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