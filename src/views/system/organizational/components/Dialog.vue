<template>
  <el-dialog
    class="custom-dialog-modal"
    v-model="isShow"
    :title="dialogData.dialogTitle"
    width="30%"
    @closed="beforeClose"
    @open="open"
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
            class="el-drawer-input-width"
            v-model="formVal.password"
            placeholder="请输入密码"
            type="password"
            show-password
            @input="checkPWD"
          />
        </el-form-item>
        <el-form-item prop="hasMinLength">
          <div
            class="tipsText"
            :class="{
              green: formVal.hasMinLength == '0',
              red: formVal.hasMinLength == '1',
            }"
          >
            <el-icon
              v-if="formVal.hasMinLength == '0'"
              color="#00A854"
              class="iconM_R"
            >
              <CircleCheckFilled />
            </el-icon>
            <el-icon
              v-else-if="formVal.hasMinLength == '1'"
              color="#F04134"
              class="iconM_R"
            >
              <CircleCloseFilled />
            </el-icon>
            <el-icon v-else color="#CCCCCC" class="iconM_R">
              <WarningFilled />
            </el-icon>
            长度在 8 到 18 个字符
          </div>
        </el-form-item>
        <el-form-item prop="hasUpperCase">
          <div
            class="tipsText"
            :class="{
              green: formVal.hasUpperCase == '0',
              red: formVal.hasUpperCase == '1',
            }"
          >
            <el-icon
              v-if="formVal.hasUpperCase == '0'"
              color="#00A854"
              class="iconM_R"
            >
              <CircleCheckFilled />
            </el-icon>
            <el-icon
              v-else-if="formVal.hasUpperCase == '1'"
              color="#F04134"
              class="iconM_R"
            >
              <CircleCloseFilled />
            </el-icon>
            <el-icon v-else color="#CCCCCC" class="iconM_R">
              <WarningFilled />
            </el-icon>
            至少含大写字母
          </div>
        </el-form-item>
        <el-form-item prop="hasLowerCase">
          <div
            class="tipsText"
            :class="{
              green: formVal.hasLowerCase == '0',
              red: formVal.hasLowerCase == '1',
            }"
          >
            <el-icon
              v-if="formVal.hasLowerCase == '0'"
              color="#00A854"
              class="iconM_R"
            >
              <CircleCheckFilled />
            </el-icon>
            <el-icon
              v-else-if="formVal.hasLowerCase == '1'"
              color="#F04134"
              class="iconM_R"
            >
              <CircleCloseFilled />
            </el-icon>
            <el-icon v-else color="#CCCCCC" class="iconM_R">
              <WarningFilled />
            </el-icon>
            至少含小写字母
          </div>
        </el-form-item>
        <el-form-item prop="hasSpecial">
          <div
            class="tipsText"
            :class="{
              green: formVal.hasSpecial == '0',
              red: formVal.hasSpecial == '1',
            }"
          >
            <el-icon
              v-if="formVal.hasSpecial == '0'"
              color="#00A854"
              class="iconM_R"
            >
              <CircleCheckFilled />
            </el-icon>
            <el-icon
              v-else-if="formVal.hasSpecial == '1'"
              color="#F04134"
              class="iconM_R"
            >
              <CircleCloseFilled />
            </el-icon>
            <el-icon v-else color="#CCCCCC" class="iconM_R">
              <WarningFilled />
            </el-icon>
            至少含特殊字符 ~!@#$%^&*()_+ 等
          </div>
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
        hasMinLength: "2",
        hasUpperCase: "2",
        hasLowerCase: "2",
        hasSpecial: "2",
      },
      rules: {
        password: [
          {
            required: true,
            message: "新密码不能为空",
            trigger: "blur",
          },
        ],
      },
    };
  },
  props: ["dialogData", "dialogVisible"],
  methods: {
    open() {
      if (this.dialogData.isChange) {
        this.checkPWD();
      }
    },
    checkPWD(value) {
      let val = this.formVal.password == "" ? value : this.formVal.password;

      let reg = /^(?=.*[A-Z])/;
      let reg2 = /^(?=.*[a-z])/;
      let reg3 = /[!@#$%^&*()~\-_=+\[\]{}|\\;:'",.<>/?]/;

      if (val.length > 18 || val.length < 8) {
        this.formVal.hasMinLength = "1";
      } else {
        this.formVal.hasMinLength = "0";
      }
      if (reg.test(val)) {
        this.formVal.hasUpperCase = "0";
      } else {
        this.formVal.hasUpperCase = "1";
      }
      if (reg2.test(val)) {
        this.formVal.hasLowerCase = "0";
      } else {
        this.formVal.hasLowerCase = "1";
      }
      if (reg3.test(val)) {
        this.formVal.hasSpecial = "0";
      } else {
        this.formVal.hasSpecial = "1";
      }
    },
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
        if (
          this.formVal.hasMinLength == "0" &&
          this.formVal.hasSpecial == "0" &&
          this.formVal.hasUpperCase == "0" &&
          this.formVal.hasLowerCase == "0"
        ) {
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
        } else {
          this.$modal.confirm("请根据提示正确填写密码！");
        }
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
