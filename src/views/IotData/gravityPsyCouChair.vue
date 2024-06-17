<!-- 物联数据--新零重力心理专用咨询椅系统 -->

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
import { ref, reactive, toRefs, watch, onMounted,provide } from "vue";
import evaluationReport from './components/evaluationReport'
import testReport from './components/testReport'
import {queryAllPage  } from "@/api/lotData";
import {ElMessage} from 'element-plus'
import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
const data = reactive({
    deviceType:'新零重力心理专用咨询椅系统',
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
    data.dataList.loading = false;
    ElMessage({
					message: '暂无数据',
					type: 'warning'
				})

}
  const handleChildEvents=(item)=>{
    item.source='4'
    item.orgId=userStore.organInfo.orgId
    queryAllPage(item).then(res=>{
        if(res.code==200){

            data.dataLists.addform=res.data.records
            data.dataLists.total = res.data.total;
            data.dataLists.loading = false;
        }
    
    })
}
// async function handleChildEvents(item){
//       let b = await queryAllPage(item)
//       console.log(b,'2')
// }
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
