<script setup>
import {ref, onMounted, computed} from 'vue'
import draggable from 'vuedraggable';
import useAppStore from "@/store/modules/app";
import {getMenuRoute, getStorage, setMenuRoute, setMenuStatus, setStorage} from "@/utils/auth";
import {
  editMenu,
  getMenu, getWarningList, getAIWarningList
} from "@/api/system/home";
import {
  getAppointmentRecordList,
} from "@/api/reservation/counselor.js";
import {
  getConsultingRoomList,
} from "@/api/reservation/roomManage.js";
import {
  getRouters,
  getRoutersParam
} from '@/api/menu'
const appStore = useAppStore();
const {
  proxy
} = getCurrentInstance();
import icon1 from "@/assets/indexImg/1.png"
import icon2 from "@/assets/indexImg/2.png"
import icon3 from "@/assets/indexImg/3.png"
import icon4 from "@/assets/indexImg/4.png"
import icon5 from "@/assets/indexImg/5.png"
import icon6 from "@/assets/indexImg/6.png"
import icon7 from "@/assets/indexImg/7.png"
import icon8 from "@/assets/indexImg/8.png"
import icon9 from "@/assets/indexImg/9.png"
import icon10 from "@/assets/indexImg/10.png"
import icon11 from "@/assets/indexImg/thgl.png"
import icon12 from "@/assets/indexImg/aijk.png"
import qdyj from "@/assets/indexImg/qdyj.png"
import zdyj from "@/assets/indexImg/zdyj.png"
import zzdyj from "@/assets/indexImg/zzdyj.png"
import address from "@/assets/indexImg/address.png"
import khgl from "@/assets/indexImg/khgl.png"
import nrgl from "@/assets/indexImg/nrgl.png"
import qxgl from "@/assets/indexImg/qxgl.png"
import sbgl from "@/assets/indexImg/sbgl.png"
import sjdd from "@/assets/indexImg/sjdd.png"
import wjgy from "@/assets/indexImg/wjgy.png"
import xlgz from "@/assets/indexImg/xlgz.png"
import xljg from "@/assets/indexImg/xljg.png"
import xlxl from "@/assets/indexImg/xlxl.png"
import xtsz from "@/assets/indexImg/xtsz.png"
import czkj from "@/assets/indexImg/czkj.png"
import wlsj from "@/assets/indexImg/wlsj.png"
import hdzx from "@/assets/indexImg/hdzx.png"
import {getOrgVisitor} from "@/api/system/orgVisitor";
import usePermissionStore from "@/store/modules/permission";
import AppLink from "../../layout/components/Sidebar/Link.vue";

const functionList = ref([])
const showMenuList = ref([])

const funList = ref([
  {
    menuName: "组织权限",
    path:"/orgAuthority/structure",
    icon: icon1,
  },
  {
    menuName: "人员管理",
    path:"/orgAuthority/structure",
    icon: icon2,
  },
  {
    menuName: "测评中心",
    path:"/orgAuthority/structure",
    icon: icon3,
  },
  {
    menuName: "数据统计",
    path:"/orgAuthority/structure",
    icon: icon4,
  },
  {
    menuName: "资源管理",
    path:"/orgAuthority/structure",
    icon: icon5,
  },
  {
    menuName: "预约管理",
    path:"/orgAuthority/structure",
    icon: icon6,
  },
  {
    menuName: "量表管理",
    path:"/orgAuthority/structure",
    icon: icon7,
  },
  {
    menuName: "单位信息",
    path:"/orgAuthority/structure",
    icon: icon8,
  },
  {
    menuName: "设备管理",
    path:"/orgAuthority/structure",
    icon: icon9,
  },
  {
    menuName: "智能手表",
    path:"/orgAuthority/structure",
    icon: icon10,
  },
  {
    menuName: "通话管理",
    path:"/orgAuthority/structure",
    icon: icon11,
  },
  // {
  //   menuName: "AI问答数据",
  //   icon: icon12,
  // },
  {
    menuName: "AI监控中心",
    path:"/orgAuthority/structure",
    icon: icon12,
  },
  {
    menuName: "权限管理",
    path:"/orgAuthority/structure",
    icon: qxgl,
  },
  {
    menuName: "客户管理",
    path:"/orgAuthority/structure",
    icon: khgl,
  },
  {
    menuName: "心理训练",
    path:"/orgAuthority/structure",
    icon: xlxl,
  },
  {
    menuName: "内容管理",
    path:"/orgAuthority/structure",
    icon: nrgl,
  },
  {
    menuName: "系统设置",
    path:"/orgAuthority/structure",
    icon: xtsz,
  },
  {
    menuName: "心理工作",
    path:"/orgAuthority/structure",
    icon: xlgz,
  },
  {
    menuName: "危机干预",
    path:"/orgAuthority/structure",
    icon: wjgy,
  },
  {
    menuName: "设备管理",
    path:"/orgAuthority/structure",
    icon: sbgl,
  },
  {
    menuName: "升级与迭代",
    path:"/orgAuthority/structure",
    icon: sjdd,
  },
  {
    menuName: "心理机构",
    path:"/orgAuthority/structure",
    icon: xljg,
  },
  {
    menuName: "成长空间管理",
    path:"/orgAuthority/structure",
    icon: czkj,
  },
  {
    menuName: "物联数据",
    path:"/orgAuthority/structure",
    icon: wlsj,
  },
  {
    menuName: "活动中心",
    path:"/orgAuthority/structure",
    icon: hdzx,
  },
])
const openGn = ref(false)
const change = () => {
  openGn.value = true
}
const shownItems = ref([
  {id: 1, name: '功能A'},
  {id: 2, name: '功能B'},
  {id: 5, name: '功能1B'},
  {id: 6, name: '功能2B'},
  {id: 7, name: '功能3B'},
  {id: 8, name: '功能4B'},
  {id: 9, name: '功能5B'},
  {id: 10, name: '功能6B'},
])

const hiddenItems = ref([
  // {icon: icon3, name: '功能C'},
  // {icon: icon3, name: '功能D'},
  // {icon: icon3, name: '功能D6'}
])
const activeWarning = ref("1")
const activeConsult = ref("1")
const yjLoad = ref(true)
const yujingList = ref([])
const aiYujingList = ref([])
const secondList = ref([
  {
    name: "组织权限",
    path:"/orgAuthority/structure",
    menuName: "组织权限",
  },
  {
    name: "人员管理",
    path:"/visitor/orgVisitor",
    menuName: "人员管理",
  },
  {
    name: "测评中心",
    path:"/testTask/orgTesttask",
    menuName: "测评中心",
  },
  {
    name: "预约管理",
    path:"/reservation/counselor",
    menuName: "预约管理",
  },
  {
    name: "危机干预",
    path:"/intervene/crisisIntervention",
    menuName: "危机干预",
  },
  {
    name: "心理工作",
    path:"/PsychologicalWork/communicatePerson",
    menuName: "心理工作",
  },
  {
    name: "资源管理",
    path:"/popular/content",
    menuName: "资源管理",
  },
  {
    name: "数据统计",
    path:"/dataAnalysis/compStatistics",
    menuName: "数据统计",
  },
  {
    name: "AI监控中心",
    path:"/aiMonitoringCenter/screen",
    menuName: "AI监控中心",
  },
  {
    name: "活动中心",
    path:"/activityCenter/releaseActivity",
    menuName: "活动中心",
  },
  {
    name: "单位配置",
    path:"/orginfo/orginfo",
    menuName: "单位配置",
  },
  {
    name: "通话中心",
    path:"/callManage/orgEquipmentCallRecord",
    menuName: "通话中心",
  },
  {
    name: "智能手表",
    path:"/smartWatch/personnel",
    menuName: "智能手表",
  },
  {
    name: "物联数据",
    path:"/IotData/Physical",
    menuName: "物联数据",
  },

])
const zixunList = ref([])
const roomList = ref([])
const nowDate = () => {
  const now = new Date();
  let year = now.getFullYear();
  let mon = now.getMonth() + 1;
  let day = now.getDate();
  mon = mon < 10 ? '0' + mon : mon;
  day = day < 10 ? '0' + day : day;
  return `${year}-${mon}-${day}`;
};
const query = ref({
  counselorName: "",
  date: nowDate(),
  roleId: getStorage('roleId'),
  userId: getStorage('userId'),
  status: "4",
});
//获取预约资讯
const getZiXun = (e) => {
  if (e == 1) {
    getAppointmentRecordList(query.value)
        .then((res) => {
          if (res.data.length != 0) {
            for (let i = 0; i < res.data.length; i++) {
              res.data[i].reservationModelDetailList.forEach((item) => {
                if (item.status == '1') {
                  zixunList.value.push({
                    name: item.nickName,
                    time: item.startDate + "—" + item.endDate,
                    gx: item.counselingDimensionId,
                    dre: res.data[i].appointmentLocation
                  })
                }
              })
            }
          }
        })
  } else {
    getConsultingRoomList({
      consultingHame: "",
      date: nowDate(),
    })
        .then((res) => {
          if (res.data.length != 0) {
            for (let i = 0; i < res.data.length; i++) {
              res.data[i].reservationModelDetails.forEach((item) => {
                if (item.currentReservationNum != 0) {
                  roomList.value.push({
                    name: res.data[i].consultingName,
                    time: item.startDate + "—" + item.endDate,
                    gx: item.currentReservationNum + "/" + item.reservationNum,
                    dre: res.data[i].consultingAddress
                  })
                }
              })
            }
          }

        })
  }

}
const warningData = ref({
  pageNum: 1,
  pageSize: 10,
  orgId: getStorage('orgId'),
  tenantName: getStorage('tenantName')
})
const yujingListTotal = ref(0)
const aiYujingListTotal = ref(0)
//获取预警
const getWarning = () => {
  getWarningList().then((res) => {
    yujingList.value = res.orgHomeWarnList
    yujingListTotal.value = res.total
    yjLoad.value = false
  });
}
//获取AI预警
const getAIWarning = () => {
  const today = new Date();
  // 计算三天前的日期（当前时间 - 3天的毫秒数）
  const threeDaysAgo = new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000);

  // 格式化日期为 yyyy-mm-dd
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // 月份从0开始，补0
    const day = String(date.getDate()).padStart(2, '0'); // 日期补0
    return `${year}-${month}-${day}`;
  };

  const data = {
    startTime: formatDate(threeDaysAgo), // 三天前
    endTime: formatDate(today), // 当天
    orgId: getStorage('orgId'),
    pageNum: 1,
    pageSize: 60,
  };

  getAIWarningList(data).then((res) => {
    aiYujingList.value = res.rows
    aiYujingList.value = aiYujingList.value.filter(item => {
      return item.newWaring !== '3';
    });

    aiYujingList.value = res.rows.filter(item => item.newWaring !== '3');
    aiYujingListTotal.value = res.total
    yjLoad.value = false
  });
}
const handleClick = (e) => {
  roomList.value = []
  zixunList.value = []
  getZiXun(e.props.name)
}
const zixunClick = (e) => {
  yujingList.value = []
  aiYujingList.value = []
  if (e.props.name == '1') {
    getWarning()
  } else {
    getAIWarning()
  }
}
const isOne = ref(false)
const getMenuList = () => {
  let visData = {
    // strId: strId,
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId"),
    menuType: 0
  }
  getMenu(visData).then((res) => {
    functionList.value = []
    showMenuList.value = []
    hiddenItems.value = []
    res.orgFastList.forEach((item) => {
      functionList.value.push(item)
      showMenuList.value.push(item)
    })
    const fundTypeToNameMap = new Map();
    funList.value.forEach(item => {
      fundTypeToNameMap.set(item.menuName, item.icon, item.path); // 键：menuName，值：icon
    });

// 遍历 functionList，根据 menuName 匹配并更新 icon
    functionList.value = functionList.value.map(resItem => {
      // 检查当前项的 menuName 是否在映射表中存在
      if (fundTypeToNameMap.has(resItem.menuName)) {
        // 存在则用映射表中的 icon 更新当前项的 icon
        return {
          ...resItem,
          menuIcon: fundTypeToNameMap.get(resItem.menuName)
        };
      }
      // 不存在则保持原样
      return resItem;
    });
    showMenuList.value = showMenuList.value.map(resItem => {
      // 检查当前项的 menuName 是否在映射表中存在
      if (fundTypeToNameMap.has(resItem.menuName)) {
        // 存在则用映射表中的 icon 更新当前项的 icon
        return {
          ...resItem,
          menuIcon: fundTypeToNameMap.get(resItem.menuName) // 这里应该用 menuName 作为键
        };
      }
      // 不存在则保持原样
      return resItem;
    });
    res.menuList.forEach((item) => {
      hiddenItems.value.push({
        menuIcon: item.meta.icon,
        menuId: item.menuId,
        menuName: item.meta.title,
        path: item.path,
        menuSort: "1",
        menuType: "0",
      })
    })
    const fundTypeToNameMap2 = new Map();
    funList.value.forEach(item => {
      fundTypeToNameMap2.set(item.menuName, item.icon); // 键：menuName，值：icon
    });

// 遍历 functionList，根据 menuName 匹配并更新 icon
    hiddenItems.value = hiddenItems.value.map(resItem => {
      // 检查当前项的 menuName 是否在映射表中存在
      if (fundTypeToNameMap2.has(resItem.menuName)) {
        // 存在则用映射表中的 icon 更新当前项的 icon
        return {
          ...resItem,
          menuIcon: fundTypeToNameMap2.get(resItem.menuName) // 这里应该用 menuName 作为键
        };
      }
      // 不存在则保持原样
      return resItem;
    });


    // 关键修改：创建secondList的menuName到path的映射表
    const secondMenuPathMap = new Map();
    secondList.value.forEach(item => {
      secondMenuPathMap.set(item.menuName, item.path);
    });
    // 提取secondList的menuName用于过滤
    const secondMenuNames = new Set(secondMenuPathMap.keys());

    // 过滤同时更新path为secondList中对应的值
    functionList.value = functionList.value
        .filter(item => secondMenuNames.has(item.menuName))
        .map(item => ({
          ...item,
          path: secondMenuPathMap.get(item.menuName) // 替换为secondList的path
        }));

    showMenuList.value = showMenuList.value
        .filter(item => secondMenuNames.has(item.menuName))
        .map(item => ({
          ...item,
          path: secondMenuPathMap.get(item.menuName)
        }));

    hiddenItems.value = hiddenItems.value
        .filter(item => secondMenuNames.has(item.menuName))
        .map(item => ({
          ...item,
          path: secondMenuPathMap.get(item.menuName)
        }));

    if (functionList.value.length === 0) {
      isOne.value = true;
      functionList.value = hiddenItems.value;
      submitMenu();
    }
    console.log("中间的数据", functionList.value);
  });
}
const submitMenu = () => {
  let menuList = []
  for (let i = 0; i <= functionList.value.length - 1; i++) {
    menuList.push({
      menuType: 0,
      menuId: functionList.value[i].menuId,
      menuSort: i + 1,
    })
  }
  let visData = {
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId"),
    menuType: 0,
    fastList: menuList
  }
  editMenu(visData).then((res) => {
    if (res.code == 200) {
      if (isOne.value){
      }else {
        proxy.$modal.msgSuccess("修改成功");
        isOne.value = false
      }
      openGn.value = false
      getMenuList()
    }
  });
}
getZiXun(1)
getMenuList()
getWarning()
const isdraggable = ref(false)
onMounted(() => {
  if (functionList.value.length >= 10) {
    isdraggable.value = true
  }
})
// 动态配置hiddenItems的拖拽规则
const hiddenItemsGroup = computed(() => ({
  name: 'features',
  pull: !isdraggable.value,
  push: true
}));
const functionItemsGroup = computed(() => ({
  name: 'features',
  pull: true,
  push: !isdraggable.value,
}));
const handleFunctionAdd = (evt) => {
  if (functionList.value.length >= 10) {
    isdraggable.value = true
  }
};
const handleFunctionAddRemove = (evt) => {
  if (functionList.value.length < 10) {
    isdraggable.value = false
  }
}
const handleHiddenStart = (evt) => {
  const MAX_LENGTH = 10;
  // 检测functionList是否已达最大数量
  if (functionList.value.length >= MAX_LENGTH) {
    proxy.$modal.msgWarning(`首页功能最多只能添加10个，当前已达上限！\n可先移除不需要的功能再添加`);
  }
};
const handleAdd = (evt) => {
}
const handleRemove = (evt) => {
}
const goPath = (menuId) => {
  let roles = {
    menuId: menuId,
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
  }
  getRoutersParam(roles).then(res => {
    usePermissionStore().getRoutersParamFun(roles);
    proxy.$router.push({
      path: res.data[0].path + "/" + res.data[0].children[0].path,
    });

  })
}

const roleData = ref({});
const emit = defineEmits();
const goMore = (menuId, path) => {
  roleData.value = {
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
    menuId: menuId,
  };
  if (menuId == getStorage("menuId")) {
    if (appStore.sidebar.opened) {
      appStore.sidebar.opened = !appStore.sidebar.opened;
    }
    return false;
  }
  console.log("??zouma 2");
  usePermissionStore().getRoutersParamFun(roleData.value);
  emit("firstFunClick", roleData.value);

  if (appStore.sidebar.opened) {
    appStore.sidebar.opened = !appStore.sidebar.opened;
  }

}
</script>

<template>
  <div style="width: 800px;margin-right: 22px">
    <div style="height: 100%">
      <!--            中间上面-->
      <el-row style="height: 400px">
        <el-col :span="24">
          <div
              style="width: 100%;height: 100%;background: #FFFFFF;box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;padding: 20px">
            <!--                  <el-button @click="change">更改</el-button>-->
            <div style="display: flex;align-items: center;position: relative">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">常用功能</p>
              <p style="position:absolute;right: 20px;color: rgba(55, 148, 254, 1);cursor: pointer" @click="change">
                设置</p>
            </div>
            <div
                style="width: 110%;height: 95%;display: flex; flex-wrap: wrap;justify-content: left;align-items: center;margin-left: 3%">

                <div v-for="(item,index) in showMenuList.slice(0, 10)"
                     style="width: calc(20% - 10px);height: 100px;display: flex;flex-direction: column">
                  <app-link :to="item.path"  @click="goMore(item.menuId)">
                  <img :src="item.menuIcon" style="width: 76px;height: 76px">
                  <p style="padding-top: 15px;width: 76px;text-align: center;font-family: 'Alibaba PuHuiTi';">
                    {{ item.menuName }}</p>
                  </app-link>
                </div>


            </div>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="height: 440px;margin-top:16px">
        <el-col :span="12">
          <div
              style="background: rgba(255,255,255,0.8);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;width: 100%;height: 450px;padding: 20px;position: relative">
            <div style="display: flex;align-items: center;position: relative">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">平台预警</p>
            </div>
            <app-link style="color: #3794FE;font-size: 14px;position: absolute;right: 30px;top: 55px;cursor: pointer;z-index: 99" v-if="activeWarning == 1"
                to="/testTask/orgWarning" @click="goMore('47af1701f58d442bbf8db1ba1eb1fdd6')">查看更多</app-link>
            <app-link style="color: #3794FE;font-size: 14px;position: absolute;right: 30px;top: 55px;cursor: pointer;z-index: 99" v-if="activeWarning != 1"
                to="/aiMonitoringCenter/aiwarningJ" @click="goMore('00c6d42c197f49a9a9b2e1b8683106be')">查看更多</app-link>
<!--            <p v-if="activeWarning == 1"-->
<!--               style="color: #3794FE;font-size: 14px;position: absolute;right: 30px;top: 55px;cursor: pointer;z-index: 99"-->
<!--               @click="goMore('47af1701f58d442bbf8db1ba1eb1fdd6','testTask/orgWarning')"></p>-->
<!--            <p v-if="activeWarning != 1"-->
<!--               style="color: #3794FE;font-size: 14px;position: absolute;right: 30px;top: 55px;cursor: pointer;z-index: 99"-->
<!--               @click="goMore('00c6d42c197f49a9a9b2e1b8683106be','aiMonitoringCenter/aiwarningJ')">查看更多</p>-->
            <el-tabs v-model="activeWarning" class="demo-tabs" style="width: 100%" @tab-click="zixunClick">
              <el-tab-pane label="测评预警" name="1" style="">
                <div
                    style="width: 100%;text-align: left;font-size: 14px;color: rgba(51, 51, 51, 1);margin-bottom: 10px;cursor: pointer">
                  近3天有{{ yujingListTotal }}人产生了测评预警
                </div>
                <div v-if="yujingList.length != 0"
                     v-loading="yjLoad" style="width: 360px;height: 300px;overflow-y: scroll;">
                  <div v-for="(item,index) in yujingList" :key="item.id"
                       style="background-color: rgba(243, 248, 255, 1);width: 351px;height: 70px;margin-bottom: 9px;border-radius: 16px;display: flex;align-items: center;justify-content: space-between;padding: 0px 23px;">
                    <div style="display: flex;align-items: center">
                      <img v-if="item.warnStatus == '1'" :src="qdyj" style="width: 40px;height: 40px">
                      <img v-if="item.warnStatus == '2'" :src="zdyj" style="width: 40px;height: 40px">
                      <img v-if="item.warnStatus == '3'" :src="zzdyj" style="width: 40px;height: 40px">
                      <p style="font-size: 16px;margin-left: 14px">{{ item.visName }}</p>
                      <p style="font-size: 16px;margin-left: 11px;color: rgba(153, 153, 153, 1)">
                        {{ item.sex == '0' ? '男' : '女' }}</p>
                    </div>
                    <div>
                      <p v-if="item.warnStatus == '1'"
                         style="font-size: 16px;margin-left: 90px;color: rgba(255, 194, 48, 1)">轻度预警</p>
                      <p v-if="item.warnStatus == '2'"
                         style="font-size: 16px;margin-left: 90px;color: rgba(255, 148, 49, 1)">中度预警</p>
                      <p v-if="item.warnStatus == '3'"
                         style="font-size: 16px;margin-left: 90px;color: rgba(253, 106, 106, 1)">重度预警</p>
                    </div>
                  </div>
                </div>
                <div v-if="yujingList.length == 0"
                     style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
                  <img src="@/assets/images/msgBG.png">
                </div>

              </el-tab-pane>
              <el-tab-pane label="AI预警" name="0">
                <div
                    style="width: 100%;text-align: left;font-size: 14px;color: rgba(51, 51, 51, 1);margin-bottom: 10px;cursor: pointer">
                  近3天有{{ aiYujingList.length }}人产生了AI预警
                </div>
                <div style="width: 360px;height: 300px;overflow-y: scroll;">
                  <div v-for="(item,index) in aiYujingList" :key="item.id"
                       style="background-color: rgba(243, 248, 255, 1);width: 351px;height: 70px;margin-bottom: 9px;border-radius: 16px;display: flex;align-items: center;justify-content: space-between;padding: 0px 23px;">
                    <div style="display: flex;align-items: center">
                      <img v-if="item.newWaring == '0'" :src="qdyj" style="width: 40px;height: 40px">
                      <img v-if="item.newWaring == '1'" :src="zdyj" style="width: 40px;height: 40px">
                      <img v-if="item.newWaring == '2'" :src="zzdyj" style="width: 40px;height: 40px">
                      <p style="font-size: 16px;margin-left: 14px">{{ item.username }}</p>
                      <p style="font-size: 16px;margin-left: 11px;color: rgba(153, 153, 153, 1)">
                        {{ item.sex == '0' ? '男' : '女' }}</p>
                    </div>
                    <div>
                      <p v-if="item.newWaring == '0'"
                         style="font-size: 16px;margin-left: 90px;color: rgba(255, 194, 48, 1)">轻度预警</p>
                      <p v-if="item.newWaring == '1'"
                         style="font-size: 16px;margin-left: 90px;color: rgba(255, 148, 49, 1)">中度预警</p>
                      <p v-if="item.newWaring == '2'"
                         style="font-size: 16px;margin-left: 90px;color: rgba(253, 106, 106, 1)">重度预警</p>
                    </div>
                  </div>
                </div>
              </el-tab-pane>
            </el-tabs>
          </div>
        </el-col>
        <el-col :span="12">
          <div
              style="background: rgba(255,255,255,0.8);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;width: 100%;height: 450px;padding: 20px">
            <div style="display: flex;align-items: center;position: relative">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">预约咨询</p>
            </div>
            <el-tabs v-model="activeConsult" class="demo-tabs" style="width: 100%" @tab-click="handleClick">
              <el-tab-pane label="咨询师" name="1">
                <div style="width: 360px;height: 340px;overflow-y: scroll;">
                  <div v-for="(item,index) in zixunList"
                       style="background-color: rgba(243, 248, 255, 1);width: 351px;height: 70px;margin-bottom: 19px;border-radius: 16px;display: flex;align-items: center;justify-content: space-between;padding: 0px 23px">
                    <div style="font-size: 16px;">
                      <div style="display: flex">
                        <p style="width: 70px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap">
                          {{ item.name }}</p>
                        <span
                            style="color: rgba(153, 153, 153, 1);font-size: 14px;margin-left: 13px">{{
                            item.time
                          }}</span>
                      </div>

                      <div
                          style="color: rgba(153, 153, 153, 1);font-size: 14px;margin-top: 10px;display: flex;align-items: center">
                        <img :src="address" style="width: 18px;height: 18px">{{ item.dre }}
                      </div>
                    </div>
                    <div style="text-align: right">
                      <p style="font-size: 16px;color: rgba(56, 135, 255, 1);width: 100px;overflow: hidden;white-space: nowrap;text-overflow: ellipsis">
                        {{ item.gx }}</p>
                    </div>
                  </div>
                  <div v-if="zixunList.length == 0"
                       style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
                    <img src="@/assets/images/msgBG.png">
                  </div>
                </div>
              </el-tab-pane>
              <el-tab-pane label="功能室" name="0">
                <div style="width: 360px;height: 340px;overflow-y: scroll;">
                  <div v-for="(item,index) in roomList"
                       style="background-color: rgba(243, 248, 255, 1);width: 351px;height: 70px;margin-bottom: 19px;border-radius: 16px;display: flex;align-items: center;padding: 0px 23px">
                    <div style="font-size: 16px;">
                      <p>{{ item.name }}<span
                          style="color: rgba(153, 153, 153, 1);font-size: 14px;margin-left: 13px">{{ item.time }}</span>
                      </p>
                      <div
                          style="color: rgba(153, 153, 153, 1);font-size: 14px;margin-top: 10px;display: flex;align-items: center">
                        <img :src="address" style="width: 18px;height: 18px">{{ item.dre }}
                      </div>
                    </div>
                    <p style="font-size: 16px;color: rgba(56, 135, 255, 1);margin-left: 70px">{{ item.gx }}</p>
                  </div>
                  <div v-if="roomList.length == 0"
                       style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
                    <img src="@/assets/images/msgBG.png">
                  </div>
                </div>

              </el-tab-pane>
            </el-tabs>
          </div>
        </el-col>
      </el-row>
    </div>
    <!-- 功能拖拽 -->
    <el-dialog
        v-model="openGn"
        :close-on-click-modal="false"
        :show-close="true"
        append-to-body
        style="text-align: center;border-radius: 16px "
        width="1000px"
    >
      <template #header="{ close, titleId, titleClass }">
        <div class="my-header">
          <p style="font-size: 24px;color: rgba(51, 51, 51, 1)">拖动功能图标可对功能模块进行排序</p>
        </div>
      </template>
      <div class="drag-container">
        <!-- 首页展示区域 -->
        <div class="drag-area" style="position: relative;"> <!-- 父容器添加相对定位 -->
          <!-- 拖拽容器 -->
          <draggable
              v-model="functionList"
              :animation="300"
              :group="functionItemsGroup"
              style="display: flex; flex-wrap: wrap; padding-bottom: 30px;"
              @add="handleFunctionAdd"
              @remove="handleFunctionAddRemove"
          >
            <!-- 使用 #item 插槽 -->
            <template #item="{ element }">
              <div
                  style="min-width: calc(20% - 1rem);max-width: calc(20% - 1rem);height: 150px;margin-right: 10px;margin-bottom: 30px;display: flex;flex-direction: column;align-items: center;justify-content: center"
              >
                <img :src="element.menuIcon" style="width: 76px;height: 76px">
                <p style="font-size: 20px;margin-top: 16px">{{ element.menuName }}</p>
              </div>
            </template>
            <!-- 空状态提示 -->
            <template #empty>
              <div class="empty-state">暂无展示功能，可从下方拖拽添加</div>
            </template>
          </draggable>

          <!-- 独立的提示文字（仅在有至少10个元素时显示） -->
          <p
              v-if="functionList.length >= 10"
              style="position: absolute;
          left: 10px;
          top: 330px; /* 控制在第二行底部、第三行顶部（150px/行 + 10px间距 * 2） */
          margin: 0;
          padding: 5px 0;
          z-index: 1;"
          >
            以下功能模块在首页常用功能中不展示，仅在功能导航中展示。
          </p>
        </div>

        <!-- 隐藏功能区域 -->
<!--        <div class="drag-area" style="position: relative">-->

<!--          <draggable-->
<!--              v-model="hiddenItems"-->
<!--              :animation="300"-->
<!--              :group="hiddenItemsGroup"-->
<!--              style="display: flex; flex-wrap: wrap;"-->
<!--              @add="handleAdd"-->
<!--              @remove="handleRemove"-->
<!--              @start="handleHiddenStart"-->
<!--          >-->
<!--            &lt;!&ndash; 使用 #item 插槽替代直接 v-for &ndash;&gt;-->
<!--            <template #item="{ element }">-->
<!--              <div-->
<!--                  style="min-width: calc(20% - 1rem);max-width: calc(20% - 1rem);height: 150px;margin-right: 10px;margin-bottom: 10px;display: flex;flex-direction: column;align-items: center;justify-content: center;margin-top: 30px">-->
<!--                <img :src="element.menuIcon" style="width: 76px;height: 76px">-->
<!--                <p style="font-size: 20px;margin-top: 16px">{{ element.menuName }}</p>-->
<!--              </div>-->
<!--            </template>-->
<!--          </draggable>-->
<!--        </div>-->
        <div style="width: 100%;display: flex;justify-content: center;align-items: center">
          <el-button size="large" style="width: 110px" @click="openGn = false">取消</el-button>
          <el-button size="large" style="width: 110px" type="primary" @click="submitMenu">确定</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.el-divider--horizontal {
  margin: 10px 0;
  border: 0.3px solid rgba(238, 238, 238, 1);
}

::v-deep .el-tabs__item {
  font-size: 16px !important;
}
</style>