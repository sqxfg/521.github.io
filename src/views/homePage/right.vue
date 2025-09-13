<script setup>
import {computed, onMounted, ref} from "vue";
import draggable from 'vuedraggable';
import { getTestTask } from "@/api/system/orgTesttask";
import { setStorage, getStorage, removeStorage } from "@/utils/auth";
import router from '@/router'
const {
  proxy
} = getCurrentInstance();
const operationList = ref([
  {
    name: "组织权限",
  },
  {
    name: "人员管理",
  },
  {
    name: "测评中心",
  },
  {
    name: "数据统计",
  },
  {
    name: "资源管理",
  },
  {
    name: "预约管理",
  },
  {
    name: "量表管理",
  },
  {
    name: "单位信息",
  },
  {
    name: "物联设备",
  },
])
const openOper = ref(false)
const changeOper = () => {
  openOper.value = true
}
const OperItems = ref([
  {name: '功能C'},
  {name: '功能D'},
  {name: '功能D6'}
])
const cepList = ref([
  // {
  //   name: '初中部学生9月份入学测评',
  //   time:"2024-08-11 14：03 — 2024-08-11 14：03",
  //   type:"团体测评",
  //   status:"进行中"
  // },
  // {
  //   name: '初中部学生9月份入学测评',
  //   time:"2024-08-11 14：03 — 2024-08-11 14：03",
  //   type:"团体测评",
  //   status:"已完成"
  // },
  // {
  //   name: '初中部学生9月份入学测评',
  //   time:"2024-08-11 14：03 — 2024-08-11 14：03",
  //   type:"团体测评",
  //   status:"已完成"
  // },
  // {
  //   name: '初中部学生9月份入学测评',
  //   time:"2024-08-11 14：03 — 2024-08-11 14：03",
  //   type:"团体测评",
  //   status:"进行中"
  // },
])
const getCp = () =>{
  let data = {
    pageNum: 1,
    pageSize: 4,
    orgId: getStorage("orgId"),
    taskStatus: 1,
  };
  getTestTask(data).then((res) => {
    console.log(res,99999)
    cepList.value = res.rows;
  });
}
const goCp = (e) =>{
  console.log(e)
  router.push('/testTask/reportDetail?taskId='+e.taskId+'&repairState=0&orgId='+e.orgId+'&taskGroup=0');
}
getCp()
const isdraggable = ref(false)
onMounted(()=>{
  if (operationList.value.length >= 10){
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
  if (operationList.value.length >= 10){
    isdraggable.value = true
    console.log( isdraggable.value);
  }
};
const handleFunctionAddRemove = (evt)=>{
  console.log('从首页移除:', evt);
  if (operationList.value.length < 10){
    isdraggable.value = false
    console.log( isdraggable.value);
  }
}
const handleHiddenStart = (evt) => {
  const MAX_LENGTH = 10;
  // 检测operationList是否已达最大数量
  if (operationList.value.length >= MAX_LENGTH) {
    proxy.$modal.msgWarning(`首页功能最多只能添加10个，当前已达上限！\n可先移除不需要的功能再添加`);
  }
};
const handleAddOper = (evt)=>  {
  console.log('添加到首页:', evt);
}
const handleRemoveOper = (evt)=>  {
  console.log('移除:', evt);
}
</script>

<template>
  <div style="width: 540px">
    <div style="height: 100%">
      <el-row style="height:400px">
        <el-col :span="24">
          <div
              style="width: 100%;height: 100%;background: rgb(255,255,255);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;padding: 20px">
            <div style="display: flex;align-items: center;position: relative">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">快捷操作</p>
              <p style="position:absolute;right: 20px;color: rgba(55, 148, 254, 1);cursor: pointer" @click="changeOper">
                设置</p>
            </div>
            <div
                style="width: 100%;height: 95%;display: flex; flex-wrap: wrap;justify-content: space-around;align-items: center;">
              <div v-for="(item,index) in operationList"
                   style="width: 152px;height: 60px;display: flex;flex-direction: column;background-color: rgba(243, 248, 255, 1);border-radius: 8px;align-items: center;justify-content: center;color: rgba(55, 148, 254, 1)">
                <p style="width: 76px;text-align: center">{{ item.name }}</p>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="height: 440px;margin-top: 16px;font-family: 'Alibaba PuHuiTi' !important;">
        <el-col :span="24">
          <div
              style="background: rgba(255,255,255,0.8);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;width: 100%;height: 450px;padding: 20px">
            <div style="display: flex;align-items: center;position: relative;margin-bottom: 19px">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">进行中的测评</p>
            </div>
            <div class="scroll-container" >
              <div v-for="(item,index) in cepList" @click="item.taskType == '1'?goCp(item):goCp(item)" style="cursor: pointer">
                <div style="display: flex;position: relative">
                  <p style="font-size: 16px;color: rgba(51, 51, 51, 1)">{{ item.taskName == ""?item.taskRange:item.taskName }}</p>
                  <div style="margin-left: 10px">
                    <el-tag type="success">进行中</el-tag>
                    <!--                  <el-tag type="danger" v-if="item.status  == '已完成'">{{ item.status }}</el-tag>-->
                  </div>
                  <p style="font-size: 16px;color: rgba(56, 135, 255, 1);position: absolute;right: 45px">{{ item.taskType == '1'?'团体测评':'个体测评' }}</p>
                </div>
                <p style="font-size: 14px;color: rgba(102, 102, 102, 1);margin-top: 10px;">时间：{{ item.dateStart }}——{{item.dateEnd}}</p>
                <el-divider/>
              </div>
            </div>
            <div v-if="cepList.length == 0"
                 style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
              <img src="@/assets/images/msgBG.png">
            </div>
<!--            <div-->
<!--                style="width: 100%;text-align: center;font-size: 14px;color: rgba(153, 153, 153, 1);margin-bottom: 5px;cursor: pointer">-->
<!--              暂无更多测评-->
<!--            </div>-->
          </div>
        </el-col>
      </el-row>
    </div>
    <el-dialog
        v-model="openOper"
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
              v-model="operationList"
              :animation="300"
              :group="functionItemsGroup"
              style="display: flex; flex-wrap: wrap "
              @add="handleFunctionAdd"
              @remove="handleFunctionAddRemove"
          >
            <!-- 使用 #item 插槽替代直接 v-for -->
            <template #item="{ element }">
              <div
                  style="min-width: calc(20% - 1rem);max-width: calc(20% - 1rem);height: 60px;margin: 15px 5px 15px 5px;display: flex;flex-direction: column;align-items: center;justify-content: center;background-color: rgba(243, 248, 255, 1);cursor: pointer">
                <p style="font-size: 20px;">{{ element.name }}</p>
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
              v-model="OperItems"
              :animation="300"
              :group="hiddenItemsGroup"
              style="display: flex; flex-wrap: wrap;"
              @add="handleAddOper"
              @start="handleHiddenStart"
              @remove="handleRemoveOper"
          >
            <!-- 使用 #item 插槽替代直接 v-for -->
            <template #item="{ element }">
              <div
                  style="min-width: calc(20% - 1rem);max-width: calc(20% - 1rem);height: 60px;margin-right: 10px;margin-bottom: 20px;display: flex;flex-direction: column;align-items: center;justify-content: center;margin-top: 30px;background-color: rgba(243, 248, 255, 1);cursor: pointer">
                <p style="font-size: 20px;">{{ element.name }}</p>
              </div>
            </template>
          </draggable>
        </div>
        <div style="width: 100%;display: flex;justify-content: center;align-items: center">
          <el-button size="large" style="width: 110px" @click="openOper = false">取消</el-button>
          <el-button size="large" style="width: 110px" type="primary">确定</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.el-divider--horizontal{
  margin: 16px 0;
}
.scroll-container{
  width: 100%;max-height: 370px;overflow-y: scroll;
}
.scroll-container::-webkit-scrollbar-track {
  background: transparent; /* 轨道透明 */
}
</style>