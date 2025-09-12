<script setup>
import {ref, computed, watch, onMounted} from 'vue'
import {deleteAll, deleteNotice, getListNoPage, setRead, setReadAll} from "@/api/system/user";
import {
  getOrgVisitor,
} from "@/api/system/orgVisitor";
import {getStorage} from "@/utils/auth";

const {
  proxy
} = getCurrentInstance();
// 移除 TypeScript 类型注解，使用纯 JavaScript 写法
const calendar = ref()

// 移除参数类型注解，保持函数逻辑不变
const selectDate = (val) => {
  console.log(calendar.value)
  if (!calendar.value) return
  calendar.value.selectDate(val)
  // setTimeout(()=>{
  //   const rootElement = document.getElementsByClassName("el-calendar-table__row");
  //   console.log(rootElement)
  //   rootElement[rootElement.length - 1].classList.add('expanded-end');
  // },500)

}
const dbList = ref([
  {
    title: "标题",
    desc: "晚上五点记得给张嘉译心理访谈",
    date: "2024-08-11",
    time: "14：03",
    user: "张志杰/胡晓丽/季军"
  },
  {
    title: "标题",
    desc: "晚上五点记得给张嘉译心理访谈",
    date: "2024-08-11",
    time: "14：03",
    user: "张志杰/胡晓丽/季军"
  },
])

const activeName = ref("1")
const isExpanded = ref(true)
const openMsg = ref(false)
const Matter = ref(false)
const msgTitle = ref("")
const msgInfo = ref("")
const msgList = ref([
  {
    name: "续费通知",
    des: "您的产品使用期限即将截止，如需继续使用产品请前…",
  },
  {
    name: "续费通知",
    des: "您的产品使用期限即将截止，如需继续使用产品请前…",
  },
  {
    name: "续费通知",
    des: "您的产品使用期限即将截止，如需继续使用产品请前…",
  },
])
const handleClick = () => {
  getMsgList(activeName.value)
}
const Retract = () => {
  isExpanded.value = !isExpanded.value;

}
const currentDate = ref(new Date()) // 当前选中日期
const calendarRange = computed(() => {
  if (isExpanded.value) {
    // 全月范围：当月第一天到当月最后一天
    const year = currentDate.value.getFullYear()
    const month = currentDate.value.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    console.log(firstDay, lastDay)
    return [firstDay, lastDay]
  } else {
    // 本周范围：当前日期所在周的周一到周日（可根据需求调整为周日到周六）
    const today = new Date(currentDate.value)
    const day = today.getDay() || 7 // 转换为周一为1，周日为7
    const monday = new Date(today)
    monday.setDate(today.getDate() - (day - 1)) // 计算周一
    const sunday = new Date(monday)
    sunday.setDate(monday.getDate() + 6) // 计算周日
    console.log(monday, sunday)
    return [monday, sunday]
  }
})

// 监听状态变化，动态添加/移除类名
// watch(isExpanded, (newVal) => {
//   if (newVal) {
//     const rootElement = document.getElementsByClassName("el-calendar-table__row");
//     rootElement[0].classList.add('expanded-state');
//     rootElement[0].classList.remove('expanded-end');
//   } else {
//     const rootElement = document.getElementsByClassName("el-calendar-table__row");
//     rootElement[0].classList.remove('expanded-state');
//     rootElement[0].classList.add('expanded-end');
//   }
// });
//
// // 初始化状态
// onMounted(() => {
//   if (isExpanded.value) {
//     const rootElement = document.getElementsByClassName("el-calendar-table__row");
//     rootElement[0].classList.add('expanded-state');
//     rootElement[rootElement.length - 1].classList.add('expanded-end');
//   }
// });
function getMsgList(index) {
  msgList.value = []
  getListNoPage(index).then(res => {
    console.log(res)
    msgList.value = res.rows
  })
}

function delect(e, index) {
  console.log("删除", e);
  proxy.$modal
      .confirm('是否确认删除该通知？')
      .then(function () {
        return deleteNotice(e.noticeId);
      })
      .then(() => {
        getMsgList(index)
        proxy.$modal.msgSuccess("删除成功");
      })
      .catch(() => {
      });
}

function lookMsg(e) {
  console.log("查看", e);
  msgInfo.value = e
  openMsg.value = true
  setRead(e.noticeId).then(res => {
    getMsgList(activeName.value == 1 ? '0' : '1')
  })
}

function addDb() {
  drawer.value = true
}

function onSubmit() {
}

function btnClick() {
  if (activeName.value == '1') {
    proxy.$modal.confirm('是否确认全部已读通知？').then(() => {
      setReadAll().then(res => {
        proxy.$modal.msgSuccess("已全部已读");
        getMsgList(0)
      })
    }).catch(() => {
        });

  } else {
    console.log("全部清空");
    proxy.$modal
        .confirm('是否确认全部清空通知？')
        .then(function () {
          return deleteAll();
        }).then(() => {
      proxy.$modal.msgSuccess("清空成功");
      getMsgList(activeName.value == 1 ? '0' : '1')
        })
        .catch(() => {
        });
  }
}

const drawer = ref(false)
const form = ref({})
const rules = ref({
  name: [
    {required: true, message: '请填写待办标题', trigger: 'blur'},
  ],
  desc: [
    {
      required: true,
      message: '请填写待办描述',
      trigger: 'blur',
    },
  ],
  date: [
    {
      required: true,
      message: '请选择提醒时间',
      trigger: 'change',
    },
  ],
})
const userList = ref([])
const getUser = () => {
  let visData = {
    // strId: strId,
    pageNum: 1,
    pageSize: 100000,
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId")
  }
  getOrgVisitor(visData).then((res) => {
    console.log(res, 5555)
    userList.value = res.rows;
  });
}
const matterInfo = ref({})
const lookMatter = (e) => {
  Matter.value = true
  matterInfo.value = e
}
getMsgList(0)
getUser()
</script>

<template>
  <div style="width: 483px;margin-right: 22px;margin-left: 29px">
    <div
        style="background: rgba(255,255,255,0.8);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;height: 866px;overflow: hidden">
      <!--         日历   -->
      <div id="cal" :style="{ height: isExpanded ? 'auto' : '190px', }" class="calendars">
        <el-calendar ref="calendar" v-model="currentDate">
          <template #header="{ date }">
            <span style="font-size: 24px">{{ date }}</span>
            <el-button-group>
              <el-button size="small" style="border: none" @click="selectDate('prev-month')">
                <img src="@/assets/images/zuo.png" style="width: 9.66px;height: 17.7px">
              </el-button>
              <el-button size="small" style="border: none;margin-left: 25px" @click="selectDate('next-month')">
                <img src="@/assets/images/you.png" style="width: 9.66px;height: 17.7px">
              </el-button>
            </el-button-group>
          </template>
        </el-calendar>
      </div>
      <div style="width: 100%;text-align: center;background-color: white;height: 20px">
        <img :class="{ 'rotate-180': !isExpanded }" src="@/assets/indexImg/up.png"
             style="width: 17px;height: 9.6px;cursor: pointer" @click="Retract">
      </div>
      <!--         待办   -->
      <div style="font-family: 'Alibaba PuHuiTi'">
        <div style="display: flex;padding-left: 19px;align-items: center;position: relative">
          <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
          <p style="margin-left: 13px;font-size: 18px">待办事项</p>
          <div v-if="dbList.length != 0"
               style="width: 28px;height: 28px;border-radius: 50%;position: absolute;top: 0;right: 30px;cursor: pointer"
               @click="addDb"><img src="@/assets/indexImg/add.png" style="width: 28px;height: 28px"></div>
        </div>
        <div v-if="dbList.length != 0" style="padding-left: 19px;">
          <div v-for="(item,index) in dbList" style="display: flex;margin-top: 20px">
            <div style="width: 23px;height: 23px;border-radius: 50%"><img src="@/assets/indexImg/daiban.png"
                                                                          style="width: 23px;height: 23px;"></div>
            <div style="margin-left: 15px;font-weight: 400;cursor: pointer" @click="lookMatter(item)">
              <p style="font-family: 'Alibaba PuHuiTi';font-size: 16px;">{{ item.title }}</p>
              <p style="font-family: 'Alibaba PuHuiTi';font-size: 14px;color: rgba(102, 102, 102, 1);margin-top: 8px">
                时间：{{ item.date }} {{ item.time }}</p>
            </div>
          </div>
        </div>
        <div v-else style="padding-left: 19px;">
          <div
              style="width: 100%;height: 100px;display: flex;justify-content: center;align-items: center;cursor: pointer"
              @click="addDb">
            <img src="@/assets/indexImg/add.png" style="width: 28px;height: 28px;margin-right: 10px"><span
              style="color: #3794FE;font-size: 16px">添加一个待办事项试试</span>
          </div>
        </div>
      </div>
      <!--         通知   -->
      <div style="font-family: 'Alibaba PuHuiTi';margin-top: 20px">
        <div style="display: flex;padding-left: 19px;align-items: center;position: relative">
          <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
          <p style="margin-left: 13px;font-size: 18px">通知公告</p>
        </div>
        <div style="padding-left: 19px;position: relative">
          <p v-if="activeName == '0'"
             style="color: rgba(253, 106, 106, 1);font-size: 16px;position: absolute;right: 30px;top: 10px;cursor: pointer;z-index: 99"
             @click="btnClick">清空</p>
          <div style="">
            <el-tabs v-model="activeName" class="demo-tabs" style="width: 94%" @tab-click="handleClick">
              <el-tab-pane label="未读" name="1">
                <div class="scroll-container">
                  <div v-for="(item,index) in msgList" style="max-height:260px;overflow: hidden">
                    <div style="display: flex;position: relative">
                      <p style="font-size: 14px;color: rgba(51, 51, 51, 1)">{{ item.noticeTitle }}</p>
                      <div
                          style="width: 10px;height: 10px;background-color: rgba(253, 106, 106, 1);border-radius: 50%;margin-left: 10px"></div>
                      <p style="font-size: 14px;color: rgba(253, 106, 106, 1);position: absolute;right: 45px;cursor: pointer"
                         @click="delect(item,0)">删除</p>
                      <p style="font-size: 14px;color: rgba(55, 148, 254, 1);position: absolute;right: 5px;cursor: pointer"
                         @click="lookMsg(item)">查看</p>
                    </div>
                    <p style="font-size: 14px;color: rgba(51, 51, 51, 1);margin-top: 10px"
                       v-html="item.noticeContent"></p>
                    <el-divider/>
                  </div>
                </div>
                <div v-if="msgList.length == 0"
                     style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
                  <img src="@/assets/images/msgBG.png">
                </div>
                <div v-if="msgList.length != 0 && activeName == 1"
                     style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;margin-top: 15px"
                     @click="btnClick">
                  全部已读
                </div>
              </el-tab-pane>
              <el-tab-pane label="已读" name="0">
                <div class="scroll-container">
                  <div v-for="(item,index) in msgList">
                    <div style="display: flex;position: relative">
                      <p style="font-size: 14px;color: rgba(51, 51, 51, 1)">{{ item.noticeTitle }}</p>
                      <p style="font-size: 14px;color: rgba(253, 106, 106, 1);position: absolute;right: 45px;cursor: pointer"
                         @click="delect(item,1)">删除</p>
                      <p style="font-size: 14px;color: rgba(55, 148, 254, 1);position: absolute;right: 5px;cursor: pointer"
                         @click="lookMsg(item)">查看</p>
                    </div>
                    <p style="font-size: 14px;color: rgba(51, 51, 51, 1);margin-top: 10px;width: 80%; white-space: nowrap;text-overflow: ellipsis;overflow: hidden"
                       v-html="item.noticeContent"></p>
                    <el-divider/>
                  </div>
                </div>
                <div v-if="msgList.length == 0"
                     style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
                  <img src="@/assets/images/msgBG.png">
                </div>

              </el-tab-pane>
            </el-tabs>
          </div>
        </div>
      </div>
    </div>
    <el-dialog
        v-model="openMsg"
        :align-center="true"
        :title="msgInfo.noticeTitle"
        width="500"
    >
      <p style="font-size: 15px" v-html=" msgInfo.noticeContent "></p>

      <template #footer>
        <div style="width: 100%;text-align: right;font-size: 14px">
          <div class="footTitle">心理生态云平台</div>
          <div style="color: #999">{{ msgInfo.createTime }}</div>
        </div>
      </template>
    </el-dialog>
    <el-dialog
        v-model="Matter"
        align-center
        title="待办事项"
        width="500">
      <div style="display: flex;justify-content: space-between;margin-bottom: 16px">
        <p style="font-size: 16px">{{ matterInfo.title }}</p>
        <p style="color: #3794FE">{{ matterInfo.date }} {{ matterInfo.time }}</p>
      </div>
      <p style="font-size: 14px">{{ matterInfo.desc }}</p>
      <el-divider/>
      <p style="font-size: 14px">{{ matterInfo.user }}</p>
      <el-divider/>
      <template #footer>
        <div style="width: 100%;text-align: right;font-size: 14px">
          <el-button size="large" @click="Matter = false">关闭</el-button>
          <el-button size="large" type="primary" @click="Matter = false">知道了</el-button>
        </div>
      </template>
    </el-dialog>
    <el-drawer
        v-model="drawer"
        size="520"
        title="添加待办事项">
      <el-divider/>
      <el-form :model="form" :rules="rules" label-width="auto">
        <el-form-item label="待办标题" prop="name">
          <el-input v-model="form.name"/>
        </el-form-item>
        <el-form-item label="待办描述" prop="desc">
          <el-input v-model="form.desc"/>
        </el-form-item>
        <el-form-item label="提醒日期" prop="date">
          <el-date-picker
              v-model="form.date"
              placeholder="请选择日期"
              style="width: 100%"
              type="date"
          />
        </el-form-item>
        <el-form-item label="提醒时间">
          <el-time-picker
              v-model="form.time"
              placeholder="请选择时间  "
              style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="关联人员">
          <el-select v-model="form.region" multiple placeholder="选择关联人员" style="width: 100%">
            <el-option v-for="(item,index) in userList" :label="item.visitorName" :value="item.visitorId"/>
          </el-select>
        </el-form-item>
        <el-form-item>
          <div style="width: 100%;text-align: right">
            <el-button size="large" @click="drawer = false">取消</el-button>
            <el-button size="large" type="primary" @click="onSubmit">提交</el-button>
          </div>
        </el-form-item>
      </el-form>
    </el-drawer>
  </div>
</template>

<style scoped>

.feature-dragger {
  display: flex;
  gap: 20px;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.drag-container {
  flex: 1;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  background: #fff;
}

.drag-container h3 {
  margin: 0 0 12px 0;
  color: #111827;
  font-size: 18px;
}

.count-info {
  color: #6b7280;
  font-size: 14px;
  margin-bottom: 16px;
  display: inline-block;
}

/* 功能项样式 */
.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin: 8px 0;
  background: #f9fafb;
  border-radius: 6px;
  cursor: grab;
  transition: all 0.2s;
}

.feature-item:active {
  cursor: grabbing;
}

.feature-item:hover {
  background: #f3f4f6;
}

.feature-icon {
  width: 48px;
  height: 48px;
  border-radius: 4px;
  object-fit: contain;
}

.feature-info {
  flex: 1;
}

.feature-name {
  font-size: 16px;
  color: #111827;
  display: block;
}

.feature-desc {
  font-size: 12px;
  color: #6b7280;
}

/* 空状态样式 */
.empty-state {
  text-align: center;
  padding: 40px 0;
  color: #9ca3af;
  font-size: 14px;
  border: 2px dashed #e5e7eb;
  border-radius: 6px;
}

::v-deep .el-calendar-table td {
  border: none !important;
  height: 20px;
}

::v-deep .el-calendar-table .el-calendar-day {
  width: 35px;
  height: 35px !important;
  margin: 0px 15.5px;
  display: flex;
  align-items: center;
  justify-content: center;
}

::v-deep .el-calendar-table td.is-selected {
  color: white;
  background-color: rgba(255, 255, 255, 0);
}

::v-deep .is-selected .el-calendar-day {
  border-radius: 50%;
  background: linear-gradient(138deg, #51AAFE 0%, #4183FB 100%);
  color: white !important; /* 可选：同时修改文字颜色以提高对比度 */
}

::v-deep .el-calendar-table .el-calendar-day:hover {
  border-radius: 50%;
  color: black;
}

::v-deep .el-calendar-table__row {
  display: block;
}

::v-deep th {
  margin-left: 10px !important;
}

::v-deep .el-calendar__body {
  padding: 12px 9px 0px;
}

.el-divider--horizontal {
  margin: 10px 0;
  border: 0.3px solid rgba(238, 238, 238, 1);
}

.calendars {
  /* 原有样式保留，新增过渡动画配置 */
  transition: height 0.5s ease; /* 高度变化时长0.3秒，动画曲线平缓 */
  overflow: hidden; /* 防止收起时内部内容溢出显示 */
}

.rotate-180 {
  transform: rotate(180deg);
}

:deep(.expanded-state .current) {
  color: #999999; /* 灰色 */
}

:deep(.expanded-end .next) {
  color: #999999; /* 灰色 */
}

::v-deep .el-dialog__title {
  font-size: 18px;
  font-weight: 600;
}

::v-deep .el-drawer.rtl {
  height: 100% !important;
}

::v-deep .el-dialog {
  margin-top: auto !important;
  border-radius: 10px;
}

::v-deep .el-divider--horizontal {
  border: 0.3px solid rgba(238, 238, 238, 0.5);
}
.scroll-container {
  max-height: 250px;
  overflow-y: scroll;
}
.scroll-container::-webkit-scrollbar-track {
  background: transparent; /* 轨道透明 */
}
::v-deep .el-tabs__item{
  font-size: 16px !important;
}
</style>