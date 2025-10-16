<!-- 咨询师预约记录 -->
<template>
  <div class="app-container">
    <!-- 顶部top头 -->
    <!-- <div class="topHeader">
            左侧日期选择
            <div class="leftDate">
                <dateList></dateList>
            </div>
             右侧点击按钮
            <el-button type="">未签到人员信息</el-button>
       </div> -->
    <div class="topHeader">
      <div class="time1">
        <el-button @click="beforeWeek">上一周</el-button>
        <span class="nowTime">{{ getNowDay() }}</span>
        <el-button type="primary" @click="afterWeek">下一周</el-button>
        <span class="backWeek cur" @click="currentWeek">返回本周</span>
      </div>
      <ul class="weeks">
        <li
          class="weekItem cur"
          @click="changeDay(item.date)"
          v-for="(item, index) in weeks"
          :key="index"
          :class="{ bgBlue: item.date == nowDay }"
        >
          <span>{{ item.week }}</span>
          <span>（{{ item.date }}）</span>
        </li>
      </ul>
    </div>
    <!-- body -->
    <div class="bodyBox">
      <!-- title -->
      <div class="title">
        <span class="des">今日排班人员：</span>
        <div class="names">
          <div
            class="nameItem cur"
            v-for="(item, index) in names"
            :key="item.counselorId"
          >
            <span
              :class="{ bgBlue: index == counIndex }"
              @click="select(index, item.counselorName, item)"
              >{{ item.counselorName }}</span
            ><span v-if="index < names.length - 1">、</span>
          </div>
        </div>
        <el-button type="primary" class="noSign" @click="goNoSign"
          >未签到人员名单</el-button
        >
      </div>
      <!-- table -->
      <el-table
        class="tableClass"
        :data="tables"
        :span-method="objectSpanMethod"
      >
        <el-table-column
          label="日期"
          prop="date"
          align="center"
        ></el-table-column>
        <el-table-column
          label="排班人员"
          prop="counselorName"
          align="center"
        ></el-table-column>
        <el-table-column
          label="时间"
          prop="time"
          align="center"
        ></el-table-column>
        <el-table-column label="预约状态" prop="status" align="center">
          <template #default="scope">
            <!-- {{scope.row.status == 0 ? '未预约' : scope.row.status == 4 ? '已结束' : scope.row.status == 3 ? '失约' : scope.row.status == 1 ? scope.row.isUpsate == 0 ? '已预约' : '失约' : '失约'}} -->
            {{
              scope.row.status == 0
                ? "未预约"
                : scope.row.status == 1
                ? "已预约"
                : scope.row.status == 2
                ? "已签到"
                : scope.row.status == 4
                ? "已结束"
                : scope.row.status == 5
                ? "已取消"
                : scope.row.status == 7
                ? "未签到"
                : scope.row.status == 3
                ? "失约"
                : scope.row.status == 8
                ? "已失效"
                : "失约"
            }}
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <!-- <el-button v-if="scope.row.status !== 0" type="" @click="appointmentDetails(scope.row)">预约详情</el-button>
                <el-button v-if="scope.row.status == 0" type="" @click="makeAppointment(scope.row)">预约</el-button>
                <el-button v-if="scope.row.status == 1" type="" @click="makeAppointment(scope.row)">取消预约</el-button> -->
            <span
              v-if="scope.row.status !== 0"
              type=""
              @click="appointmentDetails(scope.row)"
              class="handleLabel"
              style="margin-left: 0"
              :class="{ noclick: scope.row.currentReservationNum == 0 }"
              >预约详情</span
            >
            <span
              v-if="scope.row.status == 0 && scope.row.otherFlag != 1"
              type=""
              @click="makeAppointment(scope.row)"
              class="handleLabel"
              >预约</span
            >
            <span
              v-if="scope.row.status == 1 && scope.row.otherFlag != 1"
              @click="updateAppoint(scope.row, 5)"
              class="handleLabel"
              >取消预约</span
            >
            <span
              v-if="
                scope.row.status == 3 &&
                scope.row.isUpdate == 0 &&
                scope.row.otherFlag != 1
              "
              @click="updateAppoint(scope.row, 2)"
              class="handleLabel"
              >签到</span
            >
            <span
              v-if="
                scope.row.status == 3 &&
                scope.row.isUpdate == 0 &&
                scope.row.otherFlag != 1
              "
              @click="updateAppoint(scope.row, 3)"
              class="handleLabel"
              >失约</span
            >
            <!-- <span v-if="scope.row.status == 1" @click="cancleAppoint(scope.row)" style="cursor: pointer;margin-left:1vw">取消预约</span> -->
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
  <el-drawer
    title="预约咨询师"
    v-model="open"
    @close="handleClose"
    size="550px"
    modal-class="custom-drawer-modal"
  >
    <el-form label-width="120px" v-model="appoint" ref="formRef" :rules="rules">
      <el-form-item label="排班人员:">
        <span>顾主任</span>
      </el-form-item>
      <el-form-item label="排班日期:">
        <span>2023-02-23</span>
      </el-form-item>
      <el-form-item label="咨询时间:">
        <span>9:00-10:00</span>
      </el-form-item>
      <el-form-item label="咨询维度:" prop="counselingDimension">
        <el-select
          v-model="appoint.counselingDimension"
          placeholder="请选择咨询维度"
          multiple
        >
          <el-option
            v-for="item in dataList"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="咨询内容:" prop="counselingContent">
        <el-input
          v-model="appoint.counselingContent"
          type="textarea"
        ></el-input>
      </el-form-item>
      <el-form-item label="预约人群:">
        <el-radio-group v-model="appoint.appointmentType">
          <el-radio :label="'0'">单位内部人员</el-radio>
          <el-radio :label="'1'">社会游客人员</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        label="预约人员:"
        prop="people"
        v-if="appoint.appointmentType == 0"
      >
        <el-button>选择预约人员</el-button>
      </el-form-item>

      <el-form-item class="lastItem">
        <el-button @click="resetForm()">取消</el-button>
        <el-button type="primary" @click="submitForm()">保存</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
  <el-drawer
    title="未签到名单"
    v-model="nosign"
    @close="handleCloseSign"
    size="calc( 100% - 150px )"
    modal-class="custom-drawer-modal"
  >
    <noSign :msg="idArr"></noSign>
  </el-drawer>
  <el-drawer
    title="新增预约"
    v-model="showMakeAppointment"
    @close="handleClose"
    size="550"
    modal-class="custom-drawer-modal"
  >
    <makeAppointmentBox
      :msgObj="msg"
      @closeAppoint="closeAppointBox"
      ref="appointBoxRef"
    ></makeAppointmentBox>
  </el-drawer>
  <!-- <el-drawer title="预约详情" v-model="appointDetail" @close="handleClose" size="calc( 100% - 150px )" modal-class="custom-drawer-modal">
      <appointmentDetailsBox @closeDetail="closeAppointDetail" :detailMsg="details"></appointmentDetailsBox>
    </el-drawer> -->
  <!-- 取消原因弹窗 -->
  <el-dialog
    title="取消原因"
    v-model="cancleDia"
    append-to-body
    width="20%"
    :before-close="cancle"
    class="modelDialog"
    style="position: absolute; top: 20%; left: 40%"
  >
    <el-form>
      <el-form-item label="">
        <el-input
          placeholder="请输入取消原因，最多可输入一百字"
          type="textarea"
          :maxlength="100"
          v-model="cancleData.reason"
        ></el-input>
      </el-form-item>
      <el-form-item label="" class="btns">
        <el-button type="" @click="cancle">取消</el-button>
        <el-button type="primary" @click="doCancle">确认</el-button>
      </el-form-item>
    </el-form>
  </el-dialog>
  <!-- 选择人员 -->
  <el-dialog title="选择预约人员" v-model="showPeople" append-to-body>
  </el-dialog>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import {
  validateDimension,
  validateInputRegular,
  validateMultipleRegular,
  validateTime,
} from "@/utils/reg.js";
import noSign from "./noSign.vue";
import makeAppointmentBox from "./makeAppointment.vue";
// import appointmentDetailsBox from './appointmentDetails.vue';
import { getWeeks } from "@/api/reservation/roomManage.js";
import { getStorage } from "@/utils/auth";
import {
  getAppointmentRecordList,
  getDictDataList,
  appointments,
  cancelAppointment,
  updateStatusBatch,
  getMisses,
} from "@/api/reservation/counselor.js";
const { proxy } = getCurrentInstance();

// 今日日期
const nowDay = ref("");
// 字典类型
const dictType = ref("sys_dimension");
const name = ref("");
// 可预约参数
const query = ref({
  counselorName: "",
  date: "",
  roleId: "",
  userId: "",
});
const msg = ref({});
const details = ref({});
const nosign = ref(false);
const appointBoxRef = ref(null);
const showMakeAppointment = ref(false);
const appointDetail = ref(false);
// 取消参数
const cancleData = ref({
  userId: "",
  counselorId: "",
  modelDetailId: "",
  appointmentDate: "",
  reason: "", //取消原因
});
// 选择人员弹窗
const showPeople = ref(false);
// 取消
const cancleDia = ref(false);
const idArr = ref({});
onMounted(() => {
  // setTimeList()
  query.value.date = getNowDay();
  getDate(1);
  getNowDay();
  query.value.roleId = getStorage("roleId");
  // getVistors()
  getDictList();
  getList(0);
  nowDay.value = getNowDay();
});

// 预约
const appoint = ref({
  counselorId: "", //咨询师id
  userId: "", //用户id
  modelDetailId: "", //预约时间段id
  appointmentDate: "", //预约时间
  counselingDimensionId: "", //咨询维度
  counselingContent: "", //咨询内容
  appointmentType: "0", //人员类型 0单位 1社会
  status: "", //状态
  counselingDimension: [], //维度 多选数组
});
// table data
const tables = ref([]);

const spanArr = ref([]);
const counIndex = ref(0);
// 预约抽屉是否显示
const open = ref(false);
// 所有 排班人员
const names = ref([]);
// 获取当前日期
const getNowDay = () => {
  let now = new Date();
  let year = now.getFullYear();
  let month =
    now.getMonth() + 1 < 10 ? "0" + (now.getMonth() + 1) : now.getMonth() + 1;
  let day = now.getDate() < 10 ? "0" + now.getDate() : now.getDate();
  return year + "-" + month + "-" + day;
};

// 相同数据进行合并
function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
  if (columnIndex === 0 || columnIndex === 1) {
    // 获取当前单元格的值
    const currentValue = row["date"] + row["counselorName"];
    // 获取上一行相同列的值
    const preRow = tables.value[rowIndex - 1];

    const preValue = preRow ? preRow["date"] + preRow["counselorName"] : null;
    // 如果当前值和上一行的值相同，则将当前单元格隐藏
    if (currentValue === preValue) {
      return { rowspan: 0, colspan: 0 };
    } else {
      // 否则计算当前单元格应该跨越多少行
      let rowspan = 1;
      for (let i = rowIndex + 1; i < tables.value.length; i++) {
        const nextRow = tables.value[i];
        const nextValue = nextRow["date"] + nextRow["counselorName"];
        if (nextValue === currentValue) {
          rowspan++;
        } else {
          break;
        }
      }
      return { rowspan, colspan: 1 };
    }
  }
}

const handleCloseSign = () => {
  getList(0);
};
const handleClose = () => {
  appointBoxRef.value.clearData();
  getList(0);
};
const router = useRouter();
function makeAppointment(data) {
  msg.value = data;
  console.log(111,msg.value);
  
  showMakeAppointment.value = true;
}
const closeAppointBox = () => {
  showMakeAppointment.value = false;
  appointBoxRef.value.clearData();
  console.log(22);
  getList(0);
};
function appointmentDetails(data) {
  if (data.currentReservationNum == 0) {
    proxy.$modal.msgError("该时间段无预约人员！");
    return;
  }
  // details.value = data
  // appointDetail.value = true
  router.push({
    path: "appointmentDetails",
    query: {
      date: data.date,
      counselorId: data.counselorId,
      modelDetailId: data.id,
      otherFlag: data.otherFlag,
      status: data.status,
    },
  });
}

// const closeAppointDetail = () => {
//   appointDetail.value = false
//   getList(0)
// }
const weeks = ref([]);
const offset = ref(0);

//
const dataList = ref();
// 获取可预约列表
const getList = (type) => {
  // names.value = []

  getAppointmentRecordList(query.value)
    .then((res) => {
      idArr.value.counselorRoleId = res.data[0].counselorRoleId;
      idArr.value.counselorId = res.data[0].counselorId;
      tables.value = [];
      if (!type != 0) {
        names.value = [];
        res.data.forEach((item) => {
          names.value.push({
            counselorName: item.counselorName,
            counselorId: item.counselorId,
            roleId: item.counselorRoleId,
          });
        });
        // if(names.value.length > 0){
        names.value.unshift({
          counselorName: "全部",
          counselorId: "",
          roleId: "",
        });
        // }

        //

        console.log(names.value, 320);
      }

      res.data.forEach((item) => {
        item.reservationModelDetailList.forEach((e) => {
          e.counselorId = item.counselorId;
          e.counselorName = item.counselorName;
          e.modelId = item.modelId;
          e.time = e.startDate + "-" + e.endDate;
          e.date = item.date;
          e.otherFlag = item.otherFlag;
          e.counselorRoleId = item.counselorRoleId;
        });
        tables.value = [...tables.value, ...item.reservationModelDetailList];
      });

      if (res.data.length == 0) {
        names.value = [];
      }
    })
    .catch(() => {
      tables.value = [];
      names.value = [];
      return;
    });
};
// 获取日期数据
const getDate = async (type) => {
  let arr = {};
  weeks.value = [];
  getWeeks(offset.value).then((res) => {
    res.forEach((item) => {
      arr = {
        date: item.split("#")[0],
        week: item.split("#")[1],
      };
      weeks.value.push(arr);
    });

    if (type == 0) {
      changeDay(weeks.value[0].date);
      counIndex.value = 0;
    }
  });
};

// 按照咨询室name进行查询
const select = (index, name, e) => {
  if (index == 0) {
    query.value.counselorName = "";
    query.value.userId = "";
    query.value.roleId = getStorage("roleId");
  } else {
    query.value.counselorName = name;
    query.value.userId = e.counselorId;
    query.value.roleId = e.roleId;
  }
  counIndex.value = index;
  getList(1);
};
// 切换周后进行咨询室查询
const changeDay = async (d) => {
  nowDay.value = d;
  query.value.date = d;
  query.value.counselorName = "";
  query.value.roleId = getStorage("roleId");
  counIndex.value = 0;
  getList(0);
  // initData(0)
};

// 上一周
const beforeWeek = async () => {
  offset.value--;
  query.value.counselorName = "";
  query.value.roleId = getStorage("roleId");
  getDate(0);
  getList(1);
};
// 下一周
const afterWeek = async () => {
  offset.value++;
  query.value.counselorName = "";
  query.value.roleId = getStorage("roleId");
  getDate(0);
  getList(1);
};
// 本周
const currentWeek = async () => {
  offset.value = 0;
  query.value.counselorName = "";
  query.value.roleId = getStorage("roleId");
  query.value.date = getNowDay();
  nowDay.value = getNowDay();
  getDate(1);
  getList(0);
};
// 去未签到名单
const goNoSign = () => {
  nosign.value = true;
  // router.push('noSign')
};

const rules = ref({
  counselingDimension: [
    {
      required: true,
      validator: validateMultipleRegular,
      trigger: "blur",
      regName: "咨询维度",
    },
  ],
  counselingContent: [
    {
      required: true,
      validator: validateInputRegular,
      trigger: "blur",
      regName: "咨询内容",
    },
  ],
  appointmentType: [
    {
      required: true,
      trigger: "change",
      message: "请选择人员类型",
    },
  ],
});

// 查询内部人员
// const getVistors = () => {
//   getVisitorList(name.value,).then(res => {

//   })
// }
// 维度List
const dictList = ref([]);
// 查询咨询维度
const getDictList = () => {
  dataList.value = [];
  getDictDataList(dictType.value).then((res) => {
    res.forEach((item) => {
      dataList.value.push({
        label: item.dictLabel,
        value: item.dictLabel,
      });
    });
  });
};

const formRef = ref(null);

// 新增预约
const submitForm = () => {
  appoint.value.counselingDimensionId = appoint.value.counselingDimension.map((item) => item.toString()).join("#");
  appointments(appoint.value).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess("预约成功！");
      resetForm();
      getList(0);
    }
  });
};
// 取消预约
const resetForm = () => {
  open.value = false;

  appoint.value = {
    counselorId: "", //咨询师id
    userId: "", //用户id
    modelDetailId: "", //预约时间段id
    appointmentDate: "", //预约时间
    counselingDimensionId: "", //咨询维度
    counselingContent: "", //咨询内容
    appointmentType: "", //人员类型 0单位 1社会
    status: "", //状态
    counselingDimension: [],
  };
  formRef.value.clearValidate();
};
const compareTime = (time1, time2) => {
  const [hour1, minute1] = time1.split(":").map(Number);
  const [hour2, minute2] = time2.split(":").map(Number);

  const totalMinutes1 = hour1 * 60 + minute1;
  const totalMinutes2 = hour2 * 60 + minute2;

  return totalMinutes1 - totalMinutes2;
};
const getNow = () => {
  // 创建一个Date对象，表示当前时间
  const now = new Date();
  // 获取小时（注意：小时是0-23的范围）
  const hours = now.getHours();
  // 获取分钟（注意：分钟是0-59的范围）
  const minutes = now.getMinutes();
  // 如果需要，可以添加前导零
  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");
  // 输出结果
  return formattedHours + ":" + formattedMinutes;
};
const cId = ref("");
// 取消预约
const updateAppoint = (e, status) => {
  // if (compareTime(e.endDate, getNow()) < 0 && (new Date(e.date) < new Date())) {
  //   proxy.$modal.msgError('该时间段已过,请到后台未签到名单进行操作')
  // 	return
  // }
  // cancleDia.value = true
  if (status == 5) {
    if (e.date == getNowDay()) {
      proxy.$modal.msgError("当日预约记录暂不允许取消!");
      return;
    } else {
      proxy.$modal.confirm(`您是否要取消此次预约?`).then(() => {
        cancleData.value.userId = e.userId;
        cancleData.value.counselorId = e.counselorId;
        cancleData.value.appointmentDate = e.date;
        cancleData.value.schedulingId = e.id;
        cancleDia.value = true;
      });
    }
  } else if (status == 3) {
    getMisses(e.counselorId, e.userId).then((res) => {
      let currentMisses = res.data.currentMisses;
      let misses = res.data.misses;

      if (currentMisses == misses - 1) {
        proxy.$modal
          .confirm(
            `此次失约已是该人员第${
              currentMisses + 1
            }次失约，确定失约后此人员后续将无法在该平台再次发起预约。`
          )
          .then(() => {
            changeStatus([e.appointmentId], 3);
          });
      } else {
        proxy.$modal
          .confirm(
            `本次预约咨询，预约人：${e.userName}是否失约?当前人员失约次数是${currentMisses}次`
          )
          .then(() => {
            changeStatus([e.appointmentId], 3);
          });
      }
    });
  } else {
    proxy.$modal
      .confirm(`是否要对${e.userName}的预约记录进行签到。`)
      .then(() => {
        changeStatus([e.appointmentId], 2);
      });
  }
};
const changeStatus = (id, status) => {
  let data = {
    ids: id,
    status: status,
  };
  updateStatusBatch(data).then((res) => {
    proxy.$modal.msgSuccess("操作成功");
    getList(0);
  });
};
// 取消确定
const doCancle = () => {
  cancelAppointment(cancleData.value).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess("取消成功！");
      getList(0);
    }
  });
  cancle();
};
// 取消
const cancle = () => {
  cancleDia.value = false;
  cancleData.value = {
    counselorId: "", //咨询师id
    userId: "", //用户id
    modelDetailId: "", //预约时间段id
    appointmentDate: "", //预约时间
    counselingDimensionId: "", //咨询维度
    counselingContent: "", //咨询内容
    appointmentType: "", //人员类型 0单位 1社会
    status: "", //状态
    counselingDimension: [], //维度 多选数组
  };
};
</script>

<style scoped lang="scss">
ul,
li {
  list-style: none;
}
.app-container {
  // overflow-y: scroll;
  overflow-x: hidden;
  height: calc(100vh - 70px);
  .topHeader {
    // width: 100vw;
    height: 5vh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-bottom: 10vh;
    .time1 {
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 4vh;
      .backWeek {
        position: absolute;
        right: 15px;
        font-size: 16px;
        color: #3794fe;
      }
      .nowTime {
        margin: 0 2vw;
        font-size: 16px;
      }
    }
    .weeks {
      background-color: #f2f1f4;
      border-color: #f2f1f4;
      display: flex;
      .weekItem {
        font-size: 14px;
        padding: 1vh 0;
        width: 14%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
    }
    .leftDate {
      width: 75vw;
      height: 100%;
      // display: flex;
      // align-items: center;
      // .dateItem{
      //     width: 12.5%;
      //     height: 100%;
      //     display: flex;
      //     justify-content: center;
      //     align-items: center;
      //     border: 1px solid #000;
      //     background-color: pink;
      // }
    }
  }

  .bodyBox {
    .title {
      width: 100vw;
      height: 5vh;
      display: flex;
      align-items: center;
      margin-bottom: 3vh;
      .des {
        // width: 10vw;
        // text-align: center;
      }
      .noSign {
        position: absolute;
        right: 15px;
      }
      .names {
        display: flex;
        flex-wrap: wrap;
        width: 90%;
        .nameItem {
          // height: 100%;
          // width: 8.3vw;
          // padding: 0.5vh 0;
          text-align: center;
          // background-color: aquamarine;
        }
      }
    }
  }
}
.bgBlue {
  color: #3794fe;
}
::v-deep .btns .el-form-item__content {
  display: flex;
  justify-content: flex-end !important;
}
::v-deep .el-dialog__body {
  padding-bottom: 1vh;
}
.cur {
  cursor: pointer;
}
.handleLabel {
  cursor: pointer;
  margin-left: 1vw;
  color: #3794fe;
}
.noclick {
  color: #666;
}
.tableClass {
  margin-bottom: 5vh;
}
</style>
