<template>
  <el-drawer
    class="custom-drawer-modal"
    v-model="props.rightDrawer"
    direction="rtl"
    :modal="true"
    @closed="handleClose"
    size="25%"
  >
    <template #header>
      <span class="_title">{{ "设置" }}</span>
    </template>
    <div class="el-drawer-line"></div>
    <el-form
      class="el-form-height"
      ref="formVal"
      :model="data.formVal"
      label-width="auto"
      :rules="data.rules"
      style="max-width: 600px"
    >
      <el-form-item prop="equipmentName" label="设备名称 : ">
        <el-input
          class="_input"
          v-model="data.formVal.equipmentName"
          placeholder="请输入设备名称"
        />
      </el-form-item>
      <el-form-item
        prop="openAirconditionFlag"
        v-if="list.softwarebrand == 5"
        label="是否启用空调 : "
      >
        <el-switch
          v-model="data.formVal.openAirconditionFlag"
          size="large"
          active-text=""
          inactive-text=""
        />
      </el-form-item>
      <div class="littleTit">开启后可通过硬件设备来控制当前的屋内空调</div>
    </el-form>

    <div class="_btns">
      <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('formVal')">保存</el-button>
    </div>
  </el-drawer>
</template>

<script setup>
import { editByOpenAirconditionFlag } from "@/api/system/equipment";
import {
  reactive,
  ref,
  toRefs,
  watch,
  nextTick,
  onMounted,
  getCurrentInstance,
} from "vue";
const props = defineProps({
  rightDrawer: {
    type: Boolean,
    default: false,
  },
  list: {
    type: Object,
  },
  getList: {
    type: Function,
  },
});
const { proxy } = getCurrentInstance();
const emit = defineEmits(["setOpen"]);
const data = reactive({
  formVal: {
    equipmentName: "",
    openAirconditionFlag: "",
  },
  rules: {
    equipmentName: [
      { required: true, message: "请输入设备名称", trigger: "blur" },
    ],
    openAirconditionFlag: [{ required: true, message: "", trigger: "change" }],
  },
});
watch(
  () => props.rightDrawer,
  () => {
    if (props.rightDrawer) {
      console.log(props.list, "111");
      data.formVal = props.list;
      data.formVal.openAirconditionFlag =
        data.formVal.openAirconditionFlag == 1 ? true : false;
    }
  },
  { deep: true }
);
const submitForm = (formVal) => {
  proxy.$refs[formVal].validate((valid) => {
    if (valid) {
      let airList = {
        id: data.formVal.id,
        equipmentName: data.formVal.equipmentName,
        openAirconditionFlag: data.formVal.openAirconditionFlag ? "1" : "0",
      };
      editByOpenAirconditionFlag(airList).then((res) => {
        if (res.code == "200") {
          proxy.$modal.msgSuccess("操作成功");
          handleClose();
          props.getList();
        } else {
          proxy.$modal.msgError(res.msg);
        }
      });
    }
  });
};
const cancel = () => {
  handleClose();
};
const handleClose = () => {
  emit("setOpen", false);
  data.formVal = {
    equipmentName: "",
    openAirconditionFlag: "",
  };
  props.getList();
};
</script>

<style lang="scss" scoped>
._btns {
  position: absolute;
  right: 5%;
  bottom: 2%;
  text-align: right;
  .cancel {
    color: #666666;
    background: #fff !important;
    border: 1px solid #c0c5cb !important;
  }
  button {
    width: 80px;
    height: 38px;
  }
}
.littleTit {
  font-size: 12px;
  color: #c0c5cb;
  width: 100%;
  text-align: center;
}
</style>
