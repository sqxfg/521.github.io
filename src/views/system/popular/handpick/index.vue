<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryFormRef" :inline="true" v-show="showSearch" label-width="68px"  @submit.native.prevent>
			<el-form-item  prop="title">
				<el-input v-model="queryParams.title" placeholder="请输入科普标题" clearable 
					@keyup.enter="handleQuery" @clear="inputClear"  style="width: 200px"/>
			</el-form-item>
			<el-form-item prop="type" >
				<el-select v-model="queryParams.type"  placeholder="请选择科普类别">
					<el-option v-for="item in popular_science_type" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item prop="labelId" >
				<el-select v-model="queryParams.labelId"  placeholder="请选择标签">
					<el-option v-for="item in labelList" :key="item.id" :label="item.name"
						:value="item.id" />
				</el-select>
			</el-form-item>
			<el-form-item prop="pickerVal">
				<el-date-picker
					@change="pickerChange"
				      v-model="pickerVal"
				      type="daterange"
					   value-format="YYYY-MM-DD"
				      start-placeholder="最新移入开始时间"
				      end-placeholder="最新移入结束时间"
				    />
			</el-form-item>
			<!-- <el-form-item prop="status" >
				<el-select v-model="queryParams.status"  placeholder="请选择上架状态">
					<el-option v-for="item in sys_popular_science_status" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item> -->
			<el-form-item prop="top" >
				<el-select v-model="queryParams.top"  placeholder="请选择置顶状态">
					<el-option v-for="item in popular_science_top" :key="item.value" :label="item.label"
						:value="item.value" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary"  icon="Search" @click="handleQuery">搜索</el-button>
				<el-button icon="refresh"  @click="resetQuery">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row class="mb8" >
			<el-button type="primary" plain @click="handleAddFun" v-hasPermi="['popular:handpick:add']">添加精选</el-button>
			<right-toolbar v-model:showSearch="showSearch" @queryTable="getList" ></right-toolbar>
		</el-row>
		<el-table :data="tableList" style="width: 100%" @selection-change="handleSelectionChange">
			 <el-table-column type="selection" width="50" align="center" />
			 <el-table-column type="index" width="50" align="center" label="序号"/>
			<el-table-column prop="testOrder" align="center" label="内容类别">
				<template #default='scope'>
					<template v-for="item in popular_science_type">
						<p v-if="item.value==scope.row.type">{{item.label}}</p>
					</template>
				</template>
			</el-table-column>
		    <el-table-column prop="coverSrc" align="center" label="封面图片" >
				<template #default="scope">
					<div style="display: flex;align-items: center;height: 100%;justify-content: center;">
						<img :src="scope.row.coverSrc" width="90" height="50" alt="封面图">
					</div>
				</template>
			</el-table-column> 
			<el-table-column prop="title" align="center" label="标题" />
			<el-table-column prop="labelId" align="center" label="标签">
				<template #default="scope">
					<div v-for="item in scope.row.labelNameArr">
						{{item}}
					</div>
				</template>
			</el-table-column>	
		   <el-table-column prop="source" align="center" label="来源" >
			</el-table-column>   
		   <el-table-column prop="moveTime" align="center" label="移入时间" />	
		   <el-table-column prop="createTime" align="center" label="创建时间" />	
		   <el-table-column prop="top" align="center" label="是否置顶">
			   <template #default="scope">
			   		<p v-for="(item,index) in popular_science_top">{{item.value==scope.row.top?item.label:''}}</p>
			   </template>
			</el-table-column>  
		   <el-table-column label="操作" align="center" width="200"  class-name="small-padding fixed-width">
		      <template #default="scope">
				<el-button link type="primary"   @click="handleLook(scope.row)">查看</el-button>
		        <el-button  link type="primary"  v-hasPermi="['popular:handpick:remove']"  @click="handleDelete(scope.row)">删除</el-button>
				<el-button  type='primary' link v-hasPermi="['popular:handpick:cancelTop']" v-if="scope.row.top=='1'" @click="handleCancelTop(scope.row)">取消置顶</el-button>
				<el-button  type='primary' link v-hasPermi="['popular:handpick:setTop']" v-if="scope.row.top=='0'" @click="handleSetTop(scope.row)">置顶</el-button>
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
		 <el-drawer title="添加精选" v-model="open"  @close="handleClose" size="550" modal-class="custom-drawer-modal custom-drawer-modal1">
			 <el-form ref="addformRef" :inline="true" :model="addform"  class="el-form" label-width="100px" @submit.native.prevent>
				<p style="padding: 10px;font-size: 14px;color: #999;">先检索您的筛选条件,系统会根据您的筛选条件匹配数据</p>
				<el-form-item  prop="title">
					<el-input v-model="addform.title" placeholder="请输入标题名称" clearable    @keyup.enter="handleAddQuery"
						   style="width: 400px"/>
				</el-form-item>
				<el-form-item>
					<el-button type="primary"  icon="Search" @click="handleAddQuery">搜索</el-button>
				</el-form-item>
			 </el-form>
			 <el-table :data="addHandpickList" style="width: 100%" >
				 <el-table-column prop="title" label="标题" />
				 <el-table-column prop="typeLabel" label="类型"  />
				 <el-table-column prop="createTime" label="时间" />
				 <el-table-column prop="city" label="是否加入">
					 <template #default="scope">
						 <el-switch v-model="scope.row.handpickStatus" @change="handleSwitchChange(scope.row)"></el-switch>
					 </template>
					
				</el-table-column>
			</el-table>
			<div slot="footer" class="dialog-footer" style="margin-top: 100px;">
				<el-button :loading="loading" type="primary" @click="submitForm">
					<span v-if="!loading">提交</span>
					<span v-else>提交中...</span>
				</el-button>
				<el-button @click="cancel">取 消</el-button>
			</div>
		 </el-drawer>
		 <!-- 科普详情 -->
		 <el-drawer title="科普详情"  destroy-on-close  v-model="openInfo"  @close="handleCloseInfo" size="92vw" modal-class="custom-drawer-modal custom-drawer-modal1">
		 	<popularInfo v-model:info="dataInfo" v-model:opened="openInfo" v-model:source="InfoSource"></popularInfo>
		 </el-drawer>
	</div>
</template>

<script setup>
	import {getLabelList} from "@/api/system/scale"
	import {getHandpickList,addPopularHandpick,handpickSetTop,handpickCancelTop,addhandpickList,handpickDelete,getHandpickInfo} from "@/api/system/popularScience"
	import {getStorage,getToken} from '@/utils/auth'
	import popularInfo from "../content/popularInfo"
	const { proxy } = getCurrentInstance();
	const {
		popular_science_type,
		sys_software_brand,
		popular_science_top,
		sys_popular_science_status,
		org_nature}=proxy.useDict("popular_science_type","sys_software_brand","org_nature","popular_science_top","sys_popular_science_status")
	const queryParams=ref({
		pageNum: 1,
		pageSize: 10,
		title: undefined,
		type:undefined,//类型 0 文章、1音频、2视频、3动漫
		status:undefined,//状态(0，未上架,1，上架中2，已下架）
		labelId:undefined,
		top:undefined,//置顶(1,是 0,否）
		mode:undefined,//添加方式0,平台端 1,
		orgId:getStorage("orgId"),//单位ID
		params:{beginTime:undefined,endTime:undefined},//{beginTime:发布开始时间，endTime：发布结束时间}
	})
	const addform=ref({
		title: undefined,
		orgId:getStorage("orgId"),//单位ID
	})
	const InfoSource=ref("handpick")
	const openInfo=ref(false)
	const openInfoStatus=ref(true)
	const tableRowId=ref('')
	const pickerVal = ref('')
	const addHandpickList=ref([])
	const labelList=ref([])
	const total=ref(0)
	const open=ref(false)
	const showSearch=ref(true)
	const tableList=ref([])
	const handpickIds=ref([])
	const loading=ref(false)
	const dataInfo=ref({})
	//方法区域========================================================
	//时间选择监听
	const pickerChange=(val)=>{
		if(val){
			queryParams.value.params={
				beginTime:val[0],
				endTime:val[1]
			}
		}else{
			queryParams.value.params={
				beginTime:'',
				endTime:''
			}
		}
		
	}
	const inputClear=()=>{
		proxy.resetForm("queryFormRef");
		queryParams.value.pageNum = 1;
		getList();
	}
	const handleQuery=()=>{
		queryParams.value.pageNum = 1;
		getList();
	}
	const resetQuery=()=>{
		pickerVal.value=''
		queryParams.value.params.beginTime=undefined
		queryParams.value.params.endTime=undefined
		proxy.resetForm("queryFormRef");
		queryParams.value.pageNum = 1;
		getList();
	}
	const handleSelectionChange=()=>{
		
	}
	const reset=()=>{
		addform.value={
			title: undefined,
			orgId:getStorage("orgId")
		}
		proxy.resetForm("addformRef");
	}
	const handleClose=()=>{
		open.value=false
		reset()
		addHandpickList.value=[]
	}
	const handleAddFun=()=>{
		reset()
		open.value=true
	}
	const handleSwitchChange=(el)=>{
		el.handpickval=el.handpick=='1'?'0':'1'
		handpickIds.value.push(el)
	}
	const cancel=()=>{
		handleClose()
	}
	const submitForm=()=>{
		//let ids=[];
		let Arr= Array.from(new Set(handpickIds.value))
		console.log(Arr,"ooo")
		let sendData=[]
		 Arr.forEach(item=>{
			sendData.push({id:item.id,orgId:getStorage("orgId"),handpick:item.handpickval})
		})
		console.log(sendData,"ssss")
		let array=JSON.stringify(sendData)
		addPopularHandpick(array).then(res=>{
			 proxy.$modal.msgSuccess("添加成功");
			 open.value=false;
			 handpickIds.value=[]
			reset()
			getList()
		})
	}
	const handleLook=(e)=>{
		getHandpickInfo(e.id).then(res=>{
			if(res.data.text){
				if(res.data.text.indexOf("img")>-1){
					res.data.text=res.data.text.replace(/<img/gi,'<img style="width:100%"')
					res.data.text=res.data.text.replace(/#image/gi,'data:image')
					if(res.data.text.indexOf("!wm")>-1){
						res.data.text=res.data.text.replace(/!wm/gi,'')
					}
				} 
			}
			dataInfo.value=res.data
			openInfo.value=true;
			openInfoStatus.value=true;
		})
		
	}
	const handleCloseInfo=()=>{
		openInfo.value=false;
		openInfoStatus.value=false;
	}
	//添加精选的查询事件
	const handleAddQuery=()=>{
		if(!addform.value.title){
			 proxy.$modal.msgError("请输入关键词");
			 return  false
		}
		getAddhandpickList()
	}
	//删除
	const handleDelete=(el)=>{
		let rowId=el.id;
		proxy.$modal.confirm('确认删除该科普？').then(function () {
		  return handpickDelete(rowId)
		}).then(() => {
		  getList();
		  proxy.$modal.msgSuccess("删除成功");
		}).catch(() => {
			console.log(proxy.$tab.updatePage())
		});
	}
	//置顶
	const handleSetTop=(el)=>{
		let rowId=el.id
		proxy.$modal.confirm('确认置顶此科普？').then(function () {
		  return handpickSetTop(rowId)
		}).then(() => {
		  getList();
		  proxy.$modal.msgSuccess("置顶成功");
		}).catch(() => {});
	}
	//取消置顶
	const handleCancelTop=(el)=>{
		let rowId=el.id
		proxy.$modal.confirm('确认取消置顶此科普？').then(function () {
		  return handpickCancelTop(rowId)
		}).then(() => {
		  getList();
		  proxy.$modal.msgSuccess("取消置顶成功");
		}).catch(() => {});
	}
	
	//获取添加精选的列表
	const getAddhandpickList=()=>{
		let data={
			orgId:addform.value.orgId,
			title:addform.value.title
		}
		data.orgNature = getStorage("orgNature")
		data.stage = getStorage("stage") ? getStorage("stage") : ""
		let userObj=JSON.parse(getStorage("userObj"))
		data.usePlatformArticle = userObj.usePlatformArticle
		data.usePlatformAudio = userObj.usePlatformAudio
		data.usePlatformVideo = userObj.usePlatformVideo
		
		addhandpickList(data).then(res=>{
			res.data.forEach(item=>{
				item.handpickStatus=item.handpick=='1'?true:false
			})
			addHandpickList.value=res.data
		})
	}
	const getList=()=>{
		getHandpickList(queryParams.value).then(res=>{
			total.value=res.total
			tableList.value=res.rows
			res.rows.forEach(item=>{
				let labelNameStr=item.labelNames
				if(labelNameStr){
					item.labelNameArr=labelNameStr.split(",")
				}
				
			})
		})
	}
	/* 获取量表标签 */
	 const getLabelLists=()=>{
		 let data={
			 orgId:getStorage('orgId')
		 }
		getLabelList(data).then(res=>{
			labelList.value=res.rows
		})
	}
	getList()
	getLabelLists()
</script>

<style>
</style>