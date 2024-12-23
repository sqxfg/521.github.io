<template>
  <div class="app-container">
    <backTop backTitle="查看"></backTop>
    <div style="padding: 15px">
      <div class="top">
        <UniversalTitle :Title="'基本信息'"></UniversalTitle>
      </div>
      <el-descriptions class="el-descriptions-style" border column="2">
        <div v-for="item of labelList">
          <el-descriptions-item :label="item.label + '：'" v-if="item.value">
            {{ item.value }}
          </el-descriptions-item>
        </div>
      </el-descriptions>
      <div class="top">
        <UniversalTitle :Title="'基本信息'"></UniversalTitle>
      </div>
      <el-descriptions class="el-descriptions-style" border column="2">
        <div v-for="item of labelLists">
          <el-descriptions-item :label="item.label + '：'" v-if="item.value">
            {{ item.value }}
          </el-descriptions-item>
        </div>
      </el-descriptions>
    </div>

    <!-- <div class="_btns">
      <el-button type="primary" @click="cancel('formVal')">返回</el-button>
    </div> -->
  </div>
</template>

<script>
import { getData } from "@/api/dictionaryTable";
import { listRole } from "@/api/system/role";
export default {
  data() {
    return {
      formVal: {},
      natureList: "",
      ruleList: "",
      stageList: "",
      educationalList: "",
      roleList: [],
      labelList: [],
      labelLists: [],
    };
  },
  methods: {
    getInfo(detail) {
      console.log(detail, "ddddd");
      setTimeout((res) => {
        let that = this;
        that.roleList.forEach((item) => {
          if (item.roleId == detail.roleId.slice(0, -1)) {
            detail.roleId = item.roleName;
          }
        });

        let arr = [
          {
            label: "单位名称",
            value: that.formVal.orgName,
          },
          {
            label: "单位性质",
            value:
              that.formVal.orgNature == 0
                ? "学校"
                : that.formVal.orgNature == 1
                ? "事业单位"
                : that.formVal.orgNature == 2
                ? "企业单位"
                : that.formVal.orgNature == 3
                ? "国家行政机关"
                : that.formVal.orgNature == 4
                ? "社会组织"
                : that.formVal.orgNature == 5
                ? "心理机构"
                : that.formVal.orgNature == 6
                ? "教育局"
                : "",
          },
          {
            label: "教育阶段",
            value:
              that.formVal.stage == 0
                ? "小学"
                : that.formVal.stage == 1
                ? "初中"
                : that.formVal.stage == 2
                ? "高中"
                : that.formVal.stage == 3
                ? "大学"
                : that.formVal.stage == 4
                ? "中职"
                : that.formVal.stage == 5
                ? "高职"
                : that.formVal.stage == 6
                ? "小学+初中"
                : that.formVal.stage == 7
                ? "初中+高中"
                : that.formVal.stage == 8
                ? "小学+初中+高中"
                : "",
          },
          {
            label: "教育学制",
            value: that.formVal.educational,
          },
          {
            label: "单位地址",
            value: that.formVal.areaRegion,
          },
          {
            label: "详细地址",
            value: that.formVal.areaAddress,
          },
          {
            label: "单位简介",
            value: that.formVal.introduce,
          },
        ];
        let arr1 = [
          {
            label: "登录手机号",
            value: that.formVal.phonenumber,
          },
          {
            label: "账号归属人",
            value: that.formVal.nickName,
          },
          {
            label: "功能角色",
            value: detail.roleId,
          },
          {
            label: "是否允许创建下属单位",
            value: that.formVal.subordinateLimitation == 0 ? "是" : "否",
          },
          {
            label: "人员账号生成规则",
            value:
              that.formVal.specification == 0
                ? "自定义前缀+序列"
                : that.formVal.specification == 1
                ? "自定义前缀+年月日+序列"
                : that.formVal.specification == 2
                ? "手机号"
                : that.formVal.specification == 3
                ? "身份证号"
                : that.formVal.specification == 4
                ? "自定义人员账号"
                : that.formVal.specification == 5
                ? "自定义前缀+自定义账号"
                : "",
          },
          {
            label: "团体报告是否进行即时生成",
            value: that.formVal.reportsLimitation == 0 ? "是" : "否",
          },
          {
            label: "接听方式",
            value: that.formVal.answeringMode == 0 ? "心理专线" : "虚拟通话",
          },
          {
            label: "合同期限",
            value: that.formVal.contractPeriod,
          },
        ];
        that.labelLists = arr1;
        that.labelList = arr;
      }, 100);
    },
    cancel() {
      this.$router.go(-1);
    },
    getList() {
      getData("num_rule").then((res) => {
        this.ruleList = res.data;
      });
      getData("org_nature").then((res) => {
        this.natureList = res.data;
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
  },
  mounted() {
    let that = this;
    that.formVal = JSON.parse(that.$route.query.detail);
    that.getList();
    let data = {
      pageNum: 1,
      pageSize: 100,
    };
    listRole(data).then((res) => {
      that.roleList = res.rows;
      that.getInfo(that.formVal);
    });

    that.getInfo(that.formVal);
  },
};
</script>

<style scoped lang="scss">
.app-container {
  padding: 0;
  //   display: flex;
  //   flex-direction: column;
  //   justify-content: space-around;

  ._addInputs {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    width: 1200px;
  }

  .item {
    width: 500px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
