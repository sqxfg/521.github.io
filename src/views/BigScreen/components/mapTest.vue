<template>
  <div class="mapWrapper">
    <div style="height: 10px;" >
    <img    @click="goBack" :src="goback" alt=""  class="image">
  </div>
  <div  style="height: 100%; width: 100%;"  @wheel="handleWheel"   class="draggable-container"   @mousedown.capture="startDrag"
    @mousemove.capture="doDrag"
    @mouseup.capture="endDrag"  :style="{ transform: `scale(${scale})` }">
    <div  
    :style="{ top: dragTop + 'px', left: dragLeft + 'px' }"
    class="draggable-item"
      ref="mapChartRef" style="height: 100%; width: 100%;"></div>

  </div>






  </div>
</template>
  
  <script setup>
import axios from "axios";
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
const mapChartRef = ref();
const initChinaMap = ref();
const initAdCode = ref(100000); // 默认中国地图的编码
const currentMapName = ref("china"); // 默认地图的名称
const mapList = ref([]); // 当前展示的省市区所有数据
const historyInfo = ref([]); // 记录历史点击的省市区，用于返回查询
import china from "./china.json";
const goback = new URL("@/assets/bigScreen/goback.png", import.meta.url).href;
const screenPop = new URL("@/assets/bigScreen/screenPop.png", import.meta.url).href;
const bgimage = new URL("@/assets/bigScreen/mapImage.jpg", import.meta.url)
  .href;
  import icon from '@/assets/bigScreen/mapIcon.png';
  const scale = ref(1);

  const dataList= []


const dragTop = ref(5);
const dragLeft = ref(0);
const dragging = ref(false);
const setDragg = ref(1)
const startX = ref(0);
const startY = ref(0);
 









// 获取地图数据
const getMapData = async (code) => {
  const data = await axios
    .get(
      `https://geo.datav.aliyun.com/areas_v2/bound/geojson?code=${code}_full`
    )
    .then((res) => {
      mapList.value = [];
      let mapLists = {};
      if (res.status === 200 && currentMapName.value == "china") {
        mapLists = china;
      } else {
        mapLists = res.data;
      }
      dataList.splice(0, dataList.length)

      // 获取当前选中的省市区的所有名称和编码
      mapLists.features.forEach((item) => {
        // console.log(item.properties.centroid)
        if (currentMapName.value==china) {
          dataList.push({
          name: item.properties.name,
          value: item.properties.centroid? [item.properties.centroid[0],item.properties.centroid[1]-1] :item.properties.center
        })
        }else{ 
          dataList.push({
          name: item.properties.name,
          value: item.properties.centroid? [item.properties.centroid[0],item.properties.centroid[1]] :item.properties.center
        })
        }
        mapList.value.push(item.properties);
      });



      // console.log(dataList,currentMapName.value, mapLists);
      renderChart(currentMapName.value, mapLists);
    })
    .catch(() => {});
  return data;
};

// 渲染地图
const renderChart = (mapName, mapData) => {
  console.log(mapData,'mapdata')
  // 获取地图 JSON 数据
  // 注册: registerMap('地图名称', 地图数据）, 地图名称须和option里面的map一致
  echarts.registerMap(mapName, mapData, {
    南沙群岛: {
      // 设置南沙群岛的缩略样式
      symbol: "rect", // 缩略形状
      symbolSize: [8, 8], // 缩略大小
      color: "rgba(0,0,0,0)", // 缩略颜色（透明）
    },
  });
  // let  mapJson = echarts.getOption().series[0].map;
  // console.log(echarts.getOption(),'mapJson')
  // 地图配置项
  const option = {
    dragZoom: true,
    // 提示浮窗样式
    tooltip: {
      show: true,
      trigger: "item",
      alwaysShowContent: false,
      borderWidth: 0,
      extraCssText: 'box-shadow: 0 0 3px rgba(0, 0, 0, 0);',
      backgroundColor: "rgba(4,24,51,0)",
        borderColor: 'rgba(99, 173, 222,0)',
      hideDelay: 100,
      triggerOn: "mousemove",
      enterable: true,
      textStyle: {
        color: "transparent",
      },
      symbol: 'image://'+ icon,
      showDelay: 100,
      formatter: (params) => {
        console.log(params)
        if (11) {
let html = `

<div class="scale"  style='  width: 250px;
  height: 110px;
background: url(${screenPop}) no-repeat 100%  100%;
line-height: 2;
padding-left: 1vw;'>
    <div style='  font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 26px;
color: #FEFEFF;
line-height: 22px;
text-shadow: 1px 2px 2px rgba(108,75,11,0.59);
font-style: italic;
margin-bottom: 5px;'>${params.name}</div>
    <div style='  font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 18px;
color: #A9B7CF;'>附属单位: <span style="color:#E69A03">121</span>  个</div>
    <div  style='  font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 18px;
color: #A9B7CF;'>人员总数： <span style="color:#E69A03">551441</span> 人</div>
</div>
      `;
return html;
        } else {
        }
      },
    },
    geo: [
      {
        aspectScale: 0.85,
        zoom: 1.2,
        top: "10%",
        left: "18%",
        roam: false,

        throttle: 0,
        animationDurationUpdate: 0,
        silent: true, // 设置为true不渲染小岛
        z: 4, //变小，也就是被压在下面

        map: mapName,
        regions: [
{
  name: "海南省",
  value: 0,
  itemStyle: {
    normal: {
      opacity: 0,
      label: {
        show: false,
      },
    },
  },
},
{
  name: "台湾省",
  value: 0,
  itemStyle: {
    normal: {
      opacity: 0,
      label: {
        show: false,
      },
    },
  },
},
{
  name: "江西省", // 特定区域的名称
  itemStyle: {
    normal: {
      areaColor: "rgba(234,135,12,0.1)", // 自定义北京市的背景色
    },
  },
},
        ],

        itemStyle: {
areaColor: {
  image: bgimage,
},
borderWidth: 3,
borderColor: "#8ddffc",
shadowBlur: 5,
shadowColor: "#8ddffc",

shadowOffsetX: 3,
shadowOffsetY: 3,
        },

        tooltip: {
show: false,
        },
        z: 5,
      },

      {
        map: mapName,
        layoutCenter: ["55%", "51%"], //地图位置
        silent: true, // 设置为true不渲染小岛
        aspectScale: 0.85,
        zoom: 1.2,
        top: "9%",
        left: "18%",
        roam: false,

        throttle: 0,
        animationDurationUpdate: 0,
        label: {
show: false,
        },
        regions: [
{
  name: "新疆维吾尔自治区", // 特定区域的名称
  itemStyle: {
    normal: {
      areaColor: "rgba(234,135,12,0.5)", // 自定义北京市的背景色
    },
  },
}, // ... 其他区域配置
        ],
        itemStyle: {
areaColor: {
  image: bgimage,
},
borderWidth: 1,
borderColor: "#8ddffc",
shadowBlur: 3,
shadowColor: "#0fb9ee",
shadowOffsetX: 2,
shadowOffsetY: 3,
        },
        tooltip: {
show: false,
        },
        z: 5,
      },

   
                          
    ],

    series: [
      //原本的图层
      {
        type: "map",
        map: mapName, // 地图名称
        aspectScale: 0.85,
        zoom: 1.2,
        top: "9%",
        left: "18%",
        roam: false,
        selectedMode: 'none', // 选择高亮显示
        itemStyle: {
borderColor: "#fff",
borderWidth: 1,
areaColor: {
  type: "linear",
  x: 0,
  y: 2500,
  x2: 2500,
  y2: 5,
  colorStops: [
    {
      offset: 0,
      color: "transparent", // 0% 处的颜色
      // color: '#fff' // 0% 处的颜色
    },
    {
      offset: 1,
      color: "transparent", // 100% 处的颜色
      // color: '#fff' // 100% 处的颜色
    },
  ],
  global: true, // 缺省为 false
},
        },
        emphasis: {
          itemStyle: {
                    areaColor: 'rgba(0, 0, 0, 0)' // 设置高亮时的区域颜色为透明
                },
                label: {
                    show: false // 可选，设置鼠标移入时不显示标签
                }
        },
        select: {},
        zlevel: 2,
        data: [],
      },{ //标记点图片
                        type: 'scatter',
                        coordinateSystem: "geo",
                        itemStyle: {
                            color: '#f00',
                            opacity: 1
                        },
                        label: {
                            show: true,
                            color: '#FFFFFF',
                            offset: [0, -16],
                            formatter: function (params) {
                                return params.data.name;
                            },
                            fontSize: 12
                        },
                        
                        symbol: 'image://'+ icon,
                        symbolSize: [50, 50],
                        symbolOffset: [0, -20],
                        zlevel: 1,
                        data: dataList,
                        animationDurationUpdate: 0, //数据更新动画的时长。
                    },
    ],
  };



  // 渲染
  initChinaMap.value.setOption(option);

  // 防止多次触发click事件，重要！！！
  initChinaMap.value.off("click");

  // 下钻
  initChinaMap.value.on("click", (params) => {
    const activeItem = mapList.value.find((item) => item.name == params.name);
    // 判断有子级的时候才可以下钻
    if (activeItem && activeItem.adcode && activeItem.childrenNum) {
      console.log(setDragg.value,'click')
  if(setDragg.value=='1'){

          historyInfo.value.push(activeItem);
      currentMapName.value = params.name;
      getMapData(activeItem.adcode);
        }else{
          setTimeout(() => {
            setDragg.value='1'
          }, 100);
        }

            
    }
  });
};
 
function startDrag(event) {
  dragging.value = true;

  startX.value = event.clientX;
  startY.value = event.clientY;
}
 
function doDrag(event) {

  if (dragging.value) {

    const deltaX = event.clientX - startX.value;
    const deltaY = event.clientY - startY.value;
    dragTop.value += deltaY / scale.value;
    dragLeft.value += deltaX / scale.value;
    startX.value = event.clientX;
    startY.value = event.clientY;
    if(dragTop.value!==0){
      setDragg.value='3'
    }

  }
}
 
function endDrag() {

    if(setDragg.value=='3'){
      setDragg.value='4'
    }else{
      setDragg.value='1'
    }
    console.log(setDragg.value,'endDrag')
    dragging.value=false
}
onMounted(() => {
  initChinaMap.value = echarts.init(mapChartRef.value);
  getMapData(initAdCode.value);
  const container = document.querySelector('.draggable-item');
  dragTop.value = container.offsetTop;
  dragLeft.value = container.offsetLeft;
 
});


 
// 返回上一级
const goBack = () => {
  const lastItem = historyInfo.value.pop();
  if (lastItem && lastItem.parent && lastItem.parent.adcode) {
    // console.log(lastItem.parent.adcode);
    if (lastItem.parent.adcode == "100000") {
      currentMapName.value = "china";
    }

    getMapData(lastItem.parent.adcode);
  }
};
function handleWheel(event) {
    // 判断滚轮方向
    const delta = event.wheelDelta ? event.wheelDelta : -event.deltaY;
    console.log(delta)
    if (delta < 0) {
      // 向上滚动（向着放大）
      scale.value *= 1.1; // 增加10%
    } else {
      // 向下滚动（向着缩小）
      scale.value /= 1.1; // 减少10%
    }
  }

</script>
  
  <style lang="scss" scoped>
.mapWrapper {
  width: 100%;
  height: 50vh;
  padding: 0 10px;
position: relative;
  cursor: pointer;
  margin-top: -3vh;
  overflow: hidden
}
.scale{

.tit{
  font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 26px;
color: #FEFEFF;
line-height: 22px;
text-shadow: 1px 2px 2px rgba(108,75,11,0.59);
font-style: italic;
margin-bottom: 5px;
}
.cont{
  font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 18px;
color: #A9B7CF;
}
}
.image{
width: 100px;
position: absolute;
z-index: 9999;
 right: 0;
 top: 5%;
}
</style>
  