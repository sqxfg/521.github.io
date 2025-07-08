<template>
  <el-drawer
    size="25%"
    modal-class="custom-drawer-modal"
    class="el-drawer-pr"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    @open="openDrawer"
  >
    <template #header>
      <span class="_title">{{
        !type ? "添加角色" : type == "1" ? "编辑角色" : "查看角色"
      }}</span>
    </template>
    <div class="el-drawer-line"></div>
    <el-form
      label-width="155px"
      class="el-form-height"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-form-item prop="roleName" label="角色名称 : ">
        <el-input
          v-model="formVal.roleName"
          placeholder="请输入角色名称"
          class="el-drawer-input-width"
          :disabled="isDisabled"
        />
      </el-form-item>
      <el-form-item prop="remark" label="备注 : ">
        <el-input
          v-model="formVal.remark"
          placeholder="请输入..."
          class="el-drawer-input-width"
          maxlength="200"
          :disabled="isDisabled"
          type="textarea"
        />
      </el-form-item>
      <!-- ID回显  -->
      <el-tree
        :data="treeList"
        show-checkbox
        node-key="id"
        ref="tree"
        :default-checked-keys="roleMenuId"
      >
      </el-tree>
    </el-form>
    <div slot="footer" class="el-drawer-btns" v-if="type != 2">
      <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('formVal')">保存</el-button>
    </div>
  </el-drawer>
</template>

<script>
import { validateRoleName } from "@/utils/reg.js";
import { addRole, editRoletUser } from "@/api/system/orgRole";
import { getStorage, getTenantName } from "@/utils/auth";
export default {
  data() {
    return {
      isDisabled: false,
      isShow: false, //添加是否弹出
      formVal: {
        roleName: "",
        remark: "",
        menuIds: "",
      },
      roleMenuId: [],
      rules: {
        roleName: [
          {
            required: true,
            validator: validateRoleName,
            trigger: "blur",
          },
        ],
      },
    };
  },
  props: ["rightDrawer", "type", "treeList", "row"],
  methods: {
    openDrawer() {
      if (!this.row) {
        this.$refs.formVal.resetFields();
      }
      if (this.type == "2") {
        this.isDisabled = true;
      } else {
        this.isDisabled = false;
      }
      // this.$refs.tree.setCheckedKeys([])
      this.getRow(this.row);
    },
    beforeClose() {
      this.$parent.rightDrawer = false;
      this.$refs.formVal.resetFields();
    },
<<<<<<< HEAD
=======
    getMenuAllCheckedKeys() {
  // 目前被选中的菜单节点
  let checkedKeys =this.$refs.tree.getCheckedKeys();
  // 半选中的菜单节点
  let halfCheckedKeys =this.$refs.tree.getHalfCheckedKeys();
  checkedKeys.unshift.apply(checkedKeys, halfCheckedKeys);
  return checkedKeys;
},
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((val) => {
        if (val) {
          //目前被选中的菜单节点
          let checkedKeys = this.$refs.tree.getCheckedKeys();
          if (checkedKeys.length == 0) {
            this.$message({
              message: "请选择菜单权限",
              type: "error",
            });
            return false;
          }
<<<<<<< HEAD
          this.formVal.menuIds = checkedKeys;
=======
          // this.formVal.menuIds = checkedKeys;
          this.formVal.menuIds=this.getMenuAllCheckedKeys();
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
          this.formVal.orgId = localStorage.getItem("orgId");
          this.formVal.tenantName = getTenantName();

          if (this.type == 1) {
            editRoletUser(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: "编辑成功",
                  type: "success",
                });
                this.$parent.rightDrawer = false;
                this.$parent.getList();
              }
            });
          } else {
            addRole(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: "添加成功",
                  type: "success",
                });
                this.$refs.formVal.resetFields();
                this.$refs.tree.setCheckedKeys([]); //取消树的选中
                this.$parent.rightDrawer = false;
                this.$parent.getList();
              }
            });
          }
        }
      });
    },
    changeTree(data, isChange) {
      if (isChange) {
        data.forEach((item) => {
          item.disabled = isChange;
          if (item.children && item.children.length > 0) {
            this.changeTree(item.children, isChange);
          }
        });
      }
      data.forEach((item) => {
        item.disabled = isChange;
        if (item.children && item.children.length > 0) {
          this.changeTree(item.children, isChange);
        }
      });
    },
    cancel(formName) {
      this.$refs[formName].resetFields();
      this.$parent.rightDrawer = false;
    },
    getRow(val) {
      this.$nextTick(() => {
        this.roleMenuId = [];
        if (val && this.type == "1") {
          this.roleMenuId = this.row.roleMenuId;
          this.$refs.tree.setCheckedKeys(this.roleMenuId);
          this.formVal = JSON.parse(JSON.stringify(val));
          this.changeTree(this.treeList, false);
        } else if (val && this.type == "2") {
          this.formVal = JSON.parse(JSON.stringify(val));
          this.roleMenuId = this.row.roleMenuId;
          this.$refs.tree.setCheckedKeys(this.roleMenuId);
          this.changeTree(this.treeList, true);
        } else {
          this.$refs.tree.setCheckedKeys([]);
          this.changeTree(this.treeList, false);
        }
      });
    },
  },

  watch: {
    rightDrawer(val) {
      this.isShow = val;
    },
  },
};
</script>

<style scoped>
/* --------添加弹出框--------------- */
:deep(.el-input--suffix) {
  height: 100% !important;
}

.cancel {
  background-color: rgba(242, 242, 242, 1) !important;
  color: #7f7f7f !important;
  border: none;
}

._addInputs {
  align-items: center;
}

._input {
  width: 250px;
}

._textarea {
  width: 250px;
}

._title {
  color: #333;
  font-size: 18px;
  font-weight: 400;
}

/* :deep(.el-tooltip__trigger) {
  width: 250px !important;
}

:deep(.el-input__wrapper) {
  width: 250px;
} */
</style>
