<template>
    <div class="backView">
    <backTop :backTitle="title"></backTop>
    <div  class="app-container backfroundNone" style="padding-bottom:15vh ;">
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
     <div slot="footer"  class="btnBoxs" >
         <el-button type="primary"   @click="handleAddData">添加</el-button>
         <el-button   @click="handleCancel">取消</el-button>
     </div>
    </div>
</div>
</template>
<script setup>
import {getList,addData,editData,deleteData,getInfo,setUpData,setTopData,getAddTable} from "@/api/system/mentalTrainingOrg"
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
	import {selectLabelList} from "@/api/system/mentalTraining"
import { onMounted } from "vue"
import {getStorage,getToken} from '@/utils/auth';
const addTableList=ref([])
const checkedList=ref([])
const title=ref()
const labelList=ref([])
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
const addTotal=ref(0)
	const addform=ref({
		pageNum:1,
		pageSize:10,
		labels:'',// 单位心理训练ID
		orgId:getStorage("orgId"),// 单位ID
		orgNature:getStorage("orgNature"),
		stage:getStorage("stage")?getStorage("stage"):''
	})
onMounted(()=>{
    getLabelLists()
    getAddTableList()
	title.value=proxy.$route.query.title
	})
    const getLabelLists=()=>{
		let orgId=getStorage("orgId")
		selectLabelList(orgId).then(res=>{
			labelList.value=res.data;
		})
		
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
		proxy.$router.go(-1);
		//proxy.$refs.addtableRef.clearSelection()//toggleRowSelection(addTableList.value,false);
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
</script>
<style lang="scss" scoped>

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
    bottom: 0;
    z-index: 99;
    }
</style>