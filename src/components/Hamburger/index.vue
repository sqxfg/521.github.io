<template>
  <div class="svg-div" style="padding: 0 15px" @click="toggleClick">
    <svg
      :class="{ 'is-active': isActive }"
      class="hamburger"
      viewBox="0 0 1024 1024"
      xmlns="http://www.w3.org/2000/svg"
      width="64"
      :style="{ fill: sideTheme.bgColor }"
      height="64"
    >
      <path
        d="M408 442h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8zm-8 204c0 4.4 3.6 8 8 8h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56zm504-486H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 632H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zM142.4 642.1L298.7 519a8.84 8.84 0 0 0 0-13.9L142.4 381.9c-5.8-4.6-14.4-.5-14.4 6.9v246.3a8.9 8.9 0 0 0 14.4 7z"
      />
    </svg>
    <p class="text" id="hamburger-text" :style="{ color: sideTheme.bgColor }">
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
const appStore = useAppStore();
const settingsStore = useSettingsStore();
const sidebarSo = computed(() => appStore.sidebar);

const svgColor = ref("#333"); // 默认颜色为红色

const emit = defineEmits();
onMounted(() => {});
const toggleClick = () => {
  emit("toggleClick");
};
let sliderObj = {
  bgColor: "",
  iconBgcolor: "",
};
const sideTheme = computed(() => {
  switch (settingsStore.sideTheme) {
    case "theme-dark":
      svgColor.value = "#333";
      sliderObj.bgColor = "#FFFFFF";
      sliderObj.iconBgcolor = "#FFFFFF";

      break;
    case "theme-light":
      sliderObj.bgColor = "#409EFF";

      svgColor.value = "#409EFF";
      break;
    case "theme-green":
      svgColor.value = "#333";
      sliderObj.iconBgcolor = "#FFFFFF";
      sliderObj.bgColor = "#FFFFFF";
      break;
    case "theme-blue":
      svgColor.value = "#333";
      sliderObj.iconBgcolor = "#FFFFFF";
      sliderObj.bgColor = "#FFFFFF";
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
  display: flex;
  justify-content: center;
  align-items: center;
}
.text {
  font-size: 15px;
  margin: 0 10px;
}
</style>
