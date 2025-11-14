<template>
    <div  class="screen">
        <div class="fTime">
            <el-date-picker
      v-model="fTime"
      value-format="YYYY-MM-DD" 
      type="daterange"
      range-separator="至"
      @change="setTime"
      start-placeholder="预警开始日期"
      end-placeholder="预警结束日期">
    </el-date-picker>
        </div>
        <div class="screenList">
            <div class="left">
                <div class="everyOne mg16  zdyPad" style="height:215px">
                  <div class="title">
                    <div class="line"></div>
                    <div class="text">当日预警人员</div>
                  </div>
                  <div class="content">
                    <div class="personList" v-for="(item,index) in warningPersonList" :key="item.strId">
                        <div v-if="item.warning==3"><img src="@/assets/aiScreen/warningBlue.png" alt=""></div>
                        <div v-if="item.warning==0"><img src="@/assets/aiScreen/warningYellow.png" alt=""></div>
                        <div v-if="item.warning==1"><img src="@/assets/aiScreen/warningOrange.png" alt=""></div>
                        <div v-if="item.warning==2"><img src="@/assets/aiScreen/warningRed.png" alt=""></div>
                        <div class="personInfos">
                            <div class="personDetail"><div class="name">{{item.nickName}}</div><div class="other">{{item.sex==1?'女':'男'}}</div> <div class="other">{{item.birthday}}</div></div>
                            <div class="className">{{item.strName}}</div>
                        </div>
                        <div class="warningName"   :style="{
    color: item.warning == 0 ? '#FFC230' : item.warning == 1 ? '#FF9431' : item.warning == 2 ? '#FF9431' : item.warning == 3 ? 'blue' : ''
  }">{{item.warning==0?'轻度预警':item.warning==1?'中度预警':item.warning==2?'重度预警':item.warning==3?'正常':''}}</div>
                    </div>
                  </div>
                </div>
    
                <div class="everyOne mg16 zdyPad">
                  <div class="title">
                    <div class="line"></div>
                    <div class="text">预警人数概览</div>
                  </div>
                  <div class="substance">
                        <div class="list"  v-for="item in warningNumList" :key="item.name ">
                          <div v-if="item.type==3"><img src="@/assets/aiScreen/warningBlue.png" alt=""></div>
                        <div v-if="item.type==0"><img src="@/assets/aiScreen/warningYellow.png" alt=""></div>
                        <div v-if="item.type==1"><img src="@/assets/aiScreen/warningOrange.png" alt=""></div>
                        <div v-if="item.type==2"><img src="@/assets/aiScreen/warningRed.png" alt=""></div>
                            <div  class="personInfo">


                                <div class="waningNum">{{item.name}}</div>
                                <div class="numName">
                                    <div class="number">{{item.num}}</div><div>&nbsp;&nbsp;  个</div>
                                    </div>
                            </div>
                        </div>
                  </div>
                </div>
                <div class="everyOne mg16 zdyPad" v-if="sexWarningNumList.length > 0">
                  <div class="title">
                    <div class="line"></div>
                    <div class="text">男女预警占比</div>
                  </div>
                  <div class="progress-container"  v-if="sexWarningNumList[sexWarningNumList[0].sex].num>sexWarningNumList[sexWarningNumList[1].sex].num">
    <div class="progress">
      <div class="progress-part" v-if=" sexWarningNumList[sexWarningNumList[0].sex].num " :style="{ width: sexWarningNumList[sexWarningNumList[0].sex].percentage + '%' ,borderRadius: sexWarningNumList[sexWarningNumList[1].sex].percentage == 0 ? '15px' : ' 15px 0 0 15px '}">
        <span>男 {{ sexWarningNumList[sexWarningNumList[0].sex].num }}人({{ sexWarningNumList[sexWarningNumList[0].sex].percentage }}%)</span>
      </div>
      <div class="progress-part"  v-if=" sexWarningNumList[sexWarningNumList[1].sex].num " :style="{ width: sexWarningNumList[sexWarningNumList[1].sex].percentage + '%',borderRadius: sexWarningNumList[sexWarningNumList[0].sex].percentage == 0 ? '15px' : '0 15px 15px 0' }">
        <span>女 {{ sexWarningNumList[sexWarningNumList[1].sex].num }}人({{ sexWarningNumList[sexWarningNumList[1].sex].percentage }}%)</span>
      </div>
    </div>
  </div>
  <div class="progress-container"  v-else>
    <div class="progress">
      <div class="progress-part" v-if=" sexWarningNumList[sexWarningNumList[0].sex].num " :style="{ width: sexWarningNumList[sexWarningNumList[0].sex].percentage + '%',borderRadius: sexWarningNumList[sexWarningNumList[1].sex].percentage == 0 ? '15px' : ' 15px 0 0 15px ' }">
        <span>男 {{ sexWarningNumList[sexWarningNumList[0].sex].num }}人({{ sexWarningNumList[sexWarningNumList[0].sex].percentage }}%)</span>
      </div>
      <div class="progress-part" v-if=" sexWarningNumList[sexWarningNumList[1].sex].num " :style="{ width: sexWarningNumList[sexWarningNumList[1].sex].percentage + '%', borderRadius: sexWarningNumList[sexWarningNumList[0].sex].percentage == 0 ? '15px' : '0 15px 15px 0'}">
        <span>女 {{ sexWarningNumList[sexWarningNumList[1].sex].num }}人({{ sexWarningNumList[sexWarningNumList[1].sex].percentage }}%)</span>
      </div>
    </div>
  </div>
                </div>
                <div class="everyOne mg16 zdyPad">
                  <div class="title">
                    <div class="line"></div>
                    <div class="text">通话求助数据</div>
                  </div>
                    <div class="help">
                        <div class="everyHelp"  v-for="item in callDataList">
                              <div class="helpTit">{{item.sourceName}}</div>
                                <div class="helpNums">
                                    <div class="helpNum">{{item.count}}</div>
                                    <div class="helpdw">个</div>
                                </div>
                        </div>

</div>
                </div>
            </div>
            <div class="right">



                <div class="everyOne mg16 oneMini">
                  <div class="title">
                    <div class="line"></div>
                    <div class="text">智能预警分析图</div>
                  </div>
                  <div  class="mgT4">
        <div  v-for="(item,index) in  keyWordNumList" :key="index">
          <div class="diflex scale">
      
            <div class="scaleName"  v-if="item.keyword &&item.keyword.length<6">{{ item.keyword }}</div> 
                <el-tooltip
        class="box-item"
        effect="dark"
        :content="item.keyword"
        placement="top-start"
      >
      <div class="scaleName ovHidden"  v-if="item.keyword &&item.keyword.length>5">{{ item.keyword }}</div> 
      </el-tooltip>

            <el-progress :text-inside="true" :stroke-width="15" :percentage="item.percentage" />
            <div  class="scaleNum">{{item.num}}</div>
          </div>
   
        </div>
      </div>
                </div>
                
                <div class="everyOne mg16">
                  <div class="title">
                    <div class="line"></div>
                    <div class="text">终端预警占比</div>
                  </div>
                  <huan ids="huan"  :list="terminalProportionList" ></huan>
            </div>
            </div>
        </div>
        <div class="screenBettom">
            <div class="everyOne mg10 bottom">
                <div class="topTit">
                    <div class="title">
                    <div class="line"></div>
                    <div class="text">智能预警趋势图</div>
                  </div>
                  <div class="timeNum"  :class="{ active: activeIndex == 0 }" @click="changeTime(0)">近七天</div>
                  <div  class="timeNum" :class="{ active:  activeIndex == 1 }" @click="changeTime(1)">近15天</div>
         <div class="rightTit">           
           <el-date-picker
      v-model="fTimess"
      value-format="YYYY-MM-DD" 
      type="daterange"
      @change="changeTime"
      range-separator="至"
      start-placeholder="开始日期"
      end-placeholder="结束日期">
    </el-date-picker>
  </div>
                </div>

                <div class="chart">
                    <foreEaring ids="foreEaring" :list="leftEchart" ></foreEaring>
                    
                </div>

                
            </div>

            <div class="everyOne mg10 bottom">
                <div class="topTit">
                    <div class="title">
                    <div class="line"></div>
                    <div class="text">智能监控分析图</div>
                  </div>
                  <div class="timeNum"  :class="{ active: activeIndexs == 0 }" @click="changeTimes(0)">近七天</div>
                  <div  class="timeNum" :class="{ active:  activeIndexs == 1 }" @click="changeTimes(1)">近15天</div>
         <div class="rightTit">            <el-date-picker
      v-model="fTimes"
      value-format="YYYY-MM-DD" 
      type="daterange"
      range-separator="至"
      @change="changeTimes"
      start-placeholder="开始日期"
      end-placeholder="结束日期">
    </el-date-picker></div>
                </div>

                <div class="chart">
                    <foreEaring ids="monitor" :list="rightEchart" ></foreEaring>
                    
                </div>

                
            </div>
        </div>
    </div>
</template>


<script>

import foreEaring from "./components/foreEaring.vue";
import huan from "./components/huan.vue";
import {getWarningPerson,getWarningNum,getSexWarningNum,getKeyWordNum,getTerminalProportion,getTrendChart,getMonitoring,getCallData }   from '@/api/aiModel/screen.js'
export default { 
    components:{
        foreEaring,
        huan
    },
data(){
    return{
      activeIndex:'',
      activeIndexs:'',
        peopTypeList:[
{roleName: "学生心理辅导员", peopleNum: "50",pro:300},
{roleName: "学生心理", peopleNum: "50",pro:300},
{roleName: "学生心理辅", peopleNum: "50",pro:300},
{roleName: "学生心理辅导员", peopleNum: "50",pro:300},
{roleName: "学生心理辅导员", peopleNum: "50",pro:300},
{roleName: "学生心理辅导员", peopleNum: "50",pro:300},
],
        maleCount: 65,
      femaleCount: 65,
      total: 130,
      callDataList:[],
        fTime: [],
        fTimes: [],
        rightEchart:[],
        leftEchart:[],
        fTimess: [],
        warningPersonList:[],
        warningNumList:[],
        sexWarningNumList:[],
        keyWordNumList:[],
        terminalProportionList:[],

    }
},
mounted(){



this.setList()
this.changeTime(0)
this.changeTimes(0)


},
methods:{
  setTime(){ 
    this.setList()
  },
  
  changeTime(index) {
    console.log(index,'111')
    this.activeIndex = index;
    if(index==0){
      let end = new Date();
      let start = new Date();
      start.setDate(end.getDate() - 6); // 近七天
      this.fTimess = [this.formatDate(start), this.formatDate(end)];
    }else if(index==1){
      let end = new Date();
      let start = new Date();
      start.setDate(end.getDate() - 14); // 近十五天
      this.fTimess = [this.formatDate(start), this.formatDate(end)];
    }
    this.setLeftList()
  },
 
  setLeftList(){
    console.log(this.fTimess)
    let dataTime={startDate:this.fTimess[0]?this.fTimess[0]:'',endDate:this.fTimess[1]?this.fTimess[1]:''}
  getTrendChart(dataTime).then(res=>{
    if(res.data){
   this.leftEchart=res.data
    }
  })

  },


  changeTimes(index) {
    this.activeIndexs = index;
    if(index==0){
      let end = new Date();
      let start = new Date();
      start.setDate(end.getDate() - 6); // 近七天
      this.fTimes = [this.formatDate(start), this.formatDate(end)];
    }else if(index==1){
      let end = new Date();
      let start = new Date();
      start.setDate(end.getDate() - 14); // 近十五天
      this.fTimes = [this.formatDate(start), this.formatDate(end)];
    }
    this.setRightList()
  },
  setRightList(){
    let dataTime={startDate:this.fTimes[0]?this.fTimes[0]:'',endDate:this.fTimes[1]?this.fTimes[1]:''}
    getMonitoring(dataTime).then(res=>{
    if(res.data){
       this.rightEchart=res.data

    }
  })

  },

  formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },
    async setList(){
            let end = new Date();
      if(this.fTime.length<1){
this.fTime=[this.formatDate(end),this.formatDate(end)]
      }
      
      let dataTime={startDate:this.fTime[0]?this.fTime[0]:'',endDate:this.fTime[1]?this.fTime[1]:''}
        let res=await getWarningPerson(dataTime)
      this.warningPersonList=res.data
      console.log(this.warningPersonList,'this.warningPersonList');
        let res1=await getWarningNum(dataTime)
      this.warningNumList=[{
num: res1.data.mildNum,
name:'预警总人数',
type:3

      },
    {num: res1.data.moderateNum,
      name:'轻度预警',
      type:0

      },
    {num: res1.data.severeNum,
      name:'中度预警',
      type:1
      
      },
    {num: res1.data.warnNum,
      name:'重度预警',
      type:2

      }]
    


      console.log(this.warningNumList,'this.warningNumList');
        let res2=await getSexWarningNum(dataTime)
 
      this.sexWarningNumList=res2.data
      console.log(this.sexWarningNumList,'this.sexWarningNumList');
        let res3=await getKeyWordNum(dataTime)
      let total = res3.data.reduce((sum, item) => sum + item.num, 0);
        this.keyWordNumList=   res3.data.filter(item => item.keyWord != null && String(item.keyWord).trim() !== '')
        .map(item => {
  return {
    ...item, // 保留原有属性
    percentage: (item.num / total * 100).toFixed(2)  // 计算百分比并保留两位小数
  };
});
    
        let res4=await getTerminalProportion(dataTime)
   let terList=[]
      res4.data.forEach(el => {
         terList.push({
          name: el.terminalName==0?'小程序':el.terminalName==2?'服务站':el.terminalName==3?'快乐星球':'自助仪',
          value:el.peopleNum

          
        });
      });
      this.terminalProportionList=terList
  let res5 =await getCallData(dataTime);
  this.callDataList=res5.data

  },

}
}
</script>
<style lang="scss" scoped>
.screen{
    width: calc(100% - 60px);
    height:100vh;
    margin: 25px 30px;
    overflow: auto;
}
.fTime{
    width: 100%;
height: 66px;
background: #FFFFFF;
box-shadow: 0px 2px 4px 0px rgba(0,0,0,0.02);
border-radius: 5px 5px 5px 5px;
line-height: 66px;
padding: 0 2vw;
}
.screenList{
    display: flex;
    justify-content: space-between;
}
.left{
    width: 75.5%;
 
}
.right{
    width: 23.5%;

}

.everyOne{
    width: 100%;
padding: 20px;

background: #FFFFFF;
.title{
    display: flex;
    margin-bottom: 15px;
    .line{
    width: 4px;
height: 20px;
background: #3794FE;
border-radius: 3px 3px 3px 3px;
margin: 4px 4px 4px 0;
}
.text{
font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 18px;
color: #282D30;
line-height: 28px;
text-align: left;
font-style: normal;
text-transform: none;
}
}

.content{
    display: flex; 
  overflow: auto; /* 保持滚动能力 */
 
}
  /* 滚动条样式 */
  .content::-webkit-scrollbar {
      height: 1px; /* 默认状态下滚动条的宽度 */
    }

    .content::-webkit-scrollbar-thumb {
      background-color: rgba(0, 0, 0, 0.2); /* 默认状态下滚动条的颜色 */
      border-radius: 2px; /* 滚动条的圆角 */
    }

    /* 鼠标悬停时的滚动条样式 */
    .content:hover::-webkit-scrollbar {
      height: 4px; /* 悬停时滚动条的宽度 */
    }

    .content:hover::-webkit-scrollbar-thumb {
      background-color: rgba(0, 0, 0, 0.5); /* 悬停时滚动条的颜色 */
      border-radius: 4px; /* 悬停时滚动条的圆角 */
    }
.personList{
    flex: 0 0 380px; /* 不增长也不缩小，基础宽度为 100px */
      width: 380px; /* 这个宽度会生效 */
    display: flex;

    justify-content: space-between;
    align-items: center;
    padding:12px 24px ;
    background: #F3F8FF;
    margin: 0  13px;

border-radius: 16px 16px 16px 16px;
    img{
        width: 44px;
    }

}
.personInfos{
  width: 55%;
  margin: 0 14px ;
}
.personInfo{
        margin: 0 22px 0 14px ;
    }
    .personDetail{
        display: flex;
        justify-content: space-between;
        margin-bottom: 15px;
        .name{

font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;
color: #333333;
line-height: 22px;
text-align: left;
font-style: normal;
text-transform: none;
        }
        .other{

font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;
color: #999999;
line-height: 22px;
text-align: left;
font-style: normal;
text-transform: none;
        }
        .className{

font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;
color: #333333;
line-height: 22px;
text-align: left;
font-style: normal;
text-transform: none;

        }
        .warningName{

font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;

line-height: 22px;
text-align: left;
font-style: normal;
text-transform: none;
        }
    }

.substance{
    display: flex;
    justify-content: space-around;
    align-items: center;
    img{
        width: 44px;
    }
    .list{
        display: flex;
    justify-content: space-between;
    align-items: center; 
    }
    .waningNum{
        display: flex;
        justify-content: center;
        margin-bottom: 15px;
    }
    .numName{
        display: flex;
font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;
color: #333333;
line-height: 22px;
text-align: left;
font-style: normal;
text-transform: none;
    }
    .number{
 
 font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
 font-weight: normal;
 font-size: 28px;
 color: #1D2129;
 text-align: left;
 font-style: normal;
 text-transform: none;
 }
}

}

.progress-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin: 20px 0;
}

.progress {
  display: flex;
  width: 90%; /* 你可以根据需要调整进度条的宽度 */
  height: 40px;

  overflow: hidden;
  position: relative;
}

.progress-part {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-right: -12px;

  position: relative;
  transition: width 0.3s ease;
}

.progress-part span {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
}

.progress-part:first-child {
  background-color: #4a90e2; /* 蓝色 */
  // border-radius: 15px;
    position: relative;
    z-index: 99;
}

.progress-part:last-child {
  background-color: #f56c6c; /* 红色 */
  // border-radius: 0 15px 15px 0;
}

.help{
    display: flex;
    justify-content: space-around;
    .everyHelp{
        width: 235px;
height: 90px;
background: linear-gradient( 180deg, #E1EFFF 0%, #FFFFFF 100%);
border-radius: 10px 10px 10px 10px;
border: 1px solid #3794FE;
display: flex;
justify-content: center;
flex-direction: column;
align-items: center;
.helpTit{

font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 16px;
color: #333333;
line-height: 18px;
text-align: left;
font-style: normal;
text-transform: none;
margin-bottom: 20px;
}
.helpNums{
    display: flex;
    align-items: center;
}
.helpNum{

font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 30px;
color: #3794FE;
line-height: 18px;
text-align: left;
font-style: normal;
text-transform: none;
margin-right: 10px;
}
    }
}
.screenBettom{
    display: flex;
    justify-content: space-between;
    .bottom{
        width: 49%;
        height: 500px;
        background: #fff;
    }
    .topTit{
        display: flex;
    justify-content: space-between; 
    }
}
.diflex{
    display: flex;
    justify-content: space-between;

}
.el-progress--line {
  margin:5px 15px 15px;
  max-width: 170px;
  width: 15vw;

}
.chart{
    width: 100%;
    height: 500px;
}
.scale{
    margin: 10px 0 5px; 
}
.scaleName{
    width:100px
}
.ovHidden{
    white-space: nowrap;

	overflow: hidden;         
	text-overflow: ellipsis;      
}

.mg16{
    margin-top: 16px ;
}
.mg10{
    margin: 10px 0;
}
.zdyPad{
    padding: 22px 20px;
}
.rightTit{

font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 12px;
color: #9BA2AB;
line-height: 20px;

font-style: normal;
text-transform: none;
}
.oneMini{
  min-height:36.6vh
}
.timeNum{
  width: 90px;
height: 30px;
border-radius: 20px 20px 20px 20px;
border: 1px solid #CACACA;
color: #CACACA;
line-height: 30px;
text-align: center;
}
.active{
  color: #3794FE;
  border: 1px solid #3794FE;
}
</style>
