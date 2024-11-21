<template>
  <div class="app-container home" v-if="orgNature != 5">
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
            此人数只包含人员名册中存在的人数和本单位的游客人员数量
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
    <!-- 系统基础设置 -->
    <el-dialog
      :title="title1"
      v-model="open1"
      width="1000px"
      style="text-align: center"
      :show-close="false"
      :close-on-click-modal="false"
      append-to-body
    >
      <div>
        <el-form
          label-width="150px"
          :model="formVal"
          class="_addInputs"
          ref="formVal"
          :rules="rules"
        >
          <el-form-item prop="orgName" label="单位名称 : ">
            <!-- <el-input
              placeholder="请输入单位名称"
              v-model="formVal.orgName"
              class="_inputWidth"
              disabled
            /> -->
            {{ formVal.orgName }}
          </el-form-item>
          <el-form-item prop="orgNature" label="单位性质 : ">
            <!-- <el-input
              placeholder="请输入单位性质"
              v-model="formVal.orgNature"
              class="_inputWidth"
              disabled
            /> -->
            <span v-if="formVal.orgNature == 0">学校</span>
            <span v-if="formVal.orgNature == 1">事业单位</span>
            <span v-if="formVal.orgNature == 2">企业单位</span>
            <span v-if="formVal.orgNature == 3">国家行政机关</span>
            <span v-if="formVal.orgNature == 4">政府单位</span>
            <span v-if="formVal.orgNature == 5">心理机构</span>
          </el-form-item>
          <el-form-item prop="stage" label="教育阶段 : ">
            <el-select
              placeholder="请选择教育阶段"
              v-model="formVal.stage"
              @change="changeStage"
              class="_inputWidth"
            >
              <el-option
                :label="item.dictLabel"
                :value="item.dictValue"
                v-for="(item, index) of stageList"
                :key="index"
              />
            </el-select>
          </el-form-item>
          <el-form-item prop="educational" label="教育学制 : ">
            <el-select
              placeholder="请选择教育学制"
              v-model="formVal.educational"
              class="_inputWidth"
            >
              <el-option
                :label="item.label"
                :value="item.value"
                v-for="(item, index) of educationalList"
                :key="index"
              />
            </el-select>
          </el-form-item>
          <el-form-item prop="specification" label="人员账号生成规则 : ">
            <el-select
              placeholder="请选择生成规则"
              v-model="formVal.specification"
              class="_inputWidth"
              @change="changeRule"
            >
              <el-option
                :label="item.dictLabel"
                :value="item.dictValue"
                v-for="(item, index) of ruleList"
                :key="index"
              />
            </el-select>
          </el-form-item>
          <el-form-item prop="namePrefix" label="自定义前缀 : ">
            <el-input
              class="_inputWidth"
              v-model="formVal.namePrefix"
              placeholder="请输入自定义前缀"
              onkeyup="value=value.replace(/[^a-zA-Z0-9]/g, '')"
            />
          </el-form-item>
          <el-form-item prop="areaRegion" label="单位地址 : ">
            <el-cascader
              v-if="!formVal.areaRegion"
              placeholder="请选择单位地址"
              v-model="formVal.AreaCode"
              :options="options"
              class="_inputWidth"
              @change="handleChange"
            >
            </el-cascader>
            <div v-else>
              {{ formVal.areaRegion }}
            </div>
          </el-form-item>
          <el-form-item prop="areaAddress" label="详细地址 : ">
            <el-input
              class="_inputWidth"
              v-model="formVal.areaAddress"
              placeholder="请输入详细地址"
              type="textarea"
              maxlength="500"
            />
          </el-form-item>
        </el-form>
        <div class="f-text">
          <div style="font-size: 18px">
            人员账号生成规则设定后不可进行修改，请谨慎设定
          </div>
          <div style="margin: 20px 0">
            自定义人员账号：系统人员账号可根据自己单位的情况进行手动输入/导入
          </div>
          <div style="margin: 20px 0">
            自定义前缀+自定义账号：此方式需在配置界面配置好前缀字符，后期在添加或导入人员时会在您填写的账号前自动添加该前缀字符
          </div>
          <div style="margin: 20px 0">
            自定义前缀+序列：此方式需在配置界面配置好前缀字符，后期在添加或导入人员时系统会自动为您进行序列编码，你无需填写账号
          </div>
          <div style="margin: 20px 0">
            自定义前缀+序列：此方式需在配置界面配置好前缀字符，后期在添加或导入人员时系统会自动为您编写当前日期+序列编码为您生成账号
          </div>
          <div>
            手机号：此方式需在添加或导入人员时完善手机号作为人员登录账号
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="open1 = false">稍后设置</el-button>
          <el-button type="primary" @click="exportsReport">
            保存设置
          </el-button>
        </div>
      </template>
    </el-dialog>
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
  <!-- 机构端首页 -->
  <div class="app-container homes" v-else>
    <div class="top-box">
      <div class="main-box">
        <div class="top-title">
          转介人数统计
          <div class="shadow"></div>
        </div>
        <div class="count-box">
          <div class="count-item" v-for="(item, index) in countlist">
            <div class="i-left">
              <div class="i-titile">{{ item.title }}</div>
              <div class="i-num">
                {{ item.num }}
              </div>
            </div>
            <div class="i-right">
              <img :src="item.image" style="width: 100%; height: 100%" alt="" />
            </div>
          </div>
        </div>
        <div class="top-title" style="color: black; margin-top: 20px">
          快捷操作
        </div>
        <div class="module-box">
          <div
            class="module-item"
            v-for="(item, index) in modulelist"
            :key="item.title"
          >
            <div class="m-title">{{ item.title }}</div>
            <img :src="item.image" style="width: 120px; height: 120px" alt="" />
            <div
              class="btn"
              @click="toRouterOrg(index)"
              :class="[index == 3 ? 'zdy' : '']"
            >
              {{ item.btn }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  getOrganizationalDetail,
  saveOrganizational,
} from "@/api/system/orgAnizational";
import { getTestTask } from "@/api/system/orgTesttask";
import img1 from "@/assets/images/bgImage/img1.png";
import img2 from "@/assets/images/bgImage/img2.png";
import img3 from "@/assets/images/bgImage/img3.png";
import img4 from "@/assets/images/bgImage/img4.png";
import img5 from "@/assets/images/bgImage/img5.png";
import img6 from "@/assets/images/bgImage/img6.png";
import img7 from "@/assets/images/bgImage/img7.png";
import img8 from "@/assets/images/bgImage/img8.png";
import img9 from "@/assets/images/bgImage/img9.png";
import img10 from "@/assets/images/bgImage/img10.png";
import {
  bindingDirective,
  setGuidance,
  getMindStatistic,
} from "@/api/system/callRecord";
import useUserStore from "@/store/modules/user";
import usePermissionStore from "@/store/modules/permission";
import { setStorage, getStorage } from "@/utils/auth";
import { getData, getDatabase } from "@/api/dictionaryTable";
import city from "@/assets/city/code.json";
// 小学 教育学制
const educationalList0 = ref([
  { value: "六年制", label: "六年制" },
  { value: "五年制", label: "五年制" },
]);
// 初中 教育学制
const educationalList1 = ref([
  { value: "三年制", label: "三年制" },
  { value: "四年制", label: "四年制" },
]);
// 高中 教育学制
const educationalList2 = ref([{ value: "三年制", label: "三年制" }]);
// 大学教育学制
const educationalList3 = ref([
  { value: "三年制", label: "三年制" },
  { value: "四年制", label: "四年制" },
  { value: "五年制", label: "五年制" },
]);
// 中职教育学制
const educationalList4 = ref([
  { value: "三年制", label: "三年制" },
  { value: "五年制", label: "五年制" },
]);
// 高职教育学制
const educationalList5 = ref([
  { value: "三年制", label: "三年制" },
  { value: "五年制", label: "五年制" },
]);
// 小学 + 初中 教育学制
const educationalList6 = ref([
  { value: "六三制", label: "六三制" },
  { value: "五四制", label: "五四制" },
]);
// 初中 + 高中 教育学制
const educationalList7 = ref([
  { value: "三三制", label: "三三制" },
  { value: "四三制", label: "四三制" },
]);
// 小学 + 初中 + 高中教育学制
const educationalList8 = ref([
  { value: "六三三制", label: "六三三制" },
  { value: "五四三制", label: "五四三制" },
]);
export default {
  data() {
    return {
      options: city,
      title: "通话配置绑定指引",
      title1: "系统基础设置",
      open: false,
      open1: false,
      adminStatus: "",
      taskList: [],
      leftNum: "",
      rightNum: "",
      formVal: {},
      rules: {
        stage: [{ required: true, message: "请选择教育学制", trigger: "blur" }],
        educational: [
          { required: true, message: "请选择教育学制", trigger: "blur" },
        ],
        specification: [
          {
            required: true,
            message: "请选择人员账号生成规则",
            trigger: "blur",
          },
        ],
        namePrefix: [
          { required: true, message: "请输入自定义前缀", trigger: "blur" },
        ],
        areaRegion: [
          { required: true, message: "请选择单位地址", trigger: "blur" },
        ],
        areaAddress: [
          { required: true, message: "请输入详细地址", trigger: "blur" },
        ],
      },
      stageList: [],
      educationalList: [],
      ruleList: [],
      modulelist: [
        {
          title: "转介列表",
          image: img7,
          router: "referInstitution/referInstitution",
          btn: "立即查看",
        },
        {
          title: "创建测评",
          image: img8,
          router: "referInstitution/addConsultantTask",
          btn: "创建测评",
        },
        {
          title: "预警处理",
          image: img9,
          router: "referInstitution/earlyWarning",
          btn: "立即处理",
        },
        {
          title: "敬请期待",
          image: img10,
          router: "",
          btn: "敬请期待",
        },
      ],
      countlist: [
        {
          title: "服务单位数量",
          num: "0",
          image: img1,
        },
        {
          title: "待接收人员",
          num: "0",
          image: img2,
        },
        {
          title: "转介人员总次数",
          num: "0",
          image: img3,
        },
        {
          title: "未处理次数",
          num: "0",
          image: img4,
        },
        {
          title: "处理中次数",
          num: "0",
          image: img5,
        },
        {
          title: "解除预警次数",
          num: "0",
          image: img6,
        },
      ],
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
      orgNature: getStorage("orgNature"),
    };
  },
  mounted() {
    this.getList();
    this.getDetail();
    useUserStore()
      .getInfo()
      .then((res) => {
        let roleId = res.user.roleId;
        let falg = res.user.org.perfectInfoFlag;
        if (
          (roleId == "118" ||
            roleId == "102" ||
            roleId == "5e3b8094ce7b46239891828f34049a72" ||
            roleId == "b4576ce601564116bf91d67a0c6fe775") &&
          falg == "0"
        ) {
          this.open1 = true;
        } else {
          this.open1 = false;
        }
      });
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
    exportsReport() {
      this.$refs["formVal"].validate((valid) => {
        if (valid) {
          saveOrganizational(this.formVal).then((res) => {
            if (res.code == 200) {
              this.$message({
                message: "保存成功",
                type: "success",
              });
              this.open1 = false;
            } else {
              this.$message.error(res.msg);
            }
          });
        }
      });
    },
    getDetail() {
      let orgId = getStorage("orgId");
      getOrganizationalDetail(orgId).then((res) => {
        this.formVal = res.data;
      });
    },
    handleChange(value) {
      let areaRegion = [];
      this.options.forEach((item) => {
        if (value[0] == item.value) {
          areaRegion.push(item.label);
        }
        if (value[1]) {
          item.children.forEach((ITEM) => {
            if (value[1] == ITEM.value) {
              areaRegion.push(ITEM.label);
            }
            if (value[2]) {
              ITEM.children.forEach((P) => {
                if (value[2] == P.value) {
                  areaRegion.push(P.label);
                }
              });
            }
          });
        }
      });
      this.formVal.areaRegion = areaRegion.join("-");
      console.log("areaRegion", this.formVal.areaRegion);
      this.formVal.tenantName = getStorage("tenantName");
    },
    changeStage(e) {
      if (e === "0") {
        this.stageVal = true;
        this.educationalList = educationalList0.value;
      } else if (e === "1") {
        this.stageVal = true;
        this.educationalList = educationalList1.value;
      } else if (e === "2") {
        this.stageVal = true;
        this.educationalList = educationalList2.value;
      } else if (e === "3") {
        this.stageVal = true;
        this.educationalList = educationalList3.value;
      } else if (e === "4") {
        this.stageVal = true;
        this.educationalList = educationalList4.value;
      } else if (e === "5") {
        this.stageVal = true;
        this.educationalList = educationalList5.value;
      } else if (e === "6") {
        this.stageVal = true;
        this.educationalList = educationalList6.value;
      } else if (e === "7") {
        this.stageVal = true;
        this.educationalList = educationalList7.value;
      } else if (e === "8") {
        this.stageVal = true;
        this.educationalList = educationalList8.value;
      } else {
        this.stageVal = false;
      }
      this.formVal.educational = "";
    },
    getData() {
      getMindStatistic().then((res) => {
        if (res.data) {
          this.countlist[0].num = res.data.orgNum;
          this.countlist[1].num = res.data.waitNum;
          this.countlist[2].num = res.data.referralNum;
          this.countlist[3].num = res.data.unprocessedNum;
          this.countlist[4].num = res.data.processingNum;
          this.countlist[5].num = res.data.relieveNum;
        }
      });
    },
    getList() {
      getData("num_rule").then((res) => {
        this.ruleList = res.data;
      });
      //教育阶段
      getData("org_stage").then((res) => {
        this.stageList = res.data;
      });
      if (this.orgNature !== "5") {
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
      } else {
        this.getData();
      }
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
    // 心理机构首页的
    toRouterOrg(index) {
      let url = this.modulelist[index].router;
      if (url) {
        this.$router.push({
          path: url,
        });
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
        right: -20%;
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
.homes {
  width: 100%;
  background: #f5f6fa;
  //   display: flex;
  //   justify-content: center;
  //   align-items: center;
  overflow-y: auto;
  padding: 0 !important;
  .top-box {
    width: 100%;
    height: 40%;
    padding: 60px 45px 0 45px;
    position: relative;
    background: url("../assets/images/bgImage/indexBJ.png") no-repeat center
      center;
    background-size: 100%;
    .main-box {
      width: 80%;
      margin: 0 auto;
      .top-title {
        font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
        font-size: 24px;
        color: #fff;
        .shadow {
          width: 140px;
          height: 7px;
          margin-top: -8px;
          background: rgba(221, 238, 255, 0.5);
          border-radius: 20px 20px 20px 20px;
        }
      }
      .count-box {
        width: 100%;

        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        .count-item {
          width: 32%;
          margin-top: 20px;
          height: 140px;
          background: #ffffff;
          box-shadow: 1px 4px 5px 0px rgba(6, 54, 109, 0.1);
          border-radius: 8px 8px 8px 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          .i-left {
            width: 65%;
            height: 100%;
            padding: 40px 30px;
            .i-num {
              margin-top: 10px;
              font-family: Alibaba PuHuiTi 2, Alibaba PuHuiTi 20;
              font-weight: 600;
              font-size: 28px;
              color: #3794fe;
            }
          }
          .i-right {
            width: 35%;
            height: 100%;
          }
        }
      }
      .module-box {
        width: 100%;
        margin-top: 20px;
        display: flex;
        justify-content: space-between;
        .module-item {
          width: 24%;
          height: 300px;
          padding: 40px 0 20px 0;
          background: linear-gradient(180deg, #cbe3ff 0%, #ffffff 100%);
          border-radius: 10px 10px 10px 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          .m-title {
            font-size: 20px;
          }
          .btn {
            width: 130px;
            height: 34px;
            cursor: pointer;
            line-height: 34px;
            text-align: center;
            color: #3794fe;
            background: #ffffff;
            border-radius: 17px 17px 17px 17px;
            border: 1px solid #3794fe;
          }
          .zdy {
            color: #999999;
            border: 1px solid #999999;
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
.f-text {
  text-align: left;
  background-color: #aaaaaa;
  width: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
}
.dialog-footer {
  display: flex;
  justify-content: center;
}
</style>
