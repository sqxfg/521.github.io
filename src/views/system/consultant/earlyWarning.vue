<template>
  <div class="app-container">
    <div>
      <el-tabs v-model="activeName" @tab-change="tabshandleClick">
        <el-tab-pane label="转介人员
        " name="1">
          <referralPeople @tab="tab"></referralPeople>
        </el-tab-pane>
        <el-tab-pane label="测评预警" name="2">
          <evaluationWarning></evaluationWarning>
        </el-tab-pane>
        <el-tab-pane label="游客测评" name="3">
          <evaluationTourist></evaluationTourist>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import { orgListScale } from "@/api/system/scale";
import referralPeople from "./components/referralPeople";
import evaluationWarning from "./components/evaluationWarning";
import evaluationTourist from "./components/evaluationTourist";
import { getStorage } from "@/utils/auth";
export default {
  components: {
    referralPeople,
    evaluationWarning,
    evaluationTourist,
  },
  data() {
    return {
      activeName: "1",
      queryParams: {
        searchValue: "",
      },
      tableData: [],
    };
  },

  methods: {
    tab(val) {
      if (val) {
        console.log(val, "父");
        this.activeName = val;
      }
    },
    search() {
      this.getList();
    },

    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },
    tabshandleClick(tab, event) {
      console.log(tab, event);
    },
  },
  mounted() {
    // this.getList();
    // if (JSON.parse(this.$route.query.tableCheckedVal)) {
    //   this.tableCheckedVal = JSON.parse(this.$route.query.tableCheckedVal);
    // }
  },
};
</script>
<style scoped></style>
