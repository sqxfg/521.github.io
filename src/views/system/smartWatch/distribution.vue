<template>
  <div class="app-container">
    <div class="top-box">
      <div class="top-box-left">
        <div id="container" style="width: 100%; height: 100%"></div>
      </div>
      <div class="top-box-right">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入设备IMEI或者用户"
          class="filter-item"
          @keyup.enter.native="handleQuery"
        />
        <div class="main-box">
          <div style="margin-bottom: 10px">定位设备数：{{ positionNum }}</div>
          <div>
            <span>在线设备：{{ inlineNum }}</span>
            <span>离线设备：{{ offlineNum }}</span>
          </div>
        </div>
        <div class="mel-box" v-if="searchData.imei">
          <div class="mel-item" style="color: #75b8fe">
            IMEI：{{ searchData.imei }}
          </div>
          <div class="mel-item">设备名称：{{ searchData.name }}</div>
          <div class="mel-item">定位地址：{{ searchData.address }}</div>
          <div class="mel-item">更新时间：{{ searchData.updateTime }}</div>
          <div class="mel-item">所属企业：{{ searchData.orgName }}</div>
          <div class="mel-item">佩戴用户：{{ searchData.userName }}</div>
          <div class="mel-items">{{ searchData.onOff }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import useUserStore from "@/store/modules/user";
import AMapLoader from "@amap/amap-jsapi-loader"; //引入
import { deviceDistribution } from "@/api/system/smartWatch";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "smartWatchDistribution",
  data() {
    return {
      map: null, //初始化 map 对象
      adminStatus: "",
      // 查询参数
      queryParams: {
        name: "",
        type: "",
        orgId: getStorage("orgId"),
      },
      marker: null, // 标记实例
      searchData: {},
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
      inlineNum: 0,
      offlineNum: 0,
      positionNum: 0,
    };
  },
  mounted() {
    this.initMap();
    if (useUserStore().userDetail.userType == "00") {
      this.queryParams.type = "3";
    } else if (useUserStore().userDetail.userType == "02") {
      this.queryParams.type = "2";
    }
    this.adminStatus = computed(() => useUserStore().adminStatus).value;

    this.getList();
  },
  methods: {
    initMap() {
      AMapLoader.load({
        key: "99583240a0c45d8973259f0044496bad", //此处填入我们注册账号后获取的Key
        version: "2.0", //指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
        plugins: [""], //需要使用的的插件列表，如比例尺'AMap.Scale'等
      })
        .then((AMap) => {
          this.map = new AMap.Map("container", {
            //设置地图容器id
            viewMode: "2D", //是否为3D地图模式
            // zooms: [4, 18], //初始化地图级别范围
            zoom: 5,
            // center: [117.136335, 36.675855], //初始化地图中心点位置
            center: [104.065735, 35.000074], //初始化地图中心点位置
          });
          // 加载各省份边界
          this.loadProvinceBoundaries();
          //创建一个 Marker 实例：
          //   var marker = new AMap.Marker({
          //     position: [117.136335, 36.675855], //设置标记点位置
          //     title: "marker",
          //     offset: new AMap.Pixel(-13, -30),
          //     draggable: true,
          //     cursor: "move",
          //     content:
          //       "<div class='marker-content' style='color:red;'>❤❤❤❤❤</div> ", //定位图标
          //   });
          //   this.map.add(marker);
          //   var weixing = new AMap.TileLayer.Satellite({
          //     //定位卫星图层
          //     zIndex: 10,
          //   });
          this.map.add(weixing);
        })
        .catch((e) => {
          console.log(e);
        });
    },
    getList() {
      deviceDistribution(this.queryParams).then((res) => {
        this.inlineNum = res.data.inlineNum;
        this.offlineNum = res.data.offlineNum;
        this.positionNum = res.data.positionNum;
      });
    },
    /** 搜索按钮操作 */
    handleQuery() {
      deviceDistribution(this.queryParams).then((res) => {
        this.inlineNum = res.data.inlineNum;
        this.offlineNum = res.data.offlineNum;
        this.positionNum = res.data.positionNum;
        this.searchData = res.data.hardwareSmartWatchVoList[0];
        this.searchData.latitude =
          this.searchData.position.split(",")[0] +
          "," +
          this.searchData.position.split(",")[1];
        this.searchData.address = this.searchData.position.split(",")[2];
        this.searchData.onOff =
          this.searchData.onOff == 1
            ? "在线"
            : this.searchData.onOff == 0
            ? "离线"
            : "无状态";
      });
      setTimeout(() => {
        this.handleSearch();
      }, 500);
    },
    handleSearch() {
      // 清除旧标记
      if (this.marker) {
        this.marker.setMap(null);
      }
      // 解析坐标
      const [lng, lat] = this.searchData.latitude.split(",");
      // 创建新标记
      this.marker = new AMap.Marker({
        position: new AMap.LngLat(lng, lat),
        icon: "https://webapi.amap.com/theme/v1.3/markers/n/mark_b.png",
      });
      // 添加标记并定位
      this.map.add(this.marker);
      this.map.setCenter([lng, lat]);
      this.map.setZoom(15);
    },
  },
};
</script>
<style scoped>
.top-box {
  height: 835px;
  padding: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .top-box-left {
    width: 75%;
    height: 100%;
  }
  .top-box-right {
    width: 25%;
    height: 100%;
    padding: 10px 20px;
    .main-box {
      margin-top: 20px;
      width: 100%;
      border: 1px solid #dde0e7;
      background-color: #f5f7fa;
      padding: 20px;
    }
    .mel-box {
      position: relative;
      width: 100%;
      border: 1px solid #dde0e7;
      background-color: #f5f7fa;
      padding: 20px;
      line-height: 30px;
      .mel-items {
        position: absolute;
        top: 20px;
        right: 30px;
        color: red;
      }
    }
  }
}
</style>
