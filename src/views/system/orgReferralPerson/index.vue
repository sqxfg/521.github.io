<template>
    <div class="app-container">
        <div class="topTit">
            <div>


<el-form
  :model="queryParams"
  ref="queryRef"
  v-show="showSearch"
  :inline="true"
  label-width="80px"
>
  <el-form-item label="单位名称" prop="orgName">
    <el-input
      v-model="queryParams.orgName"
      placeholder="请输入单位名称"
      clearable
      style="width: 240px"
      @keyup.enter="handleQuery"
    />
  </el-form-item>
  <el-form-item>
    <el-button type="primary" icon="Search" @click="handleQuery"
      >搜索</el-button
    >
    <el-button icon="Refresh" @click="resetQuery">重置</el-button>
  </el-form-item>
</el-form>
</div>
<div>
  <el-button
      type="primary"
      plain

      @click="handleExport"
   
      >数据导出</el-button
    >
    <el-button
      type="primary"
      plain

      @click="handleLookUnit"
   
      >查看详情</el-button
    >
</div>


        </div>



      <!-- 表格数据 -->
      <el-table
        v-loading="loading"
        :data="roleList"
      >
        <el-table-column type="index" width="100" align="center" label="序号" />
        <el-table-column
          label="姓名"
          prop="name"
          :show-overflow-tooltip="true"
          width="250"
        />
        <el-table-column label="性别" prop="sex" width="100" >
        <template #default="scope">
                <span v-if="scope.row.sex=='0'">男</span>
                <span v-if="scope.row.sex=='1'">女</span>

              </template>

        </el-table-column>
        <el-table-column label="创建时间" align="center" prop="createTime">
          <template #default="scope">
            <span>{{ parseTime(scope.row.createTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="人员账号" prop="termCooperation" />

        <el-table-column label="人员类型" prop="contactPerson"  />
        <el-table-column label="所属组织" prop="contactPhone"/>
        <el-table-column label="预警状态" prop="status" >
               <template #default="scope">
                <span v-if="scope.row.status=='0'">待审核</span>
              
                <span v-if="scope.row.status=='1'">未开始</span>
                <span v-if="scope.row.status=='2'">服务中</span>


                <span v-if="scope.row.status=='3'">已到期</span>
                <span v-if="scope.row.status=='4'">已终止</span>
                <span v-if="scope.row.status=='5'">已驳回</span>
              </template>
               </el-table-column>
               <el-table-column label="更新时间" prop="contactPerson"  />
        <el-table-column label="转介机构" prop="contactPhone" />
        <el-table-column
          label="操作"
          align="center"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <el-button  type="primary"   text @click="handleLookUnit(scope.row)" >查看</el-button>
            <el-button  type="primary"    text @click="handleUpdate(scope.row)" >撤销</el-button>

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


    </div>
  </template>
  
  <script setup>
  import { getBindingUnitList,updateBindingUnit } from  '@/api/cooperate'

  const { proxy } = getCurrentInstance();
import { onMounted,reactive } from "vue";
  const roleList = ref([]);
  const roleTypeList = ref([]);
  const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
  const total = ref(0);
  const title = ref("");
  const handMovement = ref(false);
  
  const data = reactive({
    list:{},
    shType:0,   //确定是审核 续约 终止 等类型
    form: {},
    openSh:false,
    title:'标题',
    time:[],
    queryParams: {
      pageNum: 1,
      pageSize: 10,
      orgName:null,

    },
    rules: {
      roleName: [
        { required: true, message: "角色名称不能为空", trigger: "blur" },
      ],
      roleType: [
        { required: true, message: "角色类型不能为空", trigger: "blur" },
      ],
      roleSort: [
        { required: true, message: "角色顺序不能为空", trigger: "blur" },
      ],
    },
  });
  
  const { queryParams, form, rules } = toRefs(data);
  onMounted(()=>{

    loading.value = false;
})
  
  /** 查询角色列表 */
  const getList=()=> {

    getBindingUnitList(queryParams.value).then(res=>{
      if(res.code==200){
  
        roleList.value=res.rows
        total.value=res.total
      }else{
        proxy.$modal.msgError(res.msg)
      }

    })
  }
  const handleAll=()=>{
    handMovement.value=false
    if(ids.value.length){

        open.value = true;
    title.value = "批量指派咨询师";
    }else{
        proxy.$modal.msgError("请先选择用户");  
    }
  }
  /** 搜索按钮操作 */
  const  handleQuery=()=>{
    queryParams.value.pageNum = 1;
    getList();
  }
  /** 重置按钮操作 */
  const resetQuery=()=>{
    queryParams.value={
      pageNum: 1,
      pageSize: 10,
      orgName:null,
    }
    handleQuery();
  }
const handleUpdate=(row,type)=>{
data.shType=type
data.list=row
if(type=='0'){
  data.title='审核'
}else if(type=='1'){
  data.title='终止合作'
}else if(type=='2'){
  data.title='续约'
}else if(type=='3'){
  data.title='恢复合作'


}
data.openSh=true
}


const submit=(type)=>{
  let formList={
    id:data.list.id,
    status:type?type:data.shType,

  }
 if(data.shType!='1'){
  if(data.list.time){
    formList.endTime=data.list.time
  }else{
    proxy.$modal.msgError("请选择合作期限");
  }

  }
  updateBindingUnit(formList).then(res=>{
if(res.data){
  proxy.$modal.msgSuccess('操作成功')
  getList()

  data.openSh=false
}
})


}
  const handleChildEvent=(type)=>{
open.value = type
}


  /** 批量指派咨询师 */
  const handleAdd=()=>{
    open.value = true;
  }
  const  handleLookUnit=(row)=>{
    proxy.$router.push('/referInstitution/refPersonDetails')
  }
  const cancel=()=>{
    data.openSh = false;

  }
  const checkEndDate=()=>{
	const today = getToday();
	if(form.time[1]&&form.time[1]>today){
return 
	}else{
		ElMessage.error('合同结束期限不能早于当前日期')
		form.time=[]
	}
}
const disabledDate = (time) => {
  if(data.list.termCooperation){
    let endTime=data.list.termCooperation.split(" ")
  const endTimeDate=new Date(endTime[endTime.length-1]).getTime()
if(endTimeDate>Date.now()){
  return time.getTime() < endTimeDate
}else{
  return time.getTime() < Date.now()
}
  }else{
    return time.getTime() < Date.now()
  }






}
const getToday=()=>{
      const today = new Date();
      let year = today.getFullYear();
      let month = today.getMonth() + 1;
      let day = today.getDate();
      month = month < 10 ? '0' + month : month;
      day = day < 10 ? '0' + day : day;
      return `${year}-${month}-${day}`;
    }
  
  </script>

  <style scoped>
  .topTit{
    display: flex;
    justify-content: space-between;
    padding-right: 2vw;
  }
  .tipOne{
    font-size: 16px;
  }
  .tips{
    color: #AAAAAA;
    font-size: 12px;
    margin: 10px 0;
  }
  .selects{
    position: relative;
  }
   .titles::before {
    position: absolute;
    left: -5px;
    color: #ee0a24;
    font-size: 21px;
    content: '*';
    top: 4px;
}
.text{
  color: #B2AABD;
  font-size: 14px;
  margin-top: 5px;
}
  </style>
  