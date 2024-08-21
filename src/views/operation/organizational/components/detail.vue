<template>
  <div class="app-container">
    <div>
      <el-descriptions title="基本信息">
        <el-descriptions-item label="单位名称">{{
          formVal.orgName
        }}</el-descriptions-item>
        <el-descriptions-item label="单位性质">
          <span v-for="item of natureList">
            <span v-if="formVal.orgNature == item.dictValue">{{
              item.dictLabel
            }}</span>
          </span>
        </el-descriptions-item>
        <el-descriptions-item label="教育阶段" v-if="formVal.orgNature == 0">
          <span v-for="item of stageList">
            <span v-if="formVal.stage == item.dictValue">{{
              item.dictLabel
            }}</span>
          </span>
        </el-descriptions-item>
        <el-descriptions-item
          label="教育学制"
          v-if="formVal.orgNature == 0 && formVal.educational"
        >
          {{ formVal.educational }}
        </el-descriptions-item>
        <el-descriptions-item label="单位地址">{{
          formVal.areaRegion
        }}</el-descriptions-item>
        <el-descriptions-item label="详细地址">{{
          formVal.areaAddress
        }}</el-descriptions-item>
        <el-descriptions-item label="单位简介">
          <el-tooltip
            effect="dark"
            :content="formVal.introduce"
            placement="top-start"
          >
            <div class="item">
              {{ formVal.introduce }}
            </div>
          </el-tooltip>
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div>
      <el-descriptions title="账号设置">
        <el-descriptions-item label="登录手机号">{{
          formVal.phonenumber
        }}</el-descriptions-item>
        <el-descriptions-item label="账号归属人">{{
          formVal.nickName
        }}</el-descriptions-item>
        <el-descriptions-item label="功能角色">
          <span v-for="item of roleList">
            <span v-if="formVal.roleId.slice(0, -1) == item.roleId">{{
              item.roleName
            }}</span>
          </span>
        </el-descriptions-item>
        <el-descriptions-item v-if="formVal.orgNature !== '5'" label="是否允许创建下属单位">{{
          formVal.subordinateLimitation == "0" ? "是" : "否"
        }}</el-descriptions-item>
        <el-descriptions-item
          label="允许创建下属层级"
          v-if="formVal.subordinateLimitation == '0'"
          >{{ formVal.subordinateLevel }}</el-descriptions-item
        >
        <el-descriptions-item
          label="允许创建下属个数"
          v-if="formVal.subordinateLimitation == '0'"
          >{{ formVal.subordinateNum }}</el-descriptions-item
        >
        <el-descriptions-item v-if="formVal.orgNature !== '5'" label="人员账号生成规则">
          <span v-for="item of ruleList">
            <span v-if="formVal.specification == item.dictValue">{{
              item.dictLabel
            }}</span>
          </span>
        </el-descriptions-item>
        <el-descriptions-item
          label="人员账号前缀"
          v-if="
            formVal.specification === '0' ||
            formVal.specification === '1' ||
            formVal.specification === '5'
          "
          >{{ formVal.namePrefix }}</el-descriptions-item
        >
        <el-descriptions-item v-if="formVal.orgNature !== '5'" label="团体报告是否进行即时生成">{{
          formVal.reportsLimitation == "0" ? "是" : "否"
        }}</el-descriptions-item>
        <el-descriptions-item v-if="formVal.orgNature !== '5'" label="接听方式">{{
          formVal.answeringMode == "0" ? "心理专线" : "虚拟通话"
        }}</el-descriptions-item>
        <el-descriptions-item label="合同期限">{{
          formVal.contractPeriod
        }}</el-descriptions-item>
      </el-descriptions>
    </div>

    <div class="_btns">
      <el-button type="primary" @click="cancel('formVal')">返回</el-button>
    </div>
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
    };
  },
  methods: {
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
      let data = {
        pageNum: 1,
        pageSize: 100,
      };
      listRole(data).then((res) => {
        this.roleList = res.rows;
      });
    },
  },
  mounted() {
    this.getList();
    this.formVal = JSON.parse(this.$route.query.detail);
  },
};
</script>

<style scoped lang="scss">
.app-container {
  display: flex;
  flex-direction: column;
  justify-content: space-around;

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
