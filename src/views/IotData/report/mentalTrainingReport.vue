<!--  -->
<template>
  <div class="container" v-loading="data.Loading">
    <backTop
      :routeName="'智能多维身心训练系统检测报告'"
      :export="exportFile"
    ></backTop>
    <div class="allContent">
      <div class="_content">
        <div id="exportfileOne">
          <div class="_top">
            <div class="scaleTitle">智能多维身心训练系统报告</div>
            <div class="titles">
              <div class="scaleTit">
                <div class="w40">用户名：{{ data.dataDetail.userName }}</div>
              </div>
              <div class="scaleTit">
                <div class="">关卡名称：{{ data.dataDetail.trainName }}</div>
              </div>
              <div class="scaleTit">
                <div>训练时长：{{ data.dataDetail.trainTime }}</div>
              </div>
            </div>
          </div>
          <div class="_body">
            <div class="intriduce border">
              <div class="topIcon">基础数据</div>
              <div
                class="everyBg"
                :class="[
                  data.dataDetail.trainType == 0 ? 'strikeBg' : 'shoutBg',
                ]"
              >
                <div class="everyTit">
                  {{ data.dataDetail.trainType == 0 ? "击打数据" : "呐喊数据" }}
                </div>
                <div class="flex">
                  <div><img src="@/assets/images/shoutImg.png" alt="" /></div>
                  <div>
                    <div class="lin6">平均值</div>
                    <div class="number">{{ data.dataDetail.avg }}</div>
                  </div>
                  <div>
                    <div class="lin6">最高值</div>
                    <div class="number">{{ data.dataDetail.trainDataMax }}</div>
                  </div>
                  <div>
                    <div class="lin6">最低值</div>
                    <div class="number">{{ data.dataDetail.trainDataMin }}</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="intriduce border" style="min-height: 400px">
              <div class="topIcon">数据图展示</div>
              <div class="titBg">
                {{ data.dataDetail.trainType == 0 ? "击打" : "呐喊" }}
              </div>
              <div
                class="chartsItem"
                ref="mycharts"
                id="trainId"
                style="width: 100%; height: 100%"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import backTop from "../components/backTop.vue";
import html2canvas from "html2canvas";
import { ElMessage } from "element-plus";
import { getCurrentInstance, reactive } from "vue";
import * as echarts from "echarts";
let mychartss = echarts;
import { getDetailByIds, reportPdfExport } from "@/api/lotData";
const encycontent =
  "心率是指每分钟心搏次数，正常人在安静、清醒的情况下心率范围为60-100次/分。心动过缓可见于健康青年人、运动员及睡眠状态。其他原因心动过缓包括颅内疾患、严重缺氧、低温、甲状腺功能减退以及某些减低心率的药物等。心动过速也可分为生理性、病理性两种。生理性的心动过速可见于健康人吸烟、饮茶、饮酒，体力劳动及情绪激动时。病理性心动过速可见发热、甲状腺功能亢进、贫血、疼痛、心衰、休克、某些药物应用等。无症状的心动过速或心动过缓一般无需治疗，但若有心慌、胸闷、气短等不适症状者，建议及时就诊。";
const data = reactive({
  Loading: true,
  dataDetail: {},
});
const { proxy } = getCurrentInstance();
onMounted(() => {
  let id = proxy.$route.query.reportId;
  setData(id);
});
onBeforeUnmount(() => {
  mychartss.dispose;
});
const extractedContent = (list) => {
  const startIndex = list.indexOf("《") + 1;
  const endIndex = list.indexOf("》");
  return list.substring(startIndex, endIndex);
};
const setData = (id) => {
  getDetailByIds(id).then((res) => {
    if (res.data) {
      data.dataDetail = res.data;
      let alllist = res.data.trainData.split(",");
      if (alllist.length) {
        data.dataDetail.avg = (
          alllist.reduce((sum, num) => Number(sum) + Number(num), 0) /
          alllist.length
        ).toFixed(2);
      } else {
        data.dataDetail.avg = 0;
      }
<<<<<<< HEAD
      data.dataDetail.trainName=extractedContent(data.dataDetail.trainName)
      let dataList=[],dataLists=[]
      for (let i = 0; i <alllist.length; i++) {
        if(i%2==0){
          dataList.push(alllist[i])
        }else{
          dataLists.push(alllist[i])
=======
      let dataList = [],
        dataLists = [];
      for (let i = 0; i < alllist.length; i++) {
        if (i % 2 == 0) {
          dataList.push(alllist[i]);
        } else {
          dataLists.push(alllist[i]);
>>>>>>> test
        }
      }
      let lists = {
        listOne: {
          data: dataLists,
          name: data.dataDetail.trainType == 0 ? "kg(击打)" : "dB(呐喊)",
        },

        listThree: {
          data: dataList,
          name: "s/秒",
        },
        color: data.dataDetail.trainType == 0 ? "#22B8CF" : "#F08312",
      };
      console.log(lists);
      drawLine(lists);
      data.Loading = false;
      // data.dataDetail.userSex=res.data.userSex
    }
  });
};
const drawLine = (list) => {
  let myChart = echarts.init(document.getElementById("trainId"));
  // 直方图
  myChart.setOption(
    {
      grid: {
        bottom: "20%", // 距离底部的距离
        top: "15%",
        left: "3%",
        right: "7%",
      },

      tooltip: {
        // 触发类型，默认数据触发，可选为：'item' | 'axis'
        trigger: "axis",
      },
      xAxis: {
        name: list.listThree.name,
        type: "category",
        data: list.listThree.data,
        axisLabel: {
          show: true, // 确保标签显示
        },
      },

      legend: {
        icon: "circle", // 设置图例为矩形形状
        top: "3%",
        left: "2%",

        textStyle: {
          color: "#B5C5D4", // 修改图例文字颜色为红色
        },
      },
      yAxis: {
        axisLine: {
          show: true,
          lineStyle: {
            color: "#6E7079",
          },
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: "#274463", // 网格线颜色
            type: "dashed", // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
          },
        },

        // 设置最小整数尺寸，保证轴的标签始终为整数
        minInterval: 1,
        type: "value",
      },
      series: [
        {
          smooth: true,
          name: list.listOne.name,
          data: list.listOne.data,
          itemStyle: {
            color: list.color, // 这里设置折线颜色
          },

          lineStyle: {
            //设置线条颜色
            normal: {
              color: list.color, // 折线线条颜色 偏蓝色
            },
          },

          type: "line",
        },
      ],
    },
    true
  );
};
const newimgeOne = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      html2canvas(document.querySelector("#exportfileOne"), {
        background: "#ffffff",
        backgroundColor: "white",
        useCORS: true, //支持图片跨域
        allowTaint: true,
        scale: 1, //设置放大的倍数
        scrollY: 0,
        height: document.getElementById("exportfileOne").offsetHeight,
        windowHeight: document.getElementById("exportfileOne").scrollHeight,
      })
        .then((canvas) => {
          let histoyImage = "";
          histoyImage = canvas.toDataURL("image/png");

          resolve(histoyImage);
        })
        .catch((e) => {});
    }, 200);
  });
};
const exportFile = () => {
  data.Loading = true;
  let image1 = "1";

  newimgeOne()
    .then((res) => {
      image1 = res;
      if (image1) {
        const img = ref([image1]);
        downloadPDF(img);
      }
    })
    .catch((e) => {});
};
const downloadPDF = async (base64Images) => {
  await reportPdfExport({ files: base64Images.value }).then((res) => {
    if (res.data.code == 200 && res.code == 200) {
      ElMessage({
        message: "导出成功",
        type: "success",
      });
      window.location.href = res.data.data;
    } else {
      let msg = res.msg ? res.msg : "导出失败";
      ElMessage.error(msg);
    }

    data.Loading = false;
  });
};
</script>

<style lang="scss" scoped>
.mgr10 {
  margin-right: 10px;
}
.scaleTit {
  margin-top: 15px;
  width: 100%;
  display: flex;
  font-size: 18px;
}
.w90p {
  width: 90px;
  text-align: center;
}
.zb-img {
  width: 16px;
  position: absolute;
  top: -26px;
  -webkit-transform: translateX(-50%);
  transform: translateX(-50%);
}
.w85 {
  width: 100%;
  position: relative;
  color: #fff;
  margin-top: 2px;
  .img {
    width: 100%;
  }
}
.disflex {
  display: flex;
}
.h80p {
  height: 80px;
}
.border_t {
  border-bottom: 1px solid #ebeef5;
}

.spanRowView {
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 10px 0;
}

.fontStyle {
  font-weight: bold;
}

._btns {
  position: absolute;
  right: 10%;
  top: 4%;
}

.scaleName {
  font-size: 16px;
  font-weight: bold;
  width: 100%;
  height: 40px;
  line-height: 40px;
  text-align: center;
  background: rgba(175, 212, 255, 0.4);
  margin-top: 20px;
}

.iconBox {
  width: 15px;
  height: 15px;
}

.love {
  display: flex;
  justify-content: space-around;
  width: 45px;
  align-items: center;
  margin-top: 10px;
}

.articleTitle {
  margin-bottom: 5px;
  font-size: 17px;
  font-weight: bold;
}

.contentStyle {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  width: 100%;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.articleContent {
  width: 80%;
}

.everyArticle {
  display: flex;
  justify-content: space-around;
  margin-top: 10px;
}

._left_img {
  width: 120px;
  height: 100px;
  border-radius: 2px;
  overflow: hidden;
}

.images {
  width: 100%;
  height: 100%;
}

.margin_t_10 {
  margin-top: 10px;
}

.factorText {
  font-size: 13px;
}

.margin_f_10 {
  margin-left: 10px;
}

.factorTitle {
  width: 100%;
  background-color: rgba(175, 212, 255, 0.4);
  border-radius: 30px;
  color: #fff;
  height: 30px;
  line-height: 30px;
  font: 14px;
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.factorContent {
  width: 100%;
  padding: 0 10px 20px 10px;
}

.everyOne {
  display: flex;
  width: 75px;
  justify-content: space-between;
  align-items: center;
}

._display_row {
  display: flex;
  justify-content: space-between;
  width: 280px;
}

.titleStyle {
  display: flex;
  justify-content: space-between;
}

.icon {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.topIcon {
  width: 150px;
  height: 43px;
  background: rgba(175, 212, 255, 0.4);
  position: absolute;
  top: 7px;
  border-radius: 15px;
  color: #3794fe;
  text-align: center;
  line-height: 54px;
  left: 50%;
  transform: translate(-50%, -50%);
  font-weight: 700;
}

.intriduce {
  width: 100%;
  min-height: 100px;
  padding: 15px 30px;
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  padding-top: 50px;
  margin-top: 20px;
  color: rgba(92, 92, 92, 1);
  font-size: 14px;
}

.form_item_content {
  margin-left: 20px;
  width: 250px;
  margin-bottom: 0px !important;
}

:deep(.el-form-item__label) {
  color: #fff !important;
  font-weight: 100;
}

._form {
  flex-wrap: wrap;
}

.information {
  width: 70%;
  font-size: 14px;
  border-radius: 10px;
  border: 1px dashed #fff;
  padding: 0;
  margin-top: 10px;
}

.border {
  border: 2px dashed #d2d2d2;
}

._top {
  width: 100%;
  background-image: url("@/assets/images/bgImage/reportBG.png");
  background-size: 100% 100%;
  padding: 20px;
  color: #333;
  font-size: 34px;
}

._content {
  width: 55vw;
  padding: 10px 10px 6vh;
  background-color: #fff;
  height: 94vh;
  overflow-y: auto;
  padding-bottom: 6vh;
}
.container {
  width: 100%;
  background-color: #f7f8f9;
}
.allContent {
  width: 100%;
  background-color: #f7f8f9;
  display: flex;
  justify-content: center;
  display: flex;
  justify-content: center;
  padding-bottom: 1vw;
}
.scale-line {
  display: inline-block;
  height: 16px;
  vertical-align: top;
  line-height: 16px;
  text-align: center;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  border-right: 1px solid rgba(0, 0, 0, 0.5);
  font-size: 13px;
  &.w10 {
    width: 10%;
  }
  &.w30 {
    width: 30%;
  }
  &.w40 {
    width: 40%;
  }
  &.w50 {
    width: 50%;
  }
  &.w60 {
    width: 60%;
  }
}
.radiusLeft {
  border-top-left-radius: 12px;
  border-bottom-left-radius: 12px;
}
.radiusRight {
  border-top-right-radius: 12px;
  border-bottom-right-radius: 12px;
}
.w60 {
  width: 60%;
}
.w40 {
  width: 40%;
}
.w30 {
  width: 30%;
}
.w20 {
  width: 20%;
}
.w50 {
  width: 50%;
}
.w10 {
  width: 10%;
}
.suggesOne {
  font-size: 16px;
  color: #999;
  line-height: 30px;
}
.levelNum {
  font-size: 12px;
  color: #999;
}
.bottomtable {
  border-collapse: collapse;
  margin-bottom: 41px;
}

.bottomtable,
.bottomtable td,
.bottomtable th {
  border: 1px solid #999999;
}

.bottomtable th {
  width: 194px;
  height: 34px;
  text-align: center;
  line-height: 46px;
}
.titles {
  margin: 1vw 0 2vw 2vw;
  width: 70%;
  padding: 13px;
}
.w40 {
  width: 40%;
}
.scaleTitle {
  margin: 2.4vw 0 0 2.6vw;
}
.strikeBg {
  background: url("@/assets/images/strikeBg.png");
}
.shoutBg {
  background: url("@/assets/images/shoutBg.png");
}
.everyBg {
  width: 100%;
  background-size: 100% 100%;
  height: 180px;
  padding: 20px 0;
  .everyTit {
    padding-left: 1.8vw;
    font-size: 18px;
    color: #484848;
  }
  .flex {
    width: 75%;
    display: flex;
    justify-content: space-between;
    img {
      width: 150px;
    }
    .lin6 {
      line-height: 5;
      color: #666666;
      font-size: 16px;
    }
    .number {
      color: #333333;
      font-size: 18px;
      text-align: center;
    }
  }
}
.titBg {
  width: 100%;
  height: 50px;
  line-height: 50px;
  font-size: 24px;
  color: #333;
  padding-left: 8%;
  background: url("@/assets/images/iconBg.png");
  background-size: 100% 100%;
  margin-bottom: 1vh;
}
.chartsItem {
  min-height: 350px;
}
</style>