<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryFormRef" :inline="true" v-show="showSearch" label-width="68px"  @submit.native.prevent>
			<el-form-item  prop="cname">
				<el-input v-model="queryParams.cname" placeholder="请输入分类名称"   
					@keyup.enter="handleQuery"   style="width: 200px"/>
			</el-form-item>
			<el-form-item prop="softwarebrand" >
				<el-select v-model="queryParams.softwarebrand"  placeholder="请选择终端名称" @change="softSelectChange">
					<el-option v-for="item in sys_software_brand" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item prop="moduleId" >
				<el-select v-model="queryParams.moduleId"  placeholder="请先选择终端名称再选择模块">
					<el-option v-for="item in moduleList" :key="item.id" :label="item.moduleName"
						:value="item.moduleId" />
				</el-select>
			</el-form-item>
			<el-form-item prop="pickerVal">
				<el-date-picker
					@change="pickerChange"
				      v-model="pickerVal"
				      type="daterange"
					   value-format="YYYY-MM-DD"
				      start-placeholder="添加开始时间"
				      end-placeholder="添加结束时间"
				    />
			</el-form-item>
			<el-form-item>
				<el-button type="primary"  icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh"  @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row class="mb8" >
			<el-button type="primary" plain @click="handleAddFun"  v-hasPermi="['system:growTag:add']">添加</el-button>
			<el-button type="danger" plain @click="handleDelete"  v-hasPermi="['system:growTag:remove']">批量删除</el-button>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<el-table :data="tableList" style="width: 100%" @selection-change="handleSelectionChange" >
			 <el-table-column type="selection" width="50" align="center" />
			 <el-table-column type="index" width="50" align="center" label="序号"/>
		    <el-table-column prop="icon" align="center" label="封面图片" >
				<template #default="scope">
					<div style="display: flex;align-items: center;height: 100%;justify-content: center;">
						<img :src="scope.row.icon" width="90" height="50" alt="封面图"/>
					</div>
				</template>
			</el-table-column> 
			<el-table-column prop="cname" align="center" label="分类名称" />
			<el-table-column prop="moduleName" align="center" label="模块名称"></el-table-column>	
		   <el-table-column prop="softwarebrand" align="center" label="终端名称" >
			   	<template #default="scope">
			   		<p v-for="(item,index) in sys_software_brand">{{item.value==scope.row.softwarebrand?item.label:''}}</p>
			   	</template>
		   </el-table-column>   
		   <el-table-column prop="enable " align="center" label="是否启用" >
			    <template #default="scope">
					<p v-for="(item,index) in sys_tag_enable">{{item.value==scope.row.enable?item.label:''}}</p>
			    </template>
		   </el-table-column>  
		     <el-table-column prop="createTime" align="center" label="添加时间" />	
		   <el-table-column label="操作" align="center" width="150"  class-name="small-padding fixed-width">
		      <template #default="scope">
				<el-button link type="primary"   @click="handleLook(scope.row)">查看</el-button>
				<el-button link type="primary"  v-hasPermi="['system:growTag:remove']"  @click="handleDelete(scope.row)">删除</el-button>
		        <el-button link type="primary"  v-hasPermi="['system:growTag:edit']"  @click="handleUpdate(scope.row)">编辑</el-button>
		      </template>
		   </el-table-column>
		 </el-table>
		 <pagination
		    v-show="total > 0"
		    :total="total"
		    v-model:page="queryParams.pageNum"
		    v-model:limit="queryParams.pageSize"
		    @pagination="getList"
		 />
		<el-drawer  :title="title" v-model="open" @close="handleClose" size="550px" modal-class="custom-drawer-modal">
			<el-form ref="addformRef" :model="addform" :rules="addrules" class="el-form" label-width="100px" style="width: 95%;"> 
				<el-form-item label="分类名称:" prop="cname" required >
					<el-input v-model="addform.cname" placeholder="请输入标题" clearable />
				</el-form-item>
				<el-form-item label="封面:" prop="icon" >
					<el-upload :action="upload.url" accept="image/#"
						:before-upload="handleUploadImgBefore" 
						class="avatar-uploader"
						:headers="upload.headers"
						:on-success="handleUploadSuccess"
						:show-file-list="false">
						<el-image v-if="addform.icon" :src="addform.icon" class="avatar" fit="cover" />
						<el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon> 
					</el-upload>
				</el-form-item>
				<el-form-item prop="softwarebrand" label="终端名称:">
					<el-select v-model="addform.softwarebrand" style="width: 100%;"   placeholder="请选择终端名称"  @change="softSelectChange">
						<el-option v-for="item in sys_software_brand" :key="item.value" :label="item.label"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<el-form-item prop="moduleId" label="模块名称:">
					<el-select v-model="addform.moduleId" style="width: 100%;" placeholder="请先选择终端名称再选择模块">
						<el-option v-for="item in moduleList" :key="item.id" :label="item.moduleName"
							:value="item.moduleId" />
					</el-select>
				</el-form-item>
				<el-form-item prop="enable" label="是否启用:">
					<el-radio-group v-model="addform.enable" >
						<el-radio v-for="(item,index) in sys_tag_enable"   size="large" :label="item.value" >{{item.label}}</el-radio>
					</el-radio-group>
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
		<el-drawer  title="查看详情" v-model="openInfo" @close="handleCloseInfo" size="92vw" modal-class="custom-drawer-modal">、
			<el-descriptions
			    :column="1"
			    :size="size"
				label-align='right'
			    direction="horizontal"
			    :style="blockMargin"
			  >
			    <el-descriptions-item label="分类名称:">{{dataInfo.cname}}</el-descriptions-item>
			    <el-descriptions-item label="终端名称:">
					<span v-for="item in sys_software_brand">{{item.value==dataInfo.softwarebrand?item.label:''}}</span>
				</el-descriptions-item>
			    <el-descriptions-item label="模块名称:">{{dataInfo.moduleName}}</el-descriptions-item>
			    <el-descriptions-item label="是否启用:"><span v-for="item in sys_tag_enable">{{item.value==dataInfo.enable?item.label:''}}</span></el-descriptions-item>
			    <el-descriptions-item label="封面:" >
				  <el-image style="width: 100px; height: 100px" :zoom-rate="1.2"
				   :preview-src-list="srcList"
				    :initial-index="0"
				   :src="dataInfo.icon" fit="cover">
					  
				  </el-image>
				</el-descriptions-item>
				
			</el-descriptions>
		</el-drawer>
	</div>
</template >

<script setup>
	import {getGrowTitleList,addGrowTitle,getModuleLists,GrowTitleUpdate,GrowTitleDelete,GrowTitleInfo} from "@/api/system/growTitle"
	import {getStorage,getToken} from '@/utils/auth'
	const size = ref('')
		const blockMargin = computed(() => {
	    const marginMap = {
			large: '32px',
			default: '28px',
			small: '24px',
	   }
	  return {
		marginTop: marginMap[size.value] || marginMap.default,
		fontSize: marginMap[size.value] || marginMap.default,
	  }
	})
	const { proxy } = getCurrentInstance();
	const {
		sys_software_brand,sys_tag_enable}=proxy.useDict("sys_software_brand","sys_tag_enable")
	const queryParams=ref({
		pageNum: 1,
		pageSize: 10,
		cname:undefined,//标题分类名称
		moduleId:undefined,//模块ID
		softwarebrand:undefined,//软件名称
		params:{
			beginTime:undefined,//发布开始时间
			endTime:undefined//发布结束时间
			}
	})
	const dataInfo=ref({})
	const srcList=ref([])
	const rowIds=ref('')
	const moduleList=ref([])
	const softwareVal=ref('')
	const open=ref(false)
	const upload=reactive({
		// 设置上传的请求头部
		headers: { Authorization: "Bearer " + getToken() },
		// 上传的地址
		url: import.meta.env.VITE_APP_BASE_API + "/file/upload"
	})
	const total=ref(0)
	const showSearch=ref(true)
	const tableList=ref([])
	const title=ref("添加标题分类")
	const addform=ref({
		softwarebrand:undefined,// 软件名称
		icon:undefined, //图片
		cname:undefined, //分类名称
		moduleId:undefined, //模块
		enable:'0', //是否启用 0启用 1 关闭 默认启用
		id:undefined
	})
	const openInfo=ref(false)
	const pickerVal=ref('')
	const loading=ref(false)
	const addrules=ref({
		softwarebrand: [{ required: true, message: "软件名称不能为空", trigger: "blur" }],
		icon: [{ required: true, message: "图片不能为空", trigger: "blur" }],
		cname: [{ required: true, message: "分类名称不能为空", trigger: "blur" }],
		//module: [{ required: true, message: "模块不能为空", trigger: "blur" }],
		enable: [{ required: true, message: "是否启用不能为空", trigger: "blur" }]
	})
	/* 方法区域================================ */
	
	const handleSelectionChange=(selection)=>{
		rowIds.value = selection.map(item => item.id);
	}
	const softSelectChange=(val,el)=>{
		if(val){
			softwareVal.value=val
			ModuleLists()
		}
	}
	//时间选择监听
	const pickerChange=(val)=>{
		queryParams.value.params={
			beginTime:val[0],
			endTime:val[1]
		}
	}
	const reset=()=>{
		addform.value={
			softwarebrand:undefined,// 软件名称
			icon:undefined, //图片
			cname:undefined, //分类名称
			moduleId:undefined, //模块
			enable:'0', //是否启用 0启用 1 关闭 默认启用
			id:undefined
		}
		proxy.resetForm("addformRef");
	}
	//搜索
	const handleQuery=()=>{
		queryParams.value.pageNum = 1;
		getList();
	}
	//重置
	const resetQuery=()=>{
		pickerVal.value=''
		queryParams.value.params.beginTime=undefined
		queryParams.value.params.endTime=undefined
		proxy.resetForm("queryFormRef");
		queryParams.value.pageNum = 1;
		getList();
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
			addform.value.icon=res.data.url;
		}
		
	}
	const handleLook=(e)=>{
		openInfo.value=true;
		srcList.value=[]
		GrowTitleInfo(e.id).then(res=>{
			dataInfo.value=res.data
			srcList.value.push(res.data.icon)
		})
	}
	//shanchu
	const handleDelete=(e)=>{
		
		 const Ids = e.id || rowIds.value;
		 console.log(Ids,"00")
		 if(!Ids){
			 proxy.$modal.msgError("请选择要删除的数据"); 
			 return false
		 }
		 proxy.$modal.confirm('是否确认删除？').then(function () {
		   return GrowTitleDelete(Ids);
		 }).then(() => {
		   getList();
		   proxy.$modal.msgSuccess("删除成功");
		 }).catch(() => {});
	}
	//xiugai
	const handleUpdate=(e)=>{
		reset()
		let id=e.id;
		open.value=true
		 title.value = "修改标题分类";
		GrowTitleInfo(id).then(res=>{
			addform.value=res.data
			//addform.value.module=res.data.moduleId
			 getList();
		})
	}
	const handleAddFun=()=>{
		open.value=true
	}
	const handleCloseInfo=()=>{
		dataInfo.value=[];
		srcList.value=[]
		openInfo.value=false
	}
	const handleClose=()=>{
		open.value = false;
		reset()
	}
	//提交
	const submitForm=()=>{
		proxy.$refs['addformRef'].validate(valid=>{
			if(valid){
				if(addform.value.id){
					GrowTitleUpdate(addform.value).then(res=>{
						proxy.$modal.msgSuccess("修改成功");
						 getList();
						handleClose()
					})
				}else{
					addGrowTitle(addform.value).then(res=>{
						proxy.$modal.msgSuccess("添加成功");
						 getList();
						handleClose()
					})
				}
			}
		})
	}
	//取消
	const cancel=()=>{
		handleClose()
	}
	const ModuleLists=()=>{
		getModuleLists(softwareVal.value).then(res=>{
			moduleList.value=res.data
		})
	}
	const getList=()=>{
		getGrowTitleList(queryParams.value).then(res=>{
			tableList.value=res.rows;
			total.value=res.total;
		})
	}
	getList()
</script>

<style>
	.app-container{
		.el-descriptions__cell{
			display:flex;
		}
	} 
</style>
<style scoped>
	.app-container{
		.el-form-item{
			align-items: center;
		}
		.el-descriptions__cell{
			display:flex;
		}
	} 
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