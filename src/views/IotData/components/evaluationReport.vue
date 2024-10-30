<template>
    <div>
        <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="108px">
            <el-form-item >
                <el-input
                        v-model="queryParams.userName"
                        placeholder="请输入测评人姓名/账号"
                        clearable
                        style="width: 240px"
                        @keyup.enter="handleQuery"
                />
            </el-form-item>
            <el-form-item v-if="props.deviceType=='心脑协调放松仪'" >
                <el-select placeholder="请选择量表" clearable v-model="queryParams.scaleId"  >
                    <el-option v-for="item in  xnscaleList"  :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item  v-else-if="props.deviceType=='积极情绪训练系统'">
            <el-select placeholder="请选择量表" clearable v-model="queryParams.scaleId"  >
                    <el-option v-for="item in  jjscaleLists"  :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item v-else>
            <el-select placeholder="请选择量表" clearable v-model="queryParams.scaleId"  >
                    <el-option v-for="item in  scaleLists"  :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            
            <el-form-item   label="检测时间/区间" >      
                <el-date-picker v-model="data.time" clearable value-format="YYYY-MM-DD" type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
            </el-form-item>
            <!-- <el-form-item   label="类型" v-if="props.deviceType=='心脑协调放松仪'" >      
                <el-option v-for="item in  scaleList"  :key="item.value" :label="item.label" :value="item.value" />
            </el-form-item> -->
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
            <el-table-column label="测评量表" align="center" prop="scaleName" width="180">
                <!-- <template #default="scope">
                    <span>{{ parseTime(scope.row.regTime) }}</span>
                </template> -->
            </el-table-column>
            <el-table-column label="测评时间" align="center" prop="createTime" >
            </el-table-column>
            <el-table-column label="测评人姓名" align="center" v-if="props.deviceType=='心脑协调放松仪'"   prop="userName" width="180"></el-table-column>
            <el-table-column label="测评人姓名" align="center" v-else prop="username" width="180"></el-table-column>
            <el-table-column label="测评人账号" align="center" prop="nickName" width="180"></el-table-column>
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template #default="scope">
                    <el-button  type="primary"   text @click="handleUpdate(scope.row)" >查看报告</el-button>
                    <!-- <el-button  type="primary"   text @click="handleUpdate(scope.row)" >下载报告</el-button> -->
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
import { inject,defineEmits, watch, onMounted,defineComponent   } from 'vue';
import { getStorage }  from  '@/utils/auth'
const { proxy } = getCurrentInstance();
import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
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
    const jjscaleLists=[
    {
        label:'心理承受能力测验',
        value:'d88a65586f574d9f8d8a59833cee81c0',
    }, 
    {
        label:'情绪紧张度测验',
        value:'d88ca044f953477a8a2a97a76be4082a',
    }, 
    {
        label:'阿森斯失眠量表',
        value:'9d615b7587f0415a9a391db1809f201a',
    }, 
    {
        label:'抑郁-焦虑-压力量表（dass-21）',
        value:'8d55b4b993be4a1bad4a504b59e681c2',
    } ]
        const xnscaleList=[
    {
        label:'情绪-社交孤独问卷',
        value:'fe087576ddcd444ab0962a206f16b7e7',
    },    {
        label:'情绪紧张度测验',
        value:'d88ca044f953477a8a2a97a76be4082a',
    },    {
        label:'领悟社会支持量表',
        value:'dfe04264988241bd862c553323a9a5e4',
    },    {
        label:'交往焦虑量表（IAS）',
        value:'193c20f45019452c9179cb7f248fc370',
    },    {
        label:'社交回避及苦恼量表',
        value:'f67ee7d9de154e4c814728da92cc4826',
    },   {
        label:'阿森斯失眠量表',
        value:'9d615b7587f0415a9a391db1809f201a',
    },    {
        label:'社交回避及苦恼量表',
        value:'f67ee7d9de154e4c814728da92cc4826',
    },   {
        label:'匹兹堡睡眠质量指数',
        value:'6eda6dd9e1a84d99bf76d34d20204611',
    },
    {
        label:'心理承受能力测评',
        value:'d88a65586f574d9f8d8a59833cee81c0',
    },
    ]
    const scaleLists=[
    {
        label:'气质测验',
        value:'da8cd101148f45e88e9fcc18f02f580f',
    },    {
        label:'情绪稳定性测验',
        value:'0d5bd8c978cb481380114fbffb0d7e45',
    },    {
        label:'阿森斯失眠量表',
        value:'9d615b7587f0415a9a391db1809f201a',
    },    {
        label:'症状自评量表（SCL-90成人版）',
        value:'de98b0345dcc4876b88768abf842fa82',
    },    {
        label:'创伤后应激障碍自评量表（PCL-C）',
        value:'75083df9498e4825b7938a9d2cdc19cc',
    },   {
        label:'MBTI职业性格测试-90成人版）',
        value:'8e781fccf8f74eb6a2786cf6bfa16b91',
    },    {
        label:'大学生人际关系综合诊断量表',
        value:'9dbeaf1bd24f435cab3d097d5cd7d1bb',
    },   {
        label:'舒尔特方格',
        value:'findScaleSubject09',
    },
    {
        label:'瑞文标准推理测验',
        value:'0120fc7ee9c14f3c8c907296d1df92c2',
    },
    {
        label:'心理承受能力测验',
        value:'d88a65586f574d9f8d8a59833cee81c0',
    },





    ]

    const data = reactive({
    titleChange:0,
    // 表单参数
    // 查询参数
    dataList:[],
    time: [],
    queryParams: {
        current: 1,
        size: 10,
        scaleId:null,
        userName: null,
        startTime:'',
        endTime:'',
        orgId:getStorage("orgId")?getStorage("orgId"):userStore.userDetail.orgId,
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



onMounted(()=>{
    if(userStore.userDetail.userType=='00'){
        data.queryParams.type='3'

    }else if(userStore.userDetail.userType=='02'){
        data.queryParams.type='2'
        data.queryParams.userId=userStore.userDetail.userId
    }

    getLists()
    setTimeout(() => {
        console.log(props.dataType.addform)
    }, 200);
})

const { queryParams, rules } = toRefs(data);
const emit = defineEmits(['childEvent']);
const getLists = () => {
    proxy.parentMethod(queryParams.value)
};

/** 搜索按钮操作 */
function handleQuery() {
    data.queryParams = {
        current: 1,
        size: 10,
        scaleId:queryParams.value.scaleId,
        userName: queryParams.value.userName,
        startTime:data.time.length? data.time[0]:'',
        endTime: data.time.length?data.time[1]:'',
        orgId:getStorage("orgId")?getStorage("orgId"):userStore.userDetail.orgId,
    };
    if(userStore.userDetail.userType=='00'){
        data.queryParams.type='3'

    }else if(userStore.userDetail.userType=='02'){
        data.queryParams.type='2'
        data.queryParams.userId=userStore.userDetail.userId
    }
    data.queryParams.orgId=getStorage("orgId")?getStorage("orgId"):userStore.userDetail.orgId,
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
data.time=[]
    queryParams.value = {
        orgId:getStorage("orgId")?getStorage("orgId"):userStore.userDetail.orgId,
        current: 1,
        size: 10,
        userName: null,
        scaleId:null,
        startTime:'',
        endTime:'',
    };
   
    handleQuery();
}
const handleUpdate=(row)=>{
 if(props.deviceType=='身心健康检测仪'||props.deviceType=='积极情绪训练系统'){
    if (row.scaleName=='舒尔特方格') {
        proxy.$router.push({
path: '/IotData/report/physicalLookReport',
query:{
    reportId:row.testId,
    type:'0',     //0舒尔特 1其他
}
})
    }else{
        proxy.$router.push({
path: '/IotData/report/physicalLookEvaluationReport',
query:{
    scaleId:row.scaleId,
visitorId:row.visId, //用户id
id:row.testId, //报告id
reportId:row.testId,
}
})
  
    }
    }else if(props.deviceType=='心脑协调放松仪'){
    proxy.$router.push({
path: '/IotData/report/heartBrainDeviceReport',
query:{
    reportId:row.id
}
})
   }


}

</script>
