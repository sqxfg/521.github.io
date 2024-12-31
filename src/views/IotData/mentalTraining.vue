<!-- 物联数据--智能多维身心训练系统 -->

<template>
    <div class="app-container" v-if="!isShow">
      <el-tabs v-model="data.titleChange" @tab-click="setData(data.titleChange)">
        <el-tab-pane label="测评报告" name="0"> </el-tab-pane>
        <el-tab-pane label="检测报告" name="1"> </el-tab-pane>
      </el-tabs>
      <!-- <div class="titChange">
              <div  class="tit" :class="{enter:data.titleChange==0}"  @click="setData(0)">测评报告</div>
              <div  class="tit"  :class="{enter:data.titleChange==1}"   @click="setData(1)">检测报告</div>
          </div> -->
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
  <script setup name="Tourist">
  import { ref, reactive, toRefs, watch, onMounted, provide } from "vue";
  import evaluationReport from "./components/evaluationReport";
  import { getStorage } from "@/utils/auth.js";
  import noData from "./components/noData";
  import testReport from "./components/testReport";
  import { getEquipmentInfo } from "@/api/system/getEquipmentInfo";
  import { pageList } from "@/api/lotData";
  import { ElMessage } from "element-plus";
  import useUserStore from "@/store/modules/user";
  const userStore = useUserStore();
  const isShow = ref(false);
  const data = reactive({
    deviceType: "智能多维身心训练系统",
    type: testReport,
    titleChange: "1",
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
  
  onMounted(() => {
    let data = {
      orgId: getStorage("orgId"),
      softwarebrand: "1",
    };
    getEquipmentInfo(data).then((res) => {
      isShow.value = res.data;
    });
  });
  
  const handleChildEvent = (item) => {
    data.dataList.loading = false;
    ElMessage({
      message: "暂无数据",
      type: "warning",
    });
  };
  const handleChildEvents = (item) => {
    console.log(item);
    pageList(item).then((res) => {
      if (res.code == 200) {
        data.dataLists.addform = res.data.records;
        data.dataLists.total = res.data.total;
        data.dataLists.loading = false;
      } else {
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
  