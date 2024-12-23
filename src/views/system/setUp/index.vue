<template>
  <div class="app-container" style="position: relative">
    <div class="everyDiv">
      <div class="_display">
        <UniversalTitle :Title="'人员类型设置'"></UniversalTitle>
        <el-button
          style="margin: 0 0 10px 10px"
          type="primary"
          link
          @click="setUp('0')"
          >设置</el-button
        >
      </div>
      <div class="text_style">
        用于区分人员类别，例如老师、学生、员工、主管等不同类别的人员属性。
      </div>
      <div
        style="display: flex"
        class="text_style marginT30"
        v-if="typeNameArr.length > 0"
      >
        <div>当前人员类别有：</div>
        <el-tooltip
          effect="dark"
          :content="typeNameArr.toString()"
          placement="top-start"
        >
          <div class="typeName">{{ typeNameArr.toString() }}</div>
        </el-tooltip>
      </div>
    </div>
    <el-divider border-style="dashed" />
    <div class="everyDiv">
      <div class="_display">
        <UniversalTitle :Title="'基本信息完善模板'"></UniversalTitle>
        <el-button
          style="margin: 0 0 10px 10px"
          type="primary"
          link
          @click="setUp('1')"
          >设置</el-button
        >
      </div>
      <div class="text_style">
        用于完善基本信息，开启后您单位的所有人员可在小程序中进行档案完善。系统已给出人员类别对应完善的模板，您可以进行选择。
      </div>
      <div
        style="display: flex"
        class="text_style marginT30"
        v-if="temNameArr.length > 0"
      >
        <div>当前模板有：</div>
        <el-tooltip
          effect="dark"
          :content="temNameArr.toString()"
          placement="top-start"
        >
          <div class="typeName">{{ temNameArr.toString() }}</div>
        </el-tooltip>
      </div>
    </div>
    <el-divider border-style="dashed" />
    <div class="everyDiv">
      <div class="_display">
        <UniversalTitle :Title="'游客模块设置'"></UniversalTitle>
        <el-switch
          v-model="isOpen"
          @change="changeStatus"
          style="
            --el-switch-on-color: #13ce66;
            --el-switch-off-color: #c9cdd4;
            margin: 0 0 10px 10px;
          "
        />
      </div>
      <div class="text_style">
        游客模块开启后将会面向社会中所有的人员进行心理测评，同时收集所有人员数据进行统计
      </div>
    </div>
  </div>
</template>

<script>
import {
  getPersonneTypeList,
  changeTouristTask,
} from "@/api/system/orgVisitor";
import { getTemplateList } from "@/api/system/orgTesttask";
import {
  getStorage,
  setStorage,
  removeMenuRoute,
  removeMenuStatus,
} from "@/utils/auth";
import useUserStore from "@/store/modules/user";
export default {
  data() {
    return {
      activeName: "left",
      isOpen: true,
      typeNameArr: "",
      temNameArr: "",
    };
  },

  methods: {
    changeStatus() {
      this.$confirm("设置成功后需重新登录才可生效,是否重新登录？", "提示", {
        confirmButtonText: "立即退出",
        cancelButtonText: "稍后处理",
      })
        .then(() => {
          let touristTask = this.isOpen ? "0" : "1";
          let data = {
            orgId: localStorage.getItem("orgId"),
            tenantName: getStorage("tenantName"),
            touristTask: touristTask,
          };
          setStorage("touristTask", touristTask);

          changeTouristTask(data).then((res) => {
            useUserStore()
              .logOut()
              .then(() => {
                this.$modal.msgSuccess("修改成功");
                removeMenuRoute("menuRoute");
                removeMenuStatus("MenuStatus");
                setTimeout(() => {
                  location.href = "/index";
                }, 1000);
              });
          });
        })
        .catch(() => {
          this.isOpen = !this.isOpen;
        });
    },
    setUp(type) {
      this.$router.push({
        path: "setUpView",
        query: {
          setType: type,
        },
      });
    },
    getList() {
      let data = {
        typeKey: "org_members",
        pageNum: 1,
        pageSize: 1000,
        orgId: localStorage.getItem("orgId"),
      };
      getPersonneTypeList(data).then((res) => {
        let typeNameList = res.rows;
        let arr = [];
        typeNameList.forEach((item) => {
          // if(item.increaseType=='1'){
          arr.push(item.typeName);
          // }
        });
        this.typeNameArr = arr.filter((item) => item.typeValue != 18);
      });
      data.persionType = "0";
      getTemplateList(data).then((res) => {
        let tableData = res.rows;
        let arr = [];
        tableData.forEach((item) => {
          arr.push(item.temName);
        });
        this.temNameArr = arr;
      });
    },
  },
  mounted() {
    this.getList();
    if (getStorage("touristTask")) {
      this.isOpen = getStorage("touristTask") == "0" ? true : false;
    }
  },
};
</script>
<style></style>
<style scoped>
.typeName {
  width: 150px;
  white-space: nowrap;
  /* 不换行 */
  overflow: hidden;
  /* 隐藏超出部分 */
  text-overflow: ellipsis;
  height: 20px;
  /* 使用省略号代替 */
}

.everyDiv {
  margin-top: 20px;
}

.marginT30 {
  margin-top: 30px;
}

.text_style {
  color: #aaa;
  font-size: 14px;
}

._display {
  display: flex;
  align-items: center;
}
</style>
