<!-- 物联数据--积极情绪训练系统 -->
<template>
  <div class="app-container" v-if="isShow">
    <el-tabs v-model="data.titleChange" @tab-click="setData(data.titleChange)">
      <el-tab-pane label="量表测评报告" name="0"> </el-tab-pane>
      <el-tab-pane label="生理检测报告" name="1"> </el-tab-pane>
    </el-tabs>
    <component
      :is="data.type"
      :dataType="data.dataList"
      :deviceType="data.deviceType"
      :testType="data.dataLists"
      :parentMethod="handleChildEvent"
      :parentMethods="handleChildEvents"
    ></component>
  </div>
  <div class="app-container" v-else>
    <no-data :name="data.deviceType"></no-data>
  </div>
</template>
<script setup name="positiveemoTraining">
import { ref, reactive, toRefs, watch, onMounted, provide } from "vue";
import { getStorage } from "@/utils/auth.js";
import noData from "./components/noData";
import { getEquipmentInfo } from "@/api/system/getEquipmentInfo";
import evaluationReport from "./components/evaluationReport";
import testReport from "./components/testReport";
import { testReportPage, queryAllPage, getReportList } from "@/api/lotData";
const isShow = ref(false);
const data = reactive({
  deviceType: "积极情绪训练系统",
  sousuo: 0,
  type: evaluationReport,
  titleChange: "0",
  dataList: {
    addform: [],
    total: 0,
    loading: true,
  },
  dataLists: {
    addform: [],
    total: 0,
    loading: true,
  },

  // 表单参数

  // 查询参数
});
import useUserStore from "@/store/modules/user";
const userStore = useUserStore();
onMounted(() => {
  let data = {
    orgId: getStorage("orgId"),
    softwarebrand: "13",
  };
  getEquipmentInfo(data).then((res) => {
    isShow.value = res.data;
  });
});

const handleChildEvent = (item) => {
  item.sourceType = "3";
  testReportPage(item).then((res) => {
    if (res.code == 200) {
      data.dataList.addform = res.data.records;
      data.dataList.total = res.data.total;
      data.dataList.loading = false;
      console.log(data.dataList);
    }
  });
};
const handleChildEvents = (item) => {
  getReportList(item).then((res) => {
    if (res.code == 200) {
      data.dataLists.addform = res.data.records;
      data.dataLists.total = res.data.total;
      data.dataLists.loading = false;
    }
  });
};
const setData = (item) => {
  console.log(item);
  if (item == 0) {
    data.type = testReport;
  } else {
    data.type = evaluationReport;
  }
  data.titleChange = item;
};
</script>
<style lang="scss" scoped>
.titChange {
  display: flex;
  margin-bottom: 2vh;
  .tit {
    width: 50%;
    text-align: center;

    cursor: pointer;
    height: 8vh;
    line-height: 8vh;
    border: 1px solid #d7d7d7;
  }
}
.enter {
  background: #409eff;
  color: #fff;
}
</style>
