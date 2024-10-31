<template>
  <el-dialog
    :model-value="pwDialog"
    title="修改密码"
    width="600"
    center
    class="custom-dialog-modal"
  >
    <el-form ref="pwdRef" :model="user" :rules="rules" label-width="80px">
      <!-- <el-form-item label="旧密码" prop="oldPassword" v-if="password">
				<el-input v-model="user.oldPassword" placeholder="请输入旧密码" type="password" show-password />
			</el-form-item> -->
      <el-form-item label="新密码" prop="newPassword">
        <el-input
          v-model="user.newPassword"
          placeholder="请输入新密码"
          type="password"
          show-password
        />
      </el-form-item>
      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input
          v-model="user.confirmPassword"
          placeholder="请确认新密码"
          type="password"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="close">关闭</el-button>
        <el-button type="primary" @click="submit"> 保存 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { updateUserPwd } from "@/api/system/user";

import { removeMenuRoute, removeMenuStatus } from "@/utils/auth.js";
import useUserStore from "@/store/modules/user";
const { proxy } = getCurrentInstance();
const props = defineProps({
  password: {
    type: String,
    default: null,
  },
  pwDialog: {
    type: Boolean,
    default: null,
  },
});
const { pwDialog, password } = toRefs(props);
const emit = defineEmits(["update:pwDialog"]);
const user = reactive({
  //   oldPassword: undefined,
  newPassword: undefined,
  confirmPassword: undefined,
});

const equalToPassword = (rule, value, callback) => {
  if (user.newPassword !== value) {
    callback(new Error("两次输入的密码不一致"));
  } else {
    callback();
  }
};
const rules = ref({
  //   oldPassword: [
  //     {
  //       required: true,
  //       message: "旧密码不能为空",
  //       trigger: "blur",
  //     },
  //   ],
  newPassword: [
    {
      required: true,
      message: "新密码不能为空",
      trigger: "blur",
    },
    {
      min: 8,
      max: 18,
      message: "长度在 8 到 18 个字符",
      trigger: "blur",
    },
    {
      pattern: /^(?=.*[A-Z])/,
      message: "至少含大写字母",
      trigger: "blur",
    },
    {
      pattern: /^(?=.*[a-z])/,
      message: "至少含小写字母",
      trigger: "blur",
    },
    {
      pattern: /^(?=.*[~!@#$%^&*()_+])/,
      message: "至少含特殊字符",
      trigger: "blur",
    },
  ],
  confirmPassword: [
    {
      required: true,
      message: "确认密码不能为空",
      trigger: "blur",
    },
    {
      required: true,
      validator: equalToPassword,
      trigger: "blur",
    },
  ],
});

/** 提交按钮 */
function submit() {
  proxy.$refs.pwdRef.validate((valid) => {
    if (valid) {
      updateUserPwd(user.oldPassword, user.newPassword).then((response) => {
        proxy.$modal
          .confirm("重置密码后会退出系统,是否确定？")
          .then(() => {
            useUserStore()
              .logOut()
              .then(() => {
                proxy.$modal.msgSuccess("修改成功");
                removeMenuRoute("menuRoute");
                removeMenuStatus("MenuStatus");
                setTimeout(() => {
                  location.href = "/index";
                }, 1000);
              });
          })
          .catch(() => {});
      });
    }
  });
}
/** 关闭按钮 */
function close() {
  proxy.$refs.pwdRef.resetFields();
  emit("update:pwDialog", !pwDialog);
}
</script>
