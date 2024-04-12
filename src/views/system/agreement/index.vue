<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
            <el-form-item label="协议名称" prop="agreementName">
                <el-input
                        v-model="queryParams.agreementName"
                        placeholder="请输入协议名称"
                        clearable
                        style="width: 240px"
                        @keyup.enter="handleQuery"
                />
            </el-form-item>
            <el-form-item label="同步终端" prop="syncTerminal">
                <el-select v-model="queryParams.syncTerminal" placeholder="请选择同步终端" clearable>
                    <el-option
                        v-for="item in terminalList"
                        :key="item.dictValue"
                        :label="item.dictLabel"
                        :value="item.dictValue"
                    />
                </el-select>
            </el-form-item>
            <el-form-item label="是否启用" prop="isEnable">
                <el-select placeholder="请选择是否启用" clearable v-model="queryParams.isEnable">
                    <el-option label="不启用" value="0" />
                    <el-option label="启用" value="1" />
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
                        type="primary"
                        plain
                        icon="Plus"
                        @click="handleAdd"
                        v-hasPermi="['system:agreement:add']"
                >添加协议</el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button
                        type="danger"
                        plain
                        icon="Delete"
                        :disabled="multiple"
                        @click="handleDelete"
                        v-hasPermi="['system:agreement:remove']"
                >批量删除</el-button>
            </el-col>
            <el-col :span="1.5">
                <el-button
                        type="warning"
                        plain
                        icon="Download"
                        @click="handleExport"
                        v-hasPermi="['system:agreement:export']"
                >数据导出</el-button>
            </el-col>
            <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>

        <el-table v-loading="loading" :data="agreementList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column type="index" width="50" align="center" label="序号"/>
            <el-table-column label="协议名称" align="center" prop="agreementName" />
            <el-table-column label="同步终端" align="center" prop="syncTerminal" >
                <template #default="scope">
                  <span v-for="item of terminalList">
                    <span v-if="scope.row.syncTerminal===item.dictValue">{{item.dictLabel}}</span>
                  </span>
                </template>
            </el-table-column>
            <el-table-column label="上传时间" align="center" prop="uploadTime" width="180">
                <template #default="scope">
                    <span>{{ parseTime(scope.row.uploadTime) }}</span>
                </template>
            </el-table-column>
            <el-table-column label="是否启用" align="center" prop="isEnable" >
                <template #default="scope">
                    <div v-if="scope.row.isEnable == '0' ">不启用</div>
                    <div v-if="scope.row.isEnable == '1' ">启用</div>
                </template>
            </el-table-column>
            <el-table-column label="协议文件名" align="center" prop="fileName" />
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template #default="scope">
                    <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['system:agreement:edit']">编辑</el-button>
                    <el-button link type="primary" icon="Download" @click="handleDownLoad(scope.row)">下载</el-button>
                    <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['system:agreement:remove']">删除</el-button>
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

        <!-- 添加或修改用户协议对话框 -->
        <el-dialog :title="title" v-model="open" width="500px" append-to-body>
            <el-form ref="agreementRef" :model="addform" :rules="rules" label-width="80px">
                <el-form-item label="协议名称" prop="agreementName">
                    <el-input v-model="addform.agreementName" placeholder="请输入协议名称" />
                </el-form-item>
                <el-form-item label="同步终端" prop="syncTerminal">
                    <el-select v-model="addform.syncTerminal" placeholder="请选择同步终端">
                        <el-option
                            v-for="item in terminalList"
                            :key="item.dictValue"
                            :label="item.dictLabel"
                            :value="item.dictValue"
                        ></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="是否启用" prop="isEnable">
                    <el-radio-group v-model="addform.isEnable">
                        <el-radio label="0">不启用</el-radio>
                        <el-radio label="1">启用</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="协议文件" prop="url">
                    <file-upload v-model="addform.url"/>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button type="primary" @click="submitForm">确 定</el-button>
                    <el-button @click="cancel">取 消</el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>

<script setup name="Agreement">
import { listAgreement, getAgreement, delAgreement, addAgreement, updateAgreement } from "@/api/system/agreement";
import {getData} from "@/api/dictionaryTable";

const { proxy } = getCurrentInstance();

// 用户协议表格数据
const agreementList = ref([]);
// 是否显示弹出层
const open = ref(false);
// 终端列表
const terminalList = ref([]);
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
const dateRange = ref([]);

const data = reactive({
    // 表单参数
    addform: {},
    // 查询参数
    queryParams: {
        pageNum: 1,
        pageSize: 10,
        agreementName: null,
        syncTerminal: null,
        uploadTime: null,
        isEnable: null,
        url: null,
        fileName: null,
    },
    // 表单校验
    rules: {
        agreementName: [{ required: true, message: "协议名称不能为空", trigger: "blur" }],
        syncTerminal: [{ required: true, message: "同步终端不能为空", trigger: "blur" }],
        url: [{ required: true, message: "协议文件不能为空", trigger: "blur" }]
    },
});
const { queryParams, addform, rules } = toRefs(data);

/** 查询用户协议列表 */
function getList() {
    loading.value = true;

    // 获取终端列表
    getData("sys_software_brand").then(res => {
        terminalList.value = res.data;
    });

    listAgreement(queryParams.value).then(response => {
        agreementList.value = response.rows;
        total.value = response.total;
        loading.value = false;
    });
}
/** 取消按钮 */
function cancel() {
    open.value = false;
    reset();
}
/** 表单重置 */
function reset() {
    addform.value = {
        id: null,
        agreementName: null,
        syncTerminal: null,
        uploadTime: null,
        isEnable: "0",
        url: null,
        fileName: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        delFlag: null
    };
    proxy.resetForm("agreementRef");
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
/** 新增按钮操作 */
function handleAdd() {
    reset();
    open.value = true;
    title.value = "添加协议";
}
/** 多选框选中数据 */
function handleSelectionChange(selection) {
    ids.value = selection.map(item => item.id)
    single.value = selection.length !== 1;
    multiple.value = !selection.length;
}
/** 修改按钮操作 */
function handleUpdate(row) {
    reset();
    const id = row.id || ids.value;
    getAgreement(id).then(response => {
        addform.value = response.data;
        open.value = true;
        title.value = "编辑协议";
    });
}
/** 提交按钮 */
function submitForm() {
    proxy.$refs["agreementRef"].validate(valid => {
        if (valid) {
            if (addform.value.id != undefined) {
                updateAgreement(addform.value).then(response => {
                    proxy.$modal.msgSuccess("编辑成功");
                    open.value = false;
                    getList();
                });
            } else {
                addAgreement(addform.value).then(response => {
                    proxy.$modal.msgSuccess("新增成功");
                    open.value = false;
                    getList();
                });
            }
        }
    });
}
/** 删除按钮操作 */
function handleDelete(row) {
    const agreementIds = row.id || ids.value;
    proxy.$modal.confirm('是否确认删除用户协议编号为"' + agreementIds + '"的数据项？').then(function() {
        return delAgreement(agreementIds);
    }).then(() => {
        getList();
        proxy.$modal.msgSuccess("删除成功");
    }).catch(() => {});
}
/** 教案下载 */
function handleDownLoad(row) {
    window.open(row.url, '_agreement_file')
}
/** 导出按钮操作 */
function handleExport() {
    proxy.download("system/agreement/export", {
        ...queryParams.value
    }, `agreement_${new Date().getTime()}.xlsx`);
}

getList();
</script>
