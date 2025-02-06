<template>
  <div class="app-container">
    <div class="top-box">
      <div class="top-box-left">
        <div id="container" style="width: 100%; height: 100%"></div>
      </div>
      <div class="top-box-right">
        <el-input
          v-model="queryParams.keyWord"
          placeholder="请输入设备IMEI或者用户"
          class="filter-item"
          @keyup.enter.native="handleQuery"
        />
        <div class="main-box">
          <div style="margin-bottom: 10px">定位设备数：</div>
          <div>
            <span>在线设备：</span>
            <span>离线设备：</span>
          </div>
        </div>
        <div class="mel-box"></div>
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
      valtype: "",
      adminStatus: "",
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        keyWord: "",
        // orgId: getStorage("orgId"),
        params: { beginTime: undefined, endTime: undefined }, //{beginTime:发布开始时间，endTime：发布结束时间}
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  mounted() {
    this.initMap();
    if (useUserStore().userDetail.userType == "00") {
      this.valtype = "3";
    } else if (useUserStore().userDetail.userType == "02") {
      this.valtype = "2";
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
            zooms: [4, 18], //初始化地图级别范围
            zoom: 16,
            center: [117.136335, 36.675855], //初始化地图中心点位置
          });
          //创建一个 Marker 实例：
          var marker = new AMap.Marker({
            position: [117.136335, 36.675855], //设置标记点位置
            title: "marker",
            offset: new AMap.Pixel(-13, -30),
            draggable: true,
            cursor: "move",
            content: "<div class='marker-content' style='color:red;'>❤</div> ", //定位图标
          });
          this.map.add(marker);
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
      let data = {
        type: this.valtype,
      };
      deviceDistribution(data).then((res) => {
        console.log(res);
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
      this.pickerVal = "";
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
.top-box {
  height: 700px;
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
      width: 100%;
      border: 1px solid #dde0e7;
      background-color: #f5f7fa;
      padding: 20px;
    }
  }
}
</style>
