<template>
  <div class="app-container" style="position: relative;height: calc(100vh - 48px)">
    <el-tabs v-model="activeName" @tab-click="handleClick" v-if="showAll">
      <el-tab-pane label="团体测评预警" name="0">
        <team></team>
      </el-tab-pane>
      <el-tab-pane label="个体测评预警" name="1">
        <middle></middle>
      </el-tab-pane>
      <!-- <el-tab-pane label="综合预警" name="2">
        <right></right>
      </el-tab-pane> -->
    </el-tabs>
    <div v-if="!showAll">
      <personViews></personViews>
    </div>
    <div class="iconBox">
      <el-tooltip
        class="box-item"
        effect="dark"
        content="点击后切换至预警人员列表视图；再次点击可切换至当前视图"
        placement="left-start"
      >
        <img style="margin-right: 5px;" src="@/assets/icons/Frame.png" alt="">
      </el-tooltip>
      <el-button plain @click="clickViews" type="primary">
        切换<el-icon style="transform: rotate(90deg);margin-left: 5px;"><Sort /></el-icon>
      </el-button>
      
    </div>
  </div>
</template>

<script>
import team from "./components/left";
import middle from "./components/middle";
import right from "./components/right";
import personViews from './personViews.vue'
import {
  setStorage,
  getStorage,
  getMenuStatus,
  removeStorage,
} from "@/utils/auth";
export default {
  data() {
    return {
      activeName: "0",
      showAll:true
    };
  },
  components: {
    team,
    middle,
    right,
    personViews
  },
  mounted() {
    if (getStorage("menuStatus")) {
      this.activeName = getStorage("menuStatus");
    }
    // const status = this.$route.query.status;
    // if (status) {
    //   this.activeName = status;
    // }
  },
  methods: {
    handleClick(tab, event) {
      setStorage("menuStatus", tab.props.name);
    },
    clickViews(){
      this.showAll = !this.showAll
    }
  },
};
</script>
<style></style>
<style scoped>
  .iconBox{
    position: absolute;
    right: 15px;
    top:86px;
    display: flex;
    align-items: center;
  }
</style>
