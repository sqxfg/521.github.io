<template>
	<div class="app-container">
		<!-- <div class="noData" v-if="totalStatus">
			<div class="noDataview"> 
				<el-image class="el-image" :src="nodataUrl"></el-image>
			</div>
			<div class="title">
				您当前还未添加心理训练活动，赶快来添加几个吧~
			</div>
			<div class="text">
				所有训练活动均由平台添加，所有服务客户可引用平台添加的所有训练活动进行使用客户自己暂无添加训练的任何权限，后续开放式将会以公告的方式通知到您~
			</div>
			<el-button class="el-button-add" type="primary" plain @click="handleAddFun" >添加训练</el-button>
		</div> -->
		<div class="dataview" >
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
						<el-option v-for="item in sys_popular_science_status" :key="item.value" :label="item.label"
							:value="item.value" />
					</el-select>
				</el-form-item>
				<!-- <el-form-item prop="softwareBrand">
					<el-select v-model="queryParams.softwareBrand"  placeholder="请选择上传终端">
						<el-option v-for="item in sys_software_brand" :key="item.value" :label="item.label"
							:value="item.value" />
					</el-select>
				</el-form-item> -->
				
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
				<el-button type="primary" plain @click="handleAddFun" v-hasPermi="['system:mentalTrainingOrg:add']">添加训练</el-button>
				<right-toolbar v-model:showSearch="showSearch" @queryTable="getList" ></right-toolbar>
			</el-row>
			<el-table :data="tableList" style="width: 100%" >
				 <el-table-column type="selection" width="50" align="center" />
				 <el-table-column type="index" width="50" align="center" label="序号"/>
			    <el-table-column prop="coverSrc" align="center" label="封面图片" >
					<template #default="scope">
						<div style="display: flex;align-items: center;height: 100%;justify-content: center;">
							<img :src="scope.row.coverSrc" width="90" height="50" alt="封面图"/>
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
			   <el-table-column prop="upTime" align="center" label="发布时间" >
				</el-table-column>   
				<el-table-column prop="top" align="center" label="置顶">
				    <template #default="scope">
						<p v-for="(item,index) in popular_science_top">{{item.value==scope.row.top?item.label:''}}</p>
				    </template>
				</el-table-column>  
			   <el-table-column prop="statusLabel" align="center" label="状态" >
			   </el-table-column>  
			   <el-table-column label="操作" align="center" width="150"  class-name="small-padding fixed-width">
			      <template #default="scope">
					<el-button link type="primary"   @click="handleLook(scope.row)">查看</el-button>
					
			        <!-- <el-button link type="primary"  v-hasPermi="['system:mentalTrainingOrg:edit']"  @click="handleUpdate(scope.row)">编辑</el-button> -->
			        <el-button  type='primary' class="custom-btn-more" link  >
			        	<el-popover effect="light" trigger="click"
			        		 placement="left" width="90px"
			        		 popper-style="text-align:center;min-width:90px;">
			        		<template #default>
			        			<div class="custom-btn-more-div">
			        				<el-button  type='primary' link v-hasPermi="['system:mentalTrainingOrg:setTop']" v-if="scope.row.top=='1'" @click="handleSetTop(scope.row)">取消置顶</el-button>
			        				<el-button  type='primary' link v-hasPermi="['system:mentalTrainingOrg:setTop']" v-else @click="handleSetTop(scope.row)">置顶</el-button>
			        			</div>
								<div class="custom-btn-more-div">
									<el-button  type='primary' link v-hasPermi="['system:mentalTrainingOrg:setStatus']" v-if="scope.row.status=='1'" @click="handleStatus(scope.row)">下架</el-button>
									<el-button  type='primary' link v-hasPermi="['system:mentalTrainingOrg:setStatus']" v-else @click="handleStatus(scope.row)">上架</el-button>
								</div>
			        			<div class="custom-btn-more-div">
			        				<el-button link type="primary"  v-hasPermi="['system:mentalTrainingOrg:remove']" v-if="scope.row.status!='1'" @click="handleDelete(scope.row)">删除</el-button>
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
		</div>
		<!-- 添加弹窗 -->
		 <el-drawer :title="title" v-model="open" @close="handleClose"  size="92vw" modal-class="custom-drawer-modal">
			 <el-form ref="addformRef" :model="addform">
				 <el-form-item prop="labelId">
				 	<el-select style="width:350px;" @change="handleSelectChange" @blur="handleSelectBlur" v-model="queryParams.labelId" :multiple="true"  placeholder="请选择标签">
				 		<el-option v-for="item in labelList" :key="item.labelId" :label="item.name"
				 			:value="item.labelId" />
				 	</el-select>
				 </el-form-item>
			 </el-form>
			 <div style="position: relative;">
			 <el-table :data="addTableList" ref="addtableRef" style="width: 100%" @selection-change="handleSelectionChange" :row-key="getRowKeys">
			 	 <el-table-column type="selection" width="50" align="center"  :reserve-selection="true"/>
			 	 <el-table-column type="index" width="50" align="center" label="序号"/>
			     <el-table-column prop="coverSrc" align="center" label="封面图片" >
			 		<template #default="scope">
			 			<div style="display: flex;align-items: center;height: 100%;justify-content: center;">
			 				<img :src="scope.row.coverSrc" width="90" height="50" alt="封面图"/>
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
				<el-table-column prop="trainingExplain" align="center" label="训练说明" ></el-table-column>
			    <el-table-column prop="quoteNumLabel" align="center" label="状态" >
			    </el-table-column>  
			  </el-table>
			  <pagination
			     v-show="addTotal > 0"
			     :total="addTotal"
			     v-model:page="addform.pageNum"
			     v-model:limit="addform.pageSize"
			     @pagination="getAddTableList"
			  />
			  </div>
			  <view class="view-btn">
			  	<el-button type="primary"   @click="handleAddData">添加</el-button>
			  	<el-button   @click="handleCancel">取消</el-button>
			  </view>
		</el-drawer>
		<!-- 详情 -->
		<el-drawer title="训练详情" destroy-on-close v-model="openInfo" @close="handleInfoClose" :size="drawerOverWidth" modal-class="custom-drawer-modal custom-drawer-modal1">
			<info v-model:RowId="tableRowId" v-model:Open="openInfo" v-model:videoCurrentTime="videoCurrentTime" ></info>
		</el-drawer>
	</div>
</template>
<script setup>
	import {selectLabelList} from "@/api/system/mentalTraining"
	import {getList,addData,editData,deleteData,getInfo,setUpData,setTopData,getAddTable} from "@/api/system/mentalTrainingOrg"
	import {getStorage,getToken} from '@/utils/auth';
	import info from "./info.vue"
	import nodataUrl from "@/assets/images/noDataImg.png";
	import useSettingsStore from '@/store/modules/settings'
	const drawerOverWidth=computed(()=> useSettingsStore().drawerOverspreadWidth)
	const addtableRef=ref('')
	const { proxy } = getCurrentInstance();
	const {
		sys_file_type,
		popular_science_type,
		sys_software_brand,
		popular_science_top,
		org_stage,
		sys_popular_science_status,
		sys_mental_training_type,
		org_nature}=proxy.useDict("sys_mental_training_type","org_stage","sys_file_type","popular_science_type","sys_software_brand","org_nature","popular_science_top","sys_popular_science_status")
	const tableList=ref([])
	const pickerVal = ref('')
	const addTableList=ref([])
	const tableRowId=ref("")
	const title=ref("添加训练内容")
	const open=ref(false)
	const openInfo=ref(false)
	const total=ref(0)
	const addTotal=ref(0)
	const checkedList=ref([])
	const videoCurrentTime=ref(0)
	const showSearch=ref(true)
	const totalStatus=ref(false)
	/* 获取量表标签 */
	const labelList=ref([])
	const queryParams=ref({
		pageNum: 1,
		pageSize: 10,
		title: undefined,
		uploadWay: undefined,//上传方式 0 文章、1音频、2视频
		type:undefined,// 类型 0 内容型训练、1流程性训练
		status:undefined,// 状态(状态(0，未上架,1，上架中2，已下架））
		labelId:undefined,
		softwareBrand:undefined,//终端类型
		top:undefined,//置顶(1,是 0,否）
		orgId:undefined,//单位ID
		beginTime:undefined,endTime:undefined,//{beginTime:发布开始时间，endTime：发布结束时间}
	})
	const addform=ref({
		pageNum:1,
		pageSize:10,
		labels:'',// 单位心理训练ID
		orgId:getStorage("orgId"),// 单位ID
		orgNature:getStorage("orgNature"),
		stage:getStorage("stage")?getStorage("stage"):''
	})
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
	const getRowKeys=(row)=>{
		return row.id
	}
	const handleSelectChange=(e)=>{
		
		addform.value.labels=e.toString()
		console.log(addform.value,"ererer")
		getAddTableList()
	}
	const handleSelectBlur=(e)=>{
		
	}
	//关闭详情
	const handleInfoClose=()=>{
		openInfo.value=true
	}
	const handleSelectionChange=(arr)=>{
		console.log(arr,"123")
		let checkArr=[];
		arr.forEach((item,i)=>{
			if(item.quoteNum=='1'){
				console.log(proxy,"proxy")
				proxy.$refs.addtableRef.toggleRowSelection(item,false);
				proxy.$modal.msgError("已经引用的数据不能重复引用！");
				return false;
			}else{
				checkArr.push(item)
			}
		})
		console.log(arr,"arr")
		console.log(checkArr,"arr")
		checkedList.value=checkArr;
	}
	//添加数据确定事件
	const handleAddData=()=>{
		let data={
			mentalTrainingIds:'',// 单位心理训练ID
			orgId:getStorage("orgId"),// 单位ID
		}
		console.log(checkedList.value)
		checkedList.value.forEach((item,i)=>{
			data.mentalTrainingIds+=item.id+','
		})
		addData(data).then(res=>{
			handleClose();
			getListFun()
		})
	}
	//添加弹窗的取消事件
	const handleCancel=()=>{
		checkedList.value=[];
		open.value=false;
		//proxy.$refs.addtableRef.clearSelection()//toggleRowSelection(addTableList.value,false);
	}
	//添加
	const handleAddFun=()=>{
		open.value=true;
		getAddTableList()
	}
	
	//添加训练内容弹窗关闭
	const handleClose=()=>{
		proxy.$refs.addtableRef.clearSelection()
		queryParams.value.labelId=""
		addform.value.labels=""
		open.value=false;
		checkedList.value=[];
	}
	//搜索
	const handleQuery=()=>{
		queryParams.value.pageNum = 1;
		
		getListFun();
		totalStatus.value=false;
	}
	//重置
	const resetQuery=()=>{
		queryParams.value.beginTime=undefined
		queryParams.value.endTime=undefined
		pickerVal.value=''
		proxy.resetForm("queryFormRef");
		queryParams.value.pageNum = 1;
		getListFun();
	}
	const handleLook=(e)=>{
		tableRowId.value=e.mentalTrainingId
		openInfo.value=true;
	}
	//置顶
	const handleSetTop=(e)=>{
		let status=e.status||'';
		if(status=='0'){
			proxy.$modal.msgError("请先上架再置顶！");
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
	//上架下架
	const handleStatus=(e)=>{
		let top=e.top||'';
		if(top=='1'){
			proxy.$modal.msgError("请先取消置顶再下架！");
			return
		}
		let id=e.id || ''
		let status=e.status=="0"?'1':e.status=="1"?'2':'1'
		
		let tip=e.status=='0'?'确认上架该心理训练？':'确认下架该心理训练？'
		proxy.$modal.confirm(tip).then(function () {
		  return setUpData(id,status)
		}).then(() => {
		  getListFun();
		  proxy.$modal.msgSuccess("操作成功");
		}).catch(() => {});
	}
	//删除
	const handleDelete=(e)=>{
		let status=e.status||'';
		let id=e.id || ''
		if(status=='1'){
			proxy.$modal.msgError("请先下架架再删除！");
			return
		}
		proxy.$modal.confirm("确定要删除该条训练吗？").then(function () {
		  return deleteData(id)
		}).then(() => {
		  getListFun();
		  proxy.$modal.msgSuccess("操作成功");
		}).ca
		
	}
	/* 获取量表标签 */
	const getLabelLists=()=>{
		let orgId=getStorage("orgId")
		selectLabelList(orgId).then(res=>{
			labelList.value=res.data;
		})
		
	}
	getLabelLists()
	//添加时的列表数据
	const getAddTableList=()=>{
		getAddTable(addform.value).then(res=>{
			res.rows.forEach(item=>{
				let labelNameStr=item.labelNames
				if(labelNameStr){
					item.labelNameArr=labelNameStr.split(",")
				}
			})
			addTableList.value=res.rows;
			addTotal.value=res.total;
			
		})
	}
	getAddTableList()
	//页面列表数据
	const getListFun=()=>{
		getList(queryParams.value).then(res=>{
			tableList.value=res.rows;
			res.rows.forEach(item=>{
				let labelNameStr=item.labelNames
				if(labelNameStr){
					item.labelNameArr=labelNameStr.split(",")
				}
			})
			total.value=res.total;
			if(res.rows.length){
				totalStatus.value=false;
			}else{
				totalStatus.value=true;
			}
		})
	}
	getListFun()
	
</script>

<style lang="scss">
	.view-btn{
		display: flex;justify-content: center;
		margin-top: 30px;
	}
	.noData{
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 15vh;
		.noDataview{
			display: flex;
			justify-content: center;
			.el-image{
				width: 750px;
				height: 215px;
			}
		}
		.title{
			font-size: 24px;
			font-weight: 700;
			color: #666;
			padding: 15px;
			margin-top: 5vh;
		}
		.text{
			color: #74798C;
			font-size: 12px;
			line-height: 24px;
		}
		.el-button-add{
			margin-top: 5vh;
		}
	}
</style>