<template>
  <div class="app-container">
    <backTop backTitle="查看"></backTop>
    <div style="padding: 15px">
      <div class="top">
        <UniversalTitle :Title="'设备信息'"></UniversalTitle>
      </div>
      <el-descriptions class="el-descriptions-style" border column="2">
        <div v-for="item of labelList">
          <el-descriptions-item :label="item.label + '：'" v-if="item.value">
            {{ item.value }}
          </el-descriptions-item>
        </div>
      </el-descriptions>
      <div>
        <el-button type="primary" @click="lookup">查找设备</el-button>
      </div>
      <el-dialog title="设备位置" v-model="showMap" width="80%" center>
        <div id="container" style="width: 100%; height: 700px"></div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { deviceDetail } from "@/api/system/smartWatch";
import { getData } from "@/api/dictionaryTable";
import AMapLoader from "@amap/amap-jsapi-loader"; //引入
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "equipmentDetail",
  data() {
    return {
      map: null, //初始化 map 对象
      labelList: [],
      formVal: {},
      showMap: false,
      marker: null, // 标记实例
      position: "",
    };
  },
  mounted() {
    this.formVal = JSON.parse(this.$route.query.detail);

    this.position =
      this.formVal.position.split(",")[0] +
      "," +
      this.formVal.position.split(",")[1];
    console.log(this.position, "equipmentDetail");
    this.getList();

    let arr = [
      {
        label: "设备昵称",
        value: this.formVal.name,
      },
      {
        label: "ICCID",
        value: this.formVal.iccid,
      },
      {
        label: "MAC",
        value: this.formVal.mac,
      },
      {
        label: "更新时间",
        value: this.formVal.updateTime,
      },
      {
        label: "设备状态",
        value:
          this.formVal.onOff == 1
            ? "在线"
            : this.formVal.onOff == 2
            ? "离线"
            : this.formVal.onOff == -1
            ? "无意义"
            : "",
      },
      {
        label: "设备电量",
        value: this.formVal.battery,
      },
      {
        label: "设备位置",
        value: this.formVal.position,
      },
      {
        label: "所属组织",
        value: this.formVal.strName,
      },
      {
        label: "单位性质",
        value: this.formVal.orgNature,
      },
      {
        label: "绑定人员",
        value: this.formVal.orgNature,
      },
      {
        label: "绑定账号",
        value: this.formVal.nickName,
      },
      {
        label: "激活状态",
        value: this.formVal.activationStatus == 0 ? "未激活" : "已激活",
      },
      {
        label: "激活时间",
        value: this.formVal.activationTime,
      },
    ];
    this.labelList = arr;
  },
  methods: {
    lookup() {
      this.showMap = true;
      this.initMap();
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
      const [lng, lat] = this.position.split(",");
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
    getList() {},
  },
};
</script>
<style scoped>
.app-container {
  padding: 0;
}
.top {
  display: flex;
  align-items: center;
  padding: 20px;
  padding-bottom: 0px;
  .span {
    width: 10px;
    height: 24px;
    background-color: #00bfbf;
  }
  .title {
    width: 280px;
    margin-left: 10px;
    font-size: 20px;
  }
}
.flex-box {
  display: flex;
  flex-direction: row;
  width: 100%;
  flex-wrap: wrap;
  .flex-item {
    width: 20%;
    padding: 20px;
    margin-bottom: 20px;
  }
}
</style>
