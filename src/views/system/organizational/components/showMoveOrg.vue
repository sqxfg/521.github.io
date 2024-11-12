<template>
  <el-drawer
    size="25%"
    modal-class="custom-drawer-modal"
    class="el-drawer-pr"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @open="openDrawer"
  >
    <template #header>
      <span class="_title">单位转移</span>
    </template>
    <el-form
      class="el-form-height"
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      :rules="rules"
      label-width="155px"
    >
      <el-form-item prop="phoneNumber" label="被转移账号 :">
        <el-input
          class="el-drawer-input-width"
          v-model="queryParams.phoneNumber"
          placeholder="请输入被转移账号"
          maxlength="50"
        />
      </el-form-item>
      <el-form-item prop="orgName" label="被转移单位名称 :">
        <el-input
          class="el-drawer-input-width"
          v-model="queryParams.orgName"
          placeholder="请输入被转移单位名称"
          maxlength="50"
        />
      </el-form-item>
      <div>
        <el-button
          class="btn"
          type="primary"
          plain
          @click="searchOrg('queryForm')"
          >搜索该单位</el-button
        >
      </div>
    </el-form>
    <el-form
      label-width="155px"
      ref="queryForm2"
      :model="queryParams"
      :rules="rules"
      v-if="showParentId"
    >
      <div class="textStyle">该单位符合转移条件请补充以下信息：</div>
      <el-form-item prop="parentId" label="上级单位 :">
        <el-cascader
          :options="parentIdList"
          class="m-2 el-drawer-input-width"
          :props="{
            checkStrictly: true,
            value: 'orgId',
            label: 'orgName',
            emitPath: true,
          }"
          clearable
          placeholder="请选择上级单位"
          v-model="queryParams.parentId"
        ></el-cascader>
      </el-form-item>
    </el-form>
    <div slot="footer" class="el-drawer-btns">
      <el-button type="primary" @click="cancel('queryForm')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('queryForm')" class=""
        >保存</el-button
      >
    </div>
  </el-drawer>
</template>

<script>
import { validateInputRegular } from "@/utils/reg.js";
import { getCustomer, editCustomer } from "@/api/system/operation_customer";
import { getOrganizational } from "@/api/system/orgAnizational";
export default {
  data() {
    return {
      isShow: false, //添加是否弹出
      showParentId: false,
      queryParams: {
        phoneNumber: "",
        orgName: "",
        parentId: "",
      },
      parentIdList: [],
      moveData: [],
      isShow: false,
      rules: {
        phoneNumber: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "被转移账号",
          },
        ],
        orgName: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "被转移单位名称",
          },
        ],
        parentId: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "上级单位",
          },
        ],
      },
    };
  },
  props: ["showMove"],

  methods: {
    getList() {
      let data = {};
      data.ancestors = this.$route.query.orgId;
      getOrganizational(data).then((res) => {
        this.parentIdList = res.data;
      });
    },
    submitForm(formName) {
      this.$refs["queryForm"].validate((valid) => {
        if (valid) {
          this.$refs["queryForm2"].validate((valid) => {
            if (valid) {
              let data = "";
              this.moveData[0].parentId = this.queryParams.parentId[0];
              data = this.moveData[0];
              data.user = {};
              data.user.nickName = data.nickName;
              data.user.userName = "";
              data.user.phonenumber = data.phonenumber;
              data.user.userId = data.userId;
              data.user.roleIds = [data.roleId.replace(/,/g, "")];
              console.log(data, "数据");
              editCustomer(data).then((res) => {
                if (res.code == "200") {
                  this.$message({
                    message: "转移成功",
                    type: "success",
                  });
                  setTimeout(() => {
                    this.cancel();
                  }, 500);
                }
              });
            }
          });
        }
      });
    },
    // 添加/编辑框
    searchOrg(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          getCustomer(this.queryParams).then((res) => {
            this.moveData = res.data;
            if (res.data.length > 0) {
              this.showParentId = true;
              this.getList();
            } else {
              this.$message({
                message: "该单位不存在",
                type: "error",
              });
              this.showParentId = false;
            }
          });
        }
      });
    },

    cancel(formName) {
      this.$refs["queryForm"].resetFields();
      this.$parent.showMove = false;
      this.$parent.getList();
    },

    openDrawer() {},
  },
  watch: {
    showMove(val) {
      this.isShow = val;
    },
  },
};
</script>

<style scoped>
.textStyle {
  color: #aaa;
  font-size: 12px;
  text-align: center;
  width: 205px;
  margin-top: 20px;
}
</style>
