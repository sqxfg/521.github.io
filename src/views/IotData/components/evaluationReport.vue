<template>
    <div>
        <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="108px">
            <el-form-item >
                <el-input
                        v-model="queryParams.touristName"
                        placeholder="请输入测评人姓名/账号"
                        clearable
                        style="width: 240px"
                        @keyup.enter="handleQuery"
                />
            </el-form-item>
            <el-form-item >
                <el-select placeholder="请选择量表" clearable v-model="queryParams.status">
                    <el-option label="启用" value="0" />
                    <el-option label="禁用" value="1" />
                </el-select>
            </el-form-item>
            <el-form-item   label="检测时间/区间" >      
                <el-date-picker v-model="queryParams.status" clearable value-format="YYYY-MM-DD" type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>

            </el-form-item>
            <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>


        <el-table v-loading="dataType.loading" :data="dataType.addform" @selection-change="handleSelectionChange">
            <el-table-column type="index" width="50" align="center" label="序号"/>
            <el-table-column label="测评设备" align="center"  prop="regTime" >
                <template #default   v-if="dataType.addform.length">
                    <span>{{ deviceType }}</span>
                </template>

            </el-table-column>
            <el-table-column label="测评量表" align="center" prop="regTime" width="180">
                <template #default="scope">
                    <span>{{ parseTime(scope.row.regTime) }}</span>
                </template>
            </el-table-column>
            <el-table-column label="测评时间" align="center" prop="status" >
            </el-table-column>
            <el-table-column label="测评人姓名" align="center" prop="loginTime" width="180"></el-table-column>
            <el-table-column label="测评人账号" align="center" prop="loginTime" width="180"></el-table-column>
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template #default="scope">
                    <el-button v-if="scope.row.status == '0'" link type="primary" @click="handleUpdate(scope.row)" v-hasPermi="['system:tourist:edit']">禁用</el-button>
                    <el-button v-if="scope.row.status == '1'" link type="primary" @click="handleUpdate(scope.row)" v-hasPermi="['system:tourist:edit']">启用</el-button>
                </template>
            </el-table-column>
        </el-table>

        <pagination
            v-show="dataType.total > 0"
            :total="dataType.total"
            v-model:page="queryParams.current"
            v-model:limit="queryParams.size"
            @pagination="getLists"
        />
    </div>
</template>
<script setup >
import { listTourist, getTourist, delTourist, addTourist, updateTourist } from "@/api/system/tourist";
import { inject,defineEmits, watch, onMounted,defineComponent   } from 'vue';
const { proxy } = getCurrentInstance();


const props = defineProps({
    deviceType:{
            type:String,
            default:null,
    },
    dataType: {
	     type: Array,
	     default: null
	   },
       parentMethod:{
        type: Function,
       },
	});
    const data = reactive({
    titleChange:0,
    // 表单参数
    // 查询参数
    dataList:[],
    queryParams: {
        current: 1,
        size: 10,
        touristName: null,
        status: null,
    },
    // 表单校验
});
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

// watch(props.dataType, (newValue, oldValue) => {
//     data.dataList=props.dataType.dataList
//            total.value = props.dataType.value;
//             loading.value = props.dataType.loading;
// })


onMounted(()=>{
    getLists()
})

const { queryParams, rules } = toRefs(data);
const emit = defineEmits(['childEvent']);
const getLists = () => {
    proxy.parentMethod(queryParams.value)
};

/** 搜索按钮操作 */
function handleQuery() {
    queryParams.current=1
    queryParams.size=10
    getLists()
}
const lookRoprt=()=>{
    proxy.$router.push({
        path: '/IotData/lookReport',
        query: {
            id: 1
        }
    })
}
/** 重置按钮操作 */
function resetQuery() {
    queryParams.value = {
        current: 1,
        size: 10,
        touristName: null,
        status: null,
    };

    handleQuery();
}
/** 多选框选中数据 */
// function handleSelectionChange(selection) {
//     ids.value = selection.map(item => item.id)
//     single.value = selection.length !== 1;
//     multiple.value = !selection.length;
// }
/** 修改按钮操作 */
function handleUpdate(row) {
    if (row.status === "0") {
        row.status = "1";
    } else if (row.status === "1") {
        row.status = "0";
    }
    updateTourist(row).then(response => {
        console.log("是否启用更新成功。")
  
    });
}
/** 导出按钮操作 */
function handleExport() {
    proxy.download("system/tourist/export", {
        ...queryParams.value
    }, `tourist_${new Date().getTime()}.xlsx`);
}

</script>
