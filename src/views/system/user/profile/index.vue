<template>
  <div class="app-container">
    <el-row>
      <el-col :span="1.5">
        <el-button type="warning" plain @click="back()">关闭页面</el-button>
      </el-col>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="18" :xs="24" :offset="3">
        <el-card class="box-card">
          <div class="clearfix modalTitle">
            <span class="border-left"></span>
            <span>基本信息</span>
          </div>
          <div class="flex-item">
            <div class="flex-i-L">头像</div>
            <div class="text-center flex-i-R">
              <userAvatar :user="state.user" />
            </div>
          </div>
          <div class="flex-item">
            <div class="flex-i-L">姓名</div>
            <div class="flex-i-R">
              <el-input
                v-model="state.user.nickName"
                request
                :disabled="nameStatus"
                class="w-300"
                placeholder="请输入姓名"
              />
              <template v-if="nameStatus">
                <span class="mrlf15 textSpan" @click="nameUpdate">{{
                  updateTitle
                }}</span>
              </template>
              <template v-else>
                <span class="mrlf15 textSpan" @click="cancle">取消</span>
                <span class="mrlf15 textSpan" @click="NameSubmit">保存</span>
              </template>
            </div>
          </div>
          <div class="clearfix modalTitle">
            <span class="border-left"></span>
            <span>账号信息</span>
          </div>
          <div class="flex-item">
            <div class="flex-i-L">登录手机号</div>
            <div class="flex-i-R">
              <el-input
                v-model="state.user.phonenumber"
                class="w-300"
                placeholder="请输入手机号"
              />
              <span class="mrlf15 textSpan" @click="UpdateBtnFun(1)">更改</span>
            </div>
          </div>
          <div class="flex-item">
            <div class="flex-i-L">登录用户名</div>
            <div class="flex-i-R">
              <el-input
                v-model="state.user.userName"
                class="w-300"
                placeholder="请输入用户名"
              />
              <!-- <span class="mrlf15 textSpan" @click="UpdateBtnFun(2)">更改</span> -->
            </div>
          </div>
          <div class="flex-item">
            <div class="flex-i-L">登录密码</div>
            <div class="flex-i-R">
              <el-input
                v-model="state.user.passwords"
                class="w-300"
                placeholder="Please Input"
              />
              <span class="mrlf15 textSpan" @click="UpdateBtnFun(3)">更改</span>
            </div>
          </div>
          <div class="clearfix modalTitle" v-if="orgList && orgList.length">
            <span class="border-left"></span>
            <span>所在企业</span>
          </div>
          <ul class="orgList">
            <li
              class="orgLi"
              v-for="(item, index) in orgList"
              :key="item.orgId"
              @click="changeOrg(item, index)"
              :class="[activeOrg == index ? 'orgLi_active' : 'orgLi_un_active']"
            >
              <div class="el-avatar-div">
                <el-avatar
                  :size="50"
                  :src="item.orgLogo ? item.orgLogo : logo"
                />
              </div>
              <div class="orgName-div">
                {{ item.orgName }}
              </div>
              <div class="loginStatus">
                <template v-if="item.status == '0'">
                  <span v-if="item.orgId == getStorage('orgId')">当前登录</span>
                  <span v-else>正常</span>
                </template>
                <template v-if="item.status == '1'">禁用中 </template>
              </div>
              <div class="selectdiv">
                <el-select
                  v-model="roleIds"
                  class="m-2"
                  placeholder="Select"
                  @change="changeRole($event, item)"
                >
                  <el-option
                    v-for="roleList in item.roles"
                    :key="roleList.roleId"
                    :label="roleList.roleName"
                    :value="roleList.roleId"
                  />
                </el-select>
              </div>
            </li>
          </ul>
        </el-card>
      </el-col>
    </el-row>

    <resetPwd
      v-model:pwDialog="pwDialog.value"
      :password="state.user.password"
    />
    <resetPhone
      v-if="openResetPhone"
      v-model:openResetPhone="openResetPhone"
    ></resetPhone>
    <resetUsername
      v-if="openResetUsername"
      v-model:openResetUsername="openResetUsername"
      v-model:phoneNumer="phoneNumer"
    ></resetUsername>
  </div>
</template>

<script setup name="Profile">
import ROUTER from "../../../../router";
import { isHttp } from "@/utils/validate";
import userAvatar from "./userAvatar";
import userInfo from "./userInfo";
import resetPwd from "./resetPwd";
import resetPhone from "./resetPhone";
import resetUsername from "./resetUsername";
import useUserStore from "@/store/modules/user";
import { getUserProfile } from "@/api/system/user";
import { updateUserProfile } from "@/api/system/user";
import { getStorage, getTenantName, setStorage } from "@/utils/auth";
import usePermissionStore from "@/store/modules/permission";
import logo from "@/assets/logo/orgLogo.png";
import { reactive, ref } from "vue";
import { computed } from "vue";

const { proxy } = getCurrentInstance();
const activeTab = ref("userinfo");
const state = reactive({
  user: {},
  roleGroup: {},
  postGroup: {},
});

const openResetPhone = ref(false);
const activeOrg = ref("0");

const openResetUsername = ref(false);
const pwDialog = reactive({
  value: false,
});

const roleId = computed(() => {
  return getStorage("roleId");
});
const roleIds = ref(roleId.value);
const router = useRouter();
const orgList = ref([]);
const updateTitle = ref("编辑");
const nameStatus = ref(true);
const phoneNumer = ref("");

function back() {
  const roleData = {
    orgId: getStorage("orgId"),
    roleId: getStorage("roleId"),
    menuId: getStorage("menuId"),
  };
  usePermissionStore().getRoutersParamFun(roleData);
  // router.go(-1);
  router.push({
    path: "/",
  });
}

function nameUpdate() {
  nameStatus.value = false;
}
const getPwDialog = (val) => {
  if (val == "3") {
    pwDialog.value = !pwDialog.value;
  }
};

function NameSubmit() {
  if (state.user.nickName) {
    const data = {
      nickName: state.user.nickName,
      tenantName: getTenantName(),
    };
    updateUserProfile(data).then((response) => {
      proxy.$modal.msgSuccess("修改成功");
      nameStatus.value = true;
    });
  }
}

function UpdateBtnFun(val) {
  if (val == "1") {
    openResetPhone.value = true;
  }
  if (val == "2") {
    openResetUsername.value = true;
    phoneNumer.value = state.user.phonenumber;
  }
  if (val == "3") {
    pwDialog.value = !pwDialog.value;
  }
}

function getlist() {
  useUserStore()
    .getInfo()
    .then((res) => {
      state.user.passwords = "******";
      if (res.orgList && res.orgList.length) {
        orgList.value = res.orgList;
        res.orgList.forEach((item, index) => {
          if (getStorage("orgId") == item.orgId) {
            activeOrg.value = index;
          }
        });
        console.log(res.orgList, "orgList");
      }
    });
}
getlist();

function getUser() {
  getUserProfile().then((response) => {
    state.user = response.data;
    state.user.passwords = "******";
    state.roleGroup = response.roleGroup;
    state.postGroup = response.postGroup;
  });
}

function cancle() {
  getUser();
  nameStatus.value = true;
  updateTitle.value = "编辑";
}
getUser();

function changeOrg(item, index) {
  activeOrg.value = index;
  // 第几个机构
  setStorage("orgIdNum", index);
  setStorage("orgId", item.orgId);
  proxy.$modal.msgSuccess("机构切换成功。");
  setTimeout((res) => {
    back();
    window.location.reload();
  }, 500);
}
function changeRole(value, item) {
  roleIds.value = value;
  setStorage("roleId", value);
  setStorage("currentRoleId", value);
  proxy.$modal.msgSuccess("角色切换成功。");
  setTimeout((res) => {
    back();
    window.location.reload();
  }, 500);
}
</script>
<style>
.mrlf15 {
  margin-left: 15px;
}

.border-left {
  display: inline-flex;
  width: 2px;
  height: 18px;
  border: 2px solid var(--el-color-primary);
  margin-right: 5px;
}

.flex-item {
  display: flex;
  align-items: center;
  padding: 10px;
}

.flex-i-L {
  margin-right: 30px;
  width: 90px;
  text-align: right;
}

.w-300 {
  width: 300px;
}

.modalTitle {
  padding: 10px;
  display: flex;
  align-items: center;
}

.textSpan {
  font-size: 14px;
  color: var(--el-color-primary);
  cursor: pointer;
}
</style>
<style lang="scss">
.orgList {
  display: flex;
  justify-content: flex-start;
  .orgLi_active {
    border: 1px solid var(--el-color-primary) !important;
  }
  .orgLi_un_active {
    border: 1px solid var(--el-text-color-placeholder);
  }
  .orgLi {
    border-radius: 5px;
    height: 200px;
    width: 200px;
    list-style: none;
    padding: 15px;
    box-sizing: border-box;
    text-align: center;
    margin-right: 15px;

    .orgLi:last-child {
      margin-right: 0;
    }

    .el-avatar-div {
      display: flex;
      justify-content: center;
    }

    .orgName-div {
      padding: 10px 0;
    }

    .loginStatus {
      color: var(--el-color-primary);
    }

    .selectdiv {
      margin-top: 10px;
    }
  }
}
</style>
