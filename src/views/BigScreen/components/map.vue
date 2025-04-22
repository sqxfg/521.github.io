<template>

    <div  class="mapWrapper"  element-loading-text="Loading..." v-loading='loading'    >


    <div style="height: 10px;" >
    <img    @click.stop.capture="goBacks" :src="goback" alt=""  class="image">

  </div>
  <div   style="height: 100%; width: 100%;"  @wheel="handleWheel"   class="draggable-container"   @mousedown.capture="startDrag"
    @mousemove.capture="doDrag"
    @mouseup.capture="endDrag"  :style="{ transform: `scale(${scale})` }">
    <div  
   
    :style="{ top: dragTop + 'px', left: dragLeft + 'px' }"
    class="draggable-item"
      ref="mapChartRef" style="height: 100%; width: 100%;"></div>

  </div>


  <transition name="fade">

<div  class="imageTs" v-if="tsShow">
<div class="title">提示</div>
<div>{{ data.tooltips }}</div>
</div>
</transition>

  </div>
</template>
  
  <script setup>
import axios from "axios";
import { ref, onMounted } from "vue";
import * as echarts from "echarts";

import {selectLargeScreenMapList } from '@/api/dataAnalysis'
const loading=ref(true)

const mapChartRef = ref();
const initChinaMap = ref();
const initAdCode = ref(100000); // 默认中国地图的编码
const currentMapName = ref("china"); // 默认地图的名称
const mapList = ref([]); // 当前展示的省市区所有数据
const historyInfo = ref([]); // 记录历史点击的省市区，用于返回查询
import china from "./china.json";
const goback = new URL("@/assets/bigScreen/goback.png", import.meta.url).href;
const screenPop = new URL("@/assets/bigScreen/screenPop.png", import.meta.url).href;
const bgimage = new URL("@/assets/bigScreen/mapImage.png", import.meta.url).href;
import icon from '@/assets/bigScreen/mapIcon.png';

  const scale = ref(1);

  const dataList= []
const props=defineProps({
  subordinateLimitation:{
    type: String,
      default: null,
  }
})  

const dragTop = ref(5);
const dragLeft = ref(0);
const dragging = ref(false);
const setDragg = ref(1)
const startX = ref(0);
const startY = ref(0);
 const tsShow=ref(false)
const zoom=ref(1.2)
const data=reactive({
tooltips:'当前暂无返回层级',
  province:0,
  city:0,
  screenList:[],
  xFlist:[],
})



const setMapList=(mapDw)=>{
  loading.value=true
  if(mapDw){
    initAdCode.value=mapDw.adcode
    if(initAdCode.value=='100000')
    currentMapName.value=initAdCode.value=='100000'?'china':mapDw.name?mapDw.name:data.screenList.filter(item=>item.code== initAdCode.value)[0].name
  getMapData(initAdCode.value)
  }else{
  selectLargeScreenMapList().then(res=>{
    data.screenList=res.data
      if(res.data){
if(res.data.length=='1'){   //只有一个省有数据 用省的code
  initAdCode.value=res.data[0].code
  currentMapName.value=res.data[0].name
  if(res.data[0].juniorList.length=='1'){  //只有一个市有数据 用市的code
    initAdCode.value=res.data[0].juniorList[0].code
    currentMapName.value=res.data[0].juniorList[0].name
  }else{
    initAdCode.value=res.data[0].code
    currentMapName.value=res.data[0].name
  }
}else{   //不只一个省有数据 用国的code
  initAdCode.value='100000'
  currentMapName.value='china'
}
getMapData(initAdCode.value)
}
})
}
}


// 获取地图数据
const getMapData = async (code) => {
  mapList.value = [];
      let mapLists = {};
      dataList.length = 0
  if(code=='100000'){
    mapLists =china;
  }else{
    const data = await axios
    .get(
      `https://geo.datav.aliyun.com/areas_v2/bound/geojson?code=${code}_full`
    )
    .then((res) => {
      mapLists = res.data;




    })
    .catch((err) => {
      console.log(err)
    });
  }



          // 获取当前选中的省市区的所有名称和编码
          mapLists.features.forEach((item) => {
        if (currentMapName.value=='china') {
          dataList.push({
            code: item.properties.adcode,
          name: item.properties.name,
          value: item.properties.centroid? [item.properties.centroid[0],item.properties.centroid[1]-1] :item.properties.center
        })
        }else{ 
          dataList.push({
            code: item.properties.adcode,
          name: item.properties.name,
          value: item.properties.centroid? [item.properties.centroid[0],item.properties.centroid[1]] :item.properties.center
        })
        }
        mapList.value.push(item.properties);
      });
      // renderChart(currentMapName.value, mapLists);
      integrationData(dataList,mapLists)
};
const   integrationData=(dataList,mapLists)=>{
if(initAdCode.value=='100000'){

  data.xFlist = data.screenList.map(itemA => {
  const itemB = dataList.find(item => item.code == itemA.code);
  return { ...itemA, ...itemB };

});
renderChart(currentMapName.value,mapLists)
}else{
  let everyXflist=[]
const foundRegionDeep = findRegionRecursively(data.screenList,initAdCode.value)
if(foundRegionDeep){
let cityList=['北京市','上海市','天津市','重庆市','香港','澳门']
if (cityList.includes(foundRegionDeep.name)) {
  foundRegionDeep.juniorList[0].juniorList.forEach(el => {
  everyXflist.push(dataList.find(obj => obj.code ==el.code)) 
  console.log(everyXflist)
});
}else{
  foundRegionDeep.juniorList.forEach(el => {
    everyXflist.push(dataList.find(obj => obj.code ==el.code)) 
    console.log(foundRegionDeep,dataList)
  });
}

data.xFlist = everyXflist.map(itemA => {

  const itemB = foundRegionDeep.juniorList.find(item => item.code == itemA.code);
let cityList=['北京市','上海市','天津市','重庆市','香港','澳门']
let  zdyJuniorList=foundRegionDeep.juniorList
if (cityList.includes(foundRegionDeep.name)) {
  zdyJuniorList=foundRegionDeep.juniorList[0].juniorList
}else{
 
}
zdyJuniorList.forEach(el => {
    everyXflist.push(dataList.find(obj => obj.code ==el.code)) 
    console.log(foundRegionDeep,dataList)
  });
data.xFlist = everyXflist.map(itemA => {

  const itemB = zdyJuniorList.find(item => item.code == itemA.code);
  console.log(itemB)

  return { ...itemA, ...itemB };
});
renderChart(currentMapName.value,mapLists)
}else{
  data.tooltips='当前区域暂无数据',
  tsShow.value=true
    setTimeout(() => {
      tsShow.value=false
      loading.value=false
    }, 2000);
  }
}
}





// 渲染地图
const renderChart = (mapName, mapData,state) => {
  if(currentMapName.value=='西藏'){
        zoom.value=1.0
      }else{
        zoom.value=1.2
      }
  // 获取地图 JSON 数据
  // 注册: registerMap('地图名称', 地图数据）, 地图名称须和option里面的map一致
  echarts.registerMap(mapName, mapData);
  // let  mapJson = echarts.getOption().series[0].map;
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
        if (params.data&&params.data.peopleNum) {
          if(props.subordinateLimitation=='0'){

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
margin-bottom: 5px;'>${params.data.name}</div>
    <div  style='  font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 18px;
color: #A9B7CF;'>附属单位: <span style="color:#E69A03">${params.data.orgNum}</span>  个</div>
    <div  style='  font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 18px;
color: #A9B7CF;'>人员总数：<span style="color:#E69A03">${params.data.peopleNum}</span> 人</div>
</div>
      `;
      return html;
          }else{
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
margin-bottom: 5px;'>${params.data.name}</div>
   
    <div  style='  font-family: Alibaba PuHuiTi 2.0;
font-weight: normal;
font-size: 18px;
color: #A9B7CF;'>人员总数：<span style="color:#E69A03">${params.data.peopleNum}</span> 人</div>
</div>
      `;
      return html;
          }
        } else {
        }
      },
    },
    geo: [
      {
        aspectScale: 0.85,
        zoom: zoom.value,
        top: "10%",
        left: "center",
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
}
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
        zoom: zoom.value,
        top: "9%",
        left: "center",
        roam: false,

        throttle: 0,
        animationDurationUpdate: 0,
        label: {
show: false,
        },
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
        progressiveRendering: true,
        type: "map",
        map: mapName, // 地图名称
        aspectScale: 0.85,
        silent: false, // 设置为 false 让地图在初始化时就可以被渲染
        zoom: zoom.value,
        top: "9%",
        left: "center",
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
  ],  global: true, // 缺省为 false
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
        zlevel:2,
        data: data.xFlist,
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
                        zlevel:1 ,
                        data: data.xFlist,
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
    const hasQy = data.xFlist.find((item) => item.name == params.name); 
    const activeItem = mapList.value.find((item) => item.name == params.name); 
    if(hasQy&&activeItem && activeItem.adcode && activeItem.childrenNum){






    

  if(setDragg.value=='1'){

    historyInfo.value.push(activeItem)

      currentMapName.value = params.name;
      setMapList(activeItem);
        }else{
          setTimeout(() => {
            setDragg.value='1'
          }, 100);
        }

            
    
  }else{
    data.tooltips='当前区域暂无数据',
    tsShow.value=true
    loading.value=true
    setTimeout(() => {
      tsShow.value=false
      loading.value=false
    }, 2000);
  }
  });
  if(state=='-1'){
    return
  }else{
    loading.value=false
  }

};
const findRegionRecursively=(regions, targetCode)=>{
  for (const region of regions) {
  
    if (region.code == targetCode) {
      return region; // 找到匹配的区域
    }
    if (region.juniorList) {
      const found = findRegionRecursively(region.juniorList, targetCode);
      if (found) {
        return found; // 在子区域中找到匹配的区域
      }
    }
  }
  return null; // 没有找到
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
 

const startDrag=(event)=>{
  dragging.value = true;

  startX.value = event.clientX;
  startY.value = event.clientY;
}
 
function endDrag() {

    if(setDragg.value=='3'){
      setDragg.value='4'
    }else{
      setDragg.value='1'
    }
    dragging.value=false
}
onMounted(() => {
  initChinaMap.value = echarts.init(mapChartRef.value);

  const container = document.querySelector('.draggable-item');
  dragTop.value = container.offsetTop;
  dragLeft.value = container.offsetLeft;
  renderChart(currentMapName.value,china,'-1')
 
});
watch(()=>props.subordinateLimitation,(newValue,oldValue)=>{
  setMapList()
},{deep:true})


// 返回上一级
const goBacks = () => {
  loading.value=true
  let  lastItem = historyInfo.value.pop();
  if (lastItem && lastItem.parent && lastItem.parent.adcode) {
    if (lastItem.parent.adcode == "100000") {
      currentMapName.value = "china";
    }
    setMapList(lastItem.parent);
  }else{
    data.tooltips='当前暂无返回层级',
    tsShow.value=true
    setTimeout(() => {
      tsShow.value=false
      loading.value=false
    }, 2000);
  }

};
function handleWheel(event) {
    // 判断滚轮方向
    const delta = event.wheelDelta ? event.wheelDelta : -event.deltaY;
    if (delta < 0) {
      // 向上滚动（向着放大）
      scale.value *= 1.05; // 增加5%
    } else {
      // 向下滚动（向着缩小）
      scale.value /= 1.05; // 减少5%
    }
  }

</script>
  
  <style lang="scss" scoped>
.mapWrapper {
  width: 100%;
  height: 50vh;
  min-height: 476px;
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
width: 80px;
position: absolute;
z-index: 99;
 right: 3%;
 top: 5%;
}
.el-loading-mask{
  z-index: 999;
}
:deep(.el-loading-mask){
  background-color: RGBA(3, 16,34,0.4) !important;
}
:deep(.el-loading-spinner) .el-loading-text{
  color:#fff
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.9s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.imageTs{

  width: 250px;
    height: 111px;
  background: url('@/assets/bigScreen/screenPop.png') no-repeat 100% 100%;
    position: absolute;
    z-index: 9999;
    top: 45%;
    left:40%;
    font-size: 20px;
    padding-left: 4%;
    line-height: 2;
    color: #A9B7CF;
    font-family: Alibaba PuHuiTi 2.0;
    .title{
      font-size: 26px;
      color: #fff;
      line-height: 1;
      margin-bottom: 8%;
    }
}
</style>
  