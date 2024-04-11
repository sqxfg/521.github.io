<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
            <el-form-item label="游客账号" prop="touristName">
                <el-input
                        v-model="queryParams.touristName"
                        placeholder="请输入游客账号"
                        clearable
                        style="width: 240px"
                        @keyup.enter="handleQuery"
                />
            </el-form-item>
            <el-form-item label="账号状态" prop="status">
                <el-select placeholder="请选择账户状态" clearable v-model="queryParams.status">
                    <el-option label="启用" value="0" />
                    <el-option label="禁用" value="1" />
                </el-select>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>

        <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
                <el-button
                    type="warning"
                    plain
                    icon="Download"
                    @click="handleExport"
                    v-hasPermi="['system:tourist:export']"
                >数据导出</el-button>
            </el-col>
            <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>

        <el-table v-loading="loading" :data="touristList" @selection-change="handleSelectionChange">
            <el-table-column type="index" width="50" align="center" label="序号"/>
            <el-table-column label="游客账号" align="center" prop="touristName" />
            <el-table-column label="注册时间" align="center" prop="regTime" width="180">
                <template #default="scope">
                    <span>{{ parseTime(scope.row.regTime) }}</span>
                </template>
            </el-table-column>
            <el-table-column label="账号状态" align="center" prop="status" >
            <template #default="scope">
                <div v-if="scope.row.status == '0' ">启用</div>
                <div v-if="scope.row.status == '1' ">禁用</div>
            </template>
            </el-table-column>
            <el-table-column label="登录时间" align="center" prop="loginTime" width="180">
                <template #default="scope">
                    <span>{{ parseTime(scope.row.loginTime) }}</span>
                </template>
            </el-table-column>
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template #default="scope">
                    <el-button v-if="scope.row.status == '0'" link type="primary" @click="handleUpdate(scope.row)" v-hasPermi="['system:tourist:edit']">禁用</el-button>
                    <el-button v-if="scope.row.status == '1'" link type="primary" @click="handleUpdate(scope.row)" v-hasPermi="['system:tourist:edit']">启用</el-button>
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

<script setup name="Tourist">
import { listTourist, getTourist, delTourist, addTourist, updateTourist } from "@/api/system/tourist";
import {updateAgreement} from "@/api/system/agreement";

const { proxy } = getCurrentInstance();

// 游客表格数据
const touristList = ref([]);
// 是否显示弹出层
const open = ref(false);
// 遮罩层
const loading = ref(true);
// 显示搜索条件
const showSearch = ref(true);
// 选中数组
const ids = ref([]);
// 非单个禁用
const single = ref(true);
// 非多个禁用
const multiple = ref(true);
// 总条数
const total = ref(0);
// 弹出层标题
const title = ref("");


const data = reactive({
    // 表单参数
    addform: {},
    // 查询参数
    queryParams: {
        pageNum: 1,
        pageSize: 10,
        touristName: null,
        status: null,
    },
    // 表单校验
    rules: {
        touristName: [{ required: true, message: "游客账号不能为空", trigger: "blur" }]
    },
});
const { queryParams, addform, rules } = toRefs(data);

/** 查询游客列表 */
function getList() {
    loading.value = true;
    listTourist(queryParams.value).then(response => {
        touristList.value = response.rows;
        total.value = response.total;
        loading.value = false;
    });
}
/** 搜索按钮操作 */
function handleQuery() {
    queryParams.value.pageNum = 1;
    getList();
}
/** 重置按钮操作 */
function resetQuery() {
    proxy.resetForm("queryRef");
    handleQuery();
}
/** 多选框选中数据 */
function handleSelectionChange(selection) {
    ids.value = selection.map(item => item.id)
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
}
/** 修改按钮操作 */
function handleUpdate(row) {
    if (row.status === "0") {
        row.status = "1";
    } else if (row.status === "1") {
        row.status = "0";
    }
    updateTourist(row).then(response => {
        console.log("是否启用更新成功。")
        getList();
    });
}
/** 导出按钮操作 */
function handleExport() {
    proxy.download("system/tourist/export", {
        ...queryParams.value
    }, `tourist_${new Date().getTime()}.xlsx`);
}

getList();
</script>
