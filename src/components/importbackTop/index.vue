<template>
    <div class="backBox">
      <div class="back-left" @click="backfun">
        <img src="../../assets/logo/back.png" class="back-img" />
        <span>返回</span>
      </div>
      <div style="color: #333">{{ backTitle }}</div>
    </div>
  </template>
  <script setup>
  import { getToken } from "@/utils/auth";
  import usePermissionStore from "@/store/modules/permission";
  import { onMounted, ref, getCurrentInstance, toRefs } from "vue";
  import {
  
    getStorage,
  
  } from "@/utils/auth";
  const { proxy } = getCurrentInstance();
  const emit = defineEmits(["update"]);
  const props = defineProps({
    backTitle: {
      type: String,
    },
    userContent: {
      type: Boolean,
      default: false,
    },
  });
  const backfun = () => {
    console.log(props.userContent);
    if (props.userContent) {
      const roleData = {
        orgId: getStorage("orgId"),
        roleId: getStorage("roleId"),
        menuId: getStorage("menuId"),
      };
      usePermissionStore().getRoutersParamFun(roleData);
      emit('backss',-1)
    } else {
      emit('backss',-1)
    }
  };
  </script>
  
  <style lang="scss" scoped>
  .backBox {
    height: 50px;
    padding: 0 10px;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    color: #666;
    font-size: 15px;
    .back-left {
      cursor: pointer;
      display: flex;
      margin: 0 20px;
      .back-img {
        width: 18px;
        height: 18px;
        margin-right: 10px;
      }
    }
  }
  </style>
  