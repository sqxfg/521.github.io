<template>
  <div class="app-containers">
    <backTop backTitle="单位详情"></backTop>
    <div class="top">
      <div class="allTitle">
        <UniversalTitle :Title="'机构信息'"></UniversalTitle>
        <!-- <div class="line"></div>
        <div class="title">机构信息</div> -->
      </div>
      <div class="right">
        <el-button type="primary"  @click="handleUpdate(data.list,'2')" v-if="data.list.status=='1'||data.list.status=='2'||data.list.status=='3'">续约</el-button>
        <el-button type="danger"  @click="handleUpdate(data.list,'1')" v-if="data.list.status=='2'">终止</el-button>
      </div>


    </div>
    <div class="table">
        <table>
	<tr>
		<th>单位名称</th>
		<td>{{data.list.clientOrgName}}</td>
        <th>单位账号</th>
        <td>{{data.list.clientLoginName}}</td>
	</tr>

	<tr>
		<th>创建时间</th>
		<td>{{data.list.createTime}}</td>
        <th>单位性质</th>
        <td v-if="data.list.orgNature==0">学校</td>

        <td v-if="data.list.orgNature==1">事业单位</td>
        <td v-if="data.list.orgNature==2">企业单位</td>
        <td v-if="data.list.orgNature==3">国家行政机关</td>
        <td v-if="data.list.orgNature==4">政府单位</td>
        <td v-if="data.list.orgNature==5">心理机构</td>
      	</tr>	<tr>

		<th>单位地址</th>
		<td>{{data.list.areaRegion}}</td>
        <th>详细地址</th>
        <td>{{data.list.areaAddress}}</td>
	</tr>	<tr>
		<th>合作期限</th>
		<td>{{data.list.termCooperation}}</td>
        <th>合作状态</th>
        <td v-if="data.list.status=='0'">待审核</td>
              
              <td v-if="data.list.status=='1'">未开始</td>
              <td v-if="data.list.status=='2'">服务中</td>


              <td v-if="data.list.status=='3'">已到期</td>
              <td v-if="data.list.status=='4'">已终止</td>
      
	</tr>
    <tr>
		<th>联系人</th>
    <td>{{data.list.contactPerson}}</td>

        <th>联系方式</th>
        <td>{{data.list.contactPhone}}</td>
	</tr>
    
</table>

      </div>
      <div class="top">
        <div class="allTitle">
          <UniversalTitle :Title="'操作记录'"></UniversalTitle>
        <!-- <div class="line"></div>
        <div class="title">操作记录</div> -->
      </div>
      </div>
      <div class="bottom">
        <table>
	<tr v-for="item in data.list.buLogList" :key="item.id">
		<th>{{item.createTime}}</th>
		<td>{{item.value}}</td>
    
	</tr>



</table>
      </div>
      <el-dialog v-model="data.openSh" :title="data.title" width="700">
        <div  v-if="data.list.status=='0'">诉求：</div>
        <div v-if="data.shType!='1'">
          <span>合作期限：</span>
          <el-date-picker
          placeholder="请选择合同期限"
		@change="checkEndDate"
        v-model="data.list.time"
        :disabled-date="disabledDate"
        type="date"
		value-format="YYYY-MM-DD"
        size="default"
      />
        </div>
        <div class="text" v-if="data.shType=='0'">如若选择达成合作，合作期限为必填项</div>
        <div v-if="data.shType=='1'">   您确定要终止与{{data.list.orgName}}的心理合作？</div>
     
        <div class="text" v-if="data.shType=='2'">续约期限不可小于上次合作的到期时间</div>
        <div class="text" v-if="data.shType=='3'">合作期限已失效，请重新选择合作期限</div>

        <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancel">取消</el-button>
        <el-button type="primary" @click="submit('4')"  v-if="data.list.status=='0'">
            驳回
        </el-button>
        <el-button type="primary" @click="submit('')"  >
            确定
        </el-button>
      </div>
    </template>
  </el-dialog>
  </div>
</template>
<script   setup>
  import { getBindingUnitInfo,updateBindingUnit } from  '@/api/cooperate'
import { onMounted } from 'vue'
const { proxy } = getCurrentInstance(); 
const data = reactive({
  shType:'0',
  title:'标题',
  form: {},
  openSh:false,
  list: {},
});
  onMounted(() => {

getList()
  })

const getList=()=>{
  let id=proxy.$route.query.id
    getBindingUnitInfo(id).then(res => {
data.list=res.data
    })
}

  const handleUpdate=(row,type)=>{
data.shType=type
if(type=='0'){
  data.title='审核'
}else if(type=='1'){
  data.title='终止合作'
}else if(type=='2'){
  data.title='续约'
}else if(type=='3'){
  data.title='恢复合作'


}
data.openSh=true
}







const submit=(type)=>{
  let formList={
    id:data.list.id,
    status:type?type:data.shType,

  }
 if(data.shType!='1'){
  if(data.list.time){
    formList.endTime=data.list.time
  }else{
    proxy.$modal.msgError("请选择合作期限");
  }

  }
  updateBindingUnit(formList).then(res=>{
if(res.data){
  proxy.$modal.msgSuccess('操作成功')
  data.openSh=false
  getList()
}
})


}
const cancel=()=>{
    data.openSh = false;

  }

const checkEndDate=()=>{
	const today = getToday();
	if(form.time[1]&&form.time[1]>today){
return 
	}else{
		ElMessage.error('合同结束期限不能早于当前日期')
		form.time=[]
	}
}
const disabledDate = (time) => {
  if(data.list.termCooperation){
    let endTime=data.list.termCooperation.split(" ")
  const endTimeDate=new Date(endTime[endTime.length-1]).getTime()
if(endTimeDate>Date.now()){
  return time.getTime() < endTimeDate
}else{
  return time.getTime() < Date.now()
}
  }else{
    return time.getTime() < Date.now()
  }






}
const getToday=()=>{
      const today = new Date();
      let year = today.getFullYear();
      let month = today.getMonth() + 1;
      let day = today.getDate();
      month = month < 10 ? '0' + month : month;
      day = day < 10 ? '0' + day : day;
      return `${year}-${month}-${day}`;
    }


</script>

<style lang="scss" scoped>
.app-containers {
  width: 100vw;
  min-height: 91vh;

  padding:0 0 20px;
  background-color: #fff;
  .top {
    display: flex;
    justify-content: space-between;
    padding: 20px;
  }
  .allTitle {
    display: flex;
    .line {
      width: 3px;
      height: 15px;
      background-color: #3794fe;
      margin: 0.75vh 5px 0 0;
    }
    .title {
      font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
      font-weight: normal;
      font-size: 16px;
      color: #282d30;
      line-height: 28px;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
  }
}
.table{
    tr{
    border: 1px solid #E3E3E3;
}
th{
    width: 160px;
height: 40px;
background: #F8F8F8;
border-radius: 0px 0px 0px 0px;
font-weight: normal;

}
table{
border-collapse: collapse;
margin:5vh  0  2vh 5vw   ;
}
td{
    width: 580px;
height: 40px;
background: #FFFFFF;
border-radius: 0px 0px 0px 0px;
padding-left: 1vw;
border: 1px solid #E3E3E3;
}
}
.bottom{
    padding:5vh  0  2vh 5vw   ;
    th{
    min-width: 160px;
height: 40px;
background: #F8F8F8;
border-radius: 0px 0px 0px 0px;
font-weight: normal;
padding:5px  10px;

}
tr{
    border: 1px solid #E3E3E3;
}
td{
    width: 69vw;
height: 40px;
background: #FFFFFF;
border-radius: 0px 0px 0px 0px;
border: 1px solid #E3E3E3;
padding-left: 1vw;
}
}
:deep(.el-overlay-dialog){
    top: 25%;
  }
</style>