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
        <el-form-item label="账号/姓名" prop="username">
          <el-input
            v-model="queryParams.username"
            placeholder="请输入账号/姓名"
            clearable
            style="width: 240px"
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item >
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
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button
            type="primary"
            plain

            @click="handleAdd(1)"
            v-hasPermi="['referInstitution:refer:BatchConsultants']"
            >批量指派咨询师</el-button
          >
        </el-col>

        <el-col :span="1.5">
          <el-button
            type="primary"
            plain

            @click="handleAdd(2)"
            v-hasPermi="['referInstitution:refer:reception']"
            >一键接收</el-button
          >
        </el-col>
        <el-col :span="1.5">
          <el-button
            type="primary"
            plain

            @click="handleExport"
            v-hasPermi="['referInstitution:refer:export']"
            >数据导出</el-button
          >
        </el-col>

      </el-row>
  </div>
  </div>
      <!-- 表格数据 -->
      <el-table
        v-loading="loading"
        :data="dataList"
        ref="myTable"
        @selection-change="handleSelectionChange"
      >
      <template #empty>
      <div  class="empty-box">
        <img  class="noDataImage" src="@/assets/images/noData.png" alt="">
                <p class='noData'>暂无数据~</p>
      </div>   
    </template>
             <el-table-column type="selection" width="55" align="center" />
        <el-table-column type="index" width="100" align="center" label="序号" />
        <el-table-column
          label="单位名称"
          prop="orgName"
          :show-overflow-tooltip="true"

        />
        <el-table-column
          label="姓名"
          prop="nickName"

        />
        <el-table-column
          label="性别"
          prop="sex"

        >
      <template #default="scope">
            <span>{{ scope.row.sex==0?'男':'女' }}</span>
          </template>
      </el-table-column>
      <el-table-column
          label="人员账号"
          prop="userName"

        />
        <el-table-column
          label="更新时间"
          prop="updateTime"
          width="180"

        />
        <el-table-column
          label="咨询师名称"
          prop="counselorName"

        />  
        <el-table-column
          label="处理状态"
          prop="status"

        >
      <template #default="scope">
            <span>{{ scope.row.status==0?'未接收':'已接收' }}</span>
          </template>
      </el-table-column>
        
        <el-table-column
          label="操作"
          align="left"
          width="250"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <span
            class="zdyBtn"
            @click="handlelook(scope.row)"
            >查看详情</span
          >
          <span
          v-if="scope.row.status==0"
          class="zdyBtn"
            v-hasPermi="['referInstitution:refer:BatchConsultants']"
            text
            @click="handleAddone(scope.row)"
            >指派咨询师</span
          >
 
          <span
          class="zdyBtn"
            v-if="scope.row.status==1"
            text
            v-hasPermi="['referInstitution:refer:UpdateConsultants']"
            @click="handleUpdate(scope.row)"
            >更换咨询师</span
          >
          <span
          class="zdyBtn"
            v-hasPermi="['referInstitution:refer:reception']"
            text
            v-if="scope.row.status==0" 
            @click="handleReceive(scope.row)"
            >接收</span
          >
          </template>
        </el-table-column>
      </el-table>
  
      <pagination
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
  
      <el-dialog v-model="open" :title="title" width="700">
        <div class="tipOne" v-if="data.personNum">你当前已选择{{data.personNum}}条数据，是否对该数据进行处理？  </div>
        <div class="tipOne" v-else>你是否要接收{{ data.person.nickName }} </div>
        <div class="tips">接收后该数据将会同步到转介人员列表，请在转介人员列表进行数据的预警干预处理。</div>
        <div class="selects"  v-if="handMovement==1">
            <span  class="titles">请选择咨询师：</span>
        <el-select
      v-model="data.consultantId"
      placeholder="请选择咨询师"
      size="large"
      style="width: 240px"
    >
      <el-option
        v-for="item in data.ConsultantList"
        :key="item.userId"
        :label="item.nickName"
        :value="item.userId"
      />
    </el-select>
        </div>
   
        <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancel">取消</el-button>
        <el-button type="primary" @click="submit"  v-if="handMovement==1">
            确定
        </el-button>
        <el-button type="primary" @click="handleAll"  v-if="handMovement==2">
            确定
        </el-button>
        <el-button type="primary" @click="handleJs"  v-if="handMovement==3">
            确定
        </el-button>
      </div>
    </template>
  </el-dialog>
  <consultantForm

  :rightDrawer="rightDrawer"
:list=data.list
@setOpen="(msg) =>rightDrawer= msg"
:getList="getList"
  ></consultantForm>
    </div>
  </template>
  
  <script setup >
import consultantForm from './components/consultantForm.vue'
  import{getOrgReferralUserVoList,updateStatus,updateConsultantId,updateStatusById,getOrgReferralUserVosConsultantList} from '@/api/cooperate/index'
  import { listConsultant} from "@/api/system/consultant";
  import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
import { onMounted } from "vue";
  const { proxy } = getCurrentInstance();
  const dataList = ref([]);
  const open = ref(false);
  const rightDrawer = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");
  const dateRange = ref([]);
  const handMovement = ref('1');
  
  /** 数据范围选项*/
  const dataScopeOptions = ref([
    { value: "1", label: "全部数据权限" },
    { value: "2", label: "自定数据权限" },
    { value: "3", label: "本部门数据权限" },
    { value: "4", label: "本部门及以下数据权限" },
    { value: "5", label: "仅本人数据权限" },
  ]);
  
  const data = reactive({
    list:{},
    selection:{},
    person:{},
    personNum:0,
    consultantId:'',
    ConsultantList:[],
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
      username: undefined,
      status: undefined,
    },

  });
  
  const { queryParams, } = toRefs(data);
const setCouList=()=>{
  let  orgId = localStorage.getItem("orgId");
      listConsultant({
        pageNum: 1,
pageSize: 999,
orgId:orgId
      }).then((res) => {
        data.ConsultantList = res.rows;
      });
}
  /** 查询角色列表 */
  function getList() {
    loading.value = true;
    console.log()
    let url=getOrgReferralUserVosConsultantList
  if(userStore.organInfo.roles[0].roleName=='心理机构管理员'){
url=getOrgReferralUserVoList

  }
    url(queryParams.value).then(res=>{
      if(res.code==200){
        total.value=res.total
        dataList.value=res.rows
        loading.value = false;
      }else{
        loading.value = false;
                proxy.$modal.msgError("获取数据失败");
      }
    }).catch(err=>{
      loading.value = false;
    })
  }
  const handleReceive=(row)=>{
    data.personNum=0
    handMovement.value=3
    open.value = true;
    title.value = "接收";
    data.person=row
  }
  const submit=()=>{
    if(data.consultantId){
      updateConsultantId({ids:ids.value,counselorId: data.consultantId
      }).then(res=>{
        if(res.data){
          proxy.$modal.msgSuccess("操作成功");
          getList();
         cancel()
        }else{
          proxy.$modal.msgError("操作失败");
        }
      })
    }else{
      proxy.$modal.msgError("请选择咨询师");
      return
    }
  }
  const handleAll=()=>{
     updateStatus().then(res=>{
      if(res.data){
        proxy.$modal.msgSuccess("操作成功");
        getList();
        cancel()
      }else{
        proxy.$modal.msgError(res.message)
      }
    })
  }
  /** 搜索按钮操作 */
  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }
  const handleAddone=(row)=>{
    ids.value=[row.id]
    data.personNum=1
    console.log(ids)
    handMovement.value=1
    title.value = "指派咨询师";
    rightDrawer.value = true;
    data.list={
  ids:ids.value,
  consultantList:data.ConsultantList,
      personNum:data.personNum,
      title: "指派咨询师"
    }


  }
  const handleUpdate=(row)=>{
    ids.value=[row.id]
    data.personNum=1
    console.log(ids)
    handMovement.value=1
  rightDrawer.value = true;
    title.value = "更换咨询师";
    data.list={
  ids:ids.value,
  consultantList:data.ConsultantList,
      personNum:data.personNum,
      title:  title.value,
      // consultantId:row.consultantId
    }
  }
  const handleJs=()=>{
    updateStatusById(data.person.id).then(res=>{
      if(res.data){
        proxy.$modal.msgSuccess("操作成功");
        cancel()
        getList();
      }else{
        proxy.$modal.msgError("操作失败");
      }
    }).catch(err=>{
      
    })
  }
  /** 重置按钮操作 */
  function resetQuery() {
      queryParams.value = {
      pageNum: 1,
      pageSize: 10,
      username:'',
      status:'',
    };

    handleQuery();
  }
  /** 导出按钮操作 */
  function handleExport() {
    proxy.download(
      "system/warningReferral/export",
      {
     
      },
      `转介人员信息${new Date().getTime()}.xlsx`
    );
  }
  /** 多选框选中数据 */
  function handleSelectionChange(selection) {
    console.log(selection)
    ids.value = selection.map((item) => item.id);
    single.value = selection.length != 1;
    multiple.value = !selection.length;
  }

 const handlelook=(row)=>{
  proxy.$router.push('/referInstitution/refPersonDetails?id='+row.id)
 }

  /** 批量指派咨询师 */
  function handleAdd(status) {
handMovement.value=status

if(status==1){
  if(ids.value.length){

data.personNum=ids.value.length
rightDrawer.value = true;
title.value = "批量指派咨询师";
data.list={
  ids:ids.value,
  consultantList:data.ConsultantList,
      personNum:data.personNum,
      title: "批量指派咨询师"
    }
}else{
    proxy.$modal.msgError("请先选择用户");  
}
}else if(status==2){
  open.value = true;
      data.personNum=total
title.value = "一键接收"; 
}


  }
  const cancel=()=>{
    open.value = false;
    data.consultantId=''
    data.selection={} 
    proxy.$refs.myTable.clearSelection()
  ids.value=[]
  }

onMounted(() => {
  setCouList()
  getList();
  });


  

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
  