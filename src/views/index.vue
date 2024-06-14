<template>
  <div class="app-container home">
    <div class="h-image">
      <div
        class="item"
        v-for="(i, index) of list"
        :key="index"
        @click="toRouter(i.router)"
      >
        {{ i.title }}
      </div>
    </div>
    <!-- 通话配置绑定指引 -->
    <el-dialog
      :title="title"
      v-model="open"
      width="800px"
      style="text-align: center"
      append-to-body
    >
      <div style="text-align: left; margin: 30px 20px; font-size: 20px">
        系统监测到您的单位已开通专线通话功能，是否需要前往设置您的通话配置？
      </div>
      <div style="text-align: left; margin: 20px">
        1/在通话管理-通话设备中点击配置即可配置您公司的心理专线
      </div>
      <div style="text-align: left; margin: 20px">
        2/心理专线号码最多可添加3个
      </div>
      <div style="text-align: left; margin: 20px">
        3/绑定后任何人可直接通过服务站拨打到设置的号码终端
      </div>
      <div style="font-size: 24px; text-align: right; color: #00bfbf">
        <span style="cursor: pointer" @click="toCallrecord">前往设置</span>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { bindingDirective } from "@/api/system/callRecord";
import useUserStore from "@/store/modules/user";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      title: "通话配置绑定指引",
      open: false,
      adminStatus: "",
      list: [
        {
          title: "创建组织",
          router: "orgAuthority/detachment",
        },
        {
          title: "添加人员",
          router: "visitor/orgVisitor",
        },
        {
          title: "预约记录",
          router: "reservation/counselor",
        },
        {
          title: "创建测评",
          router: "testTask/orgTesttask",
        },
        {
          title: "人员排班",
          router: "",
        },
        {
          title: "添加科普",
          router: "popular/content",
        },
      ],
    };
  },
  mounted() {
    this.adminStatus = computed(() => useUserStore().adminStatus).value;
    if (!this.adminStatus) {
      let orgId = getStorage("orgId");
      bindingDirective(orgId).then((response) => {
        console.log(response.data.Bound, "response");
        if (response.data.Bound == 1) {
          this.open = true;
        } else {
          this.open = false;
        }
      });
    }
  },
  methods: {
    toRouter(url) {
      console.log(url);
      this.$router.push({
        path: url,
      });
    },
    toCallrecord() {
      this.open = false;
      this.$router.push({
        path: "callManage/orgEquimentCallconfiguration",
      });
    },
  },
};
</script>

<style scoped lang="scss">
.home {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url("../assets/images/bj.png") no-repeat center center;
  overflow: hidden;
  .h-image {
    width: 943px;
    height: 812px;
    background-image: url("../assets/images/bj1.png");
    background-size: 100% 100%;
    position: relative;
  }
  .item {
    cursor: pointer;
    font-size: 18px;
  }
  .item:nth-child(1) {
    position: absolute;
    top: 21%;
    left: 6%;
  }
  .item:nth-child(2) {
    position: absolute;
    top: 21%;
    right: 6%;
  }
  .item:nth-child(3) {
    position: absolute;
    top: 48%;
    left: -9%;
  }
  .item:nth-child(4) {
    position: absolute;
    top: 48%;
    right: -9%;
  }
  .item:nth-child(5) {
    position: absolute;
    top: 77%;
    left: 8%;
  }
  .item:nth-child(6) {
    position: absolute;
    top: 77%;
    right: 8%;
  }
}
</style>
