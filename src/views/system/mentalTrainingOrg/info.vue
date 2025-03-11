<template>
  <div class="backView">
    <backTop backTitle="科普详情"></backTop>
    <div
      class="app-container backfroundNone"
      style="position: relative; padding-bottom: 5vw"
    >
      <div class="infoTip">基本信息</div>
      <el-descriptions
        :column="1"
        :size="size"
        label-align="right"
        direction="horizontal"
        :style="blockMargin"
      >
        <el-descriptions-item label="标题:">{{
          info.title
        }}</el-descriptions-item>
        <el-descriptions-item label="标签:">{{
          info.labelNames
        }}</el-descriptions-item>
        <el-descriptions-item label="训练说明:">{{
          info.trainingExplain
        }}</el-descriptions-item>
        <el-descriptions-item label="训练要求:">{{
          info.trainingRequire
        }}</el-descriptions-item>
        <el-descriptions-item label="训练类型:">
          <span v-for="(item, index) in sys_mental_training_type">{{
            item.value == info.type ? item.label : ""
          }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="上传方式:">
          {{ info.uploadWayLabel }}</el-descriptions-item
        >
        <el-descriptions-item label="发布终端:">
          {{ info.softwareBrandlabels }}</el-descriptions-item
        >
        <el-descriptions-item label="单位性质:" v-if="info.orgNatureLabels">
          {{ info.orgNatureLabels }}</el-descriptions-item
        >
        <el-descriptions-item label="教育阶段:" v-if="info.stageLabels">
          {{ info.stageLabels }}</el-descriptions-item
        >
        <el-descriptions-item label="当前状态:">
          {{ info.statusLabel }}</el-descriptions-item
        >
        <el-descriptions-item label="发布时间:">
          {{ info.updateTime }}</el-descriptions-item
        >
        <el-descriptions-item label="封面:">
          <el-image
            style="width: 100px; height: 100px"
            :zoom-rate="1.2"
            :preview-src-list="srcList"
            :initial-index="0"
            :src="info.coverSrc"
            fit="cover"
          >
          </el-image>
        </el-descriptions-item>
        <el-descriptions-item label="正文:" v-if="info.uploadWay == '0'">
          <!-- <el-input type="textarea" disabled :value="info.text"></el-input> -->
          <div class="intriduce" v-html="info.text"></div>
        </el-descriptions-item>
        <template v-if="info.uploadWay == '2'">
          <el-descriptions-item label="视频:">
            <video
              ref="videoRef"
              width="300"
              :currentTime="videoCurrentTime"
              @play="playHandle"
              @timeupdate="timeupdate"
              @pause="pauseHandle"
              :src="info.playUrl"
              controls="true"
            ></video>
          </el-descriptions-item>
        </template>
        <template v-if="info.uploadWay == '1'">
          <el-descriptions-item label="音频:">
            <!-- <audio  :src="info.url" controls></audio>   -->
            <video
              width="300"
              :poster="info.coverSrc"
              :currentTime="videoCurrentTime"
              @play="playHandle"
              @timeupdate="timeupdate"
              @pause="pauseHandle"
              :src="info.playUrl"
              controls
            ></video>
          </el-descriptions-item>
        </template>
      </el-descriptions>
      <div class="infoTip">数据信息</div>
      <div class="dataType">
        <div class="dataTypeItem" @click="handleDataType()">
          <span>总训练人数：</span
          ><span class="dataNum">{{ trainnerNum }}</span>
        </div>
      </div>
      <div class="tabList">
        <div style="color: #333">青少年心理训练动态图</div>
        <div @click="tabClick(i)" v-for="(item, i) in tabList" :key="i">
          {{ item }}
        </div>
      </div>
      <v-chart
        class="chart"
        v-if="echartY.length"
        :option="optionData"
        autoresize
      />
      <el-dialog
        v-model="DialogVisible"
        :title="'训练总人数' + trainnerNum + '人'"
        width="50vw"
        destroy-on-close
        left
        @close="dialogClose"
      >
        <div>
          <el-form
            :model="queryParams"
            ref="queryFormRef"
            :inline="true"
            label-width="68px"
            @submit.native.prevent
          >
            <el-form-item prop="orgName">
              <el-input
                v-model="queryParams.keyword"
                placeholder="请输入标题"
                clearable
                @keyup.enter="handleQuery"
                @clear="handleIptClear"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item prop="sex">
              <el-select
                v-model="queryParams.sex"
                placeholder="请选择标签"
                :clearable="true"
                @clear="handleSelectClear"
                @change="handleSelectChange"
              >
                <el-option
                  v-for="item in sys_user_sex"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </el-form>
          <el-table :data="tableList" style="width: 100%">
            <el-table-column
              type="index"
              width="50"
              align="center"
              label="序号"
            />
            <el-table-column prop="name" align="center" label="姓名" />
            <el-table-column prop="sexLabel" align="center" label="性别" />
            <el-table-column prop="orgName" align="center" label="单位名称" />
            <el-table-column prop="loginName" align="center" label="账号" />
          </el-table>
        </div>
        <template #footer>
          <div
            class="dialog-footer"
            style="display: flex; justify-content: center"
          >
            <el-button type="primary" @click="DialogVisible = false"
              >知道了</el-button
            >
          </div>
        </template>
      </el-dialog>
    </div>
  </div>
</template>
<script setup>
import { getInfo, getEchartsData } from "@/api/system/mentalTrainingOrg";
import { getTableTainnerList } from "@/api/system/mentalTraining";
import { getStorage, getToken } from "@/utils/auth";
import { toRefs } from "@vueuse/core";
const { proxy } = getCurrentInstance();
const emit = defineEmits();
const { sys_mental_training_type, sys_user_sex } = proxy.useDict(
  "sys_mental_training_type",
  "sys_user_sex"
);
import { watchEffect } from "vue";
const size = ref("");
const blockMargin = computed(() => {
  const marginMap = {
    large: "32px",
    default: "28px",
    small: "24px",
  };
  return {
    marginTop: marginMap[size.value] || marginMap.default,
    fontSize: marginMap[size.value] || marginMap.default,
  };
});
const queryParams = ref({
  orgName: "", // 单位名称
  mentalTrainingId: "", // 心理训练ID
  keyword: "", // 搜索关键字
  sex: "", // 性别
  orgId: getStorage("orgId"), // 单位ID（平台端不传）
});
const DialogVisible = ref(false);
const tableList = ref([]);
const tabList = ref(["七天", "15天", "一个月", "半年", "一年"]);
const typeVal = ref(0); // 0七天 1 半个月 2 一个月 3 半年 4 一年
const trainnerNum = ref(0);
const echartY = ref([]);
const srcList = ref([]);
const info = ref({});
const RowId = ref();
const Open = ref();
const videoCurrentTime = ref();
onMounted(() => {
  Open.value = proxy.$route.query.Open;
  RowId.value = proxy.$route.query.RowId;
  videoCurrentTime.value = proxy.$route.query.videoCurrentTime;
  getData();
});
const timer = ref({});
const videoProcessTime = ref(0);

const optionData = ref({
  /* title:{
			text:'青少年心理训练动态图'
		}, */
  legend: {
    data: ["训练人数"],
    show: false,
  },
  tooltip: {
    trigger: "axis",
  },
  xAxis: {
    type: "category",
    data: [], //echartX
  },
  yAxis: {
    type: "value",
  },
  series: [
    {
      name: "训练人数",
      type: "line",
      smooth: true,
      data: [], //echartY
    },
  ],
});
function tabClick(i) {
  typeVal.value = i;
  getData();
}
function dialogClose() {
  queryParams.value.keyword = "";
  queryParams.value.sex = "";
}
function getTableList() {
  getTableTainnerList(queryParams.value).then((res) => {
    tableList.value = res.rows;
  });
}
function handleQuery() {
  getTableList();
}
function handleIptClear() {
  getTableList();
}
function handleSelectClear() {
  getTableList();
}
function handleSelectChange() {
  getTableList();
}
const getInfoFun = () => {
  getInfo(RowId.value).then((res) => {
    info.value = res.data;
    queryParams.value.mentalTrainingId = res.data.id;
    srcList.value = [];
    srcList.value.push(res.data.coverSrc);
    let texts = "";
    if (res.data.text) {
      //texts=res.data.text.replace(/img/g, 'el-image/')
      texts = res.data.text.replace(/#image/g, "data:image");
      texts = texts.replace(/<img/gi, '<img width="400" height="auto" ');
    }

    console.log(texts, "000");
    info.value.text = texts;
  });
};
const playHandle = (e) => {
  //setIntervalFun()
};
const setIntervalFun = () => {
  /* timer.value=setInterval(()=>{
			videoCurrentTime.value=videoProcessTime.value
		},10000) */
};
const timeupdate = (e) => {
  videoProcessTime.value = e.target.currentTime;
  console.log(videoProcessTime.value);
};
const pauseHandle = (e) => {
  //clearInterval(timer.value)
  videoCurrentTime.value = videoProcessTime.value;
  emit("update:videoCurrentTime", videoCurrentTime.value);
};
function handleDataType() {
  DialogVisible.value = true;
  getTableList();
}
const getData = () => {
  let orgId = getStorage("orgId");
  getEchartsData(RowId.value, typeVal.value, orgId).then((res) => {
    console.log(res);
    trainnerNum.value = res.data.participants;
    optionData.value.xAxis.data = res.data.date;
    optionData.value.series[0].data = res.data.data;
    echartY.value = res.data.data;
  });
};
watchEffect(() => {
  if (Open.value) {
    getInfoFun();
  }
});
</script>

<style lang="scss">
.el-descriptions {
  max-width: 70vw;
}
.popularinfo {
  .el-descriptions__cell {
    display: flex;
  }
}

.el-image-viewer__canvas {
  img {
    width: 50%;
  }
}
.infoTip {
  font-size: 16px;
  font-weight: 800;
  color: #333;
}
.el-scrollbar__wrap {
  // max-height: 60vh!important;
  // overflow-y: auto;
}
.tabList {
  display: flex;
  width: 50vw;
  justify-content: center;
  margin-top: 30px;
  div {
    color: #008dff;
    padding: 0 15px;
    cursor: pointer;
  }
}
.chart {
  width: 50vw;
  height: 400px;
}
.dataType {
  display: flex;
  color: #555;
  margin-top: 30px;
  margin-left: 15px;
  .dataNum {
    color: #008dff;
    cursor: pointer;
  }
}
</style>
<style scoped>
.el-descriptions {
  margin-top: 20px;
}

.intriduce {
  width: 80vw;
  display: flex;
  flex-wrap: wrap;
}
</style>
