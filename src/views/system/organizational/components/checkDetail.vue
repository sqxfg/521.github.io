<template>
  <el-drawer
    size="25%"
    v-model="isShow"
    title="查看"
    direction="rtl"
    @closed="beforeClose"
    @open="open"
    modal-class="custom-drawer-modal"
    class="el-drawer-pr"
  >
    <div class="el-drawer-line"></div>
    <div style="margin-top: 20px">
      <UniversalTitle :Title="'账号信息'"></UniversalTitle>
      <el-form label-width="155px" class="el-form-height" label-position="left">
        <el-form-item label="用户名 :">
          {{ detailRow.userName }}
        </el-form-item>
        <el-form-item label="使用人姓名 :">
          {{ detailRow.nickName }}
        </el-form-item>
        <el-form-item label="手机号 :">
          {{ detailRow.phonenumber }}
        </el-form-item>
        <el-form-item label="人员账号生成规则 :">
          <span v-for="item of ruleList">
            <span v-if="detailRow.specification == item.dictValue">{{
              item.dictLabel
            }}</span>
          </span>
        </el-form-item>
        <el-form-item
          label="人员账号前缀 :"
          v-if="
            detailRow.specification === '0' ||
            detailRow.specification === '1' ||
            detailRow.specification === '5'
          "
        >
          {{ detailRow.namePrefix }}
        </el-form-item>
        <el-form-item label="创建者 :">
          {{ detailRow.createBy }}
        </el-form-item>
      </el-form>
    </div>
    <div>
      <UniversalTitle :Title="'单位信息'"></UniversalTitle>
      <el-form label-width="155px" class="el-form-height" label-position="left">
        <el-form-item label="单位性质 :">
          <div v-for="(item, index) in natureList">
            <div v-if="item.dictValue == detailRow.orgNature">
              {{ item.dictLabel }}
            </div>
          </div>
        </el-form-item>
        <el-form-item label="教育阶段 :" v-if="detailRow.orgNature == 0">
          <div v-for="(item, index) in stageList">
            <div v-if="item.dictValue == detailRow.stage">
              {{ item.dictLabel }}
            </div>
          </div>
        </el-form-item>
        <el-form-item label="教育学制 :" v-if="detailRow.orgNature == 0">
          {{ detailRow.educational }}
        </el-form-item>
        <el-form-item label="单位名称 :">
          {{ detailRow.orgName }}
        </el-form-item>
        <el-form-item label="单位地址 :">
          {{ detailRow.areaRegion }}
        </el-form-item>
        <el-form-item label="详细地址 :">
          <div class="textStyle">
            <el-tooltip
              class="item"
              effect="dark"
              :content="detailRow.areaAddress"
              placement="top-start"
            >
              {{ detailRow.areaAddress }}
            </el-tooltip>
          </div>
        </el-form-item>
        <el-form-item label="单位人数 :">
          {{ detailRow.userNum }}
        </el-form-item>
        <el-form-item label="上级组织 :">
          <div v-for="(item, index) in orgTree">
            <div v-if="item.orgId == detailRow.parentId">
              {{ item.orgName }}
            </div>
          </div>
        </el-form-item>
        <el-form-item label="注册时间 :">
          {{ detailRow.createTime }}
        </el-form-item>
        <el-form-item label="合同期限 :">
          {{ detailRow.contractPeriod }}
        </el-form-item>
        <el-form-item label="单位简介 :">
          <div class="textStyle">
            <el-tooltip
              class="item"
              effect="dark"
              :content="detailRow.introduce"
              placement="top-start"
            >
              {{ detailRow.introduce }}
            </el-tooltip>
          </div>
        </el-form-item>
      </el-form>
    </div>
    <div>
      <UniversalTitle :Title="'编辑日志'"></UniversalTitle>
      <div class="_timeline">
        <el-timeline>
          <el-timeline-item
            v-for="(activity, index) in activities"
            :key="index"
            :timestamp="activity.operTime"
          >
            {{ activity.jsonResult }}
          </el-timeline-item>
        </el-timeline>
      </div>
    </div>
  </el-drawer>
</template>

<script>
import { getOrgTree, getUpdateRecord } from "@/api/system/orgAnizational";
import { getData } from "@/api/dictionaryTable";
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
export default {
  data() {
    return {
      isShow: false,
      orgTree: "",
      activities: "",
      ruleList: "",
      stageList: "",
      educationalList: "",
    };
  },

  components: {
    UniversalTitle,
  },

  props: ["checkDetail", "detailRow", "natureList"],
  methods: {
    open() {
      // 编辑日志
      getUpdateRecord(this.detailRow.orgId).then((res) => {
        this.activities = res.data;
      });

      getOrgTree(localStorage.getItem("orgId")).then((res) => {
        this.orgTree = res.data;
      });
      getData("num_rule").then((res) => {
        this.ruleList = res.data;
      });
      //教育阶段
      getData("org_stage").then((res) => {
        this.stageList = res.data;
      });
      // //学制
      // getData("org_educational").then(res => {
      // 	this.educationalList = res.data
      // })
    },
    beforeClose() {
      this.$parent.checkDetail = false;
    },
  },
  watch: {
    checkDetail(val) {
      console.log(this.detailRow);
      this.isShow = val;
    },
  },
};
</script>

<style scoped>
.textStyle {
  width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

._timeline {
  height: 500px;
  overflow-y: auto;
  padding: 10px;
}

:deep(.el-drawer) {
  height: 100% !important;
}

:deep(.el-form-item__content) {
  width: 200px;
}

._everyForm {
  display: flex;
  justify-content: space-between;
  width: 80%;
  flex-wrap: wrap;
  margin-left: 50px;
}

._bodyContent {
  padding: 30px;
}
</style>
