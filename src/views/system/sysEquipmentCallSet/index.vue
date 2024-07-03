<template>
  <div class="app-container">
    <div class="main-box">
      <div class="itembox" v-for="(item, index) in recordlist" :key="index">
        <div class="top">
          <div class="span"></div>
          <div class="title">{{ item.title }}</div>
          <!-- <div v-if="item.disabled" class="text" @click="editfun(item)">
            编辑
          </div> -->
          <el-button
            type="primary"
            plain
            v-if="item.disabled"
            @click="editfun(item)"
            >编辑</el-button
          >
        </div>
        <div class="text-p">
          {{ item.text }}
        </div>
        <div class="value">
          <span>预警值 ：</span>
          <el-input
            v-model="item.value"
            style="width: 100px"
            @input="changeValue(item)"
            :disabled="item.disabled"
          >
          </el-input>
          <span style="margin-left: 5px">分钟</span>
          <!-- <span
            v-if="!item.disabled"
            style="color: #00bfbf; cursor: pointer; margin-left: 80px"
            @click="savefun(item)"
            >保存</span
          > -->
          <el-button
            type="primary"
            plain
            style="margin-left: 80px"
            v-if="!item.disabled"
            @click="savefun(item)"
            >保存</el-button
          >
        </div>
      </div>
      <div class="itembox">
        <div class="top">
          <div class="span"></div>
          <div class="title">默认通话方式</div>
          <!-- <div v-if="disabled" class="text" @click="editfun1">编辑</div> -->
          <el-button type="primary" plain v-if="disabled" @click="editfun1"
            >编辑</el-button
          >
        </div>
        <div class="value">
          <span>专线电话</span>
          <span style="margin-left: 155px">默认方式：</span>
          <el-select
            v-model="queryParams.defaultCallWay"
            placeholder="请选择"
            style="width: 100px"
            :disabled="disabled"
          >
            <el-option
              :label="item.dictLabel"
              :value="item.dictValue"
              v-for="(item, index) of modeList"
              :key="index"
            />
          </el-select>
        </div>
        <div class="value">
          <span>专线电话配置数量</span>
          <span style="margin-left: 100px">配置数量：</span>
          <el-select
            v-model="queryParams.defaultPhoneNum"
            placeholder="请选择"
            style="width: 100px"
            :disabled="disabled"
          >
            <el-option label="1" value="1"></el-option>
            <el-option label="2" value="2"></el-option>
            <el-option label="3" value="3"></el-option>
          </el-select>
          <!-- <span
            v-if="!disabled"
            style="color: #00bfbf; cursor: pointer; margin-left: 80px"
            @click="savefun1"
            >保存</span
          > -->
          <el-button
            type="primary"
            plain
            style="margin-left: 80px"
            v-if="!disabled"
            @click="savefun1"
            >保存</el-button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  getSysEquipmentCallSetInfo,
  CallSetEdit,
} from "@/api/system/callRecord";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
// import { tr } from "element-plus/es/locale/index.js";
export default {
  name: "orgEquipmentCallRecord",
  data() {
    return {
      modeList: [],
      disabled: true,
      queryParams: {
        id: "",
        psyplatTimeWarn: "",
        orgTimeWarn: "",
        defaultGiveTime: "",
        defaultCallWay: "",
        defaultPhoneNum: "",
      },
      recordlist: [
        {
          title: "平台通话每月预警值",
          text: "当平台通话总时长高于预警值时将会进行短信提醒；默认短信发送至超级管理员",
          value: "",
          psyplatTimeWarn: "1",
          disabled: true,
        },
        {
          title: "平台通话剩余预警值",
          text: "当平台通话剩余分钟数低于/等于预警值时将会进行预警",
          value: "",
          orgTimeWarn: "1",
          disabled: true,
        },
        {
          title: "设备默认赠送初始分钟数",
          text: "默认赠送初始分钟数将会在绑定设备后充值对应的通话分钟数",
          value: "",
          defaultGiveTime: "1",
          disabled: true,
        },
      ],
    };
  },
  created() {
    this.getSysEquipmentCallSetInfo();
  },
  methods: {
    getSysEquipmentCallSetInfo() {
      getData("answering_mode").then((res) => {
        this.modeList = res.data;
      });
      getSysEquipmentCallSetInfo().then((response) => {
        console.log(response, "response");
        this.queryParams = {
          id: response.data.id,
          psyplatTimeWarn: response.data.psyplatTimeWarn,
          orgTimeWarn: response.data.orgTimeWarn,
          defaultGiveTime: response.data.defaultGiveTime,
          defaultCallWay: response.data.defaultCallWay,
          defaultPhoneNum: response.data.defaultPhoneNum,
        };
        this.recordlist[0].value = response.data.psyplatTimeWarn;
        this.recordlist[1].value = response.data.orgTimeWarn;
        this.recordlist[2].value = response.data.defaultGiveTime;
      });
    },
    changeValue(item) {
      //   console.log(item, "item");
    },
    savefun(item) {
      if (item.psyplatTimeWarn) {
        this.queryParams.psyplatTimeWarn = item.value;
      } else if (item.orgTimeWarn) {
        this.queryParams.orgTimeWarn = item.value;
      } else {
        this.queryParams.defaultGiveTime = item.value;
      }
      item.disabled = true;
      this.CallSetEdit();
    },
    CallSetEdit() {
      let that = this;
      CallSetEdit(that.queryParams).then((response) => {
        that.$message.success("保存成功");
      });
    },
    editfun1() {
      this.disabled = false;
    },
    savefun1() {
      this.disabled = true;
      this.CallSetEdit();
    },
    editfun(item) {
      item.disabled = false;
    },
    getList() {
      let that = this;
    },
  },
};
</script>
<style>
.main-box {
  display: flex;
  flex-direction: column;
  .itembox {
    padding: 20px;
    margin-bottom: 40px;
    .top {
      display: flex;
      align-items: center;
      .span {
        width: 4px;
        height: 18px;
        border-radius: 5px;
        background-color: #3794fe;
      }
      .title {
        width: 280px;
        margin-left: 10px;
        font-size: 20px;
        font-weight: 600;
      }
      .text {
        margin-left: 50px;
        cursor: pointer;
        color: #00bfbf;
      }
    }
    .text-p {
      font-size: 14px;
      margin: 10px 0;
      color: #aaaaaa;
    }
    .value {
      margin-top: 25px;
      display: flex;
      font-size: 14px;
      align-items: center;
    }
  }
}
</style>
