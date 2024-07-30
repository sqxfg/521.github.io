<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-06-15 09:04:41
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-06-25 16:28:07
 * @FilePath: \daotu-cloud-vue3\src\views\system\visitorAppointmentList\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template> 
    <div class="app-container">
        <div class="topLine">
            <div class="one">
                <!-- <el-input placeholder="请选择处理状态" class="phoneInput"></el-input> -->
                <el-select v-model="status" placeholder="请选择处理状态" class="phoneInput">
                    <el-option label="未处理" value="0"></el-option>
                    <el-option label="已处理" value="1"></el-option>
                </el-select>
                <el-button type="primary" @click="searchByStatus" icon="Search">搜索</el-button>
                <el-button  plain @click="resetSearch" icon="Refresh">重置</el-button>
            </div>
        </div>
        <el-table :data="unitsList" v-loading="loading">
            <el-table-column type="index" label="序号" width="80" align="center"></el-table-column>
            <el-table-column prop="unitName" label="单位名称" align="center"></el-table-column>
            <el-table-column prop="contactPerson" label="联系人姓名" align="center"></el-table-column>
            <el-table-column prop="contactPhone" label="联系方式" align="center"></el-table-column>
            <el-table-column prop="status" label="处理状态" align="center">
                <template #default="scope">
                    {{ scope.row.status == 0 ? '未处理' : '已处理' }}
                </template>
            </el-table-column>
            <el-table-column prop="demand" label="您的诉求" align="center" show-overflow-tooltip></el-table-column>
            <el-table-column prop="createTime" label="创建时间" align="center"></el-table-column>
            <el-table-column label="操作" align="center">
                <template #default="scope">
                    <span class="editspan" v-if="scope.row.status == 0" @click="handleAppoint(scope.row)">处理</span>
                    <span class="edspan" v-else >已处理</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination :total="total" v-model:page="queryData.pageNum"
				v-model:limit="queryData.pageSize" @pagination="getModel" />
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { unitList,handleUnits } from '@/api/system/consultUnit.js'
const {proxy} =getCurrentInstance()
// 分页总数
const total = ref(0)
// loading
const loading = ref(false)
// 数据源
const unitsList = ref([])
const queryData = ref({
    pageNum:0,
    pageSize:10
})
// 状态
const status = ref('')
onMounted(() => {
    getUnitList()
})

// 获取咨询单位列表
const getUnitList = () => {
    loading.value = true
    unitList(status.value).then(res => {
        unitsList.value = res.rows
        total.value = res.total
    })
    setTimeout(() => {
        loading.value = false
    },800)
}

// 按照状态查询
const searchByStatus = () => {
    getUnitList()
}
// 重置查询
const resetSearch = () => {
    status.value = ''
    queryData.pageNum = 0
    queryData.pageSize = 10
    getUnitList()
}
// 处理
const handleAppoint = (e) => {
    proxy.$modal.confirm('确定处理该咨询单位吗').then(() => {
        let s = e.status == 0 ? 1 : 0
        handleUnits({
            unitId:e.unitId,
            status:s
        }).then(res => {
            if(res.code == 200){
                proxy.$modal.msgSuccess('处理成功!')
            }else{
                proxy.$modal.msgError('处理失败!')
            }
        })
        resetSearch()
    }).catch(()=>{})
}
</script>

<style lang="scss" scoped>
.topLine{
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
}
.one{
    display: flex;
}
.phoneInput{
    margin-right: 8px;
}
.editspan{
    color:#00bfbf ;
    cursor: pointer
}
.edspan{
    cursor: pointer
}
</style>