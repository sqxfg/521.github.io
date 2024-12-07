<template>
  <div
    class="svg-div"
    :style="{ backgroundColor: sideTheme.bgColor }"
    @click="toggleClick"
  >
    <!-- <svg
      :class="{ 'is-active': isActive }"
      class="hamburger"
      viewBox="0 0 1024 1024"
      xmlns="http://www.w3.org/2000/svg"
      width="64"
      :style="{ fill: sideTheme.iconColor }"
      height="64"
    >
      <path
        d="M408 442h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8zm-8 204c0 4.4 3.6 8 8 8h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56zm504-486H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 632H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zM142.4 642.1L298.7 519a8.84 8.84 0 0 0 0-13.9L142.4 381.9c-5.8-4.6-14.4-.5-14.4 6.9v246.3a8.9 8.9 0 0 0 14.4 7z"
      />
    </svg> -->
    <div class="icon">
      <el-icon class="icon" :style="{ color: sideTheme.sliderBg }">
        <Promotion />
      </el-icon>
    </div>
    <p class="text" id="hamburger-text" :style="{ color: sideTheme.sliderBg }">
      导航
    </p>
  </div>
</template>

<script setup>
defineProps({
  isActive: {
    type: Boolean,
    default: false,
  },
});
import useAppStore from "@/store/modules/app";
import useSettingsStore from "@/store/modules/settings";
import { onMounted, ref } from "vue";
import {
  getMenuStatus,
  setStorage,
  getStorage,
  setMenuRoute,
  setMenuStatus,
  getMenuRoute,
} from "@/utils/auth";
const appStore = useAppStore();
import variables from "@/assets/styles/variables.module.scss";
const settingsStore = useSettingsStore();
const sidebarSo = computed(() => appStore.sidebar);

const svgColor = ref("#333"); // 默认颜色为红色

const emit = defineEmits();
onMounted(() => {});
const toggleClick = () => {
  if (getStorage("guiding")) {
  } else {
    emit("toggleClick");
  }
};
const sliderObj = {
  sliderBg: "",
  textColor: "",
  bgColor: "",
  iconColor: "",
  bgIconColor: "#fff",
};
const sideTheme = computed(() => {
  switch (settingsStore.sideTheme) {
    case "theme-dark":
      sliderObj.sliderBg = variables.menuBackground;
      sliderObj.textColor = variables.menuColor;
      sliderObj.bgColor = "#FFFFFF";
      sliderObj.iconColor = "#323549";
      sliderObj.bgIconColor = "#fff";
      break;
    case "theme-light":
      sliderObj.sliderBg = variables.menuLightBackground;
      sliderObj.textColor = variables.menuLightColor;
      sliderObj.bgIconColor = "#3794FE";
      sliderObj.bgColor = "#409EFF";
      sliderObj.iconColor = "#fff";
      console.log(456);
      break;
    case "theme-green":
      sliderObj.sliderBg = variables.menuGreenBackground;
      sliderObj.textColor = variables.menuGreenColor;
      sliderObj.bgColor = "#fff";
      sliderObj.iconColor = "#0DAF60";
      sliderObj.bgIconColor = "#fff";
      console.log(789);
      break;
    case "theme-blue":
      sliderObj.sliderBg = variables.menuBlueBackground;
      sliderObj.textColor = variables.menuBlueColor;
      sliderObj.bgColor = "#fff";
      sliderObj.iconColor = "#409EFF";
      sliderObj.bgIconColor = "#fff";
      console.log(10);
  }
  return sliderObj;
});
</script>

<style scoped>
.hamburger {
  display: inline-block;
  vertical-align: middle;
  width: 20px;
  height: 20px;
}

.hamburger.is-active {
  transform: rotate(180deg);
}
.svg-div {
  width: 160px;
  height: 33px;
  margin-right: 20px;
  background: #fff;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  .icon {
    margin-top: 3px;
  }
}
.text {
  font-size: 15px;
  margin: 0 10px;
}
</style>
