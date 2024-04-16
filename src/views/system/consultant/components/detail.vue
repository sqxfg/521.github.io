<template>
  <div class="app-container">
    <div class="div-title">入驻流程</div>
    <div class="box" style="margin-left:100px">
      <el-timeline :reverse="true">
        <el-timeline-item v-for="(activity, index) in listtimeline" :key="index" color="#2991FF" size="large" type="primary">
          <div class="left">
            <div class="list-title">{{ activity.left }}</div>
          </div>
          <div class="ml10">
            <div class="list-title">{{ activity.title }}</div>
            <div class="list-company">{{ activity.name }}</div>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>
    <div class="div-title">基本信息</div>
    <div class="box">
      <el-descriptions title="" :column="5">
        <el-descriptions-item label="姓名：">
          <el-input v-model="queryParams.name" placeholder="请输入姓名" clearable style="width: 180px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
        <el-descriptions-item label="性别：">
          <el-input v-model="queryParams.sex" placeholder="请输入性别" clearable style="width: 180px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
        <el-descriptions-item label="手机号：">
          <el-input v-model="queryParams.phone" placeholder="请输入手机号" clearable style="width: 180px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
        <el-descriptions-item label="您从事的岗位：">
          <el-input v-model="queryParams.touristName" placeholder="请输入您从事的岗位" clearable style="width: 180px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
        <el-descriptions-item label="资质职称：">
          <el-input v-model="queryParams.professionalTitle" placeholder="请输入资质职称" clearable style="width: 180px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
        <el-descriptions-item label="擅长领域：">
          <el-input v-model="queryParams.field" placeholder="请输入擅长领域" clearable style="width: 180px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
        <el-descriptions-item label="个人简介：">
          <el-input v-model="queryParams.personalProfile" placeholder="请输入个人简介" clearable style="width: 460px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
      </el-descriptions>
      <el-descriptions title="" :column="2">
        <el-descriptions-item label="申请时间：" width="327px">
          <el-input v-model="queryParams.applyTime" placeholder="请输入申请时间" clearable style="width: 180px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
        <el-descriptions-item label="当前状态：">
          <el-input v-model="queryParams.status" placeholder="请输入当前状态" clearable style="width: 460px" @keyup.enter="handleQuery" />
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="div-title">附件信息</div>
    <div class="box">
      <div class="id-card">
        <div class="card-item" v-for="i of idCardList" :key="i.id">
          <div class="card-title">
            {{ i.title }}
          </div>
          <div class="card-img"></div>
          <div class="card-item-icon">
            <el-icon>
              <search />
            </el-icon>
          </div>
        </div>
      </div>
    </div>
    <div class="_btns">
      <el-button @click="cancel('formVal')">取消</el-button>
      <el-button type="primary" @click="cancel('formVal')">审核通过</el-button>
      <el-button type="danger" @click="cancel('formVal')">审核失败</el-button>
    </div>
  </div>
</template>

<script>
// import { getData } from "@/api/dictionaryTable";
// import { listRole } from "@/api/system/role";
export default {
  data() {
    return {
      listtimeline: [
        {
          title: "2023-06-19  13：23",
          name: "入驻信息已提交，请耐心等待审核",
          left: "已提交",
        },
        {
          title: "2023-06-19  13：23",
          name: "入驻信息已提交，请耐心等待审核",
          left: "待审核",
        },
      ],
      queryParams: {},
      idCardList: [
        {
          id: "1",
          title: "身份证人像面",
          url: "",
        },
        {
          id: "2",
          title: "身份证国徽面",
          url: "",
        },
        {
          id: "3",
          title: "资质职称",
          url: "",
        },
      ],
    };
  },
  methods: {
    cancel() {
      this.$router.go(-1);
    },
    getList() {},
  },
  mounted() {
    this.getList();
    this.queryParams = JSON.parse(this.$route.query.detail);
  },
};
</script>

<style scoped lang="scss">
.app-container {
  .div-title {
    width: 100%;
    height: 30px;
    display: flex;
    align-items: center;
    padding-left: 50px;
    margin-bottom: 25px;
  }
  .div-title::before {
    content: "";
    display: inline-block;
    width: 5px;
    height: 25px;
    margin-right: 10px;
    background-color: #3794fe;
  }
  .box {
    padding-left: 60px;
    margin-bottom: 10px;
  }
  .list-title {
    font-size: 16px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #181b1e;
  }
  .list-company {
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #2991ff;
    margin-top: 10px;
  }
  .list-desc {
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #596878;
  }
  //左侧
  .left {
    position: absolute;
    left: -94px;
    top: 0;
  }
  .id-card {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    .card-item {
      width: 400px;
      height: 250px;
      position: relative;
      .card-title {
        height: 40px;
      }
      .card-img {
        cursor: pointer;
        height: calc(100% - 40px);
        border: 8px solid #ccc;
      }
      .card-item-icon {
        position: absolute;
        bottom: 0;
        color: #aaaaaa;
        font-size: 22px;
        cursor: pointer;
        right: -35px;
      }
    }
  }
  ._btns {
    margin-top: 50px;
    .el-button {
      width: 100px;
    }
  }
}
</style>