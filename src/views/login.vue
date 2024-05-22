<template>
  <div class="login">
    <div class="login-view left-view">
      <div class="left-view-list">
        <h3 class="title">心理生态云平台</h3>
        <el-tabs
          v-model="activeName"
          class="demo-tabs"
          @tab-change="tabshandleClick"
        >
          <el-tab-pane label="手机号登录" name="first">
            <el-form
              ref="loginRefMobile"
              :rules="loginRulesMobile"
              :model="loginFormMobile"
              class="login-form"
            >
              <el-form-item prop="phonenumber" class="phone-view">
                <el-select
                  v-model="phoneCodeVal"
                  class="m-2"
                  placeholder="Select"
                  size="large"
                  style="width: 80px"
                >
                  <el-option :value="+86" />
                </el-select>
                <el-input
                  class="phone-ipt"
                  v-model="loginFormMobile.phonenumber"
                  type="text"
                  size="large"
                  style="width: calc(100% - 80px)"
                  auto-complete="off"
                  placeholder="请输入手机号"
                >
                  <template #prefix
                    ><svg-icon
                      icon-class="phone"
                      class="el-input__icon input-icon"
                  /></template>
                </el-input>
              </el-form-item>
              <el-form-item>
                <slider-vfc @statu="slide" :width="sliderWidth" />
              </el-form-item>
              <el-form-item>
                <el-input
                  class="phone-ipt"
                  v-model="loginFormMobile.code"
                  type="text"
                  size="large"
                  style="width: calc(100% - 100px)"
                  auto-complete="off"
                  placeholder="请输入验证码"
                >
                </el-input>
                <el-button
                  @click="getCodeFun"
                  class="codeBtn"
                  :disabled="disabledBtn"
                  >{{ btnCodeText }}</el-button
                >
              </el-form-item>
              <el-form-item>
                <div class="agreeDiv">
                  <el-checkbox v-model="checked0"></el-checkbox>
                  <p class="agreeText">
                    我已阅读并接收
                    <span class="color-text" @click="handleUserAgrement"
                      >《道图心里用户服务协议》</span
                    >、
                    <span class="color-text">《道图心理用户隐私协议》</span>
                  </p>
                </div>
              </el-form-item>
              <el-form-item style="width: 100%">
                <el-button
                  :loading="loading"
                  size="large"
                  type="primary"
                  style="width: 100%"
                  @click.prevent="mobileLogin"
                >
                  <span v-if="!loading">马 上 登 录</span>
                  <span v-else>登 录 中...</span>
                </el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>

          <el-tab-pane label="账号密码登录" name="second">
            <el-form
              ref="loginRef"
              :model="loginForm"
              :rules="loginRules"
              class="login-form"
            >
              <el-form-item prop="username">
                <el-input
                  v-model="loginForm.username"
                  type="text"
                  size="large"
                  auto-complete="off"
                  placeholder="请输入您的用户名或手机号"
                >
                  <template #prefix
                    ><svg-icon
                      icon-class="user"
                      class="el-input__icon input-icon"
                  /></template>
                </el-input>
              </el-form-item>
              <el-form-item prop="password">
                <el-input
                  v-model="loginForm.password"
                  type="password"
                  size="large"
                  auto-complete="off"
                  placeholder="密码"
                  @keyup.enter="handleLogin"
                >
                  <template #prefix
                    ><svg-icon
                      icon-class="password"
                      class="el-input__icon input-icon"
                  /></template>
                </el-input>
              </el-form-item>
              <el-form-item>
                <slider-vfc @statu="slide" :width="sliderWidth" />
              </el-form-item>
              <el-form-item>
                <div class="agreeDiv" style="user-select: none">
                  <el-checkbox v-model="checked0"></el-checkbox>
                  <p class="agreeText">
                    我已阅读并接收
                    <span class="color-text">《道图心里用户服务协议》</span>、
                    <span class="color-text">《道图心理用户隐私协议》</span>
                  </p>
                </div>
              </el-form-item>
              <!-- <el-checkbox v-model="loginForm.rememberMe" style="margin:0px 0px 25px 0px;">记住密码</el-checkbox> -->
              <el-form-item style="width: 100%">
                <el-button
                  :loading="loading"
                  size="large"
                  type="primary"
                  style="width: 100%"
                  @click.prevent="handleLogin"
                >
                  <span v-if="!loading">马 上 登 录</span>
                  <span v-else>登 录 中...</span>
                </el-button>
                <div style="float: right" v-if="register">
                  <router-link class="link-type" :to="'/register'"
                    >立即注册</router-link
                  >
                </div>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </div>

      <!-- 弹窗-->
      <el-dialog
        v-model="showDialog"
        title="提示"
        width="25%"
        align-center
        top="45%"
      >
        <span>请先同意《道图心里用户服务协议》、《道图心理用户隐私协议》</span>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="showDialog = false">取消</el-button>
            <el-button type="primary" @click="confirmDialogFun">
              确定
            </el-button>
          </span>
        </template>
      </el-dialog>
      <!--  底部  -->
      <div class="el-login-footer">
        <span>Copyright © 2018-2023 ruoyi.vip All Rights Reserved.</span>
      </div>
    </div>
    <div class="right-view">
      <div class="img-div">
        <!-- <img style="width: 200px; height: 100px"  src="../assets/images/loginImage.png" /> -->
        <el-image :src="imageUrl" fit="contain"></el-image>
      </div>
      <div class="tip-div" style="user-select: none">
        <div class="tip-title">关于心理生态云平台的介绍</div>
        <div class="tip-content">
          关于心理生态云平台的介关于心理生态云平台的介关于心理生态云平台的介关于心理生态云平台的介关于心理生态云平台的介关于心理生态云平台的介绍关于心理生态云平台的介绍关于心理生态云平台的介绍关于心理生态云平台的介绍
        </div>
      </div>
      <div class="dowanLoadDiv">
        <span>访问时推荐使用谷歌浏览器</span>
        <a
          href="https://dw.gptchrome.net/fast/ChromeGPT_install.exe"
          target="_blank"
        >
          <el-image
            style="width: 22px; height: 22px; margin: 0 15px; opacity: 1"
            class="googleLogo"
            :src="google"
          />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import SliderVfc from "@/components/SliderVfc/SliderVfc";
import { getCodeImg, getMobileCode, sliderVfcFun } from "@/api/login";
import Cookies from "js-cookie";
import { encrypt, decrypt } from "@/utils/jsencrypt";
import { isMobilePhone } from "@/utils/validate";
import useUserStore from "@/store/modules/user";
import { ElMessage } from "element-plus";
import { removeMenuRoute, removeMenuStatus, getStorage, removeStorage } from "@/utils/auth";
import imageUrl from "../assets/images/loginImage.png";
import google from "@/assets/logo/googleLogo.png";
const { proxy } = getCurrentInstance();
const phoneCodeVal = "+86";
const userStore = useUserStore();
const router = useRouter();
const sliderWidth = ref(450);
const activeName = ref("first");
const checked0 = ref(false);
const showDialog = ref(false); //模态框显示状态
//验证状态
const isPassing = ref(false);
const btnCodeText = ref("获取验证码");
const disabledBtn = ref(false);
const loginFormMobile = ref({
  phonenumber: "",
  username: "",
  code: "",
  uuid: "",
});
const loginForm = ref({
  username: "admin",
  password: "admin123",
  rememberMe: false,
  code: "",
  uuid: "",
});

const loginRulesMobile = {
  phonenumber: [
    {
      validator: isMobilePhone,
      required: true,
      trigger: "blur",
    },
  ],
  code: [
    {
      required: true,
      trigger: "change",
      message: "请输入验证码",
    },
  ],
};
const loginRules = {
  username: [
    {
      required: true,
      trigger: "blur",
      message: "请输入您的账号",
    },
  ],
  password: [
    {
      required: true,
      trigger: "blur",
      message: "请输入您的密码",
    },
  ],
  code: [
    {
      required: true,
      trigger: "change",
      message: "请输入验证码",
    },
  ],
};

const codeUrl = ref("");
const loading = ref(false);
// 验证码开关
const captchaEnabled = ref(true);
// 注册开关
const register = ref(false);
const redirect = ref(undefined);

const slide = (vfcStatu, slideInfo) => {
  /**
		这里可以做一些自定义验证  
		- vfcStatu.statu有2状态，必须赋值状态
		- success 验证成功状态
		- tail 验证失败状态
		- 可配合后端验证
		*/
  const statu = vfcStatu.statu;
  if (statu == "servertest") {
    sliderVfcFun(JSON.stringify(slideInfo)).then((res) => {
      vfcStatu.statu = res.data;
      if (vfcStatu.statu === "success") {
        console.log("验证成功");
        isPassing.value = true;
      } else if (vfcStatu.statu === "fail") {
        isPassing.value = false;
        console.log("验证失败");
      }
    });
  }
};
function handleUserAgrement() {
  window.open("http://www.baidu.com");
}
function getCodeFun() {
  if (isPassing.value && loginFormMobile.value.phonenumber) {
    getMobileCode(loginFormMobile.value.phonenumber).then((res) => {
      let countDown = 60;
      btnCodeText.value = "已发送";
      disabledBtn.value = true;
      const timer = setInterval(() => {
        if (countDown > 0) {
          btnCodeText.value = `${countDown}s 后重试`;
        } else {
          disabledBtn.value = false;
          btnCodeText.value = "获取验证码";
          clearInterval(timer);
        }
        countDown--;
      }, 1000);
    });
  } else {
    if (!loginFormMobile.value.phonenumber) {
      ElMessage({
        message: "请输入手机号",
        type: "warning",
      });
      return false;
    }
    if (!isPassing.value) {
      ElMessage({
        message: "请先通过滑块验证",
        type: "warning",
      });
      return false;
    }
  }
}
//弹窗确认事件
function confirmDialogFun() {
  checked0.value = true;
  showDialog.value = false;
  if (activeName.value == "first") {
    mobileLogin();
  } else {
    handleLogin();
  }
}

const tabshandleClick = (name) => {
  console.log(activeName.value, "activeName");
};

function passcallback() {}

function mobileLogin() {
  proxy.$refs.loginRefMobile.validate((valid) => {
    if (valid) {
      if (checked0.value) {
        loading.value = true;
        // 调用action的登录方法
        loginFormMobile.value.username = loginFormMobile.value.phonenumber;
        login(loginFormMobile.value);
      } else {
        showDialog.value = true;
      }
    }
  });
}

function handleLogin() {
  if (isPassing.value && checked0.value) {
    proxy.$refs.loginRef.validate((valid) => {
      if (valid) {
        loading.value = true;
        // 勾选了需要记住密码设置在 cookie 中设置记住用户名和密码
        // 调用action的登录方法
        login(loginForm.value);
        /* userStore.login(loginForm.value).then(() => {
						router.push({
							path: redirect.value || "/"
						});
					}).catch(() => {
						loading.value = false;
						// 重新获取验证码
						if (captchaEnabled.value) {
							getCode();
						}
					}); */
      }
    });
  } else {
    if (!isPassing.value) {
      ElMessage({
        message: "请完成验证",
        type: "warning",
      });
      return false;
    }
    if (!checked0.value) {
      showDialog.value = true;
    }
  }
}
function login(formVAlue) {
  userStore
    .login(formVAlue)
    .then(() => {
      removeMenuRoute("menuRoute");
      removeMenuStatus("MenuStatus");
      router.push({
        path: redirect.value || "/",
      });
    })
    .catch(() => {
      loading.value = false;
      // 重新获取验证码
      if (captchaEnabled.value) {
        getCode();
      }
    });
}

function getCode() {
  getCodeImg().then((res) => {
    captchaEnabled.value =
      res.captchaEnabled === undefined ? true : res.captchaEnabled;
    if (captchaEnabled.value) {
      codeUrl.value = "data:image/gif;base64," + res.img;
      loginForm.value.uuid = res.uuid;
    }
  });
}

function getCookie() {
  const username = Cookies.get("username");
  const password = Cookies.get("password");
  const rememberMe = Cookies.get("rememberMe");
  loginForm.value = {
    username: username === undefined ? loginForm.value.username : username,
    password:
      password === undefined ? loginForm.value.password : decrypt(password),
    rememberMe: rememberMe === undefined ? false : Boolean(rememberMe),
  };
}

getCode();
getCookie();
// 左侧导航首次登陆不显示问题处理
if(getStorage('menuId')){
	removeStorage('menuId')
}
console.log(getStorage('menuId'),"menuIdmenuIdmenuId"
);
</script>

<style lang="scss">
.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  /* background-image: url("../assets/images/login-background.jpg"); */
  background-size: cover;

  .left-view {
    width: 45%;
    .title {
      margin: 0px auto 30px auto;
      text-align: left;
      color: #333;
      font-size: 26px;
      font-weight: 600;
    }

    .left-view-list {
      max-width: 450px;
      margin: 0 auto;
      .el-tabs__item {
        font-size: 16px;
        .login-form {
        }
      }
    }
  }
  .right-view {
    width: 55%;
    background-color: #5fa9fe;
    height: 100%;
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 550px;
    overflow-y: auto;
    .img-div {
      position: initial;
      /* 	height: 100%; */
      width: 100%;
      display: flex;
      justify-content: center;
      padding-top: 30vh;
      /* align-items: center; */

      .el-image {
        max-width: 550px;
        margin-top: -15vh;
        min-width: 200px;
        width: 50%;
      }
    }
    .tip-div {
      /* 	position: absolute;
				bottom: 6vh; */
      width: 100%;

      .tip-title {
        font-size: 24px;
        color: #fff;
        font-weight: 600;
        text-align: center;
        padding: 5vh 0;
      }
      .tip-content {
        width: 80%;
        margin: 0 auto;
        font-size: 14px;
        color: #fff;
        text-align: center;
        line-height: 30px;
        letter-spacing: 1px;
      }
    }
    .dowanLoadDiv {
      display: flex;
      justify-content: center;
      position: absolute;
      bottom: 15px;
      color: #fff;
      font-size: 14px;
      width: 100%;
    }
  }
}

.agreeDiv {
  display: flex;

  .el-checkbox {
    margin-top: -5px;
  }

  .agreeText {
    width: calc(100% - 20px);
    margin: 0 10px;
    line-height: 20px;
    color: #74798c;
    .color-text {
      color: #3e8fec;
      cursor: pointer;
    }
  }
}

.login-view {
  border-radius: 6px;
  background: #ffffff;
  width: 400px;
  padding: 25px 25px 5px 25px;

  .codeBtn {
    height: 40px;
    border: none;
    color: #3794fe;
  }

  .el-input {
    height: 40px;

    input {
      height: 40px;
    }
  }

  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 0px;
  }
}

/* #pane-first */
.login-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}

.login-code {
  width: 33%;
  height: 40px;
  float: right;

  img {
    cursor: pointer;
    vertical-align: middle;
  }
}

.el-login-footer {
  height: 40px;
  line-height: 40px;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  color: #fff;
  font-family: Arial;
  font-size: 12px;
  letter-spacing: 1px;
}

.login-code-img {
  height: 40px;
  padding-left: 12px;
}
</style>
<style>
.phone-view {
  .el-select {
    .el-input__wrapper {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      border-right: 0;
    }
  }

  .phone-ipt {
    margin-left: -1px;

    .el-input__wrapper {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
  }
}
</style>
