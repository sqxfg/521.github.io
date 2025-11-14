<script setup>
import {computed, onMounted, ref} from "vue";
import draggable from 'vuedraggable';
import {getTestTask} from "@/api/system/orgTesttask";
import {setStorage, getStorage, removeStorage, setMenuRoute, setMenuStatus} from "@/utils/auth";
import router, {dynamicRoutes} from '@/router'
import {editMenu, getMenu} from "@/api/system/home";
import {
  getAppointmentRecordList,
} from "@/api/reservation/counselor.js";
import {
  getConsultingRoomList,
} from "@/api/reservation/roomManage.js";
import {getRoutersParam} from "@/api/menu";
import usePermissionStore from "@/store/modules/permission";
import useAppStore from "@/store/modules/app";
import AppLink from "../../layout/components/Sidebar/Link.vue";

const {
  proxy
} = getCurrentInstance();
const operationList = ref([])
const showMenuList = ref([])
const openOper = ref(false)
const changeOper = () => {
  openOper.value = true
}
const OperItems = ref([])
const cepList = ref([])
const secondList = ref([
  {
    name: "添加组织",
    menuName: "组织架构",
    faId: "e1b4f171ec8648ad827a23777d36d094",
    path: "/orgAuthority/structure",

  },
  {
    name: "添加子管理员",
    menuName: "子管理员",
    faId: "e1b4f171ec8648ad827a23777d36d094",
    path: "/orgAuthority/orgUser"
  },
  {
    name: "新增角色",
    menuName: "角色管理",
    faId: "e1b4f171ec8648ad827a23777d36d094",
    path: "/orgAuthority/orgRole"
  },
  {
    name: "添加人员",
    menuName: "人员名册",
    faId: "e79f0415148d4698841d3be4ed37a037",
    path: "/visitor/orgVisitor"
  },
  {
    name: "设置人员类型",
    menuName: "人员设置",
    faId: "e79f0415148d4698841d3be4ed37a037",
    path: "/visitor/setUp"
  },
  {
    name: "完善人员档案",
    menuName: "人员档案",
    faId: "e79f0415148d4698841d3be4ed37a037",
    path: "/visitor/personArchives"
  },
  {
    name: "创建测评活动",
    menuName: "测评活动",
    faId: "47af1701f58d442bbf8db1ba1eb1fdd6",
    path: "/testTask/orgTesttask"
  },
  {
    name: "添加谈话记录",
    menuName: "谈心谈话",
    faId: "60014186da974c4089e1ba2c7d865e89",
    path: "/PsychologicalWork/communicatePerson"
  },
  {
    name: "添加心理周报",
    menuName: "心理周报",
    faId: "60014186da974c4089e1ba2c7d865e89",
    path: "/PsychologicalWork/weekly"
  },
  {
    name: "添加心理月报",
    menuName: "心理月报",
    faId: "60014186da974c4089e1ba2c7d865e89",
    path: "/PsychologicalWork/monthly"
  },
  {
    name: "添加科普内容",
    menuName: "科普内容",
    faId: "74510fe7bb9746f7a12094911bc5f736",
    path: "/popular/content"
  },
  {
    name: "添加精选",
    menuName: "科普精选",
    faId: "74510fe7bb9746f7a12094911bc5f736",
    path: "/popular/handpick"
  },
  {
    name: "添加训练",
    menuName: "心理训练",
    faId: "74510fe7bb9746f7a12094911bc5f736",
    path: "/popular/mentalTrainingOrg"
  },
  {
    name: "添加教案",
    menuName: "心理教案",
    faId: "74510fe7bb9746f7a12094911bc5f736",
    path: "/popular/teachingPlan"
  },
  {
    name: "添加课程",
    menuName: "心理课程",
    faId: "74510fe7bb9746f7a12094911bc5f736",
    path: "/popular/psyCourse"
  },
  {
    name: "预约记录",
    menuName: "咨询师预约记录",
    faId: "dac7c597da9d4b809028b5625d2d7833",
    path: "/reservation/counselor"
  },
  {
    name: "咨询师排班",
    menuName: "咨询师排班管理",
    faId: "dac7c597da9d4b809028b5625d2d7833",
    path: "/reservation/counselorRank"
  },

])
const getCp = () => {
  let data = {
    pageNum: 1,
    pageSize: 4,
    orgId: getStorage("orgId"),
    taskStatus: 1,
  };
  getTestTask(data).then((res) => {
    cepList.value = res.rows;
  });
}
const goCp = (e) => {
  router.push('/testTask/reportDetail?taskId=' + e.taskId + '&repairState=0&orgId=' + e.orgId + '&taskGroup=0');
}
getCp()
const isOne = ref(false)
const getMenuList = () => {
  let visData = {
    // strId: strId,
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId"),
    menuType: 1
  }
  getMenu(visData).then((res) => {
    operationList.value = []
    showMenuList.value = []
    OperItems.value = []

    // 原始处理逻辑（不变）
    res.orgFastList.forEach((item) => {
      operationList.value.push(item)
      showMenuList.value.push(item)
    })
    res.menuList.forEach((item) => {
      OperItems.value.push({
        menuIcon: item.meta.icon,
        menuId: item.menuId,
        menuName: item.meta.title,
        path: item.path,
        menuSort: "1",
        menuType: 1,
      })
    })

    // 1. 创建secondList的menuName映射表（键：menuName，值：{name, path}）
    const secondMenuMap = {};
    secondList.value.forEach(item => {
      secondMenuMap[item.menuName] = {
        name: item.name,
        path: item.path,
        faId: item.faId,
      };
    });

    // 2. 筛选并赋值三个数组
    operationList.value = operationList.value
        .filter(item => secondMenuMap.hasOwnProperty(item.menuName)) // 只保留存在映射的项
        .map(item => {
          const mapping = secondMenuMap[item.menuName];
          return {
            ...item,
            name: mapping.name, // 用secondList的name替换menuName
            path: mapping.path,      // 用secondList的path替换path
            faId: mapping.faId
          };
        });
    const uniqueOperationList = Array.from(
        new Map(operationList.value.map(item => [item.name, item])).values()
    );

    operationList.value = uniqueOperationList;
    showMenuList.value = showMenuList.value
        .filter(item => secondMenuMap.hasOwnProperty(item.menuName))
        .map(item => {
          const mapping = secondMenuMap[item.menuName];
          return {
            ...item,
            name: mapping.name,
            path: mapping.path,      // 用secondList的path替换path
            faId: mapping.faId
          };
        });
    const uniqueOperationList2 = Array.from(
        new Map(showMenuList.value.map(item => [item.name, item])).values()
    );

    showMenuList.value = uniqueOperationList2;
    OperItems.value = OperItems.value
        .filter(item => secondMenuMap.hasOwnProperty(item.menuName))
        .map(item => {
          const mapping = secondMenuMap[item.menuName];
          return {
            ...item,
            name: mapping.name,
            path: mapping.path,      // 用secondList的path替换path
            faId: mapping.faId
          };
        });
    const uniqueOperationList3 = Array.from(
        new Map(OperItems.value.map(item => [item.name, item])).values()
    );

    OperItems.value = uniqueOperationList3;
    if (operationList.value.length == 0) {
      isOne.value = true
      operationList.value = OperItems.value
      submitMenu()
    }
    // showMenuList.value = showMenuList.value.filter(item => {
    //   return item.menuId !== 'd29dc2c407b5426ea20b3ed3ef7a68d6';
    // });
    // operationList.value = operationList.value.filter(item => {
    //   return item.menuId !== 'd29dc2c407b5426ea20b3ed3ef7a68d6';
    // });
    console.log("右边的数据", showMenuList.value)
  });
}
const appStore = useAppStore();
const roleData = ref({});
const emit = defineEmits();

function firstnextFun(e) {
  roleData.value = {
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
    menuId: e.menuId,
  };
  if (e.menuId == getStorage("menuId")) {
    if (appStore.sidebar.opened) {
      appStore.sidebar.opened = !appStore.sidebar.opened;
    }
    return false;
  }
  usePermissionStore().getRoutersParamFun(roleData.value);
  emit("firstFunClick", roleData.value);

  if (appStore.sidebar.opened) {
    appStore.sidebar.opened = !appStore.sidebar.opened;
  }
}

const submitMenu = () => {
  let menuList = []
  for (let i = 0; i <= operationList.value.length - 1; i++) {
    menuList.push({
      menuType: 1,
      menuId: operationList.value[i].menuId,
      menuSort: i + 1,
    })
  }
  let visData = {
    orgId: getStorage("orgId"),
    userId: getStorage("userId"),
    roleId: getStorage("roleId"),
    menuType: 1,
    fastList: menuList
  }
  editMenu(visData).then((res) => {
    if (res.code == 200) {
      if (isOne.value) {
      } else {
        proxy.$modal.msgSuccess("修改成功");
        isOne.value = false
      }
      openOper.value = false
      getMenuList()
    }
  });
}
getMenuList()
const isdraggable = ref(false)
onMounted(() => {
  if (operationList.value.length >= 9) {
    isdraggable.value = true
  }
})
// 动态配置OperItems的拖拽规则
const OperItemsGroup = computed(() => ({
  name: 'features',
  pull: !isdraggable.value,
  push: true
}));
const functionItemsGroup = computed(() => ({
  name: 'features',
  pull: true,
  push: !isdraggable.value,
}));
// 动态配置hiddenItems的拖拽规则
const hiddenItemsGroup = computed(() => ({
  name: 'features',
  pull: !isdraggable.value,
  push: true
}));
const handleFunctionAdd = (evt) => {
  if (operationList.value.length >= 9) {
    isdraggable.value = true
  }
};
const handleFunctionAddRemove = (evt) => {
  if (operationList.value.length < 9) {
    isdraggable.value = false
  }
}
const handleHiddenStart = (evt) => {
  const MAX_LENGTH = 9;
  // 检测operationList是否已达最大数量
  if (operationList.value.length >= MAX_LENGTH) {
    proxy.$modal.msgWarning(`首页功能最多只能添加9个，当前已达上限！\n可先移除不需要的功能再添加`);
  }
};

const handleAddOper = (evt) => {
}
const handleRemoveOper = (evt) => {
}
const goPath = (menuId, menuName) => {
  let roles = {
    menuId: menuId,
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
  }
  let path = ''
  getRoutersParam(roles).then(res => {
    usePermissionStore().getRoutersParamFun(roles);

    res.data[0].children.forEach((item) => {
      if (item.meta.title == menuName) {
        path = item.path
      }
    })
    proxy.$router.push({
      path: res.data[0].path + "/" + path,
    });

  })

}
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
  <div style="width: 540px">
    <div style="height: 100%">
      <el-row style="height:400px">
        <el-col :span="24">
          <div
              style="width: 100%;height: 100%;background: rgb(255,255,255);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;padding: 20px">
            <div style="display: flex;align-items: center;position: relative">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">快捷操作</p>
              <p style="position:absolute;right: 20px;color: rgba(55, 148, 254, 1);cursor: pointer" @click="changeOper">
                设置</p>
            </div>
            <div
                style="width: 110%;height: 95%;display: flex; flex-wrap: wrap;justify-content: left;align-items: center;">
              <div v-for="(item,index) in showMenuList.slice(0, 9)"
                   style="width: 152px;height: 60px;display: flex;flex-direction: column;background-color: rgba(243, 248, 255, 1);border-radius: 8px;align-items: center;justify-content: center;color: rgba(55, 148, 254, 1);cursor: pointer;margin-right: 3%">
                <app-link :to="item.path" @click="goMore(item.faId)">
                  <p style="width: 76px;text-align: center">{{ item.name }}</p>
                </app-link>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="height: 440px;margin-top: 16px;font-family: 'Alibaba PuHuiTi' !important;">
        <el-col :span="24">
          <div
              style="background: rgba(255,255,255,0.8);box-shadow: 2px 4px 15px 0px rgba(125,125,125,0.1);border-radius: 14px 14px 14px 14px;width: 100%;height: 450px;padding: 20px">
            <div style="display: flex;align-items: center;position: relative;margin-bottom: 19px">
              <div style="width: 5.33px;height: 24px;background-color: rgba(55, 148, 254, 1);border-radius: 14px"></div>
              <p style="margin-left: 13px;font-size: 18px">进行中的测评</p>
            </div>
            <div class="scroll-container">

              <div v-for="(item,index) in cepList" style="cursor: pointer">
                <app-link
                    :to="'/testTask/reportDetail?taskId='+item.taskId+'&repairState=0&orgId='+item.orgId+'&taskGroup=0'">
                  <div style="display: flex;position: relative">
                    <p style="font-size: 16px;color: rgba(51, 51, 51, 1)">
                      {{ item.taskName == "" ? item.taskRange : item.taskName }}</p>
                    <div style="margin-left: 10px">
                      <el-tag type="success">进行中</el-tag>
                      <!--                  <el-tag type="danger" v-if="item.status  == '已完成'">{{ item.status }}</el-tag>-->
                    </div>
                    <p style="font-size: 16px;color: rgba(56, 135, 255, 1);position: absolute;right: 45px">
                      {{ item.taskType == '1' ? '团体测评' : '个体测评' }}</p>
                  </div>
                  <p style="font-size: 14px;color: rgba(102, 102, 102, 1);margin-top: 10px;">时间：{{
                      item.dateStart
                    }}——{{ item.dateEnd }}</p>
                  <el-divider/>
                </app-link>
              </div>

            </div>
            <div v-if="cepList.length == 0"
                 style="width: 100%;text-align: center;font-size: 14px;color: rgba(55, 148, 254, 1);margin-bottom: 5px;cursor: pointer;height: 250px;display: flex;align-items: center;justify-content: center">
              <img src="@/assets/images/msgBG.png">
            </div>
            <!--            <div-->
            <!--                style="width: 100%;text-align: center;font-size: 14px;color: rgba(153, 153, 153, 1);margin-bottom: 5px;cursor: pointer">-->
            <!--              暂无更多测评-->
            <!--            </div>-->
          </div>
        </el-col>
      </el-row>
    </div>
    <el-dialog
        v-model="openOper"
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
        <div class="drag-area" style="position: relative;">
          <!-- 拖拽容器 -->
          <draggable
              v-model="operationList"
              :animation="300"
              :group="functionItemsGroup"
              style="display: flex; flex-wrap: wrap "
              @add="handleFunctionAdd"
              @remove="handleFunctionAddRemove"
          >
            <!-- 使用 #item 插槽替代直接 v-for -->
            <template #item="{ element }">
              <div
                  style="min-width: calc(20% - 1rem);max-width: calc(20% - 1rem);height: 60px;margin: 15px 5px 25px 5px;display: flex;flex-direction: column;align-items: center;justify-content: center;background-color: rgba(243, 248, 255, 1);cursor: pointer"
              >
                <p style="font-size: 20px;">{{ element.name }}</p>
              </div>
            </template>

            <!-- 可选：空状态提示 -->
            <template #empty>
              <div class="empty-state">暂无展示功能，可从下方拖拽添加</div>
            </template>
          </draggable>
          <p
              v-if="operationList.length >= 9"
              style="position: absolute;
          left: 10px;
          top: 180px; /* 控制在第二行底部、第三行顶部（150px/行 + 10px间距 * 2） */
          margin: 0;
          padding: 5px 0;
          z-index: 1;"
          >
            <div class="empty-state">以下功能模块在首页快捷操作中不展示，仅在功能导航中展示。</div>
          </p>
        </div>

        <!-- 隐藏功能区域 -->
        <!--        <div class="drag-area" style="position: relative">-->
        <!--          <draggable-->
        <!--              v-model="OperItems"-->
        <!--              :animation="300"-->
        <!--              :group="hiddenItemsGroup"-->
        <!--              style="display: flex; flex-wrap: wrap;"-->
        <!--              @add="handleAddOper"-->
        <!--              @start="handleHiddenStart"-->
        <!--              @remove="handleRemoveOper"-->
        <!--          >-->
        <!--            &lt;!&ndash; 使用 #item 插槽替代直接 v-for &ndash;&gt;-->
        <!--            <template #item="{ element }">-->
        <!--              <div-->
        <!--                  style="min-width: calc(20% - 1rem);max-width: calc(20% - 1rem);height: 60px;margin-right: 10px;margin-bottom: 20px;display: flex;flex-direction: column;align-items: center;justify-content: center;margin-top: 30px;background-color: rgba(243, 248, 255, 1);cursor: pointer">-->
        <!--                <p style="font-size: 20px;">{{ element.name }}</p>-->
        <!--              </div>-->
        <!--            </template>-->
        <!--          </draggable>-->
        <!--        </div>-->
        <div style="width: 100%;display: flex;justify-content: center;align-items: center">
          <el-button size="large" style="width: 110px" @click="openOper = false">取消</el-button>
          <el-button size="large" style="width: 110px" type="primary" @click="submitMenu">确定</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.el-divider--horizontal {
  margin: 16px 0;
}

.scroll-container {
  width: 100%;
  max-height: 370px;
  overflow-y: scroll;
}

.scroll-container::-webkit-scrollbar-track {
  background: transparent; /* 轨道透明 */
}
</style>