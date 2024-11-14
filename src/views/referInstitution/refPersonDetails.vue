<template>
    <div  class="app-containers">
      <backTop backTitle="转介人员详情"></backTop>
      <div class="content">
        <div class="top">
      <div class="allTitle">
        <UniversalTitle :Title="'基本信息'"></UniversalTitle>
        <!-- <div class="line"></div>
        <div class="title">基本信息</div> -->
      </div>

      </div>
      <div class="table">
        <table>
	<tr>
		<th>姓名</th>
		<td>{{data.list.userName}}</td>
        <th>性别</th>
        <td>{{data.list.sex==0?'男':'女'}}</td>
	</tr>

	<tr>
		<th>出生日期</th>
		<td>{{data.list.birthday}}</td>
        <th>民族</th>
        <td>{{ getNation(data.list.nation) }}</td>
        <!-- <td v-if="data.list.orgNature==0">学校</td>

        <td v-if="data.list.orgNature==1">事业单位</td>
        <td v-if="data.list.orgNature==2">企业单位</td>
        <td v-if="data.list.orgNature==3">国家行政机关</td>
        <td v-if="data.list.orgNature==4">政府单位</td>
        <td v-if="data.list.orgNature==5">心理机构</td> -->
      	</tr>	<tr>

		<th>健康状况</th>
		<td>{{data.list.health==0?"良好":data.list.health==1?"正常":"不良"}}</td>
        <th>所属组织</th>
        <td>{{data.list.orgName}}</td>
	</tr>	<tr>

		<th>人员类别</th>
		<td>{{data.list.visType}}</td>
        <th>人员账号</th>
        <td>{{ data.list.nickName }}</td>
        <!-- <td v-if="data.list.status=='0'">待审核</td>
              
              <td v-if="data.list.status=='1'">未开始</td>
              <td v-if="data.list.status=='2'">服务中</td>


              <td v-if="data.list.status=='3'">已到期</td>
              <td v-if="data.list.status=='4'">已终止</td> -->
      
	</tr>
    <tr>
      <th>接收时间</th>
        <td>{{ data.referralInfoList.receiveTime }}</td>
		<th  class="blue ">指派人员</th>
    <td class="blue"> {{data.list.counselorName}}</td>
	</tr>
    
</table>
</div>
<div class="top">
      <div class="allTitle">
        <UniversalTitle :Title="'转介信息'"></UniversalTitle>
        <!-- <div class="line"></div>
        <div class="title">转介信息</div> -->
      </div>

      </div>
      <div  class="everyRefer">
        <el-menu
      :default-active="data.activeIndex"
    class="el-menu-demo"
    mode="horizontal"
    @select="handleSelect"
  >
    <el-menu-item :index="el" v-for="(item,el) in data.list.referralIds.length" :key="el">转介{{ data.numberList[el] }}</el-menu-item>
</el-menu>
<div class="cenTit">
<div>转介时间：{{data.referralInfoList.receiveTime}}</div>

<div>测评活动：{{data.referralInfoList.taskName}}</div>
<div>测评类型：{{ data.referralInfoList.taskType }}</div>
<div  class="handle">{{data.referralInfoList.status==0?"未干预":data.referralInfoList.status==1?'干预中':'已解除'   }}</div>
</div>
<el-table
        v-loading="data.loading"
:data="data.referralInfoList.referralScaleList"
        :header-cell-style="{
            fontSize: '14px', height: '60px', background: '#F5F7FA',
            color: '#000',
          }"
      >
      <el-table-column  align="center"   label="测评量表" prop="scaleName"        />  
      <el-table-column  align="center"   label="测评时间" prop="createTime"        />  
      <el-table-column  align="center"   label="测评用时" prop="testTime"        > 
        <template #default="scope">
        <span>{{ secondToMinutesAndSeconds(scope.row.testTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column  align="center"   label="预警状态" prop="warningStatus"        >
       <template #default="scope">
        <!-- 0正常 1轻度 2中度 3重度 -->
      <span v-if="scope.row.warningStatus==0"  style="color: #3DBD7D">正常</span>
      <span v-if="scope.row.warningStatus==1"  style="color: #E8B500;">轻度</span>
      <span v-if="scope.row.warningStatus==2"  style="color: #EB6100;">中度</span>
      <span v-if="scope.row.warningStatus==3" style="color: #E82037">重度</span>
        </template>
      </el-table-column>  
      <el-table-column
          label="操作"
          align="center"
          width="400"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <el-button
            type="primary"
        
            text
            @click="handlelook(scope.row)"
            >查看详情</el-button
          >
          </template>
        </el-table-column>
    </el-table>
    <div >
      <div class="allTitle">

        <div class="title bottomTit"  v-if=" data.referralInfoList.referralIntervene.length">干预记录</div>
      </div>
      <div class="everyIntervene" v-for="(item,index) in data.referralInfoList.referralIntervene"  :key="item.id">
        <div class="titOne  flex">
            <div class="flex">   
                 <div class="">{{item.interveneDate}}</div>
            <div class="mgLr60">干预方式：{{item.interveneWay==0?'个体测评':'团体测评'}}</div>
            <div class="">干预人：{{ item.userName }}</div></div>
            <!-- <div  class="zdyBtn"> 
                解除
            </div> -->
        
        </div>
        <div class="interven">干预记录：{{item.interveneContent}}</div>
        <div class="reason">总结/原因：{{ item.rason }}</div>
        <div class="annex flex">附件记录：
  
            <div class="everyAnnex " v-if="item.enclosure" @click="downEnclosure(item.enclosure)"><img src="@/assets/images/frame.png" alt="">{{item.enclosureName}}</div>

            </div>
      </div>

      </div>

    </div>
      </div>

      
    </div>
</template>
<script  setup name="refPersonDetails">
import {getCurrentInstance, onMounted, reactive } from "vue";

import {
		getData
	} from "@/api/dictionaryTable";
import{getOrgReferralUser,getReferralInfo} from '@/api/cooperate/index'
const data=reactive({
  numberList:["一","二","三","四","五","六","七","八","九","十"],
  nationList:[],
  loading:false,
  activeIndex:0,
  referralInfoList:{
    receiveTime:"",
taskName:"",
taskType:"",
status:"",
referralIntervene:[],
  },
    list:{
        referralIds:[],

    },
    dataList:[],
})
const  {proxy } =getCurrentInstance()
onMounted(()=>{
  let id=proxy.$route.query.id
  setData(id)
})
const getNation=(i)=>{
  if(data.nationList){
   const every= data.nationList.find(item=>item.dictValue==i)
   return every?every.dictLabel:''
  }

}
// testTask/individualReport?taskId=c838fb0eb560425f834e32c45fc718d7
// &visitorId=f035658ab1134fa7853139dd51cca10c&
// scaleId=2701136be26f4f689a32b4dbd152d56b
// &templateId=cc0c3638d2a94c6ab8951135f6e736c1
const  handlelook=(row)=>{
    proxy.$router.push({
      path:"/referInstitution/report",
      query:{
        taskId:row.taskId,
        visitorId:row.visitorId,
        scaleId:row.scaleId,
        templateId:row.templateId,
      }
    })
  }
const downEnclosure=(url)=>{
  window.location.href=url
}
  const secondToMinutesAndSeconds=(seconds)=> {
  let minutes = Math.floor(seconds / 60);
  let remainingSeconds = seconds % 60;
  return minutes + "分" + remainingSeconds.toFixed(0) + "秒";
}
const  setData=(id)=>{
  getOrgReferralUser(id).then(res=>{
    if(res.data){
      data.list=res.data
      setReferralInfo(  data.list.referralIds[0])
    }else{
      proxy.$modal.msgError("获取数据失败");
    }
  })
  getData("org_nation").then((res) => {
				data.nationList = res.data;

			});
}
const  setReferralInfo=(id)=>{
  getReferralInfo(id).then(res=>{
    if(res.data){
      data.referralInfoList=res.data
      console.log(res.data)
    }
    
  })
}
const  handleSelect=(item,index)=>{
  console.log(item,index);
  setReferralInfo(  data.list.referralIds[item])

}
</script>

<style lang="scss" scoped>
.content{
  padding: 20px;
}
.app-containers {
  width: 100vw;
  height: 91vh;
  overflow-y: auto;

  background-color: #fff;
  .top {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    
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
  .table{
    tr{
    border: 1px solid #E3E3E3;
}
th{
    width: 10vw;
height: 40px;
background: #F8F8F8;
border-radius: 0px 0px 0px 0px;
font-weight: normal;

}
table{
border-collapse: collapse;
margin:3vh 0 2vh 1vw  ;
}
td{
    width: 32.5vw;
height: 40px;
background: #FFFFFF;
border-radius: 0px 0px 0px 0px;
padding-left: 1vw;
border: 1px solid #E3E3E3;
}
}
.everyRefer{
    width: 96%;
    height: auto;
    border: 1px  solid #E3E3E3;
    margin:3vh 0 2vh 1vw;
    .cenTit{
        height: 65px;
background: #EBF4FF;
width: 100%;
display: flex;
justify-content: space-between;
padding: 25px  80px  20px  25px;
    }
    .handle{
        color:#3794FE;
        cursor: pointer;
    }
    .bottomTit{
        font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;
color: #282D30;
line-height: 28px;
margin: 30px 0 0 30px;
    }
    .everyIntervene{
        margin: 18px 25px;
        padding:25px 22px 25px ;
        width: 97%;
        color:#666666;
  
        background: #F8F9FD;
        border: 1px solid#D7D7D7;
  
        .flex{
display: flex;
        }
        .titOne{
            justify-content: space-between;
            

}
.zdyBtn{
    width: 78px;
height: 30px;
border-radius: 50px;
border: 1px solid #E82037;
line-height: 30px;
text-align: center;
color:red;
cursor: pointer;
}
.everyAnnex{
    img{
        width: 20px;
        line-height: 20px;
        vertical-align:middle;
    }
}
    }
}
}
:deep(.el-menu--horizontal){
    border-bottom: none;
}
:deep(.el-table__header){
    width: 100% !important;
}
.mgLr60{
    margin:0 3.2vw;
}
.blue{

  color:#3794FE ;
}

</style>