<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-16 09:37:46
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-12 17:31:56
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\counselor\paiban.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 咨询师排班管理列表 -->
<template>
  <div class="app-container">
    <div class="topBox">
      <div class="line1">
        <el-input
          placeholder="请输入排班人员姓名"
          v-model="data.counselorName"
        ></el-input>
        <el-button
          type="primary"
          style="margin-left: 2vw"
          @click="searchByName"
          icon="Search"
          >搜索</el-button
        >
        <el-button type="" @click="reset" icon="refresh">重置</el-button>
      </div>
      <el-button @click="goPaiBan" type="primary">人员排班</el-button>
    </div>

    <el-table v-if="tableData.length == 0" style="margin-top: 4vh">
      <el-table-column label=""></el-table-column>
      <!-- <el-table-column label="日期时间段"></el-table-column> -->
    </el-table>
    <div
      v-else
      class="bodyBox"
      v-for="(table, index) in tableData"
      :key="index"
    >
      <div class="bodyItem">
        <div class="right-btns">
          <el-button type="primary" @click="cancelfun(table)"
            >取消排班</el-button
          >
          <el-button type="" @click="changeWeek(-1, table, index)"
            >上一周</el-button
          >
          <el-button type="primary" @click="changeWeek(1, table, index)"
            >下一周</el-button
          >
        </div>
        <el-table
          class="dataTable"
          :data="table.reservationModelDetailList"
          v-loading="loading"
          border
        >
          <el-table-column
            label="咨询师信息"
            prop="counselorName"
            align="center"
          >
          </el-table-column>
          <el-table-column prop="time" align="center">
            <template #header>
              <div class="group-bias-divide">
                <div class="top">日期</div>
                <div class="bottom">时间段</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            v-for="(week, j) in table.reservationModelDetailList[0]
              .dateWeekVoList"
            :key="week"
            align="center"
            class="bgColumn"
          >
            <template #header>
              <div>
                <p>{{ week.date }}</p>
                <p>{{ week.dateWeek }}</p>
              </div>
            </template>
            <!-- 0未排班 1可预约 2已取消  -->
            <template #default="scope">
              <view
                v-if="
                  scope.row.dateWeekVoList[j].isSchedule == 0 &&
                  !(
                    new Date(Date.parse(scope.row.dateWeekVoList[j].date)) <=
                    Date.now()
                  )
                "
                class="curson seeModel"
                @click="goPaiBan2(scope.row, scope.row.dateWeekVoList[j].date)"
              >
                <view>未排班</view>
                <view class="red">立即排班</view>
              </view>
              <view
                v-else-if="
                  scope.row.dateWeekVoList[j].isSchedule == 0 &&
                  new Date(Date.parse(scope.row.dateWeekVoList[j].date)) <=
                    Date.now()
                "
                class="curson seeModel"
              >
                <view>未排班</view>
              </view>
              <span
                v-if="
                  scope.row.dateWeekVoList[j].isSchedule == 1 &&
                  !(
                    new Date(Date.parse(scope.row.dateWeekVoList[j].date)) <=
                    Date.now()
                  )
                "
                class="blue curson"
                @click="cancelPb(scope.row, scope.row.dateWeekVoList[j])"
                >可预约</span
              >
              <span
                v-else-if="
                  scope.row.dateWeekVoList[j].isSchedule == 1 &&
                  new Date(Date.parse(scope.row.dateWeekVoList[j].date)) <=
                    Date.now()
                "
                class="curson"
                >可预约</span
              >
              <view
                v-if="scope.row.dateWeekVoList[j].isSchedule == 3"
                class="seeModel curson"
                @click="changeModel(scope.row, index, j)"
              >
                <view>时间模版不符</view>
                <view class="fw">立即查看</view>
              </view>

              <el-tooltip
                class="box-item"
                v-if="scope.row.dateWeekVoList[j].isSchedule == 2"
                effect="dark"
                :content="scope.row.dateWeekVoList[j].reason"
                placement="top"
              >
                <span
                  class="curson"
                  @click="cancelHF(scope.row, scope.row.dateWeekVoList[j])"
                  >已取消</span
                >
              </el-tooltip>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <!-- 取消排班 -->
    <el-drawer
      :title="titlecancel"
      v-model="open"
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
    >
      <div class="el-drawer-line"></div>
      <el-table
        style="margin-top: 10px"
        :data="dataList"
        ref="myTable"
        @selection-change="handleSelectionChange"
      >
        <el-table-column prop="counselorName" label="咨询师姓名">
        </el-table-column>
        <el-table-column prop="date" label="预约日期"> </el-table-column>
        <el-table-column
          type="selection"
          width="55"
          align="center"
        ></el-table-column>
      </el-table>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-drawer>
    <!-- 取消原因弹窗 -->
    <el-dialog
      title="取消原因"
      v-model="showCancle"
      append-to-body
      width="20%"
      :before-close="cancle"
      class="modelDialog"
      style="position: absolute; top: 20%; left: 40%"
    >
      <el-form>
        <el-form-item label="">
          <el-input
            placeholder="最多可输入一百字"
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
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";
import { getStorage } from "@/utils/auth.js";
import {
  getPaibanList,
  cancelSchedule,
  scheduledListByModelId,
  checkAppointment,
  recoverSchedule,
  getCounselorScheduleList,
  batchCancelSchedule,
  getCounselorUnableTime,
} from "@/api/reservation/counselor.js";
const { proxy } = getCurrentInstance();
const dataList = ref([]);
const router = useRouter();
const titlecancel = ref("取消排班");
const tableData = ref([]);
const loading = ref(false);
const open = ref(false);
const dateValue = ref(new Date());
// table的week
const weeksList = ref([]);
// 取消弹窗
const showCancle = ref(false);
// 取消参数
const counselorId = ref("");
const counselorRoleId = ref("");
const cancleData = ref({
  counselorId: "", //咨询师id
  modelDetailId: "", //时间段id
  week: "", //星期
  dateTime: "", //日期
  reason: "", //原因
});
//多选数组
const multipleSelection = ref([]);
const handleSelectionChange = (val) => {
  let arr = [];
  val.forEach((item) => {
    arr.push(item.date.slice(0, -6));
  });
  multipleSelection.value = arr;
};
const data = ref({
  counselorName: "",
  offset: 0,
  counselorRoleId: getStorage("roleId"),
});
onMounted(() => {
  init(0);
});
const Index = ref("");
// 切换上一周下一周
const changeWeek = (type, e, index) => {
  console.log(type, e.offSet, index, 139, e);
  // data.value.offset = e.offSet
  if (type == -1) {
    // 上一周
    data.value.offset = e.offSet - 1;
    data.value.counselorId = e.counselorId;
    data.value.modelId = e.modelId;
    data.value.counselorRoleId = e.counselorRoleId;
    Index.value = index;
    init(1);
  } else if (type == 1) {
    // 下一周
    data.value.offset = e.offSet + 1;
    data.value.counselorId = e.counselorId;
    data.value.modelId = e.modelId;
    data.value.counselorRoleId = e.counselorRoleId;
    Index.value = index;
    init(1);
  }
};

// 获取人员list
const init = (a) => {
  if (a !== 1) {
    tableData.value = [];
  }
  loading.value = true;
  getPaibanList(data.value).then((res) => {
    res.data.forEach((item, i) => {
      item.reservationModelDetailList.forEach((el) => {
        el.time = el.startDate + "-" + el.endDate;
        el.counselorName = item.counselorName;
        el.counselorId = item.counselorId;
        el.modelId = item.modelId;
        el.counselorRoleId = item.counselorRoleId;
      });
      // item.reservationModelDetailList[0].dateWeekVoList.forEach(e => {

      // })
    });

    if (a == 1) {
      tableData.value[Index.value] = res.data[0];
    } else {
      tableData.value = res.data;
    }
  });

  setTimeout(() => {
    loading.value = false;
  }, 800);
};

// 时间模版不符
const changeModel = (e, index, j) => {
  const query = {
    counselorId: e.counselorId,
    date: e.dateWeekVoList[0].date,
    modelId: e.dateWeekVoList[j].modelId,
    offSet: data.value.offset,
    counselorRoleId: e.counselorRoleId,
    type: e.dateWeekVoList[0].type,
  };
  scheduledListByModelId(query).then((res) => {
    // res.data.forEach((item,i) => {
    res.data.reservationModelDetailList.forEach((el) => {
      el.time = el.startDate + "-" + el.endDate;
      el.counselorName = res.data.counselorName;
      el.counselorId = res.data.counselorId;
      el.modelId = res.data.modelId;
      el.counselorRoleId = res.data.counselorRoleId;
    });
    // })

    tableData.value[index] = res.data;
  });
};
// 人员排班
const goPaiBan = () => {
  router.push("conselorAddRank");
};
// 立即排班
const goPaiBan2 = (e, time) => {
  console.log(e, time, 209);
  const unableDateList = ref([]);
  getCounselorUnableTime(e.counselorId, e.counselorRoleId)
    .then((res) => {
      unableDateList.value = res.data.cannotAppointmentDateList;
      const isUnableTime = unableDateList.value.some((item) => {
        if (item === time) {
          proxy.$modal.msgError("该时间段不可预约");
          return true; // 终止循环
        }
        return false;
      });

      if (!isUnableTime) {
        router.push({
          path: "conselorAddRank",
          query: {
            id: e.counselorId,
            counselorRoleId: e.counselorRoleId,
            time: time,
          },
        });
      }
    })
    .catch((error) => {
      console.error("获取不可预约时间失败", error);
      proxy.$modal.msgError("获取不可预约时间失败，请稍后再试");
    });
};
const submitForm = () => {
  let data = {};
  data.dateTimes = multipleSelection.value;
  data.counselorId = counselorId.value;
  data.counselorRoleId = counselorRoleId.value;
  batchCancelSchedule(data).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess(res.msg);
      multipleSelection.value = [];
      open.value = false;
      init(0);
    }
  });
};
// 恢复取消排班
const cancelHF = (row, e) => {
  let data = {};
  data.counselorId = row.counselorId;
  data.modelDetailId = row.id;
  data.dateTime = e.date;
  data.schedulingId = e.schedulingId;
  proxy.$modal
    .confirm("您是否要恢复当前日期的排班记录？")
    .then(() => {
      recoverSchedule(data).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess(res.msg);
          init(0);
        }
      });
    })
    .catch(() => {});
};
// 点击取消
const cancelPb = (row, e) => {
  console.log(row, e, 222);
  cancleData.value.counselorId = row.counselorId;
  cancleData.value.modelDetailId = row.id;
  cancleData.value.week = e.dateWeek;
  cancleData.value.dateTime = e.date;
  cancleData.value.schedulingId = e.schedulingId;
  checkAppointment({
    counselorId: row.counselorId,
    date: e.date,
    modelDetailId: row.id,
  }).then((res) => {
    if (res.data > 0) {
      proxy.$modal
        .confirm(
          "当前日期已有人员预约是否要取消？取消后请自行通知预约人员时间变更"
        )
        .then(() => {
          showCancle.value = true;
        })
        .catch(() => {});
    } else {
      showCancle.value = true;
    }
  });
  //
};
/** 取消按钮 */
function cancel() {
  open.value = false;
  multipleSelection.value = [];
}
const cancelfun = (e) => {
  console.log(e, 259);
  counselorId.value = e.counselorId;
  counselorRoleId.value = e.counselorRoleId;
  let counselorName = e.counselorName;
  open.value = true;
  dataList.value = [];
  getCounselorScheduleList(e.counselorId, e.counselorRoleId).then((res) => {
    let list = [];
    res.data.optTime.forEach((item) => {
      let week = getWeek(item);
      list.push({
        counselorName: counselorName,
        date: item + " " + "(" + week + ")",
      });
    });
    dataList.value = list;
  });
};
const getWeek = (date) => {
  const week = new Date(date).getDay();
  const weeks = [
    "星期天",
    "星期一",
    "星期二",
    "星期三",
    "星期四",
    "星期五",
    "星期六",
  ];
  return weeks[week];
};
// 取消
const cancle = () => {
  showCancle.value = false;
  cancleData.value = {
    counselorId: "", //咨询师id
    modelDetailId: "", //时间段id
    week: "", //星期
    dateTime: "", //日期
    reason: "", //原因
    schedulingId: "", //排班id
  };
};
// 取消确定
const doCancle = () => {
  cancelSchedule(cancleData.value).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess("取消成功！");
      init(0);
    }
  });
  cancle();
};

const searchByName = () => {
  data.value.offset = 0;
  delete data.value.counselorId;
  delete data.value.modelId;
  init(0);
};
const reset = () => {
  delete data.value.counselorId;
  delete data.value.modelId;
  data.value.counselorName = "";
  data.value.offset = 0;
  init(0);
};
</script>

<style lang="scss" scoped>
.topBox {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.bodyBox {
  margin-top: 4vh;
  margin-bottom: 3vh;
  .bodyItem {
    .right-btns {
      width: 100%;
      display: flex;
      justify-content: flex-end;
      margin-bottom: 2vh;
    }
  }
}

.title1:before {
  content: "";
  position: absolute;
  width: 1px;
  /*这里需要自己调整，根据td的宽度和高度*/
  height: 180px;
  top: 0;
  left: 0;
  background-color: grey;
  opacity: 0.3;
  display: block;
  transform: rotate(-74deg);
  transform-origin: top;
  /*这里需要自己调整，根据线的位置*/
}
.title1 {
  display: block;
}
.title2 {
  padding-right: 14px;
  display: block;
}

::v-deep .column-custom {
  padding: 0px !important;
}

::v-deep .el-table--border .el-table__cell:first-child .cell {
  padding: 0 !important;
}
.header-div {
  height: 50px;
  position: relative;
}
.header-col1 {
  position: absolute;
  left: 0;
  bottom: 0;
}
.header-col2 {
  position: absolute;
  right: 0;
  top: 0;
}
.header-line {
  padding-left: 0;
  width: 1px;
  height: 150px;
  transform: rotate(-67deg); /*这里需要自己调整，根据线的位置*/
  -webkit-transform-origin: top;
  transform-origin: top;
  background-color: #fff;
}

.custom-header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%; /* 确保高度与表头一致 */
}

.header-text {
  /* 根据需要设置文本样式 */
}

.diagonal-line {
  position: absolute;
  top: 50%; /* 斜线位置 */
  left: 40%; /* 根据需要调整斜线起始位置 */
  width: 20%; /* 斜线长度 */
  height: 2px; /* 斜线粗细 */
  background: #000; /* 斜线颜色 */
  transform: rotate(-45deg); /* 斜线角度 */
  transform-origin: left top; /* 旋转起始点 */
}
::v-deep
  .el-table
  .el-table__body
  tr:not(:first-child)
  .el-table__cell:first-child {
  visibility: hidden !important; /* 隐藏除第一行之外的其余行的第一列内容 */
  height: 0;
}

/* 设置表格主体的样式，使第一行垂直居中 */
::v-deep .el-table .el-table__body-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center; /* 垂直居中 */
}

/* 设置第一行第一列的样式，确保内容垂直居中 */
::v-deep .el-table .el-table__body tr:first-child .el-table__cell:first-child {
  position: absolute;
  height: 100%;
  text-align: center;
  border-right: 1px solid #ebeef5;
  //   width: 11.5%;
  width: 192px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.blue {
  color: #3794fe;
}
.curson {
  cursor: pointer;
}
::v-deep .btns .el-form-item__content {
  display: flex;
  justify-content: flex-end !important;
}
::v-deep .el-dialog__body {
  padding-bottom: 1vh;
}
.line1 {
  display: flex;
}
.seeModel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.fw {
  font-weight: 700;
}
.red {
  color: #fe1619;
  font-weight: 700;
}

::v-deep .group-bias-divide {
  .top {
    text-align: right;
    padding-right: 0.5em;
    box-sizing: border-box;
  }

  .bottom {
    text-align: left;
    padding-left: 1em;
    box-sizing: border-box;

    &::before {
      content: "";
      position: absolute;
      width: 1px !important;
      height: 187px !important;
      top: auto !important;
      left: auto !important;
      bottom: 0 !important;
      right: 0 !important;
      background-color: #d6d6d6;
      display: block;
      transform: rotate(289deg);
      transform-origin: bottom;
    }
  }
}
.el-table .columnBg,
.el-table__header-wrapper th {
  background-color: pink !important;
}
::v-deep .currentDay {
  background-color: pink !important;
}

.custom-header-color {
  background-color: #f0f0f0; /* 你想要的背景色 */
}
::v-deep .bgColor {
  background-color: pink !important;
}
.is-selected {
  background-color: #409eff !important;
}
.selected-cell {
  background-color: #409eff;
  color: white;
}
.selected {
  margin-left: 5px;
  color: white;
}
</style>
