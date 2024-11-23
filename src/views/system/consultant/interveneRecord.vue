<template>
  <div class="app-containers">
    <backTop backTitle="干预记录"></backTop>
    <div class="content">
      <UniversalTitle :Title="'干预记录'"></UniversalTitle>
      <div class="el-drawer-line mt10"></div>
      <div class="_timeline">
        <el-timeline :reverse="true" style="margin-left: 15%">
          <el-timeline-item v-for="(item, index) in interveneList" :key="index">
            <div class="leftStyle">
              <div>{{ visitorName }}</div>
              <div style="margin-top: 10px">{{ item.createTime }}</div>
            </div>
            <div>
              <el-form class="_everyForm" label-position="left">
                <el-form-item label="干预方式 :">
                  <div v-if="item.interveneWay == '0'">个体干预</div>
                  <div v-if="item.interveneWay == '1'">团体干预</div>
                </el-form-item>
                <el-form-item label="干预人 :">
                  {{ item.userName }}
                </el-form-item>
                <el-form-item label="干预状态 :">
                  <div v-if="item.interveneType == '0'">未处理</div>
                  <div v-if="item.interveneType == '1'">干预中</div>
                  <div v-if="item.interveneType == '2'">已解除</div>
                </el-form-item>
                <el-form-item label="附件 :">
                  <div v-if="item.enclosureName !== ''">
                    <el-button
                      type="primary"
                      link
                      @click="downLoadFun(item.enclosure)"
                      :loading="loading"
                    >
                      {{ item.enclosureName }}
                    </el-button>
                  </div>
                  <div v-else>否</div>
                </el-form-item>
              </el-form>
            </div>
            <div>干预记录 :{{ item.interveneContent }}</div>
            <div style="margin-top: 10px">总结/原因 :{{ item.rason }}</div>
          </el-timeline-item>
        </el-timeline>
      </div>
    </div>

    <div class="_btns">
      <el-button type="primary" @click="back()" class="cancel">返回</el-button>
    </div>
  </div>
</template>

<script>
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import { getConsultantInterveneList } from "@/api/system/orgWarning";
export default {
  data() {
    return {
      interveneList: [],
      loading: false,
      visitorName: "",
    };
  },

  components: {
    UniversalTitle,
  },

  methods: {
    back() {
      if (this.$route.query.tab) {
        this.$router.push({
          path: "earlyWarning",
          query: {
            tab: this.$route.query.tab,
          },
        });
      } else {
        this.$router.go(-1);
      }
    },

    getList() {
      let data = {
        taskId: this.$route.query.taskId,
        visId: this.$route.query.visId,
        tenantName: this.$route.query.tenantName,
      };
      getConsultantInterveneList(data).then((res) => {
        this.interveneList = res.rows;
        // this.total = res.total
      });
    },

    downLoadFun(url) {
      this.loading = true;
      window.open(url, "_self");
      this.loading = false;
    },
  },

  mounted() {
    (this.visitorName = this.$route.query.visitorName), this.getList();
  },
};
</script>
<style scoped>
.margin_title {
  margin-left: 48px;
  margin-top: 50px;
}
._timeline {
  height: 720px;
  overflow-y: auto;
  padding: 20px;
}

:deep(.el-drawer) {
  height: 100% !important;
}
.leftStyle {
  position: absolute;
  left: -200px;
  top: 1px;
  /* font-size: 12px; */
}

._everyForm {
  display: flex;
  justify-content: space-between;
  width: 60%;
  flex-wrap: wrap;
}

._bodyContent {
  padding: 30px;
}
.app-containers {
  width: 100vw;
  min-height: 91vh;

  padding:0 0 20px;
  background-color: #fff;
}
.content{
  padding: 20px;
}
._btns{
  height: 60px;
    line-height: 60px;
    /* padding: 0 10px; */
    box-shadow: -1.33px -5.33px 13.33px 0px rgba(0, 0, 0, 0.05);
    display: flex;
    align-items: center;
    color: #666;
    font-size: 15px;
    justify-content: center;
    position: absolute;
    width: 100%;
    left: 0%;
    bottom: 0;
}
.mt10{
  width: 100%;
  margin-top: 10px;
}
</style>
