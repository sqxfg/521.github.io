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
            <el-form-item>
            <el-select placeholder="请选择类型" v-if="props.deviceType=='心脑协调放松仪'" clearable v-model="data.name">
                    <el-option v-for="item in  data.type"  :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item   label="检测时间/区间" >      
                <el-date-picker v-model="queryParams.time" clearable value-format="YYYY-MM-DD" type="daterange" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>
        <el-table v-loading="testType.loading" :data="testType.addform" @selection-change="handleSelectionChange">
            <el-table-column type="index" width="50" align="center" label="序号"/>
            <el-table-column label="检测设备" align="center" prop="name" v-if="props.deviceType=='心脑协调放松仪'" >
            </el-table-column>
            <el-table-column label="检测设备" align="center"  prop="createTime"   v-else   >
                <template #default  v-if="testType.addform.length">
                    <span>{{ deviceType }}</span>
                </template>
            </el-table-column>

            <el-table-column label="检测时间" align="center" prop="createTime" width="180">
                <template #default="scope">
                    <span>{{ parseTime(scope.row.createTime) }}</span>
                </template>
            </el-table-column>
    
            <el-table-column label="检测姓名" align="center" prop="username"  v-if="props.deviceType=='积极情绪训练系统'" >
            </el-table-column>
            <el-table-column label="检测姓名" align="center" prop="userName" v-else >
            </el-table-column>
            <el-table-column label="检测账号" align="center" prop="nickName"  >
            </el-table-column>
            <el-table-column label="关卡名称" align="center" prop="trainName"  v-if="props.deviceType=='智能多维身心训练系统'" >
            </el-table-column>

            
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                <template #default="scope">
                    <el-button  type="primary"   text @click="handleUpdate(scope.row)" >查看报告</el-button>
                    <!-- <el-button  type="primary"   text @click="handleUpdate(scope.row)" >下载报告</el-button> -->
                </template>
            </el-table-column>
        </el-table>

        <pagination
            v-show="testType.total > 0"
            :total="testType.total"
            v-model:page="queryParams.current"
            v-model:limit="queryParams.size"
            @pagination="getLists"
        />
    </div>
</template>
<script setup >
import { inject,defineEmits, watch, onMounted,defineComponent   } from 'vue';
const { proxy } = getCurrentInstance();
import { getStorage }  from  '@/utils/auth'
import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
const props = defineProps({
    deviceType:{
            type:String,
            default:null,
    },
    testType: {
	     type: Array,
	     default: null
	   },
       parentMethods:{
        type: Function,
       },
	});
    const data = reactive({
        name:'全部',
        type:[
        {
            value:'全部',
            label:'全部'
        },
        {
            value:'健康监测',
            label:'健康监测'
        },
        {
            value:'训练方案',
            label:'训练方案'
        },
        {
            value:'松弛调节',
            label:'松弛调节'
        }
    ],
    titleChange:0,
    // 表单参数
    // 查询参数
    dataList:[],
    queryParams: {
        current: 1,
        size: 10,
        userName: null,
        time: [],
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

})

const { queryParams, rules } = toRefs(data);
const getLists = () => {
    
    proxy.parentMethods(queryParams.value)

};

/** 搜索按钮操作 */
function handleQuery() {
    data.queryParams = {
        current: 1,
        size: 10,
        userName: queryParams.value.userName,
        time:queryParams.value.time,
        startTime:queryParams.value.time.length? queryParams.value.time[0]:'',
        endTime: queryParams.value.time.length?queryParams.value.time[1]:'',
        orgId:getStorage("orgId")?getStorage("orgId"):userStore.userDetail.orgId,
    };
    if(userStore.userDetail.userType=='00'){
        data.queryParams.type='3'

    }else if(userStore.userDetail.userType=='02'){
        data.queryParams.type='2'
        data.queryParams.userId=userStore.userDetail.userId
    }
  if(props.deviceType=='心脑协调放松仪'){
    data.queryParams.name=data.name
}




data.queryParams.orgId=getStorage("orgId")?getStorage("orgId"):userStore.userDetail.orgId,


    getLists()
}
/** 重置按钮操作 */
function resetQuery() {
    queryParams.value = {
        current: 1,
        size: 10,
        userName: null,
        time: [],
        startTime:'',
        endTime:'',
        orgId:getStorage("orgId")?getStorage("orgId"):userStore.userDetail.orgId,
    };
    data.name='全部'
    handleQuery();
}
/** 多选框选中数据 */
// function handleSelectionChange(selection) {
//     ids.value = selection.map(item => item.id)
//     single.value = selection.length !== 1;
//     multiple.value = !selection.length;
// }
/** 查看操作 */
const handleUpdate=(row)=>{
   if (props.deviceType=='生物生理反馈训练系统'||props.deviceType=='智能身心训练调养舱系统'||props.deviceType=='新零重力心理专用咨询椅系统') {
    proxy.$router.push({
path: '/IotData/report/biofeedbackLookReport',
query:{
    did:row.detectionId
}
})
   }else if(props.deviceType=='身心健康检测仪'){
    proxy.$router.push({
path: '/IotData/report/physicalLookReport',
query:{
    reportId:row.id
}
})
   }else if(props.deviceType=='积极情绪训练系统'){
    proxy.$router.push({
path: '/IotData/report/positiveemoTrainingLookReport',
query:{
    reportId:row.psychologicalId
}
})
   }else if(props.deviceType=='智能呐喊/击打宣泄仪'){
    proxy.$router.push({
path: '/IotData/report/screamStrikeRelDeviceLookReport',
query:{
    reportId:row.id
}
})
   }else if(props.deviceType=='正念冥想放松仪'){
    proxy.$router.push({
path: '/IotData/report/mindfulnessMedRelaxDeviceLookReport',
query:{
    reportId:row.id
}
})
   }else if(props.deviceType=='心脑协调放松仪'){
    proxy.$router.push({
path: '/IotData/report/heartBrainDeviceReport',
query:{
    reportId:row.id
}
})
   }else if(props.deviceType=='智能多维身心训练系统'){
    proxy.$router.push({
path: '/IotData/report/mentalTrainingReport',
query:{
    reportId:row.id
}
})
   }


}


</script>
