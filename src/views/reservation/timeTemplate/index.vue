<!-- 预约模版列表 -->
<template>
    <div class="app-container">
        <!-- 顶部搜索和按钮 -->
        <div class="topSearch">
            <el-form ref="queryRef" :inline="true" label-width="68px">
               <el-form-item label="模版名称" prop="configName">
                  <el-input
                     placeholder="请输入模版名称"
                     clearable
                     v-model="modelName"
                     style="width: 240px"
                  />
               </el-form-item>
               <el-form-item>
                  <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
                  <el-button icon="Refresh" @click="resetQuery">重置</el-button>
               </el-form-item>
               <el-form-item class="rigBtn">
                  <el-button type="primary" @click="addTemplate">添加模版</el-button>
               </el-form-item>
            </el-form>
        </div>
        <!-- table -->
        <el-table v-loading="loading" :data="tableData">
            <el-table-column type="selection" align="center"/>
            <el-table-column label="序号" type="index" align="center" width="80"></el-table-column>
            <el-table-column label="模版名称" prop="modelName" align="center"></el-table-column>
            <el-table-column label="状态" prop="modelStatus" align="center">
                <template #default="scope">
                    {{ scope.row.modelStatus == 1 ? '启用' : '禁用' }}
                </template>
            </el-table-column>
            <el-table-column label="应用场景" prop="modelScenario" align="center">
                <template #default="scope">
                    {{ scope.row.modelScenario == 0 ? '心理咨询师' : '咨询室' }}
                </template>
            </el-table-column>
            <el-table-column label="创建时间" prop="createTime" align="center"></el-table-column>
            <el-table-column label="操作" align="center">
                <template #default="scope">
                    <span class="edit" @click="editTemplate(scope.row.id)">编辑</span>
                    <span class="use" @click="useTemplate(scope.row.modelStatus,scope.row.id)">
                        {{ scope.row.modelStatus == 1 ? '禁用' : '启用' }}
                    </span>
                </template>
            </el-table-column>
        </el-table>
        <pagination :total="total" v-model:page="queryData.pageNum"
				v-model:limit="queryData.pageSize" @pagination="getModel(queryData)" />
    </div>

</template>

<script setup>
import { onMounted,ref } from 'vue';
import { useRouter } from 'vue-router';
import { getModelList,editStatus } from '@/api/reservation/time.js'
const {proxy} =getCurrentInstance()
const router = useRouter()
const addTemplate = () => {
    router.push('addTemplate')
}

// 初始数据源
const queryData = ref({
    pageNum:'1',
    pageSize:'10',
    modelName:''
})

// 数据总数
const total = ref('')
// 模版名称
const modelName = ref('')
// table loading
const loading = ref(false)
// table 数据
const tableData = ref([])
// 启用禁用
const text = ref('启用')
// 被修改状态的id
const editData = ref({
    id:'',
    modelStatus:''
})
// 初始化调用接口
onMounted(() => {
    getModel(queryData.value)
})

// 搜索
const handleQuery  = () => {
    queryData.value.modelName = modelName.value
    getModel(queryData.value)
}

// 重置
const resetQuery = () =>{
    modelName.value = ''
    queryData.value = {
        pageNum:'1',
        pageSize:'10',
        modelName:''
    }
    getModel(queryData.value)
}

// 修改模版启用和禁用状态
const useTemplate = (state,id) => {
    // state：1 当前状态为启用 进行禁用
    // state：0 当前状态为禁用 进行启用
    editData.value.id = id
    if(state == 1){
        // 要禁用
        text.value = '禁用'
        editData.value.modelStatus = 0
    }else if(state == 0){
        // 要启用
        text.value = '启用'
        editData.value.modelStatus = 1
    }
    proxy.$modal.confirm(`是否确认${text.value}该时间模版?`).then(() => {
        editStatus(editData.value).then(res => {
            if(res.code == '200'){
                proxy.$modal.msgSuccess(text.value+'成功！')
            }else{
                proxy.$modal.msgError(text.value+'失败！')
            }
        })
        getModel(queryData.value)
        })
    
}


// 获取list列表
const getModel = (data) => {
    loading.value = true
     getModelList(data).then(res => {
        tableData.value = res.rows
        total.value = res.total
     })

     setTimeout(() => {
        loading.value = false
     },800)
     
}

// 编辑模版 
const editTemplate = (id) => {
    router.push({
        path:'addTemplate',
        query:{id:id}
    })
}
</script>

<style scoped lang="scss">
.rigBtn{
    position: absolute;
    right: 0;
}
.edit{
    margin-right: 1vw;
}
.edit,.use{
    color: #3794FE;
    cursor: pointer;
}
</style>