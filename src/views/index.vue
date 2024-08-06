<template>
  <div class="app-container home">
    <div class="home_view">
      <span class="home_title">心理生态云平台</span>
      <div class="hone_view_group">
        <div class="home_width">
          <!-- 框+内容 -->
          <div class="home_border">
            <div class="home_border_view">
              <div class="home_border_num">
                {{ leftNum ? leftNum : "暂无" }}
              </div>
              <div class="home_border_text">当前平台总人数</div>
            </div>
          </div>
          <!-- 文字 -->
          <div class="home_text">
            此人数只包含人员名册中存在的人数，
            不包含管理员人数；只包含本单位的人数不包含附属单位中的人
          </div>
        </div>
        <div class="home_width" style="margin-left: 20px">
          <!-- 框+内容 -->
          <div class="home_border">
            <div class="home_border_view">
              <div class="home_border_num">
                {{ rightNum ? rightNum : "暂无" }}
              </div>
              <div class="home_border_text">平台管理员人数</div>
            </div>
          </div>
          <!-- 文字 -->
          <div class="home_text">
            此人数只包含子管理员列表中的人员数量；
            只包含本单位的人数不包含附属单位中的人员数量
          </div>
        </div>
      </div>
      <div class="image_view_index">
        <div class="image_content" @click="toRouter('0')">
          <img
            src="../assets/images/bgImage/indexIocn1.png"
            style="width: 100%; height: 100%"
          />
        </div>
        <div
          class="image_content"
          style="margin-top: 40px"
          @click="toRouter('1')"
        >
          <img
            src="../assets/images/bgImage/indexIocn2.png"
            style="width: 100%; height: 100%"
          />
        </div>
        <div
          class="image_content"
          style="margin-top: 80px"
          @click="toRouter('2')"
        >
          <img
            src="../assets/images/bgImage/indexIocn3.png"
            style="width: 100%; height: 100%"
          />
        </div>
        <div
          class="image_content"
          style="margin-top: 40px"
          @click="toRouter('3')"
        >
          <img
            src="../assets/images/bgImage/indexIocn4.png"
            style="width: 100%; height: 100%"
          />
        </div>
        <div class="image_content" @click="toRouter('4')">
          <img
            src="../assets/images/bgImage/indexIocn5.png"
            style="width: 100%; height: 100%"
          />
        </div>
      </div>
      <div class="task_list">
        <div class="task_top">
          <div class="task_left">测评任务</div>
          <div class="task_right" @click="toRouter('0')">更多测评记录</div>
        </div>
        <div class="task_ul" v-if="taskList.length > 0">
          <div class="li_view" v-for="(item, index) in taskList">
            <div style="font-weight: bold; font-size: 16px">
              {{ item.taskName ? item.taskName : item.taskRange }}
            </div>
            <div>{{ item.dateStart }} - {{ item.dateEnd }}</div>
            <div>测评状态：<span style="color: #3794fe">进行中</span></div>
            <div class="goDetail" @click="toRouter('0')">查看详情</div>
            <div class="right_top_icon">
              {{ item.taskType == "1" ? "团体测评" : "个体测评" }}
            </div>
          </div>
        </div>
        <div class="task_ul" v-else>
          <div class="image_content">
            <img
              src="../assets/images/bgImage/notHave.png"
              style="width: 100%; height: 100%"
            />
          </div>
        </div>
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
import { getTestTask } from "@/api/system/orgTesttask";

import { bindingDirective, setGuidance } from "@/api/system/callRecord";
import useUserStore from "@/store/modules/user";
import usePermissionStore from "@/store/modules/permission";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      title: "通话配置绑定指引",
      open: false,
      adminStatus: "",
      taskList: [],
      leftNum: "",
      rightNum: "",
      list: [
        {
          title: "创建测评",
          router: "testTask/orgTesttask",
          menuId: "47af1701f58d442bbf8db1ba1eb1fdd6",
        },
        {
          title: "预警处理",
          router: "testTask/orgWarning",
          menuId: "47af1701f58d442bbf8db1ba1eb1fdd6",
        },
        {
          title: "添加人员",
          router: "visitor/orgVisitor",
          menuId: "e79f0415148d4698841d3be4ed37a037",
        },
        {
          title: "添加组织",
          router: "orgAuthority/structure",
          menuId: "e1b4f171ec8648ad827a23777d36d094",
        },

        {
          title: "预约咨询",
          router: "reservation/counselor",
          menuId: "dac7c597da9d4b809028b5625d2d7833",
        },
      ],
    };
  },
  mounted() {
    this.getList();
    this.adminStatus = computed(() => useUserStore().adminStatus).value;
    if (!this.adminStatus) {
      let orgId = getStorage("orgId");
      bindingDirective(orgId).then((response) => {
        if (response.data.Bound == 1) {
          this.open = true;
        } else {
          this.open = false;
        }
      });
    }
  },
  methods: {
    getList() {
      let data = {
        pageNum: 1,
        pageSize: 4,
        orgId: getStorage("orgId"),
        taskStatus: 1,
      };
      getTestTask(data).then((res) => {
        this.taskList = res.rows;
      });

      this.rightNum = getStorage("userCount");
      this.leftNum = getStorage("visitorCount");
    },
    toRouter(index) {
      let url = this.list[index].router;
      let menuId = this.list[index].menuId;
      let routers = usePermissionStore().routes;
      console.log(routers, "routers");
      let found = routers.find((item) => item.menuId === menuId);
      if (found) {
        let data = {
          orgId: getStorage("orgId"),
          roleId: getStorage("roleId"),
          menuId: menuId,
        };
        this.$router.push({
          path: url,
        });
        if (menuId == getStorage("menuId")) {
          return false;
        }
        usePermissionStore().getRoutersParamFun(data);
      } else {
        this.$message({
          message: "您暂未开通此权限！",
          type: "warning",
        });
        return false;
      }
    },
    toCallrecord() {
      this.open = false;
      let data = {
        orgId: getStorage("orgId"),
      };
      setGuidance(data).then((res) => {});
      this.$router.push({
        path: "callManage/orgEquimentCallconfiguration",
      });
    },
  },
};
</script>

<style scoped lang="scss">
.task_ul .li_view:not(:first-child) {
  margin-left: 20px;
}

.task_list {
  max-width: 100%;
  width: 1500px;
  height: 230px;
  background-color: #fff;
  border-radius: 20px;
  margin-top: 30px;
  padding: 20px;

  .task_top {
    display: flex;
    justify-content: space-between;

    .task_left {
      color: #333;
    }

    .task_right {
      color: #3794fe;
      cursor: pointer;
    }
  }

  .task_ul {
    display: flex;

    .image_content {
      width: 220px;
      height: 200px;
      margin: 0 auto;
    }

    .li_view {
      position: relative;
      margin-top: 12px;
      width: 350px;
      height: 160px;
      background: #dfeeff;
      border-radius: 10px 10px 10px 10px;
      border: 1px solid #3794fe;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      padding: 10px 20px;
      font-size: 14px;
      overflow: hidden;

      .goDetail {
        width: 100px;
        height: 30px;
        line-height: 30px;
        text-align: center;
        border: 1px solid #3794fe;
        color: #3794fe;
        margin: 0 auto;
        cursor: pointer;
        border-radius: 20px;
      }

      .right_top_icon {
        width: 100px;
        height: 50px;
        text-align: center;
        font-size: 12px;
        line-height: 72px;
        transform: rotate(45deg);
        transform-origin: top left;
        position: absolute;
        top: -24%;
        right: -19%;
        background-color: #3794fe;
        color: #fff;
      }
    }
  }
}

.home_view {
  width: 80%;
  margin: 0 auto;
  height: 100%;
  padding: 60px 0 20px 0;
  display: flex;
  flex-direction: column;
  align-items: center;

  .home_title {
    font-size: 50px;
    background: linear-gradient(to right, #3fcac7, #28b1cb, #1179e0, #0151f0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    color: white;
    /* 用于不支持上述属性的浏览器的回退颜色 */
  }

  .image_view_index {
    max-width: 100%;
    display: flex;
    margin-top: 50px;

    .image_content {
      width: 300px;
      height: 200px;
      cursor: pointer;
    }
  }

  .hone_view_group {
    display: flex;
    justify-content: center;
    margin-top: 20px;

    .home_width {
      width: 350px;
      height: 130px;

      .home_text {
        margin-top: 20px;
        font-size: 14px;
        color: #333;
        text-align: center;
      }

      .home_border {
        width: 100%;
        height: 100%;
        border: 2px solid #1179e0;
        border-radius: 10px;
        position: relative;

        .home_border_view {
          width: 70%;
          height: 105%;
          background-color: #fff;
          position: absolute;
          top: -3%;
          right: 17%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          .home_border_num {
            margin-top: 25px;
            font-size: 22px;
            color: #1179e0;
            font-weight: bold;
          }

          .home_border_text {
            margin-top: 20px;
            font-size: 20px;
            font-weight: 500;
            color: #333;
          }
        }
      }
    }
  }
}

.home {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url("../assets/images/bgImage/indexBgImg.png") no-repeat center
    center;
  background-size: 100%;
  overflow-y: auto;
  padding: 0 !important;

  .h-image {
    width: 943px;
    height: 812px;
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
