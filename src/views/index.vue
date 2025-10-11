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
        <!-- 升级弹窗 -->
        <div class="guide-mask" v-if='open3' > 
    <div    class="bgBody  " >
    <div class="top">
      年度升级升班通知
    </div>
    <div class="center">
      <div class="centerTit">尊敬的客户你好</div>
      系统检测到你的单位性质为【{{formVal.orgNaturedomain}}】;教育阶段为【{{setFilterStage(formVal.stage)}}】，符合每年的年级升级升班的需求，请您前往组织架构选择【年度升级】完成您学校的升级升班操作。
    </div>
    <div class="bottom">
      <el-button size="large" @click="cancelGrade">取消</el-button>
      <el-button size="large"  type="primary" @click="updataGrade" >前往升班升级</el-button>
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
            {{ formVal.orgName }}
          </el-form-item>
          <el-form-item prop="orgNature" label="单位性质 : ">
            {{ formVal.orgNaturedomain }}
          </el-form-item>
          <el-form-item
            prop="stage"
            v-if="formVal.orgNature == 0 || formVal.orgNature == '学校'"
            label="教育阶段 : "
          >
            <el-select
            placeholder="请选择教育阶段"
              v-model="formVal.stage"
              @change="changeStage"
              :disabled="stage"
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
          <el-form-item
          prop="educational"
            v-if="formVal.orgNature == 0 || formVal.orgNature == '学校'"
            label="教育学制 : "
          >
            <el-select
            placeholder="请选择教育学制"
              v-model="formVal.educational"
              class="_inputWidth"
              :disabled="educational"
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
              :disabled="specification"

            >
              <el-option
                  :label="item.dictLabel"
                :value="item.dictValue"
                v-for="(item, index) of ruleList"
                :key="index"

              />
            </el-select>
          </el-form-item>
          <el-form-item
              prop="namePrefix"
            v-if="showRuleInput && formVal.orgNature !== '5'"
            label="自定义前缀 : "

          >
            <el-input
                class="_inputWidth"
              :disabled="namePrefix"
              v-model="formVal.namePrefix"
              placeholder="请输入自定义前缀"
              onkeyup="value=value.replace(/[^a-zA-Z0-9]/g, '')"

            />
          </el-form-item>
          <el-form-item prop="areaRegion" label="单位地址 : ">
            <el-cascader
                v-if="!formVal.areaRegion"
              placeholder="请选择单位地址"
              v-model="formVal.areaCode"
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
                :disabled="areaAddress"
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
            自定义前缀+序列：此方式需在配置界面配置好前缀字符，后期在添加或导入人员时系统会自动为您进行序列编码，您无需填写账号
          </div>
          <div style="margin: 20px 0">
            自定义前缀+年月日+序列：此方式需在配置界面配置好前缀字符，后期在添加或导入人员时系统会自动为您编写当前日期+序列编码为您生成账号
          </div>
          <div style="margin: 20px 0">
            手机号/身份证号：此方式需在添加或导入人员时完善手机号/身份证号作为人员登录账号
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="closefun">稍后设置</el-button>
          <el-button type="primary" @click="exportsReport">
            保存设置
          </el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 通话配置绑定指引 -->
    <el-dialog
        :title="title"
      v-model="open2"
      width="800px"
      style="text-align: center"
      append-to-body

    >
      <div style="text-align: left; margin: 30px 20px; font-size: 20px">
        系统监测到您的单位已开通专线通话功能，是否需要前往设置您的通话配置?
      </div>
      <div style="text-align: left; margin: 20px">
        1/在单位信息-心理热线中进行配置；配置完成后即可正常使用通话功能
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

    <!-- 通话配置绑定指引 -->


    <!-- 引导开始遮罩层 -->
    <div class="guide-mask" v-if="isShowGuide">
      <div class="guide-content">
        <img src="@/assets/images/yindao.png" alt="" class="guide-img" />
        <div class="guide-text" @click="toguide">了解心理生态云平台</div>
      </div>
    </div>
    <!-- 引导结束遮罩层 -->
    <div class="guide-mask" v-if="isShowEnd">
      <div class="guide-content">
        <img src="../assets/images/Group.png" alt="" class="guide-img" />
        <div class="guide-text-end" @click="endguide">扬帆起航</div>
      </div>
    </div>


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
import { driver } from "driver.js"; // 引入driver.js
// import "driver.js/dist/driver.css"; // 引入driver.js的样式
import "../layout/driver.css";
import {
  getOrganizationalDetail,
  saveOrganizational,
} from "@/api/system/orgAnizational";
import { guideParams } from "@/api/menu.js";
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
import useAppStore from "@/store/modules/app";
import useUserStore from "@/store/modules/user";
import {validateNamePrefix} from "@/utils/reg.js";
import usePermissionStore from "@/store/modules/permission";
import {setStorage, getStorage, removeStorage} from "@/utils/auth";
import {getData, getDatabase} from "@/api/dictionaryTable";
import city from "@/assets/city/code.json";
import {editByUpgradeFlag} from "@/api/system/structure";
import {setConfig, getCrisisSet} from "@/api/crisis";


// 小学 教育学制
const educationalList0 = ref([
  {
    value: "六年制",
    label: "六年制",
  },
  {
    value: "五年制",
    label: "五年制",
  },
]);
// 初中 教育学制
const educationalList1 = ref([
  {
    value: "三年制",
    label: "三年制",
  },
  {
    value: "四年制",
    label: "四年制",
  },
]);
// 高中 教育学制
const educationalList2 = ref([
  {
    value: "三年制",
    label: "三年制",
  },
]);
// 大学教育学制
const educationalList3 = ref([
  {
    value: "三年制",
    label: "三年制",
  },
  {
    value: "四年制",
    label: "四年制",
  },
  {
    value: "五年制",
    label: "五年制",
  },
]);
// 中职教育学制
const educationalList4 = ref([
  {
    value: "三年制",
    label: "三年制",
  },
  {
    value: "五年制",
    label: "五年制",
  },
]);
// 高职教育学制
const educationalList5 = ref([
  {
    value: "三年制",
    label: "三年制",
  },
  {
    value: "五年制",
    label: "五年制",
  },
]);
// 小学 + 初中 教育学制
const educationalList6 = ref([
  {
    value: "六三制",
    label: "六三制",
  },
  {
    value: "五四制",
    label: "五四制",
  },
]);
// 初中 + 高中 教育学制
const educationalList7 = ref([
  {
    value: "三三制",
    label: "三三制",
  },
  {
    value: "四三制",
    label: "四三制",
  },
]);
// 小学 + 初中 + 高中教育学制
const educationalList8 = ref([
  {
    value: "六三三制",
    label: "六三三制",
  },
  {
    value: "五四三制",
    label: "五四三制",
  },
]);
export default {
  data() {
    return {
      userLists: {},
      turn: false,
      options: city,
      title: "通话配置绑定指引",
      title1: "系统基础设置",
      callbind: false,
      open3: false,
      open2: false,
      open1: false,
      stage: false,
      educational: false,
      specification: false,
      namePrefix: false,
      areaRegion: false,
      areaAddress: false,
      adminStatus: "",
      taskList: [],
      isShowGuide: false,
      isShowEnd: false,
      showRuleInput: false,
      leftNum: "",
      rightNum: "",
      formVal: {},
      rules: {
        stage: [
          {
            required: true,
            message: "请选择教育学制",
            trigger: "blur",
          },
        ],
        educational: [
          {
            required: true,
            message: "请选择教育学制",
            trigger: "blur",
          },
        ],
        specification: [
          {
            required: true,
            message: "请选择人员账号生成规则",
            trigger: "blur",
          },
        ],
        namePrefix: [
          {
            required: true,
            validator: validateNamePrefix,
            trigger: "blur",
            regName: "账号前缀",
          },
        ],
        areaRegion: [
          {
            required: true,
            message: "请选择单位地址",
            trigger: "blur",
          },
        ],
        areaAddress: [
          {
            required: true,
            message: "请输入详细地址",
            trigger: "blur",
          },
        ],
      },
      perfectInfoFlag: "",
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
          title: "人员档案",
          router: "visitor/personArchives",
          menuId: "e79f0415148d4698841d3be4ed37a037",
        },
        {
          title: "心理工作",
          router: "PsychologicalWork/communicatePerson",
          menuId: "60014186da974c4089e1ba2c7d865e89",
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
    let that = this;
    that.getDetail();
    that.getList();
    
    if(!getStorage('isOnLoad')){
      that.setConfig()
    }else {
      that.onLoading()
    }
    useUserStore()
      .getInfo()
      .then((res) => {
        this.userLists=res.user
        let roleIds=['118','102','5e3b8094ce7b46239891828f34049a72','b4576ce601564116bf91d67a0c6fe775']
        let roleId = this.userLists.roleId;

// 
        //引导
        let guideFlag = res.user.org.guideFlag;
        //信息完善
        that.perfectInfoFlag = res.user.org.perfectInfoFlag;

        if (roleIds.includes(roleId) &&
          that.perfectInfoFlag == "0" &&
          guideFlag != "0"
        ) {
          that.open1 = true;
          
        } else {
          that.open1 = false;
      
        }
        if (
          guideFlag == 0 &&roleIds.includes(roleId)
        ) {
          //   that.showTips();
          that.isShowGuide = true;
        } else if(!that.open1){
          this.setOpenThree()
          // showTips();
        }
        console.log(roleId,'roleId')
      

        });
    that.adminStatus = computed(() => useUserStore().adminStatus).value;
    if (!that.adminStatus) {
      setTimeout(() => {
        that.bindingDirective();
      }, 500);
    }
  },
  methods: {
    onLoading(){
      
      if(getStorage('isOnLoad')){
        window.location.reload();
        removeStorage('isOnLoad')
      }
    },
    setConfig() {
      let userData = JSON.parse(getStorage('userObj'))
      if (userData.roles.length > 0 && userData.roles[0].admin !== true) {
        setConfig().then(res => {
          let orgId = getStorage('orgId')
          getCrisisSet(orgId).then(res => {
            setStorage('crisisSeting', JSON.stringify(res.data))
          })
        })

      }

    },
    cancelGrade() {
      editByUpgradeFlag({orgId: getStorage("orgId")}).then(res => {
        this.open3 = false
        if (this.callbind) {
          this.open2 = true;
        }
      })
    },
    updataGrade() {
      editByUpgradeFlag({orgId: getStorage("orgId")}).then(res => {
        this.open3 = false
      })
      this.$router.push({
        path: "/orgAuthority/updataGrade",
      });
    },
    setFilterStage(e) {
      console.log(e, '222')
      if (e == null || this.stageList.length == 0) {

        return '暂未选择'
      } else {
        const normalObject = JSON.parse(JSON.stringify(this.stageList.filter(el => el.dictValue == e)[0]));
        console.log(normalObject.dictLabel, '333')
        return normalObject.dictLabel ? normalObject.dictLabel : '暂未选择';
      }


    },
    bindingDirective() {
      let orgId = getStorage("orgId");
      bindingDirective(orgId).then((response) => {
        if (response.data.Bound == 1 && this.perfectInfoFlag == "1") {
          this.open2 = true;
        } else {
          this.open2 = false;
        }
        if (response.data.Bound == 1) {
          this.callbind = true;
        }
      });
    },
    endguide() {
      this.isShowEnd = false;
      if (getStorage("guiding")) {
        removeStorage("guiding");
      }
      if (this.perfectInfoFlag == "0") {
        this.open1 = true;
      }
    },
    showTips() {
      setStorage("guiding", "1");
      const steps = [
        {
          element: "#hamburger-container", // 提示框出现的位置
          popover: {
            title: "第一步 ( 1 / 11 )",
            description: "点击导航可快速查找系统中所有的菜单。快来操作一下吧~",
            position: "left",
            onNextClick: async () => {
              await useAppStore().toggleSideBar();
              let timer = setTimeout(() => {
                driverObj.moveNext();
              }, 200);
              // 下一步的回调函数，可以自定义，若不写，则默认为下一步
            },
          },
        },
        {
          element: "#组织权限",
          popover: {
            title: "第二步 (2/11)",
            side: "left",
            description:
                "在组织权限模块可维护您单位的组织结构以及单位管理员等信息~",
            onNextClick: async () => {
              driverObj.moveNext();
            },
            // onPrevClick: async () => {
            //   driverObj.movePrev();
            // },
          },
        },
        {
          element: "#人员管理",
          popover: {
            title: "第三步 (3/11)",
            side: "right",
            description:
                "维护好组织权限后可在此模块维护您单位的人员数据、也可查看对应的人员档案及人员设置~",
            onNextClick: async () => {
              driverObj.moveNext();
              //   showLeader.value = false;
              //   console.log(showLeader.value);
            },
          },
        },
        {
          element: "#测评中心",
          popover: {
            title: "第四步 (4/11)",
            description:
                "在这里可对您单位所有的人员发起测评及查看测评任务/报告；预警数据的处理和心理工作的记录均在此模块中进行~",
            side: "right",
            onNextClick: async () => {
              driverObj.moveNext();
            },
          },
        },
        {
          element: "#资源管理",
          popover: {
            title: "第五步 (5/11)",
            description:
                "资源管理模块包含了学生/员工所有的心理科普以及心理训练等内容的配置~",
            side: "right",
            onNextClick: async () => {
              driverObj.moveNext();
            },
          },
        },
        {
          element: "#预约管理",
          popover: {
            title: "第六步 (6/11)",
            description:
                "心理咨询师和功能室预约都需要在这里提前配置呦，预约详情、排班、设置等操作均在此模块完成~",
            side: "right",
            onNextClick: async () => {
              driverObj.moveNext();
            },
          },
        },
        {
          element: "#数据统计",
          popover: {
            title: "第七步 (7/11)",
            description:
                "此模块包含大量的数据统计，包含人员、测评、预警、科普、预约等多个模块的数据统计及分析~",
            side: "right",
            onNextClick: async () => {
              let timer1 = setTimeout(() => {
                driverObj.moveNext();
              }, 200);
            },
          },
        },
        {
          element: "#物联数据",
          popover: {
            title: "第八步 (8/11)",
            description:
                "拓展区域内以物联设备为主，若您未采购设备可联系销售人员进行心理设备的采购，若已采购可进行配置设备的具体信息~",
            side: "right",
            onNextClick: async () => {
              await useAppStore().toggleSideBar();
              let timer2 = setTimeout(() => {
                driverObj.moveNext();
              }, 200);
            },
          },
        },
        {
          element: "#bigScreen",
          popover: {
            title: "第九步 (9/11)",
            description:
                "点击可展示本单位/下属单位的大屏数据，稍后可进行点击尝试一下~",
            side: "right",
            onNextClick: async () => {
              driverObj.moveNext();
            },
          },
        },
        {
          element: "#orgModel",
          popover: {
            title: "第十步 (10/11)",
            description: "点击单位名称可对单位信息以及全局的配置信息进行设置~",
            side: "right",
            onNextClick: async () => {
              driverObj.moveNext();
            },
          },
        },
        {
          element: "#avatar",
          popover: {
            title: "第十一步 (11/11)",
            description: "点击个人头像可进行个人账号信息进行设置~",
            side: "right",
            onNextClick: async () => {
              driverObj.moveNext();
            },
          },
        },
      ];
      const driverObj = new driver({
        prevBtnText: "上一步",
        nextBtnText: "下一步",
        doneBtnText: "我知道了",
        closeBtnText: "关闭",
        // showButtons: ["next", "previous", "close"], // 是否显示按钮
        showButtons: ["next", "close"], // 是否显示按钮
        showProgress: false, // 是否显示步骤进度
        steps: steps, // 步骤列表
        allowClose: false, // 是否点击蒙层进行关闭
        onPopoverRender: (popover, {config, state}) => {
          const firstButton = document.createElement("span");
          firstButton.classList.add("pass-btn");
          firstButton.innerText = "跳过";
          firstButton.style.cssText =
              "position: absolute;right: 10px;top: 10px;cursor: pointer;color: #fff;font-size: 14px;";
          popover.footerButtons.appendChild(firstButton);
          firstButton.addEventListener("click", () => {
            this.isShowEnd = true;
            let data = {
              orgId: getStorage("orgId"),
              guideFlag: 1,
            };
            guideParams(data).then((res) => {
              if (res.code === 200) {
                driverObj.destroy();
              }
            });
            if (getStorage("guiding")) {
              removeStorage("guiding");
            }
          });
        },
        onDestroyStarted: () => {
          console.log("onDestroyStarted");
          this.isShowEnd = true;
          if (getStorage("guiding")) {
            removeStorage("guiding");
          }
          let data = {
            orgId: getStorage("orgId"),
            guideFlag: 1,
          };
          guideParams(data).then((res) => {
            if (res.code === 200) {
              driverObj.destroy();
            }
          });
        },
      });

      driverObj.drive();
      clearTimeout(timer);
      clearTimeout(timer1);
      clearTimeout(timer2);
    },
    changeRule(e) {
      if (e == 1 || e == 0 || e == 5) {
        this.showRuleInput = true;
      } else {
        this.showRuleInput = false;
      }
    },
    toguide() {
      this.isShowGuide = false;
      setTimeout(() => {
        this.showTips();
      }, 500);
    },
    closefun() {
      this.open1 = false;
      setTimeout(() => {
        this.setOpenThree()
      }, 100);
    },
    exportsReport() {
      console.log(this.formVal)
      this.$refs["formVal"].validate((valid) => {
        if (valid) {
          if (Array.isArray(this.formVal.areaCode)) {
            this.formVal.areaCode = this.formVal.areaCode.join("-");
          }
          saveOrganizational(this.formVal).then((res) => {
            if (res.code == 200) {
              useUserStore()
                  .getInfo()
                  .then((res) => {
                    this.$message({
                      message: "保存成功",
                      type: "success",
                    });
                  });

              this.open1 = false;
              setTimeout(() => {
                this.setOpenThree()
              }, 100);
            } else {
              this.$message.error(res.msg);
            }
          });
        }
      });
    },
    getDetail() {
      let orgId = getStorage("orgId");
      getOrganizationalDetail(orgId).then((r) => {
        if (r.data) {
          this.formVal = r.data;
          console.log(this.formVal, 'fam')

        }

        getData("org_nature").then((res) => {
          res.data.forEach((item) => {
            if (item.dictValue == this.formVal.orgNature) {
              this.formVal.orgNaturedomain = item.dictLabel;
            }
          });
        });
        if (this.formVal.stage) {
          this.stage = true;
          this.changeStage(this.formVal.stage);
          this.turn = false
        }
        if (this.formVal.educational) {
          this.educational = true;
        }
        if (this.formVal.specification) {
          this.specification = true;
        }
        if (this.formVal.namePrefix) {
          this.namePrefix = true;
        }
        if (this.formVal.areaRegion) {
          this.areaRegion = true;
        }
        if (this.formVal.areaAddress) {
          this.areaAddress = true;
        }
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
      console.log(this.formVal.areaCode, "areaRegion");
      this.formVal.tenantName = getStorage("tenantName");
    },
    setOpenThree() {
      console.log(123)
      let roleIds = ['118', '102', '5e3b8094ce7b46239891828f34049a72', 'b4576ce601564116bf91d67a0c6fe775']
      let roleId = this.userLists.roleId;
      if (roleIds.includes(roleId) && getStorage("orgNature") == '0') {
        let stageValList = [0, 1, 2, 6, 7, 8]   //小学 初中 高中 小学+初中，初中+高中  小学+初中+高中
        let stage = Number(this.userLists.org.stage) //教育阶段

        const today = new Date();
        const month = today.getMonth() + 1; // 获取当前月份，+1 是因为 getMonth() 返回的月份是从 0 开始的
        if (month >= 8 && month <= 12) {
          if (stageValList.includes(stage) && today.getFullYear() != this.userLists.org.upgradeFlag) {
            console.log(today.getFullYear())
            this.open3 = true
          }
        }

      }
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
        console.log(this.stageList, "stageList");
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
      this.open2 = false;
      let data = {
        orgId: getStorage("orgId"),
      };
      setGuidance(data).then((res) => {
      });
      this.$router.push({
        path: "/orginfo/hotline",
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.task_ul .li_view:not(:first-child) {
  margin-left: 20px;
}

.guide-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.5);

  .guide-content {
    position: relative;
    width: 1000px;
    height: 530px;
    position: absolute;
    left: 50%;
    top: 50%;

    transform: translate(-50%, -50%);

    .guide-img {
      width: 100%;
      height: 100%;
    }

    .guide-text {
      cursor: pointer;
      padding: 8px 20px;
      border-radius: 20px;
      color: #3f99ff;
      background-color: #fff;
      position: absolute;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
    }

    .guide-text-end {
      cursor: pointer;
      padding: 8px 30px;
      border-radius: 5px;
      color: #fff;
      background-color: #3f99ff;
      position: absolute;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
    }
  }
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
    background: url("../assets/images/bgImage/indexBJ.png") no-repeat center center;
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
  background: url("../assets/images/bgImage/indexBgImg.png") no-repeat center center;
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
  background-color: #ebf5ff;
  border: 2px solid #9fceff;
  width: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.dialog-footer {
  display: flex;
  justify-content: center;
}

.bgBody {
  width: 800px;
  position: absolute;
  left: calc(50% - 400px);
  top: calc(50% - 230px);
  height: 462px;
  background: url("@/assets/images/bgbody.png");
  background-size: 100% 100%;
  padding: 10px 1%;

  .top {
    height: 25%;
    width: 100%;
    line-height: 5;
    color: #0058BC;
    font-family: Alibaba PuHuiTi 2.0;
    font-weight: 500;
    font-size: 20px;

  }



  .centerTit {
    font-family: Alibaba PuHuiTi 2.0;
    font-weight: 400;
    font-size: 16px;
    line-height: 28px;
    letter-spacing: 0px;
    color: #333;
      .center {
    height: 60%;
    padding: 20px 5%;
    color: #595959;

  }
  }

  .bottom {
    display: flex;
    justify-content: flex-end;
  }
}
*{
  font-family: "Alibaba PuHuiTi" !important;
}
</style>
