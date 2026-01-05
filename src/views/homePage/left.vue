<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from "vue";
import {
  deleteAll,
  deleteNotice,
  getListNoPage,
  setRead,
  setReadAll,
} from "@/api/system/user";
import { getOrgVisitor } from "@/api/system/orgVisitor";
import { getCalendarList, addCalendar } from "@/api/system/home";
import { getStorage } from "@/utils/auth";

const { proxy } = getCurrentInstance();
// 移除 TypeScript 类型注解，使用纯 JavaScript 写法
const calendar = ref();

// 移除参数类型注解，保持函数逻辑不变
const selectDate = (val) => {
  if (!calendar.value) return;
  calendar.value.selectDate(val);
  // setTimeout(()=>{
  //   const rootElement = document.getElementsByClassName("el-calendar-table__row");
  //   rootElement[rootElement.length - 1].classList.add('expanded-end');
  // },500)
};
const dbList = ref([]);

const activeName = ref("1");
const isExpanded = ref(true);
const openMsg = ref(false);
const Matter = ref(false);
const msgTitle = ref("");
const msgInfo = ref("");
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
]);
const handleClick = () => {
  getMsgList(activeName.value);
};
const Retract = () => {
  isExpanded.value = !isExpanded.value;
};
const currentDate = ref(new Date()); // 当前选中日期
const calendarRange = computed(() => {
  if (isExpanded.value) {
    // 全月范围：当月第一天到当月最后一天
    const year = currentDate.value.getFullYear();
    const month = currentDate.value.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    return [firstDay, lastDay];
  } else {
    // 本周范围：当前日期所在周的周一到周日（可根据需求调整为周日到周六）
    const today = new Date(currentDate.value);
    const day = today.getDay() || 7; // 转换为周一为1，周日为7
    const monday = new Date(today);
    monday.setDate(today.getDate() - (day - 1)); // 计算周一
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6); // 计算周日
    return [monday, sunday];
  }
});

// 监听状态变化，动态添加/移除类名
watch(
  currentDate,
  (newVal) => {
    const year = new Date(newVal).getFullYear();
    const month = new Date(newVal).getMonth() + 1;
    const day = new Date(newVal).getDate().toString().padStart(2, "0");

    // 仅清空查看用的dbList，不清除提醒定时器（核心修改：与提醒解耦）
    dbList.value = [];
    if (calendarList.value) {
      calendarList.value.forEach((item, targetIndex) => {
        if (item.day == day) {
          dateID.value = item.id;
          if (targetIndex !== -1) {
            const candidateItems = calendarList.value.slice(
              targetIndex,
              targetIndex + 3
            );
            candidateItems.forEach((num) => {
              if (num.userCalendarLogList) {
                dbList.value.push(...num.userCalendarLogList);
              }
            });
            dateID.value = calendarList.value[targetIndex].id;
          }
        }
      });
    }

    getCalendarInfo(year, month, day, dateID.value);
  },
  true
);

// // 初始化状态
// onMounted(() => {
//   if (isExpanded.value) {
//     const rootElement = document.getElementsByClassName("el-calendar-table__row");
//     rootElement[0].classList.add('expanded-state');
//     rootElement[rootElement.length - 1].classList.add('expanded-end');
//   }
// });
function getMsgList(index) {
  msgList.value = [];
  getListNoPage(index).then((res) => {
    msgList.value = res.rows;
  });
}

function delect(e, index) {
  proxy.$modal
    .confirm("是否确认删除该通知？")
    .then(function () {
      return deleteNotice(e.noticeId);
    })
    .then(() => {
      getMsgList(index);
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {});
}

function lookMsg(e) {
  msgInfo.value = e;
  openMsg.value = true;
  setRead(e.noticeId).then((res) => {
    getMsgList(activeName.value == 1 ? "0" : "1");
  });
}

function addDb() {
  drawer.value = true;
}

function onSubmit() {
  if (form.value.diaryTitle == "") {
    proxy.$modal.msgWarning("请填写待办标题！");
    return;
  }
  if (form.value.diary == "") {
    proxy.$modal.msgWarning("请填写待办描述！");
    return;
  }
  if (form.value.reminderDay == "") {
    proxy.$modal.msgWarning("请选择提醒日期！");
    return;
  }
  if (form.value.reminderDate == "") {
    proxy.$modal.msgWarning("请选择提醒时间！");
    return;
  }
  proxy.$refs.ToDoRef.validate((valid) => {
    addCalendarInfo();
  });
}

function btnClick() {
  if (activeName.value == "1") {
    proxy.$modal
      .confirm("是否确认全部已读通知？")
      .then(() => {
        setReadAll().then((res) => {
          proxy.$modal.msgSuccess("已全部已读");
          getMsgList(0);
        });
      })
      .catch(() => {});
  } else {
    proxy.$modal
      .confirm("是否确认全部清空通知？")
      .then(function () {
        return deleteAll();
      })
      .then(() => {
        proxy.$modal.msgSuccess("清空成功");
        getMsgList(activeName.value == 1 ? "0" : "1");
      })
      .catch(() => {});
  }
}

const drawer = ref(false);
const rules = ref({
  diaryTitle: [{ required: true, message: "请填写待办标题", trigger: "blur" }],
  diary: [
    {
      required: true,
      message: "请填写待办描述",
      trigger: "blur",
    },
  ],
  reminderDay: [
    {
      required: true,
      message: "请选择提醒日期",
      trigger: "change",
    },
  ],
  reminderDate: [
    {
      required: true,
      message: "请选择提醒时间",
      trigger: "change",
    },
  ],
});
const userList = ref([]);
const getUser = () => {
  let visData = {
    // strId: strId,
    pageNum: 1,
    pageSize: 100000,
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId"),
  };
  getOrgVisitor(visData).then((res) => {
    userList.value = res.rows;
  });
};
const reminderDialogVisible = ref(false); // 提醒弹窗显示
const reminderMsg = ref(""); // 提醒内容
const todayTodos = ref([]); // 存储「当前系统日期」的待办
const timerIds = ref([]); // 定时器ID管理（用于清除）
const dayRefreshTimer = ref(null); // 每日凌晨刷新定时器

// 新增：1. 获取系统当前日期（格式：年-月-日，如 2025-11-11）
const getCurrentSystemDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0"); // 月份补0
  const day = String(now.getDate()).padStart(2, "0"); // 日期补0
  return `${year}-${month}-${day}`;
};

// 新增：2. 筛选「当前系统日期」的待办
const filterTodayTodos = (allTodos) => {
  const today = getCurrentSystemDate();
  // 筛选条件：待办的 reminderDay（日期）= 系统当前日期，且有提醒时间
  console.log(today);
  console.log(allTodos);
  return allTodos.filter(
    (todo) =>
      todo.reminderDay === today &&
      todo.reminderDate &&
      todo.reminderDate.trim() !== ""
  );
};

// 新增：3. 清除所有定时器（防止重复或内存泄漏）
const clearAllTimers = () => {
  // 清除待办提醒定时器
  if (timerIds.value.length > 0) {
    timerIds.value.forEach((id) => clearTimeout(id));
    timerIds.value = [];
  }
  // 清除每日刷新定时器
  if (dayRefreshTimer.value) {
    clearTimeout(dayRefreshTimer.value);
    dayRefreshTimer.value = null;
  }
};

// 新增：4. 为今日待办设置提醒定时器
const setTodayReminders = () => {
  console.log(11);
  clearAllTimers(); // 先清除旧定时器，避免重复
  const now = new Date();
  console.log(22);
  console.log(todayTodos.value);
  todayTodos.value.forEach((todo) => {
    // 构建待办的完整提醒时间（如 2025-11-11 08:50:23）
    console.log(`${todo.reminderDay} ${todo.reminderDate}`);
    const reminderTime = new Date(`${todo.reminderDay} ${todo.reminderDate}`);
    const timeDiff = reminderTime - now; // 时间差（毫秒）
    console.log(reminderTime);
    console.log(timeDiff);
    // 仅对「未到时间」的待办设置定时器
    if (timeDiff > 0) {
      const timerId = setTimeout(() => {
        // 到点触发弹窗
        reminderMsg.value = `待办提醒：${todo.diaryTitle}\n内容：${todo.diary}`;
        reminderDialogVisible.value = true;
        lookMatter(todo);
        // 移除已触发的定时器ID
        const index = timerIds.value.indexOf(timerId);
        if (index !== -1) timerIds.value.splice(index, 1);
      }, timeDiff);

      timerIds.value.push(timerId); // 记录定时器ID
    }
  });

  // 设置「次日凌晨刷新」定时器（确保跨天后自动加载新一天的待办）
  setNextDayRefreshTimer();
};

// 新增：5. 设置次日凌晨刷新定时器（每天00:00:10触发）
const setNextDayRefreshTimer = () => {
  const now = new Date();
  // 计算次日凌晨00:00:10的时间戳
  const nextDay = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    10
  );
  const timeDiff = nextDay - now;

  dayRefreshTimer.value = setTimeout(() => {
    // 凌晨刷新时重新加载待办并设置提醒
    getCalendar();
  }, timeDiff);
};
const calendarList = ref();
const dateID = ref();
//获取日历待办事项
const getCalendar = () => {
  const year = new Date().getFullYear();
  const month = String(new Date().getMonth() + 1).padStart(2, "0");
  let visData = {
    year: year,
    month: month,
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId"),
  };
  getCalendarList(visData).then((res) => {
    calendarList.value = res.data;
    console.log("获取的待办数据", res);
    const date = new Date();
    const day = date.getDate().toString().padStart(2, "0");

    // 原有逻辑：根据选中日期加载dbList（保留，不影响用户查看）
    dbList.value = [];
    calendarList.value.forEach((item, targetIndex) => {
      if (item.day == day) {
        dateID.value = item.id;
        if (targetIndex !== -1) {
          const candidateItems = calendarList.value.slice(
            targetIndex,
            targetIndex + 3
          );
          candidateItems.forEach((num) => {
            if (num.userCalendarLogList) {
              dbList.value.push(...num.userCalendarLogList);
            }
          });
          dateID.value = calendarList.value[targetIndex].id;
        }
      }
    });
    console.log("获取的待办数据", dbList.value);
    console.log("获取的待办数据", calendarList.value);
    // 新增核心逻辑：筛选今日待办并设置提醒（与选中日期无关）
    todayTodos.value = filterTodayTodos(dbList.value);
    console.log(todayTodos.value);
    setTodayReminders(); // 为今日待办设置提醒
  });
};

const getCalendarInfo = (year, month, day, id) => {
  let visData = {
    year: year.toString(),
    month: String(month).padStart(2, "0"),
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId"),
  };
  getCalendarList(visData).then((res) => {
    calendarList.value = res.data;
    dbList.value = []; // 仅清空查看用的dbList，不影响提醒用的todayTodos

    // 原有逻辑：根据选中日期加载dbList（保留）
    calendarList.value.forEach((item, targetIndex) => {
      if (item.day == day) {
        dateID.value = item.id;
        if (targetIndex !== -1) {
          const candidateItems = calendarList.value.slice(
            targetIndex,
            targetIndex + 3
          );
          candidateItems.forEach((num) => {
            if (num.userCalendarLogList) {
              dbList.value.push(...num.userCalendarLogList);
            }
          });
          dateID.value = calendarList.value[targetIndex].id;
        }
      }
    });

    // 新增：每次加载待办后，重新筛选今日待办并更新提醒（防止新增待办后漏提醒）
    todayTodos.value = filterTodayTodos(dbList.value);
    setTodayReminders();
  });
};
const tiXiID = ref("");
const form = ref({
  id: tiXiID.value,
  diaryTitle: "",
  diary: "",
  reminderDay: "",
  reminderDate: "",
  associated: "",
});
const addCalendarInfo = () => {
  form.value.id = tiXiID.value;
  if (form.value.associated && form.value.associated.length != 0) {
    form.value.associated = form.value.associated.join(",");
  } else {
    form.value.associated = "";
  }
  addCalendar(form.value).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess(res.msg);
      drawer.value = false;
      form.value = {
        id: dateID.value,
        diaryTitle: "",
        diary: "",
        reminderDay: "",
        reminderDate: "",
        associated: "",
      };
      getCalendar();
    } else {
      proxy.$modal.msgWarning(res.msg);
      drawer.value = false;
    }
  });
};

const matterInfo = ref({});
const lookMatter = (e) => {
  Matter.value = true;
  matterInfo.value = e;
};
const disabledDate = (time) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // 将当前时间设置为今天0点，避免时分秒影响判断
  return time.getTime() < today.getTime();
};
const changeCalendar = (e) => {};
onUnmounted(() => {
  clearAllTimers();
});
getMsgList(0);
getUser();
getCalendar();
watch(
  () => isExpanded.value,
  (newVal) => {
    // 折叠状态（只显示当周）
    if (!newVal) {
      setTimeout(() => {
        // 1. 获取所有日历行（包含星期头部下方的日期行）
        const allRows = document.querySelectorAll(".el-calendar-table__row");
        // 2. 找到选中日期所在的行
        const selectedDateEl = document.querySelector(".current.is-selected");
        if (!selectedDateEl) return;
        const targetRow = selectedDateEl.closest(".el-calendar-table__row");
        if (!targetRow) return;

        // 3. 隐藏所有行，只显示目标周行
        allRows.forEach((row) => {
          // 保留星期头部（通常是第一行，包含“日/一/二”）和目标周行
          if (
            row === targetRow ||
            Array.from(row.children).some(
              (cell) => cell.textContent.trim() === "日"
            )
          ) {
            row.classList.remove("calendar-row-hidden");
          } else {
            row.classList.add("calendar-row-hidden");
          }
        });

        // 4. 给日历容器添加折叠标识（用于CSS固定高度）
        document.querySelector(".calendars").classList.add("collapsed");
      }, 100);
    }
    // 展开状态（显示全月）
    else {
      // 1. 恢复所有行显示
      const allRows = document.querySelectorAll(".el-calendar-table__row");
      allRows.forEach((row) => {
        row.classList.remove("calendar-row-hidden");
      });
      // 2. 移除折叠标识
      document.querySelector(".calendars").classList.remove("collapsed");
    }
  }
);
const chooseDate = (e) => {
  console.log(e);
  let year = e.split("-")[0];
  let month = e.split("-")[1];
  let day = e.split("-")[2];
  let visData = {
    year: year,
    month: month,
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId"),
  };
  getCalendarList(visData).then((res) => {
    console.log(res);
    res.data.forEach((item) => {
      if (item.day == day) {
        tiXiID.value = item.id;
      }
    });
    console.log(tiXiID.value);
  });
};
</script>

<template>
  <div style="width: 483px; margin-right: 22px; margin-left: 29px">
    <div
      style="
        background: rgba(255, 255, 255, 1);
        box-shadow: 2px 4px 15px 0px rgba(125, 125, 125, 0.1);
        border-radius: 14px 14px 14px 14px;
        height: 866px;
        overflow: hidden;
      "
    >
      <!--         日历   -->
      <div
        id="cal"
        :style="{ height: isExpanded ? 'auto' : '151px' }"
        class="calendars"
      >
        <el-calendar ref="calendar" v-model="currentDate">
          <template #header="{ date }">
            <span style="font-size: 24px">{{ date }}</span>
            <el-button-group>
              <el-button
                size="small"
                style="border: none"
                @click="selectDate('prev-month')"
              >
                <img
                  src="@/assets/images/zuo.png"
                  style="width: 9.66px; height: 17.7px"
                />
              </el-button>
              <el-button
                size="small"
                style="border: none; margin-left: 25px"
                @click="selectDate('next-month')"
              >
                <img
                  src="@/assets/images/you.png"
                  style="width: 9.66px; height: 17.7px"
                />
              </el-button>
            </el-button-group>
          </template>
        </el-calendar>
      </div>
      <div
        style="
          width: 100%;
          text-align: center;
          background-color: white;
          height: 20px;
        "
      >
        <img
          :class="{ 'rotate-180': !isExpanded }"
          src="@/assets/indexImg/up.png"
          style="width: 17px; height: 9.6px; cursor: pointer"
          @click="Retract"
        />
      </div>
      <el-divider></el-divider>
      <!--         待办   -->
      <div style="font-family: 'Alibaba PuHuiTi'">
        <div
          style="
            display: flex;
            padding-left: 19px;
            align-items: center;
            position: relative;
          "
        >
          <div
            style="
              width: 5.33px;
              height: 24px;
              background-color: rgba(55, 148, 254, 1);
              border-radius: 14px;
            "
          ></div>
          <p style="margin-left: 13px; font-size: 18px">待办事项</p>
          <div
            v-if="dbList.length != 0"
            style="
              width: 28px;
              height: 28px;
              border-radius: 50%;
              position: absolute;
              top: 0;
              right: 30px;
              cursor: pointer;
            "
            @click="addDb"
          >
            <img
              src="@/assets/indexImg/add.png"
              style="width: 28px; height: 28px"
            />
          </div>
        </div>
        <div
          v-if="dbList.length != 0"
          style="
            padding-left: 19px;
            height: 11vh;
            overflow-y: scroll;
            margin-right: 5px;
          "
        >
          <div
            v-for="(item, index) in dbList"
            style="
              display: flex;
              margin-top: 10px;
              padding-left: 3%;
              width: 100%;
            "
          >
            <div style="width: 23px; height: 23px; border-radius: 50%">
              <img
                src="@/assets/indexImg/daiban.png"
                style="width: 23px; height: 23px"
              />
            </div>
            <div
              style="
                margin-left: 15px;
                font-weight: 400;
                cursor: pointer;
                display: flex;
                width: 90%;
                align-items: center;
                justify-content: space-between;
              "
              @click="lookMatter(item)"
            >
              <p
                style="
                  font-family: 'Alibaba PuHuiTi';
                  font-size: 16px;
                  width: 48%;
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  padding: 2px 0;
                  cursor: default;
                "
                :title="item.diaryTitle"
              >
                {{ item.diaryTitle }}
              </p>
              <p
                style="
                  font-family: 'Alibaba PuHuiTi';
                  font-size: 14px;
                  color: rgba(102, 102, 102, 1);
                  width: 40%;
                "
              >
                时间：{{ item.year }}- {{ item.month }}- {{ item.day }}
              </p>
            </div>
          </div>
        </div>
        <div v-else style="padding-left: 19px">
          <div
            style="
              width: 100%;
              height: 100px;
              display: flex;
              justify-content: center;
              align-items: center;
              cursor: pointer;
            "
            @click="addDb"
          >
            <img
              src="@/assets/indexImg/add.png"
              style="width: 28px; height: 28px; margin-right: 10px"
            /><span style="color: #3794fe; font-size: 16px"
              >添加一个待办事项试试</span
            >
          </div>
        </div>
      </div>
      <!--         通知   -->
      <div style="font-family: 'Alibaba PuHuiTi'; margin-top: 20px">
        <div
          style="
            display: flex;
            padding-left: 19px;
            align-items: center;
            position: relative;
          "
        >
          <div
            style="
              width: 5.33px;
              height: 24px;
              background-color: rgba(55, 148, 254, 1);
              border-radius: 14px;
            "
          ></div>
          <p style="margin-left: 13px; font-size: 18px">通知公告</p>
        </div>
        <div style="padding-left: 19px; position: relative">
          <p
            v-if="activeName == '0'"
            style="
              color: rgba(253, 106, 106, 1);
              font-size: 16px;
              position: absolute;
              right: 30px;
              top: 10px;
              cursor: pointer;
              z-index: 99;
            "
            @click="btnClick"
          >
            清空
          </p>
          <div style="">
            <el-tabs
              v-model="activeName"
              class="demo-tabs"
              style="width: 94%"
              @tab-click="handleClick"
            >
              <el-tab-pane label="未读" name="1">
                <div class="scroll-container">
                  <div
                    v-for="(item, index) in msgList"
                    style="max-height: 260px; overflow: hidden"
                  >
                    <div style="display: flex; position: relative">
                      <p style="font-size: 14px; color: rgba(51, 51, 51, 1)">
                        {{ item.noticeTitle }}
                      </p>
                      <div
                        style="
                          width: 10px;
                          height: 10px;
                          background-color: rgba(253, 106, 106, 1);
                          border-radius: 50%;
                          margin-left: 10px;
                        "
                      ></div>
                      <p
                        style="
                          font-size: 14px;
                          color: rgba(253, 106, 106, 1);
                          position: absolute;
                          right: 45px;
                          cursor: pointer;
                        "
                        @click="delect(item, 0)"
                      >
                        删除
                      </p>
                      <p
                        style="
                          font-size: 14px;
                          color: rgba(55, 148, 254, 1);
                          position: absolute;
                          right: 5px;
                          cursor: pointer;
                        "
                        @click="lookMsg(item)"
                      >
                        查看
                      </p>
                    </div>
                    <p
                      style="
                        font-size: 14px;
                        color: rgba(51, 51, 51, 1);
                        margin-top: 10px;
                      "
                      v-html="item.noticeContent"
                    ></p>
                    <el-divider />
                  </div>
                </div>
                <div
                  v-if="msgList.length == 0"
                  style="
                    width: 100%;
                    text-align: center;
                    font-size: 14px;
                    color: rgba(55, 148, 254, 1);
                    margin-bottom: 5px;
                    cursor: pointer;
                    height: 250px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  "
                >
                  <img src="@/assets/images/msgBG.png" />
                </div>
                <div
                  v-if="msgList.length != 0 && activeName == 1"
                  style="
                    width: 100%;
                    text-align: center;
                    font-size: 14px;
                    color: rgba(55, 148, 254, 1);
                    margin-bottom: 5px;
                    cursor: pointer;
                    margin-top: 15px;
                  "
                  @click="btnClick"
                >
                  全部已读
                </div>
              </el-tab-pane>
              <el-tab-pane label="已读" name="0">
                <div class="scroll-container">
                  <div v-for="(item, index) in msgList">
                    <div style="display: flex; position: relative">
                      <p style="font-size: 14px; color: rgba(51, 51, 51, 1)">
                        {{ item.noticeTitle }}
                      </p>
                      <p
                        style="
                          font-size: 14px;
                          color: rgba(253, 106, 106, 1);
                          position: absolute;
                          right: 45px;
                          cursor: pointer;
                        "
                        @click="delect(item, 1)"
                      >
                        删除
                      </p>
                      <p
                        style="
                          font-size: 14px;
                          color: rgba(55, 148, 254, 1);
                          position: absolute;
                          right: 5px;
                          cursor: pointer;
                        "
                        @click="lookMsg(item)"
                      >
                        查看
                      </p>
                    </div>
                    <p
                      style="
                        font-size: 14px;
                        color: rgba(51, 51, 51, 1);
                        margin-top: 10px;
                        width: 80%;
                        white-space: nowrap;
                        text-overflow: ellipsis;
                        overflow: hidden;
                      "
                      v-html="item.noticeContent"
                    ></p>
                    <el-divider />
                  </div>
                </div>
                <div
                  v-if="msgList.length == 0"
                  style="
                    width: 100%;
                    text-align: center;
                    font-size: 14px;
                    color: rgba(55, 148, 254, 1);
                    margin-bottom: 5px;
                    cursor: pointer;
                    height: 250px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  "
                >
                  <img src="@/assets/images/msgBG.png" />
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
      <p style="font-size: 15px" v-html="msgInfo.noticeContent"></p>

      <template #footer>
        <div style="width: 100%; text-align: right; font-size: 14px">
          <div class="footTitle">心理生态云平台</div>
          <div style="color: #999">{{ msgInfo.createTime }}</div>
        </div>
      </template>
    </el-dialog>
    <el-dialog v-model="Matter" align-center title="待办事项" width="500">
      <div
        style="
          display: flex;
          justify-content: space-between;
          margin-bottom: 16px;
        "
      >
        <p style="width: 14%; font-size: 16px">标题：</p>
        <p style="font-size: 16px; width: 75%">{{ matterInfo.diaryTitle }}</p>
        <p style="color: #3794fe; width: 45%">
          {{ matterInfo.reminderDay }} {{ matterInfo.reminderDate }}
        </p>
      </div>
      <p style="font-size: 14px">内容：{{ matterInfo.diary }}</p>
      <el-divider />
      <p style="font-size: 14px">关联人员：{{ matterInfo.associated }}</p>
      <el-divider />
      <template #footer>
        <div style="width: 100%; text-align: right; font-size: 14px">
          <el-button size="large" @click="Matter = false">关闭</el-button>
          <el-button size="large" type="primary" @click="Matter = false"
            >知道了</el-button
          >
        </div>
      </template>
    </el-dialog>
    <el-drawer
      v-model="drawer"
      title="添加待办事项"
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
    >
      <el-divider />
      <el-form
        ref="ToDoRef"
        :model="form"
        class="el-form-height"
        :rules="rules"
        label-width="140px"
        style="height: 79%"
      >
        <el-form-item label="待办标题" prop="diaryTitle" label-width="140px">
          <el-input v-model="form.diaryTitle" class="el-drawer-input-width" />
        </el-form-item>
        <el-form-item label="待办描述" prop="diary">
          <el-input v-model="form.diary" class="el-drawer-input-width" />
        </el-form-item>
        <el-form-item label="提醒日期" prop="reminderDay">
          <el-date-picker
            v-model="form.reminderDay"
            :disabled-date="disabledDate"
            placeholder="请选择日期"
            style="width: 100%"
            type="date"
            @change="chooseDate"
            value-format="YYYY-MM-DD"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="提醒时间" prop="reminderDate">
          <el-time-picker
            v-model="form.reminderDate"
            placeholder="请选择时间"
            style="width: 100%"
            value-format="HH:mm:ss"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="关联人员">
          <el-select
            v-model="form.associated"
            multiple
            placeholder="选择关联人员"
            style="width: 100%"
            class="el-drawer-input-width"
          >
            <el-option
              v-for="(item, index) in userList"
              :label="item.visitorName"
              :value="item.visitorName"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="el-drawer-btns">
        <el-button @click="drawer = false">取消</el-button>
        <el-button type="primary" @click="onSubmit">提交</el-button>
      </div>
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
  background: linear-gradient(138deg, #51aafe 0%, #4183fb 100%);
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
  border: 0.3px solid rgb(238, 238, 238);
}

.scroll-container {
  max-height: 230px;
  overflow-y: scroll;
}

.scroll-container::-webkit-scrollbar-track {
  background: transparent; /* 轨道透明 */
}

::v-deep .el-tabs__item {
  font-size: 16px !important;
}

:deep(.calendar-row-hidden) {
  display: none !important;
}

/* 折叠时日历容器固定高度（刚好容纳星期头部+1行日期） */
:deep(.calendars.collapsed) {
  height: 151px !important; /* 根据实际样式调整，确保显示一行 */
}
:deep(.el-drawer__title) {
  font-size: 18px;
}
:deep(.el-drawer__header) {
  margin-bottom: 0px !important;
}
</style>
