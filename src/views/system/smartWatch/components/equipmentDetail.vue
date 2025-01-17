<template>
  <div class="app-container">
    <backTop backTitle="查看"></backTop>
    <div style="padding: 15px">
      <div class="top">
        <UniversalTitle :Title="'设备信息'"></UniversalTitle>
      </div>
      <el-descriptions class="el-descriptions-style" border column="2">
        <div v-for="item of labelList">
          <el-descriptions-item :label="item.label + '：'" v-if="item.value">
            {{ item.value }}
          </el-descriptions-item>
        </div>
      </el-descriptions>
      <div>
        <el-button type="primary" @click="lookup">查找设备</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import { deviceDetail } from "@/api/system/smartWatch";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "equipmentDetail",
  data() {
    return {
      labelList: [],
      formVal: {},
    };
  },
  mounted() {
    this.formVal = JSON.parse(this.$route.query.detail);
    this.getList();

    let arr = [
      {
        label: "设备昵称",
        value: this.formVal.name,
      },
      {
        label: "ICCID",
        value: this.formVal.iccid,
      },
      {
        label: "MAC",
        value: this.formVal.mac,
      },
      {
        label: "更新时间",
        value: this.formVal.updateTime,
      },
      {
        label: "设备状态",
        value:
          this.formVal.onOff == 1
            ? "在线"
            : this.formVal.onOff == 2
            ? "离线"
            : this.formVal.onOff == -1
            ? "无意义"
            : "",
      },
      {
        label: "设备电量",
        value: this.formVal.battery,
      },
      {
        label: "设备位置",
        value: this.formVal.position,
      },
      {
        label: "所属组织",
        value: this.formVal.strName,
      },
      {
        label: "单位性质",
        value: this.formVal.orgNature,
      },
      {
        label: "绑定人员",
        value: this.formVal.orgNature,
      },
      {
        label: "绑定账号",
        value: this.formVal.nickName,
      },
      {
        label: "激活状态",
        value: this.formVal.activationStatus == 0 ? "未激活" : "已激活",
      },
      {
        label: "激活时间",
        value: this.formVal.activationTime,
      },
    ];
    this.labelList = arr;
  },
  methods: {
    lookup() {},
    getList() {},
  },
};
</script>
<style scoped>
.app-container {
  padding: 0;
}
.top {
  display: flex;
  align-items: center;
  padding: 20px;
  padding-bottom: 0px;
  .span {
    width: 10px;
    height: 24px;
    background-color: #00bfbf;
  }
  .title {
    width: 280px;
    margin-left: 10px;
    font-size: 20px;
  }
}
.flex-box {
  display: flex;
  flex-direction: row;
  width: 100%;
  flex-wrap: wrap;
  .flex-item {
    width: 20%;
    padding: 20px;
    margin-bottom: 20px;
  }
}
</style>
