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
        <el-form-item label="单位名称" prop="mindOrgName">
          <el-input
            v-model="queryParams.mindOrgName"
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
            v-hasPermi="['cooperativeUnits:refer:BatchConsultants']"
            >寻找合作单位</el-button
          >
        </el-col>


      </el-row>
  
      </div>
 </div>
      <!-- 表格数据 -->
      <el-table
        v-loading="loading"
        :data="datalist"
      >

        <el-table-column type="index" width="100" align="center" label="序号" />
        <!-- <el-table-column label="角色编号" prop="roleId" width="120" /> -->
        <el-table-column
          label="合作单位"
          prop="mindOrgName"
          :show-overflow-tooltip="true"
     
        />  
         <el-table-column label="创建时间" prop="createTime" :show-overflow-tooltip="true"  />
         <el-table-column label="合作期限" prop="termCooperation" :show-overflow-tooltip="true"  /> 
         <el-table-column label="联系人" prop="mindPerson" :show-overflow-tooltip="true">
          <template #default="scope">
          <span v-if="scope.row.mindPerson=='--'">***</span>
          <span v-else>{{ scope.row.mindPerson }}</span>
          </template>
        </el-table-column>
         <el-table-column label="联系方式" prop="mindPhone" :show-overflow-tooltip="true">
          <template #default="scope">
          <span v-if="scope.row.mindPhone=='--'">*****</span>
          <span v-else>{{ scope.row.mindPhone }}</span>
          </template>
        </el-table-column>
         <el-table-column label="合作状态" prop="status"  >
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
          align="center"
          width="300"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <el-button  type="primary"   text @click="handleLookUnit(scope.row)" >查看</el-button>
            <el-button  type="primary"  v-if="scope.row.status=='0'"   text @click="handleRevoke(scope.row,'撤销')" >撤销</el-button>
            <el-button  type="primary"  v-if="scope.row.status=='5'"   text @click="handleRevoke(scope.row,'删除')" >删除</el-button>
            <el-button  type="primary"  v-if="scope.row.status=='5'"   text @click="handleUpdate(scope.row)" >重新申请</el-button>

          </template>
        </el-table-column>
      </el-table>
  
      <pagination
        v-show="total > 0"
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.mindOrgName"
        @pagination="getList"
      />
  
      <el-dialog v-model="open" :title="title" width="800">
        <div class="tipOne">你当前已选择{{ids.length}}条数据，是否对该数据进行处理？  </div>
        <div class="tips">接收后该数据将会同步到转介人员列表，请在转介人员列表进行数据的预警干预处理。</div>
        <div class="selects"  v-if="handMovement">
            <span  class="titles">请选择咨询师：</span>
        <el-select
      v-model="value"
      placeholder="Select"
      size="large"
      style="width: 240px"
    >
      <el-option
        v-for="item in options"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
        </div>
   
        <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancel">取消</el-button>
        <el-button type="primary" @click="submit"  v-if="handMovement">
            确定
        </el-button>
        <el-button type="primary" @click="submit"  v-else>
            确定
        </el-button>
      </div>
    </template>
  </el-dialog>
    </div>
  </template>
  
  <script setup name="Role">
    import { getBindingUnitList,updateBindingUnit,delBindingUnit } from  '@/api/cooperate'
  import {
    addRole,
    changeRoleStatus,
    dataScope,
    delRole,
    getRole,
    listRole,
    updateRole,
    deptTreeSelect,
  } from "@/api/system/role";
  import {
    roleMenuTreeselect,
    treeselect as menuTreeselect,
  } from "@/api/system/menu";
  import { getData } from "@/api/dictionaryTable";
  
  const router = useRouter();
  const { proxy } = getCurrentInstance();
  const { sys_normal_disable } = proxy.useDict("sys_normal_disable");
  
  const datalist = ref([]);
  const roleTypeList = ref([]);
  const open = ref(false);
  const loading = ref(true);
  const showSearch = ref(true);
  const ids = ref([]);
  const single = ref(true);
  const multiple = ref(true);
  const total = ref(0);
  const title = ref("");
  const dateRange = ref([]);
  const menuOptions = ref([]);
  const menuExpand = ref(false);
  const menuNodeAll = ref(false);
  const deptExpand = ref(true);
  const deptNodeAll = ref(false);
  const deptOptions = ref([]);
  const openDataScope = ref(false);
  const menuRef = ref(null);
  const deptRef = ref(null);
  const handMovement = ref(false);
  
  /** 数据范围选项*/
  const dataScopeOptions = ref([
    { value: "1", label: "全部数据权限" },
    { value: "2", label: "自定数据权限" },
    { value: "3", label: "本部门数据权限" },
    { value: "4", label: "本部门及以下数据权限" },
    { value: "5", label: "仅本人数据权限" },
  ]);
  
  const data = reactive({
    form: {},
    queryParams: {
      pageNum: 1,
      pageSize: 10,
      mindOrgName: undefined,
      roleKey: undefined,
      status: undefined,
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
  
  /** 查询角色列表 */
  function getList() {
    loading.value = true;
    
    //岗位列表
    getBindingUnitList(queryParams.value).then((res) => {
      datalist.value = res.rows;
        total.value = res.total;
        loading.value = false;
    });
  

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
  function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
  }
  /** 重置按钮操作 */
  function resetQuery() {
    dateRange.value = [];
    queryParams.value.pageNum = 1;
    queryParams.value.pageSize = 10;
    queryParams.value.mindOrgName = '';
    
    proxy.resetForm("queryRef");
    handleQuery();
  }
  /** 删除按钮操作 */
  function handleDelete(row) {
    console.log(row);
    const roleIds = row.roleId || ids.value;
    const roleName = row.roleName || "";
    proxy.$modal
      .confirm('是否确认删除"' + roleName + '"的数据项?')
      .then(function () {
        return delRole(roleIds);
      })
      .then(() => {
        getList();
        proxy.$modal.msgSuccess("删除成功");
      })
      .catch(() => {});
  }
  /** 导出按钮操作 */
  function handleExport() {
    proxy.download(
      "system/role/export",
      {
        ...queryParams.value,
      },
      `role_${new Date().getTime()}.xlsx`
    );
  }
  /** 多选框选中数据 */
  function handleSelectionChange(selection) {
    ids.value = selection.map((item) => item.roleId);
    single.value = selection.length != 1;
    multiple.value = !selection.length;
  }
  /** 角色状态修改 */
  function handleStatusChange(row) {
    let text = row.status === "0" ? "启用" : "停用";
    proxy.$modal
      .confirm('确认要"' + text + '""' + row.roleName + '"角色吗?')
      .then(function () {
        return changeRoleStatus(row.roleId, row.status);
      })
      .then(() => {
        proxy.$modal.msgSuccess(text + "成功");
      })
      .catch(function () {
        row.status = row.status === "0" ? "1" : "0";
      });
  }


const handleRevoke=(row,type)=>{
  let title=type=="撤销"?'确定要撤销对'+row.mindOrgName+'的合作吗？':'此操作将永久删除，是否继续'

  proxy.$modal
      .confirm(title)
      .then(function () {
        delBindingUnit(row.id).then(res=>{
          if(res.data){
            proxy.$modal.msgSuccess('操作成功')
            getList()
          }
        })
      })
      .catch(function () {
       return
      });
}
  function handleAdd() {
proxy.$router.push('/orginfo/toCooperate')
  }
  const  handleLookUnit=(row)=>{
    proxy.$router.push('/orginfo/orginfo?orgId='+row.id+'&type=1')
  }
  const cancel=()=>{
    open.value = false;

  }
  /** 修改角色 */
  function handleUpdate(row) {
    let title='确定要重新申请对'+row.mindOrgName+'的合作吗？'
let formList={
  id:row.id,
  status:'5',
}
    proxy.$modal
      .confirm(title)
      .then(function () {
        updateBindingUnit(formList).then(res=>{
          if(res.data){
            proxy.$modal.msgSuccess('操作成功')
            getList()
          }
        })
      })
      .catch(function () {
       return
      });
  }
 


  getList();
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
  </style>
  