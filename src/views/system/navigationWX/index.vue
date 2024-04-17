<template>
	<div class="app-container">	
		<el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px"  @submit.native.prevent>
			<el-form-item  prop="menuName">
				<el-input v-model="queryParams.menuName" placeholder="请输入名称" clearable 
					@keyup.enter="handleQuery"   style="width: 200px"/>
			</el-form-item>
			<el-form-item>
				<el-button type="primary"  icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh"  @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row class="mb8">
			<el-button type="primary" plain @click="handleAddFun" v-hasPermi="['system:navigation:add']">添加</el-button>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList" ></right-toolbar>
		</el-row>
		<el-table  v-loading="loading" :data="tableList" @selection-change="handleSelectionChange" :row-key="getRowKeys">
			<el-table-column type="index" width="50" align="center" label="序号"/>
			<el-table-column label="icon" align="center" prop="icon">
				<template #default='scope'>
					<el-image :src="scope.row.icon" style="width: 80px;height: 80px;border-radius: 50%;"></el-image>
				</template>
				
			</el-table-column>
			<el-table-column label="名称" align="center" prop="menuName" />
			<el-table-column label="同步终端" align="center" prop="softwareBrandlabels" show-overflow-tooltip/>
			<el-table-column label="配置路径" align="center" prop="url" />
			<el-table-column label="是否启用" align="center" prop="statusLabel" ></el-table-column>
			<el-table-column label="操作" width="250" align="center" class-name="small-padding fixed-width">
				<template #default="scope">
					<el-button  type='primary' link  @click="handleLook(scope.row)">查看</el-button>
					<el-button  type='primary' link v-hasPermi="['system:navigation:edit']"  @click="handleUpdate(scope.row)">编辑</el-button>
					<el-button  type='primary' class="custom-btn-more" link  >
						<el-popover effect="light" trigger="click"
							 placement="left" width="90px"
							 popper-style="text-align:center;min-width:90px;">
							<template #default>
								<div class="custom-btn-more-div">
									<el-button  type='primary' link  v-if="scope.row.status=='1'" @click="handleStatus(scope.row)">启用</el-button>
									<el-button  type='primary' link  v-else @click="handleStatus(scope.row)">禁用</el-button>
								</div>
								<div class="custom-btn-more-div">
									<el-button  type='primary' link v-hasPermi="['system:navigation:remove']"  @click="handleDelete(scope.row)"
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
		<el-drawer :title="title" v-model="open" @close="handleClose" size="700px" modal-class="custom-drawer-modal">
			<el-form :model="addform" ref="addformRef" :rules="addrules" class="el-form"  style="width: 90%;" label-width="90px">
				<el-form-item label="名称:" prop="menuName" required >
					<el-input v-model="addform.menuName" placeholder="请输入名称" clearable />
				</el-form-item>
				<el-form-item label="别名:" prop="alias" required >
					<el-input v-model="addform.alias" placeholder="请输入别名" clearable />
				</el-form-item>
				<el-form-item label="排序值:" prop="sort" required >
					<el-input v-model="addform.sort" type="number" placeholder="请输入排序值" clearable />
				</el-form-item>
				<el-form-item label="同步终端:" prop="softwareBrands" required v-if="adminStatus">
					<el-checkbox-group v-model="addform.softwareBrands" style="margin-top: -4px;">
						<el-checkbox v-for="(item,index) in sys_software_brand"  size="large" :label="item.value" >{{item.label}}</el-checkbox>
					</el-checkbox-group>
				</el-form-item>
				<el-form-item label="配置路径:" prop="url" required >
					<el-input v-model="addform.url" placeholder="请输入配置路径" clearable />
				</el-form-item>
				<el-form-item label="封面:" prop="icon" required>
					<uploadImg :limit="1" :fileSize="15" v-model="addform.icon"></uploadImg>
				</el-form-item>
				<el-form-item label="是否启用:" prop="status_">
					<el-switch v-model="addform.status_" active-text="是" inactive-text="否"/>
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
				align="right"
			    direction="horizontal"
			    :style="blockMargin"
			  >
			    <el-descriptions-item label="名称:">{{addform.menuName}}</el-descriptions-item>
			    <el-descriptions-item label="终端名称:">
					<span v-for="item in addform.softwareBrandLebal">{{item+";"}}</span>
				</el-descriptions-item>
			    <el-descriptions-item label="跳转地址:">{{addform.url?addform.url:'暂无'}}</el-descriptions-item>
			    <el-descriptions-item label="是否启用:">{{addform.statusLabel}}</el-descriptions-item>
			    <el-descriptions-item label="图片:" >
				  <el-image style="width: 100px; height: 100px" :zoom-rate="1.2"
				   :preview-src-list="srcList"
				    :initial-index="0"
				   :src="addform.icon" fit="cover">
					  
				  </el-image>
				</el-descriptions-item>
				
			</el-descriptions>
		</el-drawer>
	</div>
	
</template>

<script setup>
	import {navigationList,navigationAdd,navigationEdit,navigationDel,navigationInfo,navigationStatus} from "@/api/system/navigation"
	import useUserStore from '@/store/modules/user'
	import uploadImg from "@/components/ImageUpload"
	import {getStorage,getToken} from '@/utils/auth'
	const { proxy } = getCurrentInstance();
	const {sys_software_brand}=proxy.useDict("sys_software_brand")
	const adminStatus = computed(() => useUserStore().adminStatus)
	const queryParams=ref({
		menuName:undefined,
		pageNum:1,
		pageSize:10
	})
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
	const tableList=ref([])
	const checkedList=ref([]);
	const loading=ref(true);
	const showSearch=ref(true);
	const title=ref("添加");
	const open=ref(false);
	const openInfo=ref(false);
	const srcList=ref([])
	const addform=ref({
		menuName:undefined,// 名称
		sort:undefined,// 排序值
		icon:undefined,// 图片路径
		alias:undefined,// 别名
		softwareBrands:undefined,// 同步终端
		url:undefined,// 配置路径
		status_:undefined,// 启用禁用（0代表启用1代表禁用）
	})
	const addrules={
		menuName: [{ required: true, message: "名称不能为空", trigger: "blur" }],
		sort: [{ required: true, message: "排序值不能为空", trigger: "blur" }],
		icon: [{ required: true, message: " 图片路径不能为空", trigger: "blur" }],
		alias: [{ required: true, message: "别名不能为空", trigger: "blur" }],
		softwareBrands: [{ required: true, message: "同步终端不能为空", trigger: "blur" }],
		url: [{ required: true, message: "配置路径不能为空", trigger: "blur" }],
	}
	const upload=reactive({
		// 设置上传的请求头部
		headers: { Authorization: "Bearer " + getToken() },
		// 上传的地址
		url: import.meta.env.VITE_APP_BASE_API + "/file/upload"
	})
	
	/* 方法部分================================= */
	const handleLook=(e)=>{
		reset()
		let rowId=e.id||'';
		openInfo.value=true;
		srcList.value=[];
		navigationInfo(rowId).then(res=>{
			addform.value=res.data;
			addform.value.softwareBrandLebal=res.data.softwareBrandlabels.split(",");
			srcList.value.push(res.data.icon)
			console.log(res,"sdsd")
		})
	}
	function handleCloseInfo(){
		
	}
	//弹窗关闭
	function handleClose(){
		
	}
	//搜索
	function handleQuery(){
		queryParams.value.pageNum = 1;
		getList();
	}
	//重置
	function resetQuery(){
		
	}
	//删除
	function handleDelete(e){
		let rowId=e.id
		proxy.$modal.confirm('确认删除此项？').then(function () {
		  return navigationDel(rowId)
		}).then(() => {
		  getList();
		  proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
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
	//表格多选记忆分页
	const getRowKeys=(row)=>{
		return row.id
	}
	const handleSelectionChange=(arr)=>{
		checkedList.value=arr
	}
	/* 添加 */
	function handleAddFun(){
		reset()
		open.value=true
	}
	//编辑
	function handleUpdate(e){
		title.value="编辑";
		open.value=true;
		reset()
		let rowId=e.id||''
		navigationInfo(rowId).then(res=>{
			addform.value=res.data;
			addform.value.softwareBrands=res.data.softwareBrand.split(",");
			addform.value.status_=res.data.status=="1"?false:true
			console.log(res,"sdsd")
		})
		
	}
	//启用禁用
	function handleStatus(e){
		let id=e.id||'';
		let status=e.status=='0'?'1':'0'
		navigationStatus(id,status).then(res=>{
			proxy.$modal.msgSuccess("修改成功");
		})
	}
	function reset(){
		addform.value={
			menuName:undefined,// 名称
			sort:undefined,// 排序值
			icon:undefined,// 图片路径
			alias:undefined,// 别名
			softwareBrands:undefined,// 同步终端
			url:undefined,// 配置路径
			status_:undefined,// 启用禁用（0代表启用1代表禁用）
		}
	}
	//添加表单提交
	function submitForm(){
		console.log(addform.value)
		proxy.$refs['addformRef'].validate(valid=>{
			if(valid){
				if(addform.value.softwareBrands){
					addform.value.softwareBrand=addform.value.softwareBrands.join(',')
				}
				addform.value.status=addform.value.status_?'0':'1';
				if(addform.value.id){
					navigationEdit(addform.value).then(res=>{
						open.value = false;
						proxy.$modal.msgSuccess("修改成功");
						getList()
					})
				}else{
					navigationAdd(addform.value).then(res=>{
						open.value = false;
						proxy.$modal.msgSuccess("添加成功");
						getList()
					})
				}
				
			}
		})
	}
	//添加表单取消
	function cancel(){
		open.value = false;
		reset()
	}
	function getList(){
		navigationList(queryParams.value).then(res=>{
			tableList.value=res.rows;
			loading.value=false;
		})
	}
	 getList()
</script>

<style lang="scss">
	.custom-drawer-modal{
		
		.el-descriptions__cell{
			display:flex;
			justify-content: flex-start;
			.el-descriptions__label{
				min-width: 70px;
				display: block;
			}
		}
	}
</style>