<!-- 物联数据--身心健康检测仪 -->

<template>
    <div class="app-container">
        <div class="titChange">
            <div  class="tit" :class="{enter:data.titleChange==0}"  @click="setData(0)">测评报告</div>
            <div  class="tit"  :class="{enter:data.titleChange==1}"   @click="setData(1)">检测报告</div>
        </div>
<component :is="data.type"  :dataType="data.dataList" :deviceType="data.deviceType" :testType="data.dataLists" :parentMethod="handleChildEvent" :parentMethods="handleChildEvents"  ></component>
    </div>
</template>
<script setup name="Tourist">
import {  reactive, onMounted } from "vue";
import evaluationReport from './components/evaluationReport'
import testReport from './components/testReport'
import {physicalHealthPage,testPhysicalHealthPage  } from "@/api/lotData";
import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
const data = reactive({
    deviceType:'身心健康检测仪',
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

onMounted(()=>{

})

const handleChildEvent=(item)=>{
    testPhysicalHealthPage(item).then(res=>{
            data.dataList.addform=res.data.records
            data.dataList.total = res.data.total;
            data.dataList.loading = false;
      
    })
}
const handleChildEvents=(item)=>{
    item.orgId=userStore.organInfo.orgId
    physicalHealthPage(item).then(res=>{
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
