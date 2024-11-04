<!-- 普通机构的单位信息 -->

<template>
  <div class="app-container">
    <div class="organInfoView">
      <el-descriptions
        :column="1"
        label-align="right"
        direction="horizontal"
        :style="blockMargin"
      >
        <el-descriptions-item label="单位名称:">{{
          info.orgName
        }}</el-descriptions-item>
        <el-descriptions-item label="上级单位:" v-if="info.parentName">
          {{ info.parentName }}
        </el-descriptions-item>
        <el-descriptions-item label="单位性质:">
          {{ info.orgNature }}
        </el-descriptions-item>
        <el-descriptions-item
          label="教育阶段:"
          v-if="info.orgNature === '学校'"
        >
          {{ info.stage }}
        </el-descriptions-item>
        <el-descriptions-item
          label="教育学制:"
          v-if="info.orgNature === '学校'"
        >
          {{ info.educational }}
        </el-descriptions-item>
        <el-descriptions-item label="人员账号生成规则:">
          <span v-for="item of ruleList">
            <span v-if="info.specification === item.dictValue">{{
              item.dictLabel
            }}</span>
          </span>
        </el-descriptions-item>
        <el-descriptions-item
          label="人员账号前缀:"
          v-if="
            info.specification === '0' ||
            info.specification === '1' ||
            info.specification === '5'
          "
        >
          {{ info.namePrefix }}
        </el-descriptions-item>
        <el-descriptions-item label="单位地址:">{{
          info.areaRegion
        }}</el-descriptions-item>
        <el-descriptions-item label="详细地址:">{{
          info.areaAddress
        }}</el-descriptions-item>
        <el-descriptions-item label="单位简介:">{{
          info.introduce
        }}</el-descriptions-item>
        <!-- <el-descriptions-item label="心理咨询热线:">{{info.hotline}}</el-descriptions-item> -->
        <el-descriptions-item label="合同期限:">{{
          info.contractPeriod
        }}</el-descriptions-item>
      </el-descriptions>
    </div>
  </div>
</template>

<script setup>
import {
  getOrganizationalDetail,
  getOrgTree,
} from "@/api/system/orgAnizational";
import { getStorage } from "@/utils/auth";
import { getData } from "@/api/dictionaryTable";
import { computed, nextTick } from "vue";
const size = ref("medium");
const info = ref({});
const stageList = ref("");
const educationalList = ref("");
const orgTree = ref("");
const natureList = ref([]);
const ruleList = ref("");

const blockMargin = computed(() => {
  const marginMap = {
    large: "32px",
    default: "28px",
    small: "24px",
  };
  return {
    marginTop: marginMap[size.value] || marginMap.default,
  };
});

function getDetail() {
  let orgId = getStorage("orgId");
  getOrganizationalDetail(orgId).then((res) => {
    info.value = res.data;
    // getOrgTree(localStorage.getItem("orgId")).then(res => {
    // 	orgTree.value = res.data
    // })

    //
    getData("num_rule").then((res) => {
      ruleList.value = res.data;
    });

    //教育阶段
    getData("org_stage").then((res) => {
      stageList.value = res.data;
      stageList.value.forEach((item) => {
        if (item.dictValue == info.value.stage) {
          info.value.stage = item.dictLabel;
        }
      });
    });
    // //学制
    // getData("org_educational").then(res => {
    // 	educationalList.value = res.data
    // 	educationalList.value.forEach(item => {
    //
    // 		if (item.dictValue == info.value.educational) {
    // 			info.value.educational = item.dictLabel
    // 		}
    // 	})
    // })
    getData("org_nature").then((res) => {
      natureList.value = res.data;
      natureList.value.forEach((item) => {
        if (item.dictValue == info.value.orgNature) {
          info.value.orgNature = item.dictLabel;
        }
      });
    });
  });
}
getDetail();
</script>

<style lang="scss">
.organInfoView {
  margin-left: 120px;

  .el-descriptions__table tr {
    display: flex;
    padding: 10px;
  }

  .el-descriptions__label {
    font-size: 15px;
    color: #666;
  }
}
</style>
