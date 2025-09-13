<script setup >
import { ref ,onMounted,computed} from 'vue'
import draggable from 'vuedraggable';
import {getStorage} from "@/utils/auth";
import {
  getwarnVisitorAllList
} from "@/api/system/orgWarning";
import {
  getAppointmentRecordList,
} from "@/api/reservation/counselor.js";
import {
  getConsultingRoomList,
} from "@/api/reservation/roomManage.js";
const {
  proxy
} = getCurrentInstance();
import icon1 from "@/assets/indexImg/1.png"
import icon2 from "@/assets/indexImg/2.png"
import icon3 from "@/assets/indexImg/3.png"
import icon4 from "@/assets/indexImg/4.png"
import icon5 from "@/assets/indexImg/5.png"
import icon6 from "@/assets/indexImg/6.png"
import icon7 from "@/assets/indexImg/7.png"
import icon8 from "@/assets/indexImg/8.png"
import icon9 from "@/assets/indexImg/9.png"
import icon10 from "@/assets/indexImg/10.png"
import qdyj from "@/assets/indexImg/qdyj.png"
import zdyj from "@/assets/indexImg/zdyj.png"
import zzdyj from "@/assets/indexImg/zzdyj.png"
import address from "@/assets/indexImg/address.png"
const functionList = ref([
  {
    name:"组织权限",
    icon:icon1,
  },
  {
    name:"人员管理",
    icon:icon2,
  },
  {
    name:"测评中心",
    icon:icon3,
  },
  {
    name:"数据统计",
    icon:icon4,
  },
  {
    name:"资源管理",
    icon:icon5,
  },
  {
    name:"预约管理",
    icon:icon6,
  },
  {
    name:"量表管理",
    icon:icon7,
  },
  {
    name:"单位信息",
    icon:icon8,
  },
  {
    name:"物联设备",
    icon:icon9,
  },
  {
    name:"智能手表",
    icon:icon10,
  },
])
const openGn = ref(false)
const change=()=> {
  openGn.value = true
}
const shownItems = ref([
  {id: 1, name: '功能A'},
  {id: 2, name: '功能B'},
  {id: 5, name: '功能1B'},
  {id: 6, name: '功能2B'},
  {id: 7, name: '功能3B'},
  {id: 8, name: '功能4B'},
  {id: 9, name: '功能5B'},
  {id: 10, name: '功能6B'},
])

const hiddenItems = ref([
  {icon: icon3, name: '功能C'},
  {icon: icon3, name: '功能D'},
  {icon: icon3, name: '功能D6'}
])
const activeWarning = ref("1")
const activeConsult = ref("1")
const yjLoad = ref(true)
const yujingList = ref([
  // {
  //   name:"刘湘楠",
  //   sex:"女",
  //   status:"中度预警",
  //   icon:qdyj
  // },
  // {
  //   name:"刘湘楠",
  //   sex:"女",
  //   status:"重度预警",
  //   icon:qdyj
  // },
  // {
  //   name:"刘湘楠",
  //   sex:"女",
  //   status:"轻度预警",
  //   icon:qdyj
  // },
  // {
  //   name:"刘湘楠",
  //   sex:"女",
  //   status:"重度预警",
  //   icon:qdyj
  // },
])
const zixunList = ref([

])
const roomList = ref([

])
const nowDate = () => {
  const now = new Date();
  let year = now.getFullYear();
  let mon = now.getMonth() + 1;
  let day = now.getDate();
  mon = mon < 10 ? '0' + mon : mon;
  day = day < 10 ? '0' + day : day;
  return `${year}-${mon}-${day}`;
};
const query = ref({
  counselorName: "",
  date: nowDate(),
  roleId: getStorage('roleId'),
  userId: getStorage('userId'),
  status: "4",
});
//获取预约资讯
const getZiXun = (e) =>{
  if (e == 1){
    getAppointmentRecordList(query.value)
        .then((res) => {
          console.log(res.data)
          for (let i=0;i<res.data.length;i++){
            res.data[i].reservationModelDetailList.forEach((item)=>{
              if (item.status == '1'){
                console.log(item)
                zixunList.value.push({
                  name:res.data[i].counselorName,
                  time:item.startDate+"—"+item.endDate,
                  gx:item.counselingDimensionId,
                  dre:res.data[i].appointmentLocation
                })
              }
            })
          }
        })
  }else {
    getConsultingRoomList({
      consultingHame:"",
      date: nowDate(),
    })
        .then((res) => {
          console.log(res)
          for (let i=0;i<res.data.length;i++){
            res.data[i].reservationModelDetails.forEach((item)=>{
              if (item.currentReservationNum != 0){
                console.log(item)
                roomList.value.push({
                  name:res.data[i].consultingName,
                  time:item.startDate+"—"+item.endDate,
                  gx:item.currentReservationNum+"/"+item.reservationNum,
                  dre:res.data[i].consultingAddress
                })
              }
            })
          }
        })
  }

}
const warningData = ref({
  pageNum:1,
  pageSize:10,
  orgId:getStorage('orgId'),
  tenantName:getStorage('tenantName')
})
//获取预警
const getWarning =()=>{
  getwarnVisitorAllList(warningData.value).then((res) => {
    console.log(959599)
    console.log(res)
    yujingList.value.push(...res.rows);
    if (yujingList.value.length < res.total){
      warningData.value.pageNum ++
    }
    yjLoad.value = false
  });
}
const handleClick =(e) =>{
  console.log(e.props.name)
  roomList.value = []
  zixunList.value = []
  getZiXun(e.props.name)
}
const zixunClick =(e) =>{
}
getZiXun(1)
// getWarning()
const isdraggable = ref(false)
onMounted(()=>{
  if (functionList.value.length >= 10){
    isdraggable.value = true
  }
})
// 动态配置hiddenItems的拖拽规则
const hiddenItemsGroup = computed(() => ({
  name: 'features',
  pull: !isdraggable.value,
  push: true
}));
const functionItemsGroup = computed(() => ({
  name: 'features',
  pull: true,
  push: !isdraggable.value,
}));
const handleFunctionAdd = (evt) => {
  if (functionList.value.length >= 10){
    isdraggable.value = true
    console.log( isdraggable.value);
  }
};
const handleFunctionAddRemove = (evt)=>{
  console.log('从首页移除:', evt);
  if (functionList.value.length < 10){
    isdraggable.value = false
    console.log( isdraggable.value);
  }
}
const handleHiddenStart = (evt) => {
  const MAX_LENGTH = 10;
  // 检测functionList是否已达最大数量
  if (functionList.value.length >= MAX_LENGTH) {
    proxy.$modal.msgWarning(`首页功能最多只能添加10个，当前已达上限！\n可先移除不需要的功能再添加`);
  }
};
const handleAdd = (evt)=>  {
  console.log('添加到首页:', evt);
}
const handleRemove = (evt)=>  {
  console.log('移除:', evt);
}

</script>

<template>
  <div style="width: 800px;margin-right: 22px">
    <div style="height: 100%">
      <!--            中间上面-->
      <el-row style="height: 400px">
        <el-col :span="24">
          <div style="width: 100%;height: 100%;background: #FFFFFF;box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;padding: 20px">
            <!--                  <el-button @click="change">更改</el-button>-->
            <div style="display: flex;align-items: center;position: relative">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">常用功能</p>
              <p style="position:absolute;right: 20px;color: rgba(55, 148, 254, 1);cursor: pointer" @click="change">设置</p>
            </div>
            <div style="width: 110%;height: 95%;display: flex; flex-wrap: wrap;justify-content: space-around;align-items: center;">
              <div v-for="(item,index) in functionList" style="width: calc(20% - 10px);height: 100px;display: flex;flex-direction: column">
                <img :src="item.icon" style="width: 76px;height: 76px">
                <p style="padding-top: 15px;width: 76px;text-align: center;font-family: 'Alibaba PuHuiTi';">{{item.name}}</p>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="height: 440px;margin-top:16px">
        <el-col :span="12">
          <div style="background: rgba(255,255,255,0.8);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;width: 100%;height: 450px;padding: 20px;position: relative">
            <div style="display: flex;align-items: center;position: relative">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">平台预警</p>
            </div>
            <p style="color: #3794FE;font-size: 14px;position: absolute;right: 30px;top: 55px;cursor: pointer;z-index: 99">查看更多</p>
            <el-tabs v-model="activeWarning" class="demo-tabs" @tab-click="zixunClick" style="width: 100%">
              <el-tab-pane label="测评预警" name="1" style="">
                <div style="width: 100%;text-align: left;font-size: 14px;color: rgba(51, 51, 51, 1);margin-bottom: 10px;cursor: pointer">近3天有{{ yujingList.length }}人产生了测评预警</div>
                <div style="width: 360px;height: 300px;overflow-y: scroll;"  v-infinite-scroll="getWarning" v-loading="yjLoad">
                  <div v-for="(item,index) in yujingList" style="background-color: rgba(243, 248, 255, 1);width: 351px;height: 70px;margin-bottom: 9px;border-radius: 16px;display: flex;align-items: center;justify-content: space-between;padding: 0px 23px;">
                    <div style="display: flex;align-items: center">
                      <img :src="qdyj" style="width: 40px;height: 40px" v-if="item.orgTaskTester[0].warnStatus == '1'">
                      <img :src="zdyj" style="width: 40px;height: 40px" v-if="item.orgTaskTester[0].warnStatus == '2'">
                      <img :src="zzdyj" style="width: 40px;height: 40px" v-if="item.orgTaskTester[0].warnStatus == '3'">
                      <p style="font-size: 16px;margin-left: 14px">{{item.orgTaskTester[0].visName}}</p>
                      <p style="font-size: 16px;margin-left: 11px;color: rgba(153, 153, 153, 1)">{{item.orgTaskTester[0].sex == '0'?'男':'女'}}</p>
                    </div>
                    <div>
                      <p style="font-size: 16px;margin-left: 90px;color: rgba(255, 194, 48, 1)" v-if="item.orgTaskTester[0].warnStatus == '1'">轻度预警</p>
                      <p style="font-size: 16px;margin-left: 90px;color: rgba(255, 148, 49, 1)" v-if="item.orgTaskTester[0].warnStatus == '2'">中度预警</p>
                      <p style="font-size: 16px;margin-left: 90px;color: rgba(253, 106, 106, 1)" v-if="item.orgTaskTester[0].warnStatus == '3'">重度预警</p>
                    </div>
                  </div>
                </div>

              </el-tab-pane>
              <el-tab-pane label="AI预警" name="0">
                <div style="width: 100%;text-align: left;font-size: 14px;color: rgba(51, 51, 51, 1);margin-bottom: 10px;cursor: pointer">近3天有{{ yujingList.length }}人产生了测评预警</div>
                <div style="width: 360px;height: 300px;overflow-y: scroll;"  v-infinite-scroll="getWarning" >
                  <div v-for="(item,index) in yujingList" style="background-color: rgba(243, 248, 255, 1);width: 351px;height: 70px;margin-bottom: 9px;border-radius: 16px;display: flex;align-items: center;justify-content: space-between;padding: 0px 23px;">
                    <div style="display: flex;align-items: center">
                      <img :src="qdyj" style="width: 40px;height: 40px" v-if="item.orgTaskTester[0].warnStatus == '1'">
                      <img :src="zdyj" style="width: 40px;height: 40px" v-if="item.orgTaskTester[0].warnStatus == '2'">
                      <img :src="zzdyj" style="width: 40px;height: 40px" v-if="item.orgTaskTester[0].warnStatus == '3'">
                      <p style="font-size: 16px;margin-left: 14px">{{item.orgTaskTester[0].visName}}</p>
                      <p style="font-size: 16px;margin-left: 11px;color: rgba(153, 153, 153, 1)">{{item.orgTaskTester[0].sex == '0'?'男':'女'}}</p>
                    </div>
                    <div>
                      <p style="font-size: 16px;margin-left: 90px;color: rgba(255, 194, 48, 1)" v-if="item.orgTaskTester[0].warnStatus == '1'">轻度预警</p>
                      <p style="font-size: 16px;margin-left: 90px;color: rgba(255, 148, 49, 1)" v-if="item.orgTaskTester[0].warnStatus == '2'">中度预警</p>
                      <p style="font-size: 16px;margin-left: 90px;color: rgba(253, 106, 106, 1)" v-if="item.orgTaskTester[0].warnStatus == '3'">重度预警</p>
                    </div>
                  </div>
                </div>
              </el-tab-pane>
            </el-tabs>
          </div>
        </el-col>
        <el-col :span="12">
          <div style="background: rgba(255,255,255,0.8);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;width: 100%;height: 450px;padding: 20px">
            <div style="display: flex;align-items: center;position: relative">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">预约咨询</p>
            </div>
            <el-tabs v-model="activeConsult" class="demo-tabs" @tab-click="handleClick" style="width: 100%">
              <el-tab-pane label="咨询师" name="1">
                <div  style="width: 360px;height: 340px;overflow-y: scroll;" >
                  <div v-for="(item,index) in zixunList" style="background-color: rgba(243, 248, 255, 1);width: 351px;height: 70px;margin-bottom: 19px;border-radius: 16px;display: flex;align-items: center;justify-content: space-between;padding: 0px 23px">
                    <div style="font-size: 16px;">
                      <div style="display: flex">
                        <p style="width: 100px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap">{{item.name}}</p>
                        <span style="color: rgba(153, 153, 153, 1);font-size: 14px;margin-left: 13px">{{item.time}}</span>
                      </div>

                      <div style="color: rgba(153, 153, 153, 1);font-size: 14px;margin-top: 10px;display: flex;align-items: center">
                        <img :src="address" style="width: 18px;height: 18px">{{item.dre}}</div>
                    </div>
                    <div style="text-align: right">
                      <p style="font-size: 16px;color: rgba(56, 135, 255, 1);width: 100px;overflow: hidden;white-space: nowrap;text-overflow: ellipsis">{{item.gx}}</p>
                    </div>
                  </div>
                  <div v-if="zixunList.length == 0"
                       style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
                    <img src="@/assets/images/msgBG.png">
                  </div>
                </div>
              </el-tab-pane>
              <el-tab-pane label="功能室" name="0">
                <div  style="width: 360px;height: 340px;overflow-y: scroll;" >
                  <div v-for="(item,index) in roomList" style="background-color: rgba(243, 248, 255, 1);width: 351px;height: 70px;margin-bottom: 19px;border-radius: 16px;display: flex;align-items: center;padding: 0px 23px">
                    <div style="font-size: 16px;">
                      <p>{{item.name}}<span style="color: rgba(153, 153, 153, 1);font-size: 14px;margin-left: 13px">{{item.time}}</span></p>
                      <div style="color: rgba(153, 153, 153, 1);font-size: 14px;margin-top: 10px;display: flex;align-items: center">
                        <img :src="address" style="width: 18px;height: 18px">{{item.dre}}</div>
                    </div>
                    <p style="font-size: 16px;color: rgba(56, 135, 255, 1);margin-left: 70px">{{item.gx}}</p>
                  </div>
                  <div v-if="roomList.length == 0"
                       style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
                    <img src="@/assets/images/msgBG.png">
                  </div>
                </div>

              </el-tab-pane>
            </el-tabs>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- 功能拖拽 -->
    <el-dialog
        v-model="openGn"
        :close-on-click-modal="false"
        :show-close="true"
        append-to-body
        style="text-align: center;border-radius: 16px "
        width="1000px"
    >
      <template #header="{ close, titleId, titleClass }">
        <div class="my-header">
          <p style="font-size: 24px;color: rgba(51, 51, 51, 1)">拖动功能图标可对功能模块进行排序</p>
        </div>
      </template>
      <div class="drag-container">
        <!-- 首页展示区域 -->
        <div class="drag-area">

          <!-- 拖拽容器 -->
          <draggable
              v-model="functionList"
              :animation="300"
              :group="functionItemsGroup"
              style="display: flex; flex-wrap: wrap "
              @add="handleFunctionAdd"
              @remove="handleFunctionAddRemove"
          >
            <!-- 使用 #item 插槽替代直接 v-for -->
            <template #item="{ element }">
              <div style="min-width: calc(20% - 1rem);max-width: calc(20% - 1rem);height: 150px;margin-right: 10px;margin-bottom: 10px;display: flex;flex-direction: column;align-items: center;justify-content: center">
                <img :src="element.icon" style="width: 76px;height: 76px">
                <p style="font-size: 20px;margin-top: 16px">{{element.name}}</p>
              </div>
            </template>

            <!-- 可选：空状态提示 -->
            <template #empty>
              <div class="empty-state">暂无展示功能，可从下方拖拽添加</div>
            </template>
          </draggable>
        </div>

        <!-- 隐藏功能区域 -->
        <div class="drag-area" style="position: relative">
          <p style="left: 10px;position: absolute;">以下功能模块在首页常用功能中不展示，仅在功能导航中展示。</p>
          <draggable
              v-model="hiddenItems"
              :animation="300"
              :group="hiddenItemsGroup"
              style="display: flex; flex-wrap: wrap;"
              @add="handleAdd"
              @start="handleHiddenStart"
              @remove="handleRemove"
          >
            <!-- 使用 #item 插槽替代直接 v-for -->
            <template #item="{ element }">
              <div style="min-width: calc(20% - 1rem);max-width: calc(20% - 1rem);height: 150px;margin-right: 10px;margin-bottom: 10px;display: flex;flex-direction: column;align-items: center;justify-content: center;margin-top: 30px">
                <img :src="element.icon" style="width: 76px;height: 76px">
                <p style="font-size: 20px;margin-top: 16px">{{element.name}}</p>
              </div>
            </template>
          </draggable>
        </div>
        <div style="width: 100%;display: flex;justify-content: center;align-items: center">
          <el-button size="large" style="width: 110px" @click="openGn = false">取消</el-button>
          <el-button size="large" type="primary" style="width: 110px">确定</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.el-divider--horizontal{
  margin: 10px 0;
  border: 0.3px solid rgba(238, 238, 238, 1);
}
::v-deep .el-tabs__item{
  font-size: 16px !important;
}
</style>