<template>
    <div class="backView">
    <backTop :backTitle="title"></backTop>
    <div  class="app-container backfroundNone" style="padding-bottom:15vh ;">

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
		 	<div slot="footer"  class="btnBoxs" >
		 		<el-button :loading="loading" type="primary" @click="submitForm">
		 			<span v-if="!loading">提交</span>
		 			<span v-else>提交中...</span>
		 		</el-button>
		 		<el-button @click="cancel">取 消</el-button>
		 	</div>
    </div>
</div>
</template>
<script setup>
import { nextTick, onMounted } from "vue"
import uploadALY from "@/components/uploadALY"
import Editor from "@/components/Editor"
const { proxy } = getCurrentInstance();
import {getStorage,getToken} from '@/utils/auth'
import {getList,addData,getInfo,deleteData,selectLabelList,editData,setUpData,setTopData} from "@/api/system/mentalTraining"
const labelList=ref([])
const btnTitle=ref('')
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
    const orgNatureArr=ref([])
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
    const upload=reactive({
		// 设置上传的请求头部
		headers: { Authorization: "Bearer " + getToken() },
		// 上传的地址
		url: import.meta.env.VITE_APP_BASE_API + "/file/upload"
	})
    const title=ref('')
    onMounted(()=>{
        getLabelLists()
        title.value=proxy.$route.query.title
		if( proxy.$route.query.addform){
			addform.value= proxy.$route.query.addform?JSON.parse(decodeURIComponent(proxy.$route.query.addform)):{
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
	}
		}
      
	})
    const handleUploadSuccess=(res, file)=>{
		if (res.code === 200) {
			addform.value.coverSrc=res.data.url;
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
						proxy.$router.go(-1);
						getListFun();
					})
					
				}else{//添加
					addData(addform.value).then(res=>{
						proxy.$modal.msgSuccess("添加成功");
						open.value = false;
						proxy.$router.go(-1);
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
    
	const cancel=() =>{
		open.value = false;
		reset();
	}
    const orgNatureChange=(val)=>{
		orgNatureArr.value=val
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
	const getLabelLists=()=>{
		let orgId=getStorage("orgId")
		selectLabelList(orgId).then(res=>{
			labelList.value=res.data;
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
		proxy.$router.go(-1);
	}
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
</script>
<style lang="scss" scoped>
.avatar{
	width: 200px;
}
.btnBoxs{
    height: 60px;
    line-height: 60px;
    /* padding: 0 10px; */
    box-shadow: -1.33px -5.33px 13.33px 0px rgba(0, 0, 0, 0.05);
    display: flex
;
    align-items: center;
    color: #666;
    font-size: 15px;
    background: #fff;
    justify-content: center;
    position: fixed;
    width: 90.5%;
    left: 9.5%;
    bottom: 0;}
</style>