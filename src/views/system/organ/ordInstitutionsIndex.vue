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
        <el-descriptions-item label="合同期限:">{{
          info.contractPeriod
        }}</el-descriptions-item>
      </el-descriptions>

      <el-divider border-style="dashed" />
      <div style="position: relative">
        <div class="block-title" @click="toedit">编辑信息</div>
        <el-descriptions
          :column="1"
          label-align="right"
          direction="horizontal"
          :style="blockMargin"
        >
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
        </el-descriptions>
      </div>
      <el-divider border-style="dashed" v-show="isedit" />
      <div style="position: relative" v-show="isedit">
        <div class="block-title">
          <span @click="canceledit">取消</span>
          <span style="margin-left: 30px">保存</span>
        </div>
        <el-descriptions
          :column="1"
          label-align="right"
          direction="horizontal"
          :style="blockMargin"
        >
          <el-descriptions-item label="单位地址:">
            <el-cascader
              placeholder="请选择单位地址"
              v-model="formVal.AreaCode"
              :options="options"
              class="_inputWidth"
              @change="handleChange"
            >
            </el-cascader>
          </el-descriptions-item>
          <el-descriptions-item label="详细地址:">
            <el-input
              class="_inputWidth"
              v-model="formVal.orgName"
              placeholder="请输入详细地址"
          /></el-descriptions-item>
          <el-descriptions-item label="单位简介:">
            <el-input
              class="_inputWidth"
              v-model="formVal.areaAddress"
              placeholder="请输入单位简介"
              type="textarea"
              :rows="5"
              maxlength="500"
          /></el-descriptions-item>
        </el-descriptions>
      </div>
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
import city from "@/assets/city/code.json";
const size = ref("medium");
const info = ref({});
const stageList = ref("");
const educationalList = ref("");
const orgTree = ref("");
const natureList = ref([]);
const ruleList = ref("");
const isedit = ref(false);
const options = ref(city);
const formVal = reactive({
  AreaCode: "",
  orgName: "",
  areaAddress: "",
});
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
function handleChange(value) {
  let areaRegion = [];
  options.value.forEach((item) => {
    if (value[0] == item.value) {
      areaRegion.push(item.label);
    }
    if (value[1]) {
      item.children.forEach((item2) => {
        if (value[1] == item2.value) {
          areaRegion.push(item2.label);
        }
        if (value[2]) {
          item2.children.forEach((item3) => {
            if (value[2] == item3.value) {
              areaRegion.push(item3.label);
            }
          });
        }
      });
    }
  });
  formVal.areaRegion = value.join("-");
  console.log(formVal.areaRegion, "areaRegion");
}
function toedit() {
  isedit.value = true;
}
function canceledit() {
  isedit.value = false;
}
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
  .block-title {
    position: absolute;
    color: #00bfbf;
    right: 50px;
    top: 0px;
    cursor: pointer;
  }
  .el-descriptions__table tr {
    display: flex;
    padding: 10px;
  }
  ._inputWidth {
    width: 400px !important;
  }
  .el-descriptions__label {
    font-size: 15px;
    color: #666;
  }
}
</style>
