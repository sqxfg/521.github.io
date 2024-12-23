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
        <el-form-item label="单位名称" prop="clientOrgName">
          <el-input
            v-model="queryParams.clientOrgName"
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
        <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button
            type="primary"
            plain

            @click="handleAdd"
            v-hasPermi="['referInstitution:refer:BatchConsultants']"
            >绑定合作单位</el-button
          >
        </el-col>


      </el-row>
      </div>      </div>

  <referral     
  :parentMethod="handleChildEvent"
  :getList="getList"
    :rightDrawer="open"
      :type="AgainReferralType"
      ref="addUser"></referral>
      <!-- 表格数据 -->
      <el-table
        v-loading="loading"
        :data="roleList"
      >
      <template #empty>
      <div  class="empty-box">
        <img  class="noDataImage" src="@/assets/images/noData.png" alt="">
                <p class='noData'>暂无数据~</p>
      </div>   
    </template>
        <el-table-column type="index" width="100" align="center" label="序号" />
        <el-table-column
          label="合作单位"
          prop="clientOrgName"
          :show-overflow-tooltip="true"
          width="250"
        />
        <el-table-column label="单位账号" prop="clientLoginName" width="100" />
        <el-table-column label="创建时间" align="center" prop="createTime">
          <template #default="scope">
            <span>{{ parseTime(scope.row.createTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="合作期限" prop="termCooperation" />

        <el-table-column label="联系人" prop="contactPerson" width="100" />
        <el-table-column label="联系电话" prop="contactPhone" width="150" />
        <el-table-column label="合作状态" prop="status"  width="100">
               <template #default="scope">
                <span v-if="scope.row.status=='0'">待审核</span>
              
                <span v-if="scope.row.status=='1'">未开始</span>
                <span v-if="scope.row.status=='2'">服务中</span>


                <span v-if="scope.row.status=='3'">已到期</span>
                <span v-if="scope.row.status=='4'">已终止</span>
                <span v-if="scope.row.status=='5'">已驳回</span>
              </template>
               </el-table-column>
        <el-table-column
          label="操作"
          width="180"
          align="left"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <span            class="zdyBtn"   text @click="handleLookUnit(scope.row)" >查看</span>
            <span            class="zdyBtn" v-if="scope.row.status=='0'"   text @click="handleUpdate(scope.row,'0')" >审核</span>
            <span            class="zdyBtn"  v-if="scope.row.status=='2'||scope.row.status=='1'"   text @click="handleUpdate(scope.row,'1')" >终止</span>
            <span            class="zdyBtn"  v-if="scope.row.status=='1'||scope.row.status=='2'||scope.row.status=='3'"  text @click="handleUpdate(scope.row,'2')" >续约</span>

            <span            class="zdyBtn"   v-if="scope.row.status=='4'" text @click="handleUpdate(scope.row,'3')" >恢复</span>

          </template>
        </el-table-column>
      </el-table>
  
      <pagination

        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
        
      />
      <el-dialog v-model="data.openSh" :title="data.title" width="800">
        <div  v-if="data.list.status=='0'">诉求：{{ data.list.appeal }}</div>
        <div v-if="data.shType=='0'||data.shType=='2'">
          <span>合作期限：</span>
          <el-date-picker
          placeholder="请选择合同期限"
		@change="checkEndDate"
        v-model="data.list.time"
        :disabled-date="disabledDate"
        type="date"
		value-format="YYYY-MM-DD"
        size="default"
      />
        </div>
        <div class="text" v-if="data.shType=='0'">如若选择达成合作，合作期限为必填项</div>
        <div v-if="data.shType=='1'">   您确定要终止与{{data.list.clientOrgName}}的心理合作？</div>

        <div class="text" v-if="data.shType=='2'">续约期限不可小于上次合作的到期时间</div>
        <div v-if="data.shType=='3'">   您确定要恢复与{{data.list.clientOrgName}}的心理合作？</div>
        <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancel">取消</el-button>
        <el-button type="primary" @click="submit('4')"  v-if="data.list.status=='0'">
            驳回
        </el-button>
        <el-button type="primary" @click="submit('')"  >
            确定
        </el-button>
      </div>
    </template>
  </el-dialog>

    </div>
  </template>
  
  <script setup>
  import { getBindingUnitList,updateBindingUnit } from  '@/api/cooperate'

  const { proxy } = getCurrentInstance();
  import referral from "./components/referral.vue";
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
      clientOrgName:null,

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

    getList()
})
  
  /** 查询角色列表 */
  const getList=()=> {
 
    getBindingUnitList(queryParams.value).then(res=>{
      loading.value = true;
      if(res.code==200){
  
        roleList.value=res.rows
        total.value=res.total
      }else{
        proxy.$modal.msgError(res.msg)
      }
      loading.value = false;
    })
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
      clientOrgName:null,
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
  
 if(data.shType!='1'&&data.shType!='3'){
  if(data.list.time){
    formList.endTime=data.list.time
  }else{
    if(type!=4){
      proxy.$modal.msgError("请选择合作期限")
      return
    }
    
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



  const handleAdd=()=>{
    open.value = true;
  }
  const  handleLookUnit=(row)=>{
   proxy.$router.push("/referInstitution/lookUnit?id="+row.id+'&status='+row.status );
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
.topTit{
    display: flex;
    justify-content: space-between;
    padding-right: 2vw;
  }
  :deep(.el-overlay-dialog){
    top: 25%;
  }
  .zdyBtn{
    margin-right: 20px;
    color: #409EFF;
    cursor: pointer;
  }
  </style>
  