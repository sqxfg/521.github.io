<!-- 普通机构的单位信息 -->

<template>
  <div class="app-container">
    <div class="organInfoView">
      <UniversalTitle :Title="'基本信息'"></UniversalTitle>
      <el-divider border-style="dashed" />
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
        <el-descriptions-item label="合同期限:"
          >{{ info.contractPeriod }}
          <br />
          <span style="color: #3794fe; margin-left: 80px"
            >距离合同到期还剩{{ info.days }}</span
          >
        </el-descriptions-item>
      </el-descriptions>

      <el-divider border-style="dashed" />
      <div v-show="!isedit" style="position: relative">
        <div class="block-title" @click="toedit">
          <el-icon
            class="iconM_R"
            style="margin-right: 5px"
            size="20"
            color="#3794FE"
          >
            <edit />
          </el-icon>
          修改
        </div>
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
        </el-descriptions>
      </div>
      <div style="position: relative" v-show="isedit">
        <el-form
          label-width="150px"
          :model="info"
          class="_addInputs"
          ref="formVal"
          :rules="rules"
        >
          <el-form-item prop="areaRegion" label="单位地址 : ">
            <el-cascader
              placeholder="请选择单位地址"
              v-model="info.areaCode"
              :options="options"
              class="_inputWidth"
              @change="handleChange"
            >
            </el-cascader>
          </el-form-item>
          <el-form-item prop="areaAddress" label="详细地址 : ">
            <el-input
              class="_inputWidth"
              v-model="info.areaAddress"
              placeholder="请输入详细地址"
              type="textarea"
              maxlength="500"
            />
          </el-form-item>
          <el-form-item prop="introduce" label="单位简介 : ">
            <el-input
              class="_inputWidth"
              v-model="info.introduce"
              placeholder="请输入单位简介"
              type="textarea"
              maxlength="500"
            />
          </el-form-item>
        </el-form>
        <div class="bottom-title">
          <el-button @click="canceledit">取消</el-button>
          <el-button type="primary" @click="submit">保存</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  getOrganizationalDetail,
  getOrgTree,
  saveOrganizational,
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
const { proxy } = getCurrentInstance();
const rules = {
  areaRegion: [{ required: true, message: "请选择单位地址", trigger: "blur" }],
  areaAddress: [{ required: true, message: "请输入详细地址", trigger: "blur" }],
  introduce: [{ required: true, message: "请输入单位简介", trigger: "blur" }],
};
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
function submit() {
  proxy.$refs.formVal.validate((valid, fields) => {
    if (valid) {
      info.value.areaCode = info.value.areaCode.join("-");
      saveOrganizational(info.value).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess("修改成功");
          isedit.value = false;
        } else {
          proxy.$modal.msgError(res.msg);
        }
      });
    }
  });
}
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
  areaRegion = areaRegion.join("-");
  info.value.areaRegion = areaRegion;
}
function toedit() {
  isedit.value = true;
  info.value.areaCode = info.value.areaCode.split("-");
}
function canceledit() {
  isedit.value = false;
}
function getDetail() {
  let orgId = getStorage("orgId");
  getOrganizationalDetail(orgId).then((res) => {
    info.value = res.data;
    let start = info.value.contractPeriod.split("~")[0].split("-");
    let end = info.value.contractPeriod.split("~")[1].split("-");
    let days =
      (new Date(end[0], end[1] - 1, end[2]) -
        new Date(start[0], start[1] - 1, start[2])) /
      (24 * 3600 * 1000);
    let years = Math.floor(days / 365);
    let months = Math.floor((days - years * 365) / 30);
    let days2 = Math.floor(days - years * 365 - months * 30);
    info.value.days = `${years}年${months}月${days2}天`;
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
  //   margin-left: 120px;
  .container-title {
    margin-top: 15px;
  }
  .container-title::before {
    content: " ";
    display: inline-block;
    width: 5px;
    height: 25px;
    border-radius: 5px;
    background: #3794fe;
    vertical-align: middle;
    margin-right: 5px;
  }
  .block-title {
    position: absolute;
    color: #3794fe;
    right: 50px;
    top: 0px;
    cursor: pointer;
    display: flex;
    align-items: center;
  }
  .bottom-title {
    margin-top: 50px;
    text-align: center;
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
