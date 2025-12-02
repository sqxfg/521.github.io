<!-- 人员排班 -->
<!-- 新增时间模版 -->
<template>
  <div class="app-container">
    <backTop backTitle="人员排班"></backTop>
    <div style="padding: 20px">
      <el-form :rules="rules" label-width="7vw" :model="data" ref="formRef">
        <el-form-item label="请选择排班人员：" prop="counselorId">
          <el-select
            style="width: 285px !important"
            v-model="data.counselorId"
            placeholder="请选择排班人员"
            @change="selectUser"
            :disabled="typePb ? true : false"
          >
            <el-option
              v-for="item in peopleList"
              :label="item.label"
              :value="item.value"
              :key="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <div
          style="
            font-size: 12px;
            color: #999999;
            margin-top: -10px;
            margin-left: 135px;
            margin-bottom: 20px;
          "
        >
          排班可选择人员为本账号下所有管理员人员，可在【组织权限-用户管理】中进行添加。
        </div>
        <el-form-item label="请选择排班角色：" prop="roleId">
          <el-select
            :disabled="typePb ? true : false"
            style="width: 285px !important"
            v-model="data.roleId"
            @change="selectRole"
            placeholder="请选择排班角色"
          >
            <el-option
              v-for="item in roleList"
              :label="item.roleName"
              :value="item.roleId"
              :key="item.roleId"
            ></el-option>
          </el-select>
        </el-form-item>

        <!-- <el-form-item label="排班日期：" prop="date" class="rangeContent">
          <el-date-picker
            v-model="data.date"
            type="daterange"
            @change="changeDate"
            range-separator="-"
            value-format="YYYY-MM-DD"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            :disabled-date="disabledDate"
          />
        </el-form-item> -->
        <el-form-item label="选择排班日期：" prop="dateList">
          <el-button v-if="pbtime">{{ pbtime }}</el-button>
          <el-button
            v-else
            type="primary"
            @click="pbfun()"
            v-text="data.dateList.length > 0 ? '查看排班日期' : '选择排班日期'"
          ></el-button>
        </el-form-item>

        <el-form-item prop="type" label="排班时段 : ">
          <el-radio-group v-model="data.type" @input="checkEvaluation">
            <el-radio-button label="0">全天</el-radio-button>
            <el-radio-button label="1">上午</el-radio-button>
            <el-radio-button label="2">下午</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="选择时间模版：" prop="modelId">
          <el-select
            style="width: 285px !important"
            v-model="data.modelId"
            placeholder="请选择模版名称"
            @change="selectModel"
          >
            <el-option
              v-for="item in temList"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
          <span
            style="color: #409eff; margin-left: 80px; cursor: pointer"
            @click="seeModel"
            >查看时间模版</span
          >
        </el-form-item>
        <div
          style="
            font-size: 12px;
            color: #999999;
            margin-top: -10px;
            margin-left: 135px;
            margin-bottom: 20px;
          "
        >
          时间模版可在【预约模版管理】中进行添加
        </div>
        <el-form-item label="咨询地点：" prop="appointmentLocation">
          <el-input
            placeholder="请输入咨询地点"
            v-model="data.appointmentLocation"
            style="width: 325px !important"
          />
        </el-form-item>

        <el-form-item label="附加配置：">
          <el-switch v-model="data.show"></el-switch>
        </el-form-item>

        <el-form-item v-if="data.show" label="显示职称：" prop="counselorTitle">
          <el-input
            placeholder="请设置您的职称"
            style="width: 325px !important"
            v-model="data.counselorTitle"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-if="data.show"
          label="排班人员简介："
          prop="counselorProfile"
        >
          <el-input
            placeholder="请输入"
            type="textarea"
            style="width: 325px !important"
            v-model="data.counselorProfile"
          ></el-input>
        </el-form-item>

        <div class="endBtnDiv">
          <el-button @click="cancle">取消</el-button>
          <el-button type="primary" @click="addScheduling">保存</el-button>
        </div>
      </el-form>
    </div>
    <!-- 时间模板弹窗 -->
    <el-dialog
      title="时间模版"
      v-model="showtime"
      append-to-body
      width="80%"
      class="modelDialog"
    >
      <div class="el-drawer-line" style="margin-top: -20px"></div>
      <div class="rankSee">
        <div class="amRank">
          <span class="label labelSpan">上午时间安排</span>
          <el-table :data="amTable" height="300" width="200">
            <el-table-column
              label="序号"
              width="80"
              type="index"
              align="center"
            ></el-table-column>
            <el-table-column
              label="开始时间"
              prop="startDate"
              align="center"
            ></el-table-column>
            <el-table-column
              label="结束时间"
              prop="endDate"
              align="center"
            ></el-table-column>
            <el-table-column
              label="单位时间段/分/人"
              prop="periodAm"
              align="center"
            ></el-table-column>
            <el-table-column
              label="可接人员"
              prop="reservationNum"
              align="center"
            ></el-table-column>
          </el-table>
        </div>

        <div class="pmRank" style="margin-left: 20px">
          <span class="label labelSpan">下午时间安排</span>
          <el-table :data="pmTable" height="300" width="200">
            <el-table-column
              label="序号"
              width="80"
              type="index"
              align="center"
            ></el-table-column>
            <el-table-column
              label="开始时间"
              prop="startDate"
              align="center"
            ></el-table-column>
            <el-table-column
              label="结束时间"
              prop="endDate"
              align="center"
            ></el-table-column>
            <el-table-column
              label="单位时间段/分/人"
              prop="periodPm"
              align="center"
            ></el-table-column>
            <el-table-column
              label="可接人员"
              prop="reservationNum"
              align="center"
            ></el-table-column>
          </el-table>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer" style="text-align: center">
          <el-button type="primary" @click="showtime = false">知道了</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 排班弹窗 -->
    <el-drawer
      title="人员排班"
      v-model="open"
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
    >
      <div class="el-drawer-line"></div>
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane :label="first" name="first">
          <el-table
            class="h-table"
            :data="monthDates"
            ref="multipleTable1"
            :row-key="getRowKey"
            @selection-change="handleSelectionChange1"
          >
            <el-table-column prop="date" label="预约日期">
              <template #default="scope">
                <div>{{ scope.row.date }} ( {{ scope.row.week }} )</div>
              </template>
            </el-table-column>
            <el-table-column
              type="selection"
              :selectable="selectable"
              width="55"
              align="center"
            ></el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane :label="second" name="second">
          <el-table
            :data="nextMonthDates"
            ref="multipleTable2"
            @selection-change="handleSelectionChange2"
          >
            <el-table-column prop="date" label="预约日期">
              <template #default="scope">
                <div>{{ scope.row.date }} ( {{ scope.row.week }} )</div>
              </template>
            </el-table-column>
            <el-table-column type="selection" :selectable="selectable" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane :label="third" name="third">
          <el-table
            :data="nextNextMonthDates"
            ref="multipleTable3"
            @selection-change="handleSelectionChange3"
          >
            <el-table-column prop="date" label="预约日期">
              <template #default="scope">
                <div>{{ scope.row.date }} ( {{ scope.row.week }} )</div>
              </template>
            </el-table-column>
            <el-table-column type="selection" :selectable="selectable" />
          </el-table>
        </el-tab-pane>
      </el-tabs>

      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed, nextTick } from "vue";
import { useRouter, useRoute } from "vue-router";
import {
  getCounselorList,
  scheduling,
  getUserRoleList,
  getModelDetail,
  getCounselorUnableTime,
} from "@/api/reservation/counselor.js";
import { setStorage, getStorage, removeStorage } from "@/utils/auth";
import { getModelList } from "@/api/reservation/roomManage.js";
import {
  validateSelectRegular,
  validateTime,
  validateInputRegular,
} from "@/utils/reg.js";
import { set } from "nprogress";
const { proxy } = getCurrentInstance();
const router = useRouter();
// 角色id
const counselorRoleId = ref("");
const pbtime = ref("");
const data = ref({
  counselorId: "",
  roleId: "",
  //   startTime: "",
  //   endTime: "",
  // 选择的预约日期
  dateList: "",
  modelId: "",
  date: "",
  show: false,
  additionalConfiguration: 0,
  counselorTitle: "",
  counselorProfile: "",
  type: "",
  appointmentLocation: "",
});
const modelScenario = ref("");
const datetableList = ref([]);
const disabledDate = (time) => {
  return time.getTime() <= Date.now();
};
const isAllSelected = ref(false);
// 可选排班人员
const peopleList = ref([]);
// 类型0咨询师 1咨询室
const type = ref(0);
const typePb = ref(false);
// 上午table
const amTable = ref([]);
// 下午table
const pmTable = ref([]);

// 时间模板数组
const temList = ref([]);
const showtime = ref(false);
// table数据
const modelData = ref([]);

// 表单校验
const rules = ref({
  appointmentLocation: [
    {
      required: true,
      message: "请输入咨询地点",
      trigger: "blur",
    },
  ],
  counselorId: [
    {
      required: true,
      validator: validateSelectRegular,
      trigger: "blur",
      regName: "排班人员",
    },
  ],
  type: [
    {
      required: true,
      message: "请选择排班时段",
      trigger: "blur",
      regName: "排班时段",
    },
  ],
  roleId: [
    {
      required: true,
      validator: validateSelectRegular,
      trigger: "blur",
      regName: "排班角色",
    },
  ],
  date: [
    {
      required: true,
      validator: validateTime,
      trigger: "blur",
      regName: "排班日期",
    },
  ],
  dateList: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (value.length === 0) {
          return callback(new Error("请选择预约日期"));
        } else {
          return callback();
        }
      },
      trigger: "blur",
      regName: "排班日期",
    },
  ],
  modelId: [
    {
      required: true,
      validator: validateSelectRegular,
      trigger: "blur",
      regName: "排班模版",
    },
  ],
  counselorTitle: [
    {
      required: true,
      validator: validateInputRegular,
      trigger: "blur",
      regName: "咨询师职称",
    },
  ],
  counselorProfile: [
    {
      required: true,
      validator: validateInputRegular,
      trigger: "blur",
      regName: "咨询师简介",
    },
  ],
});
const activeName = ref("first");
const changeType = (state) => {
  type.value = state;
};

const route = useRoute();
const getRowKey = (row) => {
  return row.date;
};
// 获取星期方法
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
const getMonthDates = (numArray, year, month) => {
  const dates = [];
  const lastDay = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= lastDay; day++) {
    const arr = {};
    const date = new Date(year, month, day);
    arr.date =
      date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
    arr.value = date.getFullYear() + "-" + date;
    dates.push(arr);
    numArray = dates;
    numArray = dates.filter((item) => {
      const date = new Date(item.date);
      const now = new Date();
      return date > now;
    });
    numArray.forEach((item) => {
      item.week = getWeek(item.date);
    });
  }
  return numArray;
};
const handleClick = (e) => {
  if (e.props.name == "first") {
    monthDates.value.forEach((item) => {
      unableDateList.value.forEach((item2) => {
        if (item.date == item2) {
          item.unable = true;
        }
      });
    });
  } else if (e.props.name == "second") {
    nextMonthDates.value.forEach((item) => {
      unableDateList.value.forEach((item2) => {
        if (item.date == item2) {
          item.unable = true;
        }
      });
    });
  } else if (e.props.name == "third") {
    nextNextMonthDates.value.forEach((item) => {
      unableDateList.value.forEach((item2) => {
        if (item.date == item2) {
          item.unable = true;
        }
      });
    });
  }
};
// 使用示例
const year = new Date().getFullYear();
const month = new Date().getMonth();
// 当前月日期
const monthDates = ref([]);
// 次月日期
const nextMonthDates = ref([]);
// 次次月日期
const nextNextMonthDates = ref([]);

onMounted(() => {
  if (route.query.id) {
    typePb.value = true;
    data.value.counselorId = route.query.id;
    counselorRoleId.value = route.query.counselorRoleId;
    if (counselorRoleId.value) {
      data.value.roleId = counselorRoleId.value;
    }
    selectUser(data.value.counselorId);
  } else {
    typePb.value = false;
  }
  if (route.query.time) {
    pbtime.value = route.query.time;
    data.value.dateList = route.query.time.split(",");
  } else {
    pbtime.value = "";
    data.value.dateList = [];
  }
  getAllList();
  getModels();
});
// 不可预约日期数组
const unableDateList = ref([]);
const selectable = (row) => {
  if (row.unable) {
    return false;
  } else {
    return true;
  }
};
const first  = (new Date().getMonth() + 1 > 12 ? new Date().getMonth() + 1 - 12 : new Date().getMonth() + 1) + "月份";
const second = (new Date().getMonth() + 2 > 12 ? new Date().getMonth() + 2 - 12 : new Date().getMonth() + 2) + "月份";
const third  = (new Date().getMonth() + 3 > 12 ? new Date().getMonth() + 3 - 12 : new Date().getMonth() + 3) + "月份";
const roleList = ref({});
const dataList = ref([]);
const open = ref(false);
const multipleTable1 = ref(null);
const multipleTable2 = ref(null);
const multipleTable3 = ref(null);
const pbfun = () => {
  if (!data.value.counselorId) {
    proxy.$message.warning("请选择排班人员");
    return;
  }
  open.value = true;

  monthDates.value = getMonthDates([], year, month);
  //   console.log(monthDates.value, "monthDates.value");
  nextMonthDates.value = getMonthDates([], year, month + 1);
  nextNextMonthDates.value = getMonthDates([], year, month + 2);
  getCounselorUnableTime(data.value.counselorId, counselorRoleId.value).then(
    (res) => {
      unableDateList.value = res.data.cannotAppointmentDateList;
    }
  );
  setTimeout(() => {
    monthDates.value.forEach((item) => {
      unableDateList.value.forEach((item2) => {
        if (item.date == item2) {
          item.unable = true;
        }
      });
    });
  }, 300);
  restoreSelection();
};
const restoreSelection = () => {
  const selectedKeys1 = JSON.parse(getStorage("selectDate1"));
  if (selectedKeys1) {
    const rowsToSelect = monthDates.value.filter((row) =>
      selectedKeys1.includes(getRowKey(row))
    );
    nextTick(() => {
      rowsToSelect.forEach((row) => {
        multipleTable1.value.toggleRowSelection(row, true);
      });
    });
  }
  const selectedKeys2 = JSON.parse(getStorage("selectDate2"));
  if (selectedKeys2) {
    const rowsToSelect = nextMonthDates.value.filter((row) =>
      selectedKeys2.includes(getRowKey(row))
    );
    nextTick(() => {
      rowsToSelect.forEach((row) => {
        multipleTable2.value.toggleRowSelection(row, true);
      });
    });
  }
  const selectedKeys3 = JSON.parse(getStorage("selectDate3"));
  if (selectedKeys3) {
    const rowsToSelect = nextNextMonthDates.value.filter((row) =>
      selectedKeys3.includes(getRowKey(row))
    );
    nextTick(() => {
      rowsToSelect.forEach((row) => {
        multipleTable3.value.toggleRowSelection(row, true);
      });
    });
  }
};
const checkEvaluation = (e) => {
  data.value.modelId = "";
  modelScenario.value = e.target._value;
  temList.value = [];
  getModelList("0", modelScenario.value).then((res) => {
    res.forEach((item) => {
      let arr = {};
      arr.value = item.id;
      arr.label = item.modelName;
      temList.value.push(arr);
    });
    modelData.value = res;
  });
};
// 选择角色
const selectRole = (e) => {
  counselorRoleId.value = e;
};
const submitForm = () => {
  const selectedKeys1 = selectDate1.value.map((row) => getRowKey(row));
  setStorage("selectDate1", JSON.stringify(selectedKeys1));
  const selectedKeys2 = selectDate2.value.map((row) => getRowKey(row));
  setStorage("selectDate2", JSON.stringify(selectedKeys2));
  const selectedKeys3 = selectDate3.value.map((row) => getRowKey(row));
  setStorage("selectDate3", JSON.stringify(selectedKeys3));
  data.value.dateList = selectDate1.value.concat(
    selectDate2.value,
    selectDate3.value
  );
  open.value = false;
};
const cancel = () => {
  open.value = false;
};
// 选择人员
const selectUser = (e) => {
  removeStorage("selectDate1");
  removeStorage("selectDate2");
  removeStorage("selectDate3");
  getUserRoleList(e).then((res) => {
    roleList.value = res.data;
  });
  getModelDetail(e).then((res) => {
    data.value.show = false;
    // 展示
    if (res.data.additionalConfiguration == 0) {
      data.value.show = true;
      data.value.counselorTitle = res.data.counselorTitle;
      data.value.counselorProfile = res.data.counselorProfile;
    } else {
      // 不展示
      data.value.show = false;
    }
  });
};
const seeModel = () => {
  let modelId = data.value.modelId;
  if (modelId) {
    showtime.value = true;
    formModel(modelId);
  } else {
    proxy.$message.error("请先选择时间模版");
  }
};
// 选择模版
const selectModel = () => {
  //   let modelId = data.value.modelId;
  //   formModel(modelId);
};

watch(
  () => data.value.modelId,
  () => {
    selectModel();
  },
  { deep: true }
);

// watch(
//   () => data.value.date,
//   () => {
//     changeDate();
//   },
//   { deep: true }
// );
// 当月选中日期
const selectDate1 = ref([]);
const selectDate2 = ref([]);
const selectDate3 = ref([]);
const handleSelectionChange1 = (selection) => {
  selectDate1.value = selection;
};
const handleSelectionChange2 = (selection) => {
  selectDate2.value = selection;
};
const handleSelectionChange3 = (selection) => {
  selectDate3.value = selection;
};
const changeDatelist = (e) => {
  console.log(e, 193);
};

// 选择日期
// const changeDate = () => {
//   data.value.startTime = data.value.date[0];
//   data.value.endTime = data.value.date[1];
// };
// 获取所有可排班人员
const getAllList = () => {
  peopleList.value = [];
  getCounselorList().then((res) => {
    res.forEach((item) => {
      peopleList.value.push({
        label: item.nickName + " (" + item.userName + ")",
        value: item.userId,
      });
    });
  });
};
// 获取所有的时间模板
const getModels = () => {
  let e = "";
  if (modelScenario.value) {
    e = modelScenario.value;
  } else {
    e = "0";
  }
  //   getModelList("0", e).then((res) => {
  //     res.forEach((item) => {
  //       let arr = {};
  //       arr.value = item.id;
  //       arr.label = item.modelName;
  //       temList.value.push(arr);
  //     });
  //     modelData.value = res;
  //   });
};

// 格式化模版 用于渲染
const formModel = (modelId) => {
  let tableList = [];
  modelData.value.forEach((item) => {
    if (item.id == modelId) {
      item.reservationModelDetailList.forEach((list) => {
        list.periodAm = item.periodAm;
        list.periodPm = item.periodPm;
      });
      return (tableList = item.reservationModelDetailList);
    }
  });
  amTable.value = tableList.filter((tab) => tab.ampm == "am");
  pmTable.value = tableList.filter((tab) => tab.ampm == "pm");
};

const formRef = ref(null);
// 新增排班
const addScheduling = () => {
  // delete data.value.date
  data.additionalConfiguration = data.show ? 0 : 1;
  // delete data.value.show
  if (!route.query.time) {
    data.value.dateList = data.value.dateList.map((item) => item.date);
  }

  if (!route.query.time && data.value.dateList.length == 0) {
    proxy.$message.error("请选择排班日期");
    return;
  }
  console.log(data.value);

  formRef.value.validate((valid) => {
    if (valid) {
      if (
        !isNaN(new Date(Date.parse(data.value.startTime))) &&
        new Date(Date.parse(data.value.startTime)) < Date.now()
      ) {
        proxy.$modal.msgError("排班开始时间不能早于或等于今日！");
        return;
      }
      scheduling(data.value).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess("添加成功！");
          removeStorage("selectDate1");
          removeStorage("selectDate2");
          removeStorage("selectDate3");
          router.back();
        } else {
        }
      });
    }
  });
};

// 取消
const cancle = () => {
  data.value = {
    counselorId: "",
    // startTime: "",
    // endTime: "",
    modelId: "",
    date: "",
    show: false,
    additionalConfiguration: 0,
    counselorTitle: "",
    counselorProfile: "",
  };
  formRef.value.clearValidate();
  router.back();
};
</script>

<style lang="scss" scoped>
.app-container {
  padding: 0;
}
.wrapline {
  display: flex;
  flex-direction: column;
  ::v-deep .el-form-item__label {
    justify-content: flex-start;
  }
}
.timeBox {
  //   width: 100%;
  display: flex;
  justify-content: flex-start;
  background-color: #f2f2f2;
  padding: 10px 5px;

  ::v-deep .el-form-item__label {
    width: 35%;
    justify-content: flex-end;
  }

  ::v-deep .el-select {
    min-width: 100% !important;
  }

  ::v-deep .el-select-dropdown {
    min-width: 50% !important;
  }
  ::v-deep .el-input {
    width: 75%;
  }
  .left-form {
    width: 30%;
    ::v-deep .el-form-item {
      margin-bottom: 18px;
    }
  }
  .rightTemplate {
    width: 60%;
  }
  .line {
    border: 1px solid #d7d7d7;
    margin-right: 2%;
  }
}
::v-deep .el-radio-button__inner {
  width: 109px !important;
}
.datefooter {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 999;
}

.rankSee {
  display: flex;
  justify-content: space-between;
  margin-top: 2vh;
  padding: 0 10px;
  .amRank,
  .pmRank {
    width: 40vw;
  }
}

::v-deep .el-range-input {
  width: 39% !important;
}
::v-deep .el-range-separator {
  flex: 0 !important;
}
::v-deep .el-range-editor.el-input__wrapper {
  justify-content: flex-start !important;
}

::v-deep .el-form-item__label {
  justify-content: flex-start !important;
}
.labelSpan {
  font-size: 14px;
  color: #606266;
  font-weight: 700;
}
::v-deep .el-form-item__content {
  flex: 0;
  min-width: 40% !important;
}
::v-deep .el-input {
  width: 115% !important;
}
::v-deep .rangeContent .el-form-item__content {
  min-width: 14% !important;
}
::v-deep .btnForm {
  width: 100vw;
  display: flex;
  justify-content: center;
  position: absolute;
  bottom: 5vh;
  // margin-left: ;
}
::v-deep .btnForm .el-form-item__content {
  display: flex !important;
  justify-content: center !important;
}
.endBtnDiv {
  // position: absolute;
  // bottom: 5vh;
  width: 100%;
  display: flex;
  justify-content: center;
}
.h-table {
  max-height: 70vh;
  overflow-y: auto;
}
</style>
