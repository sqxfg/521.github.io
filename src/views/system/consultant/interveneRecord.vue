<template>
  <div class="app-container">
    <div>
      <UniversalTitle :Title="'干预记录'"></UniversalTitle>
      <div class="_timeline">
        <el-timeline>
          <el-timeline-item
            v-for="(item, index) in 3"
            :key="index"
            :timestamp="item.createTime"
          >
            <div>
              <el-form class="_everyForm" label-position="left">
                <el-form-item label="干预方式 :">
                  {{ item.userName }}
                </el-form-item>
                <el-form-item label="干预人 :">
                  {{ item.handleTypeVal }}
                </el-form-item>
                <el-form-item label="预警情况 :">
                  <div v-for="(p, index) in 3">
                    <div v-if="p.value == item.handleSource">
                      {{ p.label }}
                    </div>
                  </div>
                </el-form-item>
                <el-form-item label="附件 :">
                  <div v-if="item.handleStatus == 1">是</div>
                  <div v-else>否</div>
                </el-form-item>
              </el-form>
            </div>
            <div>干预记录 :{{ item.handleText }}</div>
            <div style="margin-top: 10px">总结/原因 :{{ item.handleText }}</div>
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
import {
  setStorage,
  getStorage,
  getMenuStatus,
  removeStorage,
} from "@/utils/auth";
import { getData } from "@/api/dictionaryTable";
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
export default {
  data() {
    return {};
  },

  components: {
    UniversalTitle,
  },
  methods: {
    back() {
      //   let status = "2";
      //   setStorage("menuStatus", status);
      this.$router.go(-1);
    },
  },

  mounted() {
    // this.detailType = this.$route.query.detailType;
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

._everyForm {
  display: flex;
  justify-content: space-between;
  width: 60%;
  flex-wrap: wrap;
}

._bodyContent {
  padding: 30px;
}
</style>
