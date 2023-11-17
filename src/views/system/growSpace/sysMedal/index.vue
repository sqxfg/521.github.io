<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryFormRef" :inline="true" v-show="showSearch" label-width="68px"  @submit.native.prevent>
			<el-form-item  prop="tipTitle">
				<el-input v-model="queryParams.tipTitle" placeholder="请输入提示标题"   
					@keyup.enter="handleQuery" clearable @clear="clearChange"   style="width: 200px"/>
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
		    <el-table-column prop="medal" align="center" label="封面图片" >
				<template #default="scope">
					<div style="display: flex;align-items: center;height: 100%;justify-content: center;">
						<img :src="scope.row.medal" width="90" height="50" alt="封面图"/>
					</div>
				</template>
			</el-table-column> 
			<el-table-column prop="tipTitle" align="center" label="提示标题" />
			
		   <el-table-column prop="softwarebrand" align="center" label="终端名称" >
			   	<template #default="scope">
			   		<p v-for="(item,index) in sys_software_brand">{{item.value==scope.row.softwarebrand?item.label:''}}</p>
			   	</template>
		   </el-table-column>
			  <el-table-column prop="titleNumber" align="center" label="题目数量"></el-table-column>	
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
		 <!-- 添加弹窗-->
		<el-drawer  :title="title" v-model="open" @close="handleClose" size="550px" modal-class="custom-drawer-modal">
			<el-form ref="addformRef" :model="addform" :rules="addrules" class="el-form" label-width="100px" style="width: 95%;"> 
				<el-form-item prop="softwarebrand" label="终端名称:">
					<el-select v-model="addform.softwarebrand" style="width: 100%;"   placeholder="请选择终端名称"  @change="softSelectChange">
						<el-option v-for="item in sys_software_brand" :key="item.value" :label="item.label"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<el-form-item label="提示标语:" prop="tipTitle" required >
					<el-input v-model="addform.tipTitle" placeholder="请输入提示标语" clearable />
				</el-form-item>
				<el-form-item label="题目数量:" prop="titleNumber" required >
					<el-input v-model="addform.titleNumber" type="number" placeholder="请输入题目数量" clearable />
				</el-form-item>
				<el-form-item label="封面:" prop="medal" >
					<el-upload :action="upload.url" accept="image/#"
						:before-upload="handleUploadImgBefore" 
						class="avatar-uploader"
						:headers="upload.headers"
						:on-success="handleUploadSuccess"
						:show-file-list="false">
						<el-image v-if="addform.medal" :src="addform.medal" class="avatar" fit="cover" />
						<el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon> 
					</el-upload>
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
		<!--查看详情弹窗  -->
		<el-drawer  title="查看详情" v-model="openInfo" @close="handleCloseInfo" size="60vw" modal-class="custom-drawer-modal">
			<el-descriptions
			    :column="1"
			    :size="size"
				label-align='right'
			    direction="horizontal"
			    :style="blockMargin"
			  >
			    <el-descriptions-item label="终端名称:">
					<span v-for="item in sys_software_brand">{{item.value==dataInfo.softwarebrand?item.label:''}}</span>
				</el-descriptions-item>
				 <el-descriptions-item label="提示标题:">{{dataInfo.tipTitle}}</el-descriptions-item>
			    <el-descriptions-item label="题目数量:">{{dataInfo.titleNumber}}</el-descriptions-item>
			    <el-descriptions-item label="封面:" >
				  <el-image style="width: 100px; height: 100px" :zoom-rate="1.2"
				   :preview-src-list="srcList"
				    :initial-index="0"
				   :src="dataInfo.medal" fit="cover">
					  
				  </el-image>
				</el-descriptions-item>
				
			</el-descriptions>
		</el-drawer>
	</div>
</template >

<script setup>
	import {getModuleLists,
			addSysMedal,
			getSysMedalList,
			SysMedalEdit,
			SysMedalInfo,
			SysMedalDelete} from "@/api/system/growTitle"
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
		tipTitle:undefined,//标题分类名称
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
	const title=ref("添加勋章管理信息")
	const addform=ref({
		softwarebrand:undefined,// 软件名称
		tipTitle:undefined,// 提示标题
		titleNumber:undefined,// 题目数量
		medal:undefined,// 勋章图片
		id:undefined
	})
	const openInfo=ref(false)
	const pickerVal=ref('')
	const loading=ref(false)
	const addrules=ref({
		softwarebrand: [{ required: true, message: "软件名称不能为空", trigger: "blur" }],
		tipTitle: [{ required: true, message: "勋章提示语不能为空", trigger: "blur" }],
		titleNumber: [{ required: true, message: "题目数量不能为空", trigger: "blur" }],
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
	const clearChange=()=>{
		queryParams.value.pageNum = 1;
		getList();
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
			tipTitle:undefined,// 提示标题
			titleNumber:undefined,// 题目数量
			medal:undefined,// 勋章图片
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
		queryParams.value.tipTitle=undefined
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
			addform.value.medal=res.data.url;
		}
		
	}
	const handleLook=(e)=>{
		openInfo.value=true;
		srcList.value=[]
		SysMedalInfo(e.id).then(res=>{
			dataInfo.value=res.data
			srcList.value.push(res.data.medal)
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
		   return SysMedalDelete(Ids);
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
		 title.value = "修改勋章管理信息";
		SysMedalInfo(id).then(res=>{
			addform.value=res.data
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
					SysMedalEdit(addform.value).then(res=>{
						proxy.$modal.msgSuccess("修改成功");
						 getList();
						handleClose()
					})
				}else{
					addSysMedal(addform.value).then(res=>{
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
		getSysMedalList(queryParams.value).then(res=>{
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