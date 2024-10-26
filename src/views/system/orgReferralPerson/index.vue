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
  <el-form-item  >
    <el-input
      v-model="queryParams.username"
      placeholder="请输入姓名/账号"
      clearable
      style="width: 240px"
      @keyup.enter="handleQuery"
    />
  </el-form-item>
 <el-form-item>
  <el-select placeholder="请选择处理状态" v-model="queryParams.status">
          <el-option label="未接收" value="0" />
          <el-option label="已接收" value="1" />
        </el-select>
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
      v-hasPermi="['system:orgReferralPerson:export']"
      >数据导出</el-button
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
          prop="nickName"
          :show-overflow-tooltip="true"
          width="100"
        />
        <el-table-column label="性别" prop="sex" width="80" >
        <template #default="scope">
                <span v-if="scope.row.sex=='0'">男</span>
                <span v-if="scope.row.sex=='1'">女</span>

              </template>

        </el-table-column>
        <el-table-column label="创建时间" align="center" prop="createTime" width="200">
          <template #default="scope">
            <span>{{ parseTime(scope.row.createTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="人员账号" prop="userName" />

        <el-table-column label="人员类型" prop="userType"  />
        <el-table-column label="所属组织" prop="strName"/>

               <el-table-column label="更新时间" prop="updateTime" width="200"  />
        <el-table-column label="转介机构" prop="referralName" />
        <el-table-column label="接收状态" prop="status"  ></el-table-column>
        <el-table-column
          label="操作"
          align="center"
          width="250"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <el-button  type="primary"   text @click="handleLookUnit(scope.row)" >查看</el-button>
            <el-button  type="primary"  v-if="scope.row.status=='未接收'"   text @click="handleUpdate(scope.row)" >撤销</el-button>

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
  import { cancelReferral, getReferralUserList} from  '@/api/cooperate'
  import { ElMessage, ElMessageBox } from 'element-plus'
  const { proxy } = getCurrentInstance();
import { onMounted,reactive } from "vue";
  const roleList = ref([]);
  const loading = ref(true);
  const showSearch = ref(true);

  const total = ref(0);
  
  const data = reactive({
    list:{},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
      username:null,
      status:'',

    },
  });
  
  const { queryParams} = toRefs(data);
  onMounted(()=>{
    getList()
    loading.value = false;
})
  
  /** 查询角色列表 */
  const getList=()=> {

    getReferralUserList(queryParams.value).then(res=>{
      if(res.code==200){
  
        roleList.value=res.rows
        total.value=res.total
      }else{
        proxy.$modal.msgError(res.msg)
      }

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
      username:null,
      status:'',
    }
    handleQuery();
  }
const handleUpdate=(row,type)=>{

  ElMessageBox.confirm(
    '是否撤销转介',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(() => {
cancelReferral(row.id).then(res=>{
  if(res.data){
    ElMessage({
        type: 'success',
        message: '操作成功',
      })
  }else{
    ElMessage({
        type: 'error',
        message: res.message,
      })
  }
  getList()
})
   
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '已取消操作',
      })
    })
}



 
  const  handleLookUnit=(row)=>{
    proxy.$router.push('orgReferralPerson/personDetail?id='+row.id)
  }







  /** 导出按钮操作 */
  function handleExport() {
    proxy.download(
      "system/warningReferral/clientOrg/export",
      {
     
      },
      `转介人员信息${new Date().getTime()}.xlsx`
    );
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
  