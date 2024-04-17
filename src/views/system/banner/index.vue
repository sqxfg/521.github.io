<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryFormRef" :inline="true" v-show="showSearch" label-width="68px"  @submit.native.prevent>
			<el-form-item  prop="bannerName">
				<el-input v-model="queryParams.bannerName" placeholder="请输入banner名称"   
					@keyup.enter="handleQuery"   style="width: 200px"/>
			</el-form-item>
			<el-form-item>
				<el-button type="primary"  icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh"  @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row class="mb8" >
			<el-button type="primary" plain @click="handleAddFun"  v-hasPermi="['system:banner:add']">添加</el-button>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
		</el-row>
		<el-table :data="tableList" style="width: 100%" @selection-change="handleSelectionChange" >
			 <el-table-column type="selection" width="50" align="center" />
			 <el-table-column type="index" width="50" align="center" label="序号"/>
		    <el-table-column prop="image" align="center" label="封面图片" >
				<template #default="scope">
					<div style="display: flex;align-items: center;height: 100%;justify-content: center;">
						<img :src="scope.row.image" width="90" height="50" alt="封面图"/>
					</div>
				</template>
			</el-table-column> 
			<el-table-column prop="bannerName" align="center" label="banner名称" />
			<el-table-column prop="softwareBrand" align="center" label="终端名称" >
				<template #default="scope">
					<p v-for="(item,index) in sys_software_brand">{{item.value==scope.row.softwareBrand?item.label:''}}</p>
				</template>
			</el-table-column> 
			<el-table-column prop="url" align="center" label="url"></el-table-column>	
		     <el-table-column prop="createTime" align="center" label="上架时间" />	
		   <el-table-column prop="ststus " align="center" label="是否启用" >
			    <template #default="scope">
					<p v-for="(item,index) in sys_tag_enable">{{item.value==scope.row.status?item.label:''}}</p>
			    </template>
		   </el-table-column>  
		    
		   <el-table-column label="操作" align="center" width="150"  class-name="small-padding fixed-width">
		      <template #default="scope">
				<el-button link type="primary"   @click="handleLook(scope.row)">查看</el-button>
		        <el-button link type="primary"  v-hasPermi="['system:banner:edit']"  @click="handleUpdate(scope.row)">编辑</el-button>
				<el-button  type='primary' class="custom-btn-more" link  >
					<el-popover effect="light" trigger="click"
						 placement="left" width="90px"  ref="popoverRef"
						 popper-style="text-align:center;min-width:90px;">
						<template #default>
							<div class="custom-btn-more-div">
								<el-button  type='primary' link v-hasPermi="['system:banner:edit']"  v-if="scope.row.status=='0'" @click="handleStatus(scope.row)">禁用</el-button>
								<el-button  type='primary' link  v-else @click="handleStatus(scope.row)">启用</el-button>
							</div>
							
							<div class="custom-btn-more-div">
								<el-button  type='primary' v-hasPermi="['system:banner:remove']" link  @click="handleDelete(scope.row)"
									>删除</el-button>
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
		    @pagination="getList"
		 />
		<el-drawer  :title="title" v-model="open" @close="handleClose" size="550px" modal-class="custom-drawer-modal">
			<el-form ref="addformRef" :model="addform" :rules="addrules" class="el-form" label-width="100px" style="width: 95%;"> 
				<el-form-item label="名称:" prop="bannerName" required >
					<el-input v-model="addform.bannerName" placeholder="请输入名称" clearable />
				</el-form-item>
				
				<el-form-item label="同步终端:" prop="softwareBrands" required v-if="adminStatus">
					<el-checkbox-group v-model="addform.softwareBrands" >
						<el-checkbox v-for="(item,index) in sys_software_brand"  size="large" :label="item.value" >{{item.label}}</el-checkbox>
					</el-checkbox-group>
				</el-form-item>
				<el-form-item prop="url" label="跳转链接:" required>
					<el-input v-model="addform.url" placeholder="请输入跳转链接" clearable />
				</el-form-item>
				<el-form-item label="上传图片:" prop="image" required>
					<!-- <el-upload :action="upload.url" accept="image/#"
						:before-upload="handleUploadImgBefore" 
						class="avatar-uploader"
						:headers="upload.headers"
						:on-success="handleUploadSuccess"
						:show-file-list="false">
						<el-image v-if="addform.image" :src="addform.image" class="avatar" fit="cover" />
						<el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon> 
					</el-upload> -->
					<uploadImg v-model="addform.image" :limit="1" :fileSize="15"></uploadImg>
				</el-form-item>
				<el-form-item prop="status" label="是否启用:">
					<el-radio-group v-model="addform.status" >
						<el-radio v-for="(item,index) in DisbaleArr"   size="large" :label="item.value" >{{item.label}}</el-radio>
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
		<el-drawer  title="查看详情" v-model="openInfo" @close="handleCloseInfo" size="50vw" modal-class="custom-drawer-modal">
			<el-descriptions
			    :column="1"
			    :size="size"
				label-align='right'
			    direction="horizontal"
			    :style="blockMargin"
			  >
			    <el-descriptions-item label="名称:">{{dataInfo.bannerName}}</el-descriptions-item>
			    <el-descriptions-item label="终端名称:">
					<span v-for="item in sys_software_brand">{{item.value==dataInfo.softwareBrand?item.label:''}}</span>
				</el-descriptions-item>
			    <el-descriptions-item label="跳转地址:">{{dataInfo.url}}</el-descriptions-item>
			    <el-descriptions-item label="是否启用:"><span v-for="item in sys_tag_enable">{{item.value==dataInfo.status?item.label:''}}</span></el-descriptions-item>
			    <el-descriptions-item label="封面:" >
				  <el-image style="width: 100px; height: 100px" :zoom-rate="1.2"
				   :preview-src-list="srcList"
				    :initial-index="0"
				   :src="dataInfo.image" fit="cover">
					  
				  </el-image>
				</el-descriptions-item>
				
			</el-descriptions>
		</el-drawer>
	</div>
</template >

<script setup>
	import {addBanner,getBannerList,BannerEdit,BannerDelete,BannerInfo,bannerStatus} from "@/api/system/banner"
	import {getStorage,getToken} from '@/utils/auth'
	import uploadImg from "@/components/ImageUpload"
	import useUserStore from '@/store/modules/user'
	const adminStatus = computed(() => useUserStore().adminStatus)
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
		bannerName:undefined,//名称
	})
	const dataInfo=ref({})
	const srcList=ref([])
	const rowIds=ref('')
	const moduleList=ref([])
	const softwareVal=ref('')
	const open=ref(false)
	const DisbaleArr=[
		{label:"启用",value:'0'},
		{label:"禁用",value:'1'}
	]
	const total=ref(0)
	const showSearch=ref(true)
	const tableList=ref([])
	const title=ref("添加标题分类")
	const addform=ref({
		softwareBrands:undefined,// 软件名称
		image:undefined, //图片
		bannerName:undefined, //分类名称
		url:undefined, //链接
		status:'0', //是否启用 0启用 1 关闭 默认启用
		id:undefined
	})
	const openInfo=ref(false)
	const pickerVal=ref('')
	const loading=ref(false)
	const addrules=ref({
		softwareBrands: [{ required: true, message: "软件名称不能为空", trigger: "blur" }],
		image: [{ required: true, message: "图片不能为空", trigger: "blur" }],
		bannerName: [{ required: true, message: "分类名称不能为空", trigger: "blur" }],
		url: [{ required: true, message: "跳转链接不能为空", trigger: "blur" }],
		status: [{ required: true, message: "是否启用不能为空", trigger: "blur" }]
	})
	const popoverRef = ref()
	/* 方法区域================================ */
	
	const handleSelectionChange=(selection)=>{
		rowIds.value = selection.map(item => item.id);
	}
	const softSelectChange=(val,el)=>{
		if(val){
			softwareVal.value=val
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
			softwareBrands:undefined,// 软件名称
			image:undefined, //图片
			bannerName:undefined, //分类名称
			url:undefined, //链接
			status:'0', //是否启用 0启用 1 关闭 默认启用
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
			addform.value.image=res.data.url;
		}
		
	}
	//启用禁用
	const handleStatus=(e)=>{
		let title=''
		let status=e.status=='0'?'1':'0';
		title=e.status=='0'?'禁用成功':'启用成功';
		let id=e.id;
		bannerStatus(id,status).then(res=>{
			proxy.$modal.msgSuccess(title);
			popoverRef.value.hide();
			 getList();
			handleClose()
		})
	}
	const handleLook=(e)=>{
		openInfo.value=true;
		srcList.value=[]
		BannerInfo(e.id).then(res=>{
			dataInfo.value=res.data
			srcList.value.push(res.data.image)
		})
	}
	//删除
	const handleDelete=(e)=>{
		 const Ids = e.id || rowIds.value;
		 if(!Ids){
			 proxy.$modal.msgError("请选择要删除的数据"); 
			 return false
		 }
		 proxy.$modal.confirm('是否确认删除？').then(function () {
		   return BannerDelete(Ids);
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
		BannerInfo(id).then(res=>{
			addform.value=res.data
			if(res.data.softwareBrand){
				addform.value.softwareBrands=res.data.softwareBrand.split(",")
			}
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
				addform.value.softwareBrand=addform.value.softwareBrands.toString();
				if(addform.value.id){
					BannerEdit(addform.value).then(res=>{
						proxy.$modal.msgSuccess("修改成功");
						 getList();
						handleClose()
					})
				}else{
					addBanner(addform.value).then(res=>{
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
		getBannerList(queryParams.value).then(res=>{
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