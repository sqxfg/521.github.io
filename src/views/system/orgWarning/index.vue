<template>
  <div class="app-container" style="position: relative">
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="团体测评预警" name="0">
        <team></team>
      </el-tab-pane>
      <el-tab-pane label="个体测评预警" name="1">
        <middle></middle>
      </el-tab-pane>
      <el-tab-pane label="综合预警" name="2">
        <right></right>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import team from "./components/left";
import middle from "./components/middle";
import right from "./components/right";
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
    };
  },
  components: {
    team,
    middle,
    right,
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
  },
};
</script>
<style></style>
<style scoped></style>
