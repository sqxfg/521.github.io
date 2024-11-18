<template>
  <div class="app-containers">
    <backTop backTitle="咨询师详情"></backTop>
    <div class="content">
      
 
    <el-descriptions
      class="margin-top"
      title=""
      :column="2"
      size="large"
      border
    >
      <el-descriptions-item label="账号">
        {{ userInfo.userName }}
      </el-descriptions-item>
      <el-descriptions-item label="姓名">
        {{ userInfo.nickName }}
      </el-descriptions-item>
      <el-descriptions-item label="手机号">
        {{ userInfo.phonenumber }}
      </el-descriptions-item>
      <el-descriptions-item label="性别">
        {{ userInfo.sex == 1 ? "女" : "男" }}
      </el-descriptions-item>
      <el-descriptions-item label="账号状态">
        {{ userInfo.status == 0 ? "启用" : "停用" }}
      </el-descriptions-item>
      <el-descriptions-item label="关联单位"> 

        <el-tag
        style="margin: 0 10px;"
          v-for="(item, index) in userInfo.serviceOrgList"
          :key="index"
          type="primary"
          >{{ item.orgName }}</el-tag
        >
       
      </el-descriptions-item>
    </el-descriptions>
    <div class="top" style="margin-top: 10px">
      <UniversalTitle :Title="'数据信息'"></UniversalTitle>
      <!-- <div class="span"></div>
      <div class="title">数据信息</div> -->
    </div>
    <div class="num-box">
      <div class="num-item">
        <div class="num-title">负责学校数量</div>
        <div class="num-content">
          <span>{{ userInfo.serviceOrgCount }}</span> 个
        </div>
      </div>
      <div class="num-item">
        <div class="num-title">接收转介次数</div>
        <div class="num-content">
          <span>{{ userInfo.receiveCount }}</span
          >次
        </div>
      </div>
      <div class="num-item">
        <div class="num-title">处理中次数</div>
        <div class="num-content">
          <span>{{ userInfo.processingCount }}</span
          >次
        </div>
      </div>
      <div class="num-item">
        <div class="num-title">已完成次数</div>
        <div class="num-content">
          <span>{{ userInfo.completedCount }}</span
          >次
        </div>
      </div>
      <div class="num-item">
        <div class="num-title">待接收次数</div>
        <div class="num-content">
          <span>{{ userInfo.waitReceiveCount }}</span
          >次
        </div>
      </div>
    </div>
  </div>
  </div>
</template>

<script>
import { setStorage, getStorage } from "@/utils/auth";
import { getConsultant } from "@/api/system/consultant";
export default {
  name: "consultantDetail",
  data() {
    return {
      userId: "",
      userInfo: {},
    };
  },
  mounted() {
    this.userId = this.$route.query.userId;
    this.getList();
  },
  methods: {
    getList() {
      let that = this;
      that.loading = true;
      getConsultant(that.userId).then((response) => {
        console.log(response, "response");
        that.userInfo = response.data;
        that.loading = false;
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.top {
  display: flex;
  align-items: center;
  padding: 20px;
  .span {
    width: 6px;
    height: 24px;
    border-radius: 3px 3px 3px 3px;
    background-color: #3794fe;
  }
  .title {
    width: 280px;
    margin-left: 10px;
    font-size: 20px;
  }
}
.num-box {
  width: 100%;
  display: flex;
  justify-content: space-between;
  .num-item {
    width: 18%;
    height: 130px;
    background: linear-gradient(180deg, #e1efff 0%, #ffffff 100%);
    border-radius: 10px 10px 10px 10px;
    border: 1px solid #3794fe;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-left: 20px;
    .num-content {
      margin-top: 5px;
      span {
        font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
        font-weight: normal;
        font-size: 30px;
        color: #3794fe;
        margin-right: 3px;
      }
    }
  }
}
.app-containers {
  width: 100vw;
  min-height: 91vh;

  padding:0 0 20px;
  background-color: #fff;
  }
  .content {
    padding: 20px;
  }
</style>
