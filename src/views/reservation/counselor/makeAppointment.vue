<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-09 10:45:59
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-10 09:12:56
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\counselor\components\makeAppointment.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 预约 -->
<template>
  <div>
    <!-- 顶部返回 -->
    <!-- <div class="backBox"> -->
    <!-- <div>返回</div> -->
    <!-- </div> -->
    <!-- body -->
    <div class="appointBox">
      <el-form
        label-width="120px"
        :model="appoint"
        ref="formRef"
        :rules="rules"
      >
        <el-form-item label="排班人员:">
          <span>{{ props.msgObj.counselorName }}</span>
        </el-form-item>
        <el-form-item label="排班日期:">
          <span>{{ props.msgObj.date }}</span>
        </el-form-item>
        <el-form-item label="咨询时间:">
          <span>{{ props.msgObj.startDate + "-" + props.msgObj.endDate }}</span>
        </el-form-item>
        <el-form-item label="咨询维度:" prop="counselingDimension">
          <el-select
            v-model="appoint.counselingDimension"
            placeholder="请选择咨询维度"
            multiple
          >
            <el-option
              v-for="item in dataList"
              :key="item.id"
              :label="item.name"
              :value="item.name"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="咨询内容:" prop="counselingContent">
          <el-input
            v-model="appoint.counselingContent"
            type="textarea"
            maxlength="10000"
          ></el-input>
        </el-form-item>
        <el-form-item label="预约人群:" prop="appointmentType">
          <el-radio-group
            v-model="appoint.appointmentType"
            @change="changeType"
          >
            <el-radio :label="'0'">单位内部人员</el-radio>
            <el-radio :label="'1'">社会游客人员</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="预约人员:"
          prop="people"
          v-if="appoint.appointmentType == 0"
        >
          <span v-if="selectName" @click="clicklPeople" class="people">{{
            selectName
          }}</span>
          <el-button v-else @click="clicklPeople">选择预约人员</el-button>
        </el-form-item>
        <el-form-item
          label="预约人员:"
          prop="people"
          v-if="appoint.appointmentType == 1"
        >
          <el-select v-model="appoint.userId">
            <el-option
              v-for="item in visList"
              :key="item.visitorId"
              :label="item.visitorName"
              :value="item.visitorId"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item class="lastItem foot">
          <el-button @click="resetForm()">取消</el-button>
          <el-button type="primary" @click="submitForm()">保存</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
  <el-dialog
    title="选择人员"
    v-model="showDia"
    width="30%"
    class="selDialog"
    style="position: absolute; top: 10%; left: 30%"
  >
    <div class="selectBody">
      <div class="leftName">
        <div class="searchLine">
          <el-input v-model="name" placeholder="请输入姓名"></el-input>
          <el-button
            type="primary"
            style="margin-left: 1vw"
            @click="searchByName"
            >搜索</el-button
          >
          <el-button type="" @click="reset">重置</el-button>
        </div>
        <div class="namebox">
          <el-radio-group v-model="appoint.userId" class="nameList">
            <el-radio v-for="item in vistorsList" :label="item.visitorId">{{
              item.visitorName
            }}</el-radio>
          </el-radio-group>
        </div>
      </div>
      <div class="rightName">
        已选择：<span class="selectName"
          >{{ selectName }}
          <span class="close" v-if="selectName" @click="clearName"></span>
        </span>
      </div>
    </div>
    <div class="foot">
      <el-button type="" @click="cancle">取消</el-button>
      <el-button type="primary" @click="makeSure">确定</el-button>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, onMounted, computed, watch, defineProps, defineEmits } from "vue";
import { useRouter, useRoute } from "vue-router";
import {
  getVisitorList,
  getDictDataList,
  appointments,
  getOrgVisitor,
} from "@/api/reservation/counselor.js";
import { getLabelList, getLabelListAll } from "@/api/system/scale";
import { validateInputRegular, validateMultipleRegular } from "@/utils/reg.js";
import { setStorage, getStorage } from "@/utils/auth";
const { proxy } = getCurrentInstance();

const showDia = ref(false);
const name = ref("");
const formRef = ref(null);
const selectName1 = ref("");
// 预约
const appoint = ref({
  counselorId: "", //咨询师id
  userId: "", //用户id
  modelDetailId: "", //预约时间段id
  appointmentDate: "", //预约时间
  counselingDimensionId: "", //咨询维度
  counselingContent: "", //咨询内容
  appointmentType: "", //人员类型 0单位 1社会
  status: "1", //状态
  counselingDimension: [], //维度 多选数组
  counselorRoleId: "",
});

const msg = ref({
  name: "",
  date: "",
  time: "",
});
// 字典类型
const dictType = ref("sys_dimension");
const route = useRoute();
const props = defineProps({
  msgObj: Object,
});

onMounted(() => {
  msg.value.name = props.msgObj.counselorName;
  msg.value.date = props.msgObj.date;
  msg.value.time = props.msgObj.startDate + "-" + props.msgObj.endDate;
  getVistors();
  getDictList();
});
const visList = ref({});
const changeType = (e) => {
  if (e == 1) {
    getVistorList();
  }
};
const getVistorList = () => {
  getOrgVisitor().then((res) => {
    visList.value = res.data;
  });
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

const vistorsList = ref([]);
// 查询内部人员
const getVistors = () => {
  msg.value.name = props.msgObj.counselorName;
  msg.value.date = props.msgObj.date;
  msg.value.time = props.msgObj.startDate + "-" + props.msgObj.endDate;
  getVisitorList(
    name.value,
    msg.value.date,
    props.msgObj.counselorId,
    props.msgObj.counselorRoleId
  ).then((res) => {
    vistorsList.value = res;
  });
};

const selectName = computed(() => {
  //  if(appoint.value.userId && vistorsList.value){
  const res = vistorsList.value.filter(
    (item) => item.visitorId == appoint.value.userId
  );
  if (res.length) {
    return res[0].visitorName;
  }
  //  }
});

// 维度List
const dataList = ref([]);
// 查询咨询维度
const getDictList = () => {
  dataList.value = [];
  let data = {
    orgId: getStorage("orgId"),
    labelType: "3",
  };
  getLabelListAll(data).then((res) => {
    dataList.value = res.rows;
  });
  //   getDictDataList(dictType.value).then((res) => {
  //     res.forEach((item) => {
  //       dataList.value.push({
  //         label: item.dictLabel,
  //         value: item.dictLabel,
  //       });
  //     });
  //   });
};

//
const searchByName = () => {
  getVistors();
};
const reset = () => {
  name.value = "";
  getVistors();
};
// 清空所选
const clearName = () => {
  appoint.value.userId = "";
};

const emit = defineEmits(["closeAppoint"]);

// 取消
const cancle = () => {
  clearName();
  name.value = "";
  selectName.value = "";
  // emit('closeAppoint');
  showDia.value = false;
};

// 确认
const makeSure = () => {
  selectName1.value = selectName.value;
  showDia.value = false;
};
const clearData = () => {
  formRef.value.resetFields();
  selectName.value = "";
};
// 新增预约
const submitForm = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      appoint.value.appointmentDate = props.msgObj.date;
      appoint.value.counselorId = props.msgObj.counselorId;
      appoint.value.modelDetailId = props.msgObj.id;
      appoint.value.counselingDimensionId = appoint.value.counselingDimension.join("#");
      appoint.value.counselorRoleId = props.msgObj.counselorRoleId;
      appoint.value.schedulingId = props.msgObj.schedulingId;
      if (appoint.value.appointmentType == 0) {
        if (!selectName.value) {
          proxy.$modal.msgError("请选择人员！");
          return;
        }
      }
      if (appoint.value.appointmentType == 1) {
        if (!appoint.value.userId) {
          proxy.$modal.msgError("请选择人员！");
          return;
        }
      }
      appointments(appoint.value).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess("预约成功！");
          resetForm();
          formRef.value.resetFields();
          emit("closeAppoint");
          // router.back()
        } else {
          proxy.$modal.msgError("预约失败！");
          resetForm();
          emit("closeAppoint");
          // router.back()
        }
      });
    }
  });
};
// 选择人员
const clicklPeople = () => {
  showDia.value = true;
  getVistors();
};
const router = useRouter();
// 重置form
const resetForm = () => {
  appoint.value = {
    counselorId: "", //咨询师id
    userId: "", //用户id
    modelDetailId: "", //预约时间段id
    appointmentDate: "", //预约时间
    counselingDimensionId: "", //咨询维度
    counselingContent: "", //咨询内容
    appointmentType: "", //人员类型 0单位 1社会
    status: "1", //状态
    counselingDimension: [], //
  };
  selectName.value = "";
  formRef.value.clearValidate();
  emit("closeAppoint");
  cancle();
  // searchName.value =  ''
  // showDia.value = false
  // router.back()
};

// 返回
// const resetForm = () => {
//   formRef.value.clearValidate()
//   searchName.value =  ''
//   showDia.value = false
//   router.back()
// }
defineExpose({
  clearData,
});
</script>

<style lang="scss" scoped>
.app-container {
  .backBox {
    width: 100%;
    height: 50px;
    background-color: pink;
  }
  .el-form-item__label {
    display: inline-flex;
    justify-content: flex-end;
  }
  .lastItem {
    position: absolute;
    bottom: 0;
  }
}
.searchLine {
  display: flex;
  margin-bottom: 2vh;
}
.namebox {
  max-height: 40vh;
  overflow-y: scroll;
}
.nameList {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
::v-deep .el-textarea__inner {
  width: 20vw !important;
}
::v-deep .el-input {
  width: 20vw !important;
}
.rightName {
  margin-top: 2vh;
}
.selectName:hover {
}

/* basic style */
.close {
  /* still bad on picking color */
  // background: orange;
  color: #999;
  /* make a round button */
  border-radius: 12px;
  /* center text */
  line-height: 20px;
  text-align: center;
  height: 20px;
  width: 20px;
  font-size: 18px;
  padding: 1px;
  cursor: pointer;
}
/* use cross as close button */
.close::before {
  content: "\2716";
}
/* place the button on top-right */
.close {
  // top: -10px;
  // right: -10px;
  position: absolute;
}
.people {
  cursor: pointer;
}
.foot {
  width: 100%;
  display: flex;
  justify-content: center;
}
.selectName {
  color: #3794fe;
}
.selDialog {
  position: absolute !important;
  top: 25% !important;
}
</style>
