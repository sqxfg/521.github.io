<template>
  <div class="app-container">
    <backTop backTitle="查看"></backTop>
    <div style="padding: 15px">
      <div>
        <el-descriptions class="el-descriptions-style" border column="2">
          <div v-for="item of labelList">
            <el-descriptions-item :label="item.label + '：'" v-if="item.value">
              {{ item.value }}
            </el-descriptions-item>
          </div>
        </el-descriptions>
      </div>
      <div class="top-box">
        <!-- <el-form
              :model="queryParams"
              ref="queryForm"
              :inline="true"
              v-show="showSearch"
              label-width="68px"
            >
              <el-form-item label="账号" prop="keyWord ">
                <el-input
                  v-model="queryParams.keyWord"
                  placeholder="请输入单位名称/单位账号"
                  clearable
                  @keyup.enter.native="handleQuery"
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery"
                  >查询</el-button
                >
                <el-button icon="Refresh" @click="resetQuery">重置</el-button>
              </el-form-item>
            </el-form> -->
        <el-row :gutter="48" style="padding: 0 20px">
          <el-col :span="8">
            <div class="top-item">
              <div>心率</div>
              <div
                class="chartsItem"
                ref="mycharts"
                id="popularSciencId"
                style="width: 80%; height: 200px"
              ></div>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="top-item">
              <div>血氧</div>
              <div
                class="chartsItem"
                ref="mycharts"
                id="popularSciencId1"
                style="width: 80%; height: 200px"
              ></div>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="top-item">
              <div>体温</div>
              <div class="yuan-box">
                <div style="margin-top: 170px">
                  体温 {{ temperature.value }}（℃）
                </div>
              </div>
              <div class="title-box">
                <div>数值展示最近一次测量数值</div>
                <div style="margin-top: 5px">
                  {{ temperature.createTime }}
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="8" style="margin-top: 40px">
            <div class="top-item">
              <div>血压</div>
              <div
                class="chartsItem"
                ref="mycharts"
                id="popularSciencId2"
                style="width: 80%; height: 200px"
              ></div>
            </div>
          </el-col>
          <el-col :span="8" style="margin-top: 40px">
            <div class="top-item">
              <div>呼吸率</div>
              <div class="yuan-box">
                <div>{{ respiratoryRate.value }}</div>
                <div>RPM</div>
              </div>
              <div class="title-box" style="position: absolute; left: 100px">
                <div>数值展示最近一次测量数值</div>
                <div style="margin-top: 5px">
                  {{ hrv.createTime }}
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="8" style="margin-top: 40px">
            <div class="top-item">
              <div>HRV</div>
              <div class="yuan-box">
                <div>{{ hrv.value }}</div>
                <div>ms</div>
              </div>
              <div class="title-box" style="position: absolute; left: 100px">
                <div>数值展示最近一次测量数值</div>
                <div style="margin: 5px">
                  {{ hrv.createTime }}
                </div>
                <div>基准 : 20-60ms</div>
              </div>
            </div>
          </el-col>
          <el-col :span="8" style="margin-top: 40px">
            <div class="top-item">
              <div>疲劳度</div>
              <div
                class="chartsItem"
                ref="mycharts"
                id="popularSciencId3"
                style="width: 80%; height: 200px"
              ></div>
            </div>
          </el-col>
          <el-col :span="8" style="margin-top: 40px">
            <div class="top-item">
              <div>压力</div>
              <div
                class="chartsItem"
                ref="mycharts"
                id="popularSciencId4"
                style="width: 80%; height: 200px"
              ></div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>

<script>
import { personDetail, personHealth } from "@/api/system/smartWatch";
import useUserStore from "@/store/modules/user";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
import * as echarts from "echarts";
export default {
  name: "orgEquipmentCallRecord",
  data() {
    return {
      labelList: "",
      adminStatus: "",
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      callRecordList: [],
      activeName: "first",
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        keyWord: "",
        // orgId: getStorage("orgId"),
        params: { beginTime: undefined, endTime: undefined }, //{beginTime:发布开始时间，endTime：发布结束时间}
      },
      temperature: {},
      respiratoryRate: {},
      hrv: {},
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
      formVal: {},
    };
  },
  mounted() {
    this.formVal = JSON.parse(this.$route.query.detail);
    let arr = [
      {
        label: "账号",
        value: this.formVal.nickName,
      },
      {
        label: "姓名",
        value: this.formVal.userName,
      },
      {
        label: "生日",
        value: this.formVal.birthday,
      },
      {
        label: "民族",
        value: "",
      },
      {
        label: "所属组织",
        value: this.formVal.strName,
      },
      {
        label: "人员类别",
        value: this.formVal.visTypeName,
      },
      {
        label: "紧急联系人",
        value: this.formVal.contactPerson,
      },
      {
        label: "联系人电话",
        value: this.formVal.contactPhone,
      },
      {
        label: "体重",
        value: this.formVal.weight,
      },
      {
        label: "身高",
        value: this.formVal.height,
      },
      {
        label: "腰围",
        value: this.formVal.waistline,
      },
      {
        label: "血型",
        value: this.formVal.bloodType,
      },
    ];
    this.labelList = arr;
    this.adminStatus = computed(() => useUserStore().adminStatus).value;
    this.getList();
  },
  methods: {
    drawLine(data, xAxis) {
      let myChart = echarts.init(document.getElementById("popularSciencId"));
      // 直方图
      myChart.setOption(
        {
          tooltip: {
            // 触发类型，默认数据触发，可选为：'item' | 'axis'
            trigger: "axis",
          },
          grid: {
            bottom: "5%", // 距离底部的距离
            containLabel: true, // 包含坐标轴的标签
          },
          legend: {
            top: "10%",
          },

          xAxis: {
            type: "category",
            data: xAxis,

            axisLabel: {
              show: true, // 确保标签显示
            },
          },
          tooltip: {
            trigger: "item",
            formatter: "{c}" + "次/分钟",
          },
          yAxis: {
            axisLine: {
              show: true,
              lineStyle: {
                color: "#6E7079",
              },
            },

            // 设置最小整数尺寸，保证轴的标签始终为整数
            minInterval: 1,
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "#274463", // 网格线颜色
                type: "dashed", // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
              },
            },
          },
          series: [
            {
              data: data,
              type: "bar",
              barWidth: 15,
              itemStyle: {
                // 定义一个渐变色
                color: function (params) {
                  var colorList = [
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#23902E", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#3575C5", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#D48912", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    // ... 更多渐变色
                  ];
                  return colorList[params.dataIndex % colorList.length];
                },
              },
            },
          ],
        },
        true
      );
    },
    drawLine1(data, xAxis) {
      let myChart = echarts.init(document.getElementById("popularSciencId1"));
      // 直方图
      myChart.setOption(
        {
          tooltip: {
            // 触发类型，默认数据触发，可选为：'item' | 'axis'
            trigger: "axis",
          },
          grid: {
            bottom: "5%", // 距离底部的距离
            containLabel: true, // 包含坐标轴的标签
          },
          legend: {
            top: "10%",
          },

          xAxis: {
            type: "category",
            data: xAxis,

            axisLabel: {
              show: true, // 确保标签显示
            },
          },
          tooltip: {
            trigger: "item",
            formatter: "{c}" + "次/分钟",
          },
          yAxis: {
            axisLine: {
              show: true,
              lineStyle: {
                color: "#6E7079",
              },
            },

            // 设置最小整数尺寸，保证轴的标签始终为整数
            minInterval: 1,
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "#274463", // 网格线颜色
                type: "dashed", // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
              },
            },
          },
          series: [
            {
              data: data,
              type: "bar",
              barWidth: 15,
              itemStyle: {
                // 定义一个渐变色
                color: function (params) {
                  var colorList = [
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#23902E", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#3575C5", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#D48912", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    // ... 更多渐变色
                  ];
                  return colorList[params.dataIndex % colorList.length];
                },
              },
            },
          ],
        },
        true
      );
    },
    drawLine2(data1, data2, xAxis) {
      let myChart = echarts.init(document.getElementById("popularSciencId2"));
      // 直方图
      myChart.setOption(
        {
          tooltip: {
            // 触发类型，默认数据触发，可选为：'item' | 'axis'
            trigger: "axis",
          },
          grid: {
            bottom: "5%", // 距离底部的距离
            containLabel: true, // 包含坐标轴的标签
          },
          legend: {
            top: "10%",
          },

          xAxis: {
            type: "category",
            data: xAxis,

            axisLabel: {
              show: true, // 确保标签显示
            },
          },
          tooltip: {
            trigger: "item",
            // formatter: "{c}" + "次/分钟",
            formatter: function (params) {
              return params.name + "<br/>" + params.value + "/mmHg";
            },
          },
          yAxis: {
            axisLine: {
              show: true,
              lineStyle: {
                color: "#6E7079",
              },
            },

            // 设置最小整数尺寸，保证轴的标签始终为整数
            minInterval: 1,
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "#274463", // 网格线颜色
                type: "dashed", // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
              },
            },
          },
          series: [
            {
              data: data1,
              type: "bar",
              stack: "Total",
              barWidth: 15,
              itemStyle: {
                borderColor: "transparent",
                color: "transparent",
              },
              emphasis: {
                itemStyle: {
                  borderColor: "transparent",
                  color: "transparent",
                },
              },
            },
            {
              data: data2,
              type: "bar",
              stack: "Total",
              barWidth: 15,
              itemStyle: {
                // 定义一个渐变色
                color: function (params) {
                  var colorList = [
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#23902E", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#3575C5", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#D48912", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    // ... 更多渐变色
                  ];
                  return colorList[params.dataIndex % colorList.length];
                },
              },
            },
          ],
        },
        true
      );
    },
    drawLine3(data, xAxis) {
      let myChart = echarts.init(document.getElementById("popularSciencId3"));
      // 直方图
      myChart.setOption(
        {
          tooltip: {
            // 触发类型，默认数据触发，可选为：'item' | 'axis'
            trigger: "axis",
          },
          grid: {
            bottom: "5%", // 距离底部的距离
            containLabel: true, // 包含坐标轴的标签
          },
          legend: {
            top: "10%",
          },

          xAxis: {
            type: "category",
            data: xAxis,

            axisLabel: {
              show: true, // 确保标签显示
            },
          },
          tooltip: {
            trigger: "item",
            formatter: "{c}",
          },
          yAxis: {
            axisLine: {
              show: true,
              lineStyle: {
                color: "#6E7079",
              },
            },

            // 设置最小整数尺寸，保证轴的标签始终为整数
            minInterval: 1,
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "#274463", // 网格线颜色
                type: "dashed", // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
              },
            },
          },
          series: [
            {
              data: data,
              type: "bar",
              barWidth: 15,
              itemStyle: {
                // 定义一个渐变色
                color: function (params) {
                  var colorList = [
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#23902E", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#3575C5", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#D48912", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    // ... 更多渐变色
                  ];
                  return colorList[params.dataIndex % colorList.length];
                },
              },
            },
          ],
        },
        true
      );
    },
    drawLine4(data, xAxis) {
      let myChart = echarts.init(document.getElementById("popularSciencId4"));
      // 直方图
      myChart.setOption(
        {
          tooltip: {
            // 触发类型，默认数据触发，可选为：'item' | 'axis'
            trigger: "axis",
          },
          grid: {
            bottom: "5%", // 距离底部的距离
            containLabel: true, // 包含坐标轴的标签
          },
          legend: {
            top: "10%",
          },

          xAxis: {
            type: "category",
            data: xAxis,

            axisLabel: {
              show: true, // 确保标签显示
            },
          },
          tooltip: {
            trigger: "item",
            formatter: "{c}",
          },
          yAxis: {
            axisLine: {
              show: true,
              lineStyle: {
                color: "#6E7079",
              },
            },

            // 设置最小整数尺寸，保证轴的标签始终为整数
            minInterval: 1,
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "#274463", // 网格线颜色
                type: "dashed", // 线的类型，可以是 'solid', 'dashed', 或 'dotted'
              },
            },
          },
          series: [
            {
              data: data,
              type: "bar",
              barWidth: 15,
              itemStyle: {
                // 定义一个渐变色
                color: function (params) {
                  var colorList = [
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#23902E", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#3575C5", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                      {
                        offset: 0,
                        color: "#D48912", // 柱图顶部颜色
                      },
                      {
                        offset: 1,
                        color: "transparent", // 柱图底部颜色
                      },
                    ]),
                    // ... 更多渐变色
                  ];
                  return colorList[params.dataIndex % colorList.length];
                },
              },
            },
          ],
        },
        true
      );
    },
    getList() {
      let data = {
        id: JSON.parse(this.$route.query.detail).id,
      };
      personHealth(data).then((res) => {
        console.log(res, 147);
        let heartRate = res.data.heartRate;
        let xAxis = [];
        heartRate.forEach((item) => {
          xAxis.push(item.time.substring(0, 5));
        });
        this.drawLine(heartRate, xAxis);
        let bloodOxygen = res.data.bloodOxygen;
        let xAxis1 = [];
        let yAxis1 = [];
        bloodOxygen.forEach((item) => {
          xAxis1.push(item.time.substring(0, 5));
          item.value = parseInt(item.value);
          yAxis1.push(item.value);
        });
        this.drawLine1(yAxis1, xAxis1);
        let bloodPressure = res.data.bloodPressure;
        let xAxis2 = [];
        let yAxis2 = [];
        let yAxis3 = [];
        bloodPressure.forEach((item) => {
          xAxis2.push(item.time.substring(0, 5));
          item.value = item.value.split(",");
          yAxis2.push(item.value[0]);
          yAxis3.push(item.value[1]);
        });
        this.drawLine2(yAxis2, yAxis3, xAxis2);
        this.temperature = res.data.temperature;
        this.respiratoryRate = res.data.respiratoryRate;
        this.hrv = res.data.hrv;
        let fatigueValue = res.data.fatigueValue;
        let xAxis4 = [];
        let yAxis4 = [];
        fatigueValue.forEach((item) => {
          xAxis4.push(item.time.substring(0, 5));
          yAxis4.push(item.value);
        });
        this.drawLine3(yAxis4, xAxis4);
        let pressure = res.data.pressure;
        let xAxis5 = [];
        let yAxis5 = [];
        pressure.forEach((item) => {
          xAxis5.push(item.time.substring(0, 5));
          yAxis5.push(item.value);
        });
        this.drawLine4(yAxis5, xAxis5);
      });
    },

    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = {
        keyWord: "",
        params: { beginTime: undefined, endTime: undefined },
      };
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
      this.getList();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      //   this.ids = selection.map((item) => item.id);
      //   this.single = selection.length !== 1;
      //   this.multiple = !selection.length;
    },
  },
};
</script>
<style scoped>
.app-container {
  padding: 0;
}
.top-box {
  min-height: 200px;
  /* padding: 40px; */
}
.top-item {
  background: linear-gradient(to bottom, #e3f0ff, #fdfeff);
  border: 1px solid #3794fe;
  border-radius: 10px;
  min-height: 280px;
  position: relative;
  padding: 20px;
}
.yuan-box {
  width: 120px;
  height: 120px;
  text-align: center;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  color: #494b4d;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
.title-box {
  position: absolute;
  top: 15px;
  left: 80px;
  color: #48494b;
  font-size: 12px;
}
.text {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.date-box {
  position: absolute;
  top: 10px;
  right: 10px;
}
</style>
