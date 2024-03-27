<template>
  <el-card class="app-container scaleModal">
    <el-tabs v-model="activeName">
      <el-tab-pane label="量表介绍" name="scaleInfo">
        <scale-info-tab  :info="scaleInfo" />
      </el-tab-pane>
      <el-tab-pane label="量表题目管理" name="scaleSubject">
        <scaleSubject  :rowId="tableId" :isCreateTask="isCreateTask"></scaleSubject>
      </el-tab-pane>
      <el-tab-pane label="量表因子管理" name="scaleFactor">
		  <scaleFactor :rowId="tableId" :isCreateTask="isCreateTask"></scaleFactor>
      </el-tab-pane>
	  <el-tab-pane label="量表表达式管理" name="scaleExpression">
		  <scaleExpression :rowId="tableId" :isCreateTask="isCreateTask"></scaleExpression>
	  </el-tab-pane>
	  <el-tab-pane label="量表常模管理" name="scaleNorm">
		  <scaleNorm :rowId="tableId" :isCreateTask="isCreateTask"></scaleNorm>
	  </el-tab-pane>
	  <el-tab-pane label="量表预警分值管理" name="scaleWarning">
		  <scaleWarning :rowId="tableId" :isCreateTask="isCreateTask"></scaleWarning>
	  </el-tab-pane>
    </el-tabs>
	
    <el-form label-width="100px">
      <div style="text-align: center;margin-left:-100px;margin-top:10px;">
        <el-button @click="close()">返回</el-button>
      </div>
    </el-form>
  </el-card>
</template>

<script setup >

import {listScale,getScale,getSubjectList} from "@/api/system/scale";
import scaleInfoTab from "./scaleInfoTab.vue"
import scaleSubject from "./scaleSubject.vue"
import scaleFactor from "./scaleFactor.vue"
import scaleExpression from "./scaleExpression.vue"
import scaleNorm from "./scaleNorm.vue"
import scaleWarning from "./scaleWarning.vue"
const route = useRoute();
const router = useRouter();
const { proxy } = getCurrentInstance();
const  tableId = route.query && route.query.id;
const activeName = ref("scaleInfo");
const tableHeight = ref(document.documentElement.scrollHeight - 245 + "px");
const tables = ref([]);
const columns = ref([]);
const dictOptions = ref([]);
const scaleInfo = ref({});
const  isCreateTask = route.query.isCreateTask ;


function close() {
	if(isCreateTask=='1'){
		router.go(-1)
	}else{
		const obj = { path: "scale", query: { t: Date.now(), pageNum: route.query.pageNum } };
		proxy.$tab.closeOpenPage(obj);
	}
 
}

(() => {
  if (tableId) {
	getScale(tableId).then(response => {
		response.data.labelId=response.data.labelId.split(",")
		scaleInfo.value=response.data
		console.log(scaleInfo.value,"1212")
		
   })
   
  }
})();
</script>
<style>
	.scaleModal .el-overlay{top: 50px!important;}
	.scaleModal .el-tab-pane{
		height: calc(100vh - 200px);
		overflow-y: scroll;
	}
	.scaleModal .pagination-container{position: relative;}
</style>
