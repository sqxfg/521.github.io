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
          <!-- {{ info.orgNature }} -->
          <span v-if="info.orgNature == 0">学校</span>
          <span v-if="info.orgNature == 1">事业单位</span>
          <span v-if="info.orgNature == 2">企业单位</span>
          <span v-if="info.orgNature == 3">国家行政机关</span>
          <span v-if="info.orgNature == 4">政府单位</span>
          <span v-if="info.orgNature == 5">心理机构</span>
          <span
            v-if="
              info.orgNature != 1 &&
              info.orgNature != 2 &&
              info.orgNature != 3 &&
              info.orgNature != 4 &&
              info.orgNature != 5 &&
              info.orgNature != 0
            "
            >{{ info.orgNature }}</span
          >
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
          ref="formValss"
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
    <!-- 系统基础设置 -->
    <el-dialog
      :title="title1"
      v-model="open1"
      width="1000px"
      style="text-align: center"
      :show-close="false"
      :close-on-click-modal="false"
      append-to-body
    >
      <div>
        <el-form
          label-width="150px"
          :model="info"
          class="_addInputs"
          ref="formRef"
          :rules="formrules"
        >
          <el-form-item prop="orgName" label="单位名称 : ">
            {{ info.orgName }}
          </el-form-item>
          <el-form-item prop="orgNature" label="单位性质 : ">
            <span v-if="info.orgNature == 0">学校</span>
            <span v-if="info.orgNature == 1">事业单位</span>
            <span v-if="info.orgNature == 2">企业单位</span>
            <span v-if="info.orgNature == 3">国家行政机关</span>
            <span v-if="info.orgNature == 4">政府单位</span>
            <span v-if="info.orgNature == 5">心理机构</span>
            <span
              v-if="
                info.orgNature != 1 &&
                info.orgNature != 2 &&
                info.orgNature != 3 &&
                info.orgNature != 4 &&
                info.orgNature != 5 &&
                info.orgNature != 0
              "
              >{{ info.orgNature }}</span
            >
          </el-form-item>
          <el-form-item
            prop="stage"
            v-if="info.orgNature == 0 || info.orgNature == '学校'"
            label="教育阶段 : "
          >
            <el-select
              placeholder="请选择教育阶段"
              v-model="info.stage"
              @change="changeStage"
              :disabled="stage"
              class="_inputWidth"
            >
              <el-option
                :label="item.dictLabel"
                :value="item.dictValue"
                v-for="(item, index) of stageList"
                :key="index"
              />
            </el-select>
          </el-form-item>
          <el-form-item
            prop="educational"
            v-if="info.orgNature == 0 || info.orgNature == '学校'"
            label="教育学制 : "
          >
            <el-select
              placeholder="请选择教育学制"
              v-model="info.educational"
              class="_inputWidth"
              :disabled="educational"
            >
              <el-option
                :label="item.label"
                :value="item.value"
                v-for="(item, index) of educationalList"
                :key="index"
              />
            </el-select>
          </el-form-item>
          <el-form-item prop="specification" label="人员账号生成规则 : ">
            <el-select
              placeholder="请选择生成规则"
              v-model="info.specification"
              class="_inputWidth"
              @change="changeRule"
              :disabled="specification"
            >
              <el-option
                :label="item.dictLabel"
                :value="item.dictValue"
                v-for="(item, index) of ruleList"
                :key="index"
              />
            </el-select>
          </el-form-item>
          <el-form-item
            prop="namePrefix"
            v-if="showRuleInput && info.orgNature !== '5'"
            label="自定义前缀 : "
          >
            <el-input
              class="_inputWidth"
              :disabled="namePrefix"
              v-model="info.namePrefix"
              placeholder="请输入自定义前缀"
              onkeyup="value=value.replace(/[^a-zA-Z0-9]/g, '')"
            />
          </el-form-item>
          <el-form-item prop="areaRegion" label="单位地址 : ">
            <el-cascader
              v-if="!info.areaRegion"
              placeholder="请选择单位地址"
              v-model="info.AreaCode"
              :options="options"
              class="_inputWidth"
              @change="handleChange"
            >
            </el-cascader>
            <div v-else>
              {{ info.areaRegion }}
            </div>
          </el-form-item>
          <el-form-item prop="areaAddress" label="详细地址 : ">
            <el-input
              :disabled="areaAddress"
              class="_inputWidth"
              v-model="info.areaAddress"
              placeholder="请输入详细地址"
              type="textarea"
              maxlength="500"
            />
          </el-form-item>
        </el-form>
        <div class="f-text">
          <div style="font-size: 18px">
            人员账号生成规则设定后不可进行修改，请谨慎设定
          </div>
          <div style="margin: 20px 0">
            自定义人员账号：系统人员账号可根据自己单位的情况进行手动输入/导入
          </div>
          <div style="margin: 20px 0">
            自定义前缀+自定义账号：此方式需在配置界面配置好前缀字符，后期在添加或导入人员时会在您填写的账号前自动添加该前缀字符
          </div>
          <div style="margin: 20px 0">
            自定义前缀+序列：此方式需在配置界面配置好前缀字符，后期在添加或导入人员时系统会自动为您进行序列编码，您无需填写账号
          </div>
          <div style="margin: 20px 0">
            自定义前缀+年月日+序列：此方式需在配置界面配置好前缀字符，后期在添加或导入人员时系统会自动为您编写当前日期+序列编码为您生成账号
          </div>
          <div style="margin: 20px 0">
            手机号/身份证号：此方式需在添加或导入人员时完善手机号/身份证号作为人员登录账号
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="shaohou">稍后设置</el-button>
          <el-button type="primary" @click="exportsReport">
            保存设置
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
// 小学 教育学制
const educationalList0 = ref([
  { value: "六年制", label: "六年制" },
  { value: "五年制", label: "五年制" },
]);
// 初中 教育学制
const educationalList1 = ref([
  { value: "三年制", label: "三年制" },
  { value: "四年制", label: "四年制" },
]);
// 高中 教育学制
const educationalList2 = ref([{ value: "三年制", label: "三年制" }]);
// 大学教育学制
const educationalList3 = ref([
  { value: "三年制", label: "三年制" },
  { value: "四年制", label: "四年制" },
  { value: "五年制", label: "五年制" },
]);
// 中职教育学制
const educationalList4 = ref([
  { value: "三年制", label: "三年制" },
  { value: "五年制", label: "五年制" },
]);
// 高职教育学制
const educationalList5 = ref([
  { value: "三年制", label: "三年制" },
  { value: "五年制", label: "五年制" },
]);
// 小学 + 初中 教育学制
const educationalList6 = ref([
  { value: "六三制", label: "六三制" },
  { value: "五四制", label: "五四制" },
]);
// 初中 + 高中 教育学制
const educationalList7 = ref([
  { value: "三三制", label: "三三制" },
  { value: "四三制", label: "四三制" },
]);
// 小学 + 初中 + 高中教育学制
const educationalList8 = ref([
  { value: "六三三制", label: "六三三制" },
  { value: "五四三制", label: "五四三制" },
]);
import useUserStore from "@/store/modules/user";
const router = useRouter();
import {
  getOrganizationalDetail,
  getOrgTree,
  saveOrganizational,
} from "@/api/system/orgAnizational";
import { getStorage } from "@/utils/auth";
import { getData } from "@/api/dictionaryTable";
import { computed, nextTick, ref } from "vue";
import city from "@/assets/city/code.json";
const size = ref("medium");
const info = ref({});
const stageList = ref("");
const educationalList = ref("");
const orgTree = ref("");
const natureList = ref([]);
const showRuleInput = ref(false);
const ruleList = ref("");
const formRef = ref(null);
const formValss = ref({});
const isedit = ref(false);
const options = ref(city);
const stage = ref(false);
const educational = ref(false);
const specification = ref(false);
const namePrefix = ref(false);
const areaRegion = ref(false);
const areaAddress = ref(false);
const dataList = ref({
  orgName: undefined,
  orgNature: undefined,
  stage: undefined,
  educational: undefined,
  specification: undefined,
  namePrefix: undefined,
  AreaCode: undefined,
  areaRegion: undefined,
  areaAddress: undefined,
});
const open1 = ref(false);
const title1 = ref("系统基础设置");
const { proxy } = getCurrentInstance();

const formrules = {
  stage: [{ required: true, message: "请选择教育学制", trigger: "blur" }],
  educational: [{ required: true, message: "请选择教育学制", trigger: "blur" }],
  specification: [
    {
      required: true,
      message: "请选择人员账号生成规则",
      trigger: "blur",
    },
  ],
  namePrefix: [
    { required: true, message: "请输入自定义前缀", trigger: "blur" },
  ],
  areaRegion: [{ required: true, message: "请选择单位地址", trigger: "blur" }],
  areaAddress: [{ required: true, message: "请输入详细地址", trigger: "blur" }],
};
const rules = {
  areaRegion: [{ required: true, message: "请选择单位地址", trigger: "blur" }],
  areaAddress: [{ required: true, message: "请输入详细地址", trigger: "blur" }],
  introduce: [{ required: true, message: "请输入单位简介", trigger: "blur" }],
};
onMounted(() => {
  useUserStore()
    .getInfo()
    .then((res) => {
      let roleId = res.user.roleId;
      //信息完善
      let perfectInfoFlag = res.user.org.perfectInfoFlag;
      if (
        (roleId == "118" ||
          roleId == "102" ||
          roleId == "5e3b8094ce7b46239891828f34049a72" ||
          roleId == "b4576ce601564116bf91d67a0c6fe775") &&
        perfectInfoFlag == "0"
      ) {
        open1.value = true;
      } else {
        open1.value = false;
      }
    });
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
const shaohou = () => {
  proxy.$router.push({
    path: "/",
    query: { displayflag: 1 },
  });
};
const changeRule = (e) => {
  if (e == 1 || e == 0 || e == 5) {
    showRuleInput.value = true;
  } else {
    showRuleInput.value = false;
  }
};
const changeStage = (e) => {
  if (e === "0") {
    educationalList.value = educationalList0.value;
  } else if (e === "1") {
    educationalList.value = educationalList1.value;
  } else if (e === "2") {
    educationalList.value = educationalList2.value;
  } else if (e === "3") {
    educationalList.value = educationalList3.value;
  } else if (e === "4") {
    educationalList.value = educationalList4.value;
  } else if (e === "5") {
    educationalList.value = educationalList5.value;
  } else if (e === "6") {
    educationalList.value = educationalList6.value;
  } else if (e === "7") {
    educationalList.value = educationalList7.value;
  } else if (e === "8") {
    educationalList.value = educationalList8.value;
  } else {
  }
  info.educational = "";
};
const exportsReport = () => {
  //   console.log(info.value);
  proxy.$refs.formRef.validate((valid, fields) => {
    if (valid) {
      saveOrganizational(info.value).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess("保存成功");
          open1.value = false;
        } else {
          proxy.$modal.msgError(res.msg);
        }
      });
    }
  });
};
function submit() {
  proxy.$refs.formValss.validate((valid, fields) => {
    if (valid) {
      let data = {
        areaRegion: info.value.areaRegion,
        areaCode: info.value.areaCode.join("-"),
        areaAddress: info.value.areaAddress,
        introduce: info.value.introduce,
        orgId: info.value.orgId,
      };
      //   info.value.areaCode = info.value.areaCode.join("-");
      saveOrganizational(data).then((res) => {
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
  proxy.resetForm("formValss");
  getDetail();
}
function getDetail() {
  let orgId = getStorage("orgId");
  getOrganizationalDetail(orgId).then((res) => {
    info.value = res.data;
    // dataList.value = res.data;
    if (info.value.stage) {
      stage.value = true;
    }
    if (info.value.educational) {
      educational.value = true;
    }
    if (info.value.specification) {
      specification.value = true;
    }
    if (info.value.namePrefix) {
      namePrefix.value = true;
    }
    if (info.value.areaRegion) {
      areaRegion.value = true;
    }
    if (info.value.areaAddress) {
      areaAddress.value = true;
    }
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
      //   stageList.value.forEach((item) => {
      //     if (item.dictValue == info.value.stage) {
      //       info.value.stage = item.dictLabel;
      //     }
      //   });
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
      //   natureList.value.forEach((item) => {
      //     if (item.dictValue == info.value.orgNature) {
      //       info.value.orgNature = item.dictLabel;
      //     }
      //   });
    });
  });
}
nextTick(() => {
  getDetail();
});
</script>

<style lang="scss">
.organInfoView {
  margin-top: 20px;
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
.f-text {
  text-align: left;
  background-color: #ebf5ff;
  border: 2px solid #9fceff;
  width: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
}
.dialog-footer {
  display: flex;
  justify-content: center;
}
</style>
