<template>
  <el-dialog
    class="custom-dialog-modal"
    v-model="isShow"
    :title="dialogData.dialogTitle"
    width="30%"
    @closed="beforeClose"
  >
    <span>{{ dialogData.dialogContent }}</span>
    <template #footer>
      <el-form
        class="_addInputs"
        :model="formVal"
        ref="formVal"
        v-if="dialogData.isPas"
        :rules="rules"
      >
        <el-form-item prop="password" label="新密码 : " required>
          <el-input
            class="_input"
            v-model="formVal.password"
            placeholder="请输入密码"
            type="password"
            show-password
          />
        </el-form-item>
      </el-form>
      <span class="">
        <el-button
          v-if="!dialogData.hiddenCancel"
          type="primary"
          @click="beforeClose"
          >取消</el-button
        >
        <el-button type="primary" @click="submit">
          {{ dialogData.btnContent }}
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script>
import {
  delectOrganizational,
  changeStatus,
  resetPwd,
} from "@/api/system/orgAnizational";
export default {
  data() {
    return {
      isShow: false,
      formVal: {
        password: "XLjk@2024!",
      },
      rules: {
        password: [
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
      },
    };
  },
  props: ["dialogData", "dialogVisible"],
  methods: {
    beforeClose() {
      this.$parent.dialogVisible = false;
    },
    //头部操作栏
    submit() {
      if (this.dialogData.isDelect) {
        delectOrganizational(this.dialogData.orgId).then((res) => {
          if (res.code == "200") {
            this.$message({
              message: `${this.dialogData.btnContent}成功`,
              type: "success",
            });
            this.$parent.dialogVisible = false;
            this.$parent.getList();
          }
        });
      } else if (this.dialogData.isNo) {
        let data = {
          status: this.dialogData.status,
          orgId: this.dialogData.orgId,
        };
        changeStatus(data).then((res) => {
          console.log(res);
          if (res.code == "200") {
            this.$message({
              message: `${this.dialogData.btnContent}成功`,
              type: "success",
            });
            this.$parent.dialogVisible = false;
            this.$parent.getList();
          }
        });
      } else if (this.dialogData.isChange) {
        this.$refs["formVal"].validate((val) => {
          if (val) {
            //重置密码
            let data = {
              userId: this.dialogData.userId,
              password: this.formVal.password,
            };
            resetPwd(data).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: `${this.dialogData.btnContent}成功`,
                  type: "success",
                });
                this.$parent.dialogVisible = false;
                this.$parent.getList();
              }
            });
          }
        });
      }
    },
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val;
    },
  },
};
</script>

<style scoped>
._btn {
  background-color: rgba(0, 191, 191, 1);
  color: white;
  width: 110px;
  height: 40px;
  border-radius: 8%;
}

._btns {
  margin-top: 50px;
  display: flex;
  justify-content: center;
}
</style>
