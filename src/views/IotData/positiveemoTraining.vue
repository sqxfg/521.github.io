<!-- 物联数据--积极情绪训练系统 -->
<template>
    <div class="app-container">
        <div class="titChange">
            <div  class="tit" :class="{enter:data.titleChange==0}"  @click="setData(0)">测评报告</div>
            <div  class="tit"  :class="{enter:data.titleChange==1}"   @click="setData(1)">检测报告</div>
        </div>
<component :is="data.type"  :dataType="data.dataList"  :deviceType="data.deviceType"  :testType="data.dataLists" :parentMethod="handleChildEvent" :parentMethods="handleChildEvents"  ></component>
    </div>
</template>
<script setup name="positiveemoTraining">
import { ref, reactive, toRefs, watch, onMounted,provide } from "vue";
import evaluationReport from './components/evaluationReport'
import testReport from './components/testReport'
import {testReportPage,queryAllPage,getReportList  } from "@/api/lotData";

const data = reactive({
    deviceType:'积极情绪训练系统',
    sousuo:0,
    type:evaluationReport,
    titleChange:0,
    dataList:{
     addform:[],
    total:0,
    loading:true,
    },
    dataLists:{
     addform:[],
    total:0,
    loading:true,
    }

    // 表单参数

    // 查询参数
});
import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
onMounted(()=>{
console.log(userStore.organInfo.orgId)
})

const handleChildEvent=(item)=>{
    item.sourceType='3'
    item.orgId=userStore.organInfo.orgId
    testReportPage(item).then(res=>{
        if(res.code==200){
            data.dataList.addform=res.data.records
            data.dataList.total = res.data.total;
            data.dataList.loading = false;
            console.log(data.dataList)
        }
    
      
    })
}
const handleChildEvents=(item)=>{
    item.orgId=userStore.organInfo.orgId
    getReportList(item).then(res=>{
        if(res.code==200){
            data.dataLists.addform=res.data.records
            data.dataLists.total = res.data.total;
            data.dataLists.loading = false;
        }

    })
}
const setData=(item)=>{
    if(item==0){
        data.type=evaluationReport
    }else{
        data.type=testReport
    }
       data.titleChange=item;
}

</script>
<style  lang="scss" scoped>
.titChange{
    display: flex;
    margin-bottom: 2vh;
    .tit{
        width: 50%;
        text-align: center;
     
        cursor: pointer;
        height: 8vh;
        line-height: 8vh;
        border: 1px  solid #D7D7D7;
        
    }
    
}
.enter{
    background: #409EFF;
    color: #fff;
}
</style>
