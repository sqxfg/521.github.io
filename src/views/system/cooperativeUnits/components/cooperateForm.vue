<template>
  <div>
    <el-drawer
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
      v-model="props.openVs"
      :direction="direction"
      :before-close="canscels"
    >
      <template #header>
        <div class="title">{{ props.title }}</div>
      </template>
      <div class="line"></div>
      <el-form
        ref="ruleFormRef"
        :model="data.ruleForm"
        :rules="data.rules"
        class="el-form-height"
        label-width="105px"
        :size="formSize"
        status-icon
      >
        <el-form-item label="诉求：" prop="appeal">
          <el-input
            v-model="data.ruleForm.appeal"
            class="el-drawer-input-width"
            type="textarea"
          />
        </el-form-item>
        <el-form-item label="联系人：" prop="contactPerson">
          <el-input
            v-model="data.ruleForm.contactPerson"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="联系方式：" prop="contactPhone">
          <el-input
            v-model="data.ruleForm.contactPhone"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item> </el-form-item>
      </el-form>
      <div slot="footer" class="el-drawer-btns">
        <el-button class="cancel" @click="canscels('ruleFormRef')"
          >取消</el-button
        >
        <el-button type="primary" @click="submitForm('ruleFormRef')">
          确定
        </el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { ElMessageBox } from "element-plus";
import { getMindOrgList, saveBindingMind } from "@/api/cooperate";
const { proxy } = getCurrentInstance();
const drawer = ref(false);
const drawer2 = ref(false);
const radio1 = ref("Option 1");
const props = defineProps({
  openVs: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: "",
  },
  mindOrgId: {
    type: String,
    default: "",
  },
  getList: {
    type: Function,
  },
});
const emit = defineEmits(["setOpen"]);
const data = reactive({
  ruleForm: {
    appeal: "",
    contactPerson: "",
    contactPhone: "",
  },
  rules: {
    appeal: [{ required: true, message: "诉求不能为空", trigger: "blur" }],
    contactPerson: [
      { required: true, message: "联系人不能为空", trigger: "blur" },
    ],
    contactPhone: [
      { required: true, message: "联系方式不能为空", trigger: "blur" },
      { pattern: /^1[3456789]\d{9}$/, message: "请输入正确的手机号" },
    ],
  },
});

/** 提交按钮 */
function submitForm(roleRef) {
  proxy.$refs[roleRef].validate((valid) => {
    if (valid) {
      data.ruleForm.mindOrgId = props.mindOrgId;
      saveBindingMind(data.ruleForm).then((res) => {
        if (res.data) {
          canscels();

          proxy.$modal.msgSuccess("操作成功");
        } else {
          proxy.$modal.msgError(res.message);
        }
      });
    }
  });
}
const canscels = (formEl) => {
  emit("setOpen", false);
  //  props.openVs.value = false;
  proxy.getList();
  if (!formEl) return;
  formEl.resetFields();
};

const confirmClick = () => {
  ElMessageBox.confirm(`Are you confirm to chose ${radio1.value} ?`)
    .then(() => {
      drawer2.value = false;
    })
    .catch(() => {
      // catch error
    });
};
</script>

<style lang="scss" scoped>
._btns {
  position: absolute;
  right: 5%;
  bottom: 2%;
  text-align: right;
  .cancel {
    background: #fff !important;
    border: 1px solid #c0c5cb !important;
  }
  button {
    width: 80px;
    height: 38px;
  }
}

.title {
  color: #282d30 !important;
  font-size: 18px !important;
  font-weight: 400 !important;
}
.line {
  width: 98%;
  height: 15px;
  margin: 0 auto;
  border-top: 1px solid #e1e3e6;
}
.el-drawer-input-width{
  width: 92% !important;
}
.el-drawer__body{
  overflow: hidden !important;
}
</style>
