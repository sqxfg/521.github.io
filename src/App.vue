<template>
  <router-view :key="key" />
</template>
<script
    async
    defer
    src="">
</script>
<script setup>
import useSettingsStore from '@/store/modules/settings'
import {
  handleThemeStyle
} from '@/utils/theme'
import { computed } from 'vue';
const route = useRoute();

const key = computed(() => {
  if (route.path!= '/login' ) {
    const script = document.createElement('script');

    script.src = 'https://ai.psyoa.cn/api/application/embed?protocol=https&host=ai.psyoa.cn&token=807dbdde8a31dd15';
// script.src = 'http://120.27.18.198:8080/api/application/embed?protocol=http&host=120.27.18.198:8080&token=807dbdde8a31dd15';
    document.body.appendChild(script);
    const style = document.createElement('style');
    document.head.appendChild(style);

// 定义动态样式
    const dynamicStyle = `
.maxkb-chat-button{
 display:block;
}
`;

// 将样式插入到 <style> 标签中
    style.sheet.insertRule(dynamicStyle, style.sheet.cssRules.length);

  }else if(route.path=='/login'){
    const style = document.createElement('style');
    document.head.appendChild(style);

// 定义动态样式
    const dynamicStyle = `
.maxkb-chat-button{
 display:none;
}
`;

// 将样式插入到 <style> 标签中
    style.sheet.insertRule(dynamicStyle, style.sheet.cssRules.length);
  }

  return route.path + Math.random();
});

onMounted(() => {

  nextTick(() => {
    // ��ʼ��������ʽ
    handleThemeStyle(useSettingsStore().theme)
  })
})
</script>

<style>
body,
html,
div,
dl,
dt,
dd,
ul,
ol,
li,
i,
span,
h1,
h2,
h3,
h4,
h5,
h6,
pre,
code,
form,
label,
fieldset,
legend,
input,
cite,
textarea,
p,
blockquote,
th,
td,
hr,
button,
article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
menu,
nav,
section {
  font-family: "DTFont";
  /*		font-family: "Alibaba PuHuiTi";*/
  margin: 0;
  padding: 0;
}



.el-table {
  --el-table-row-hover-bg-color: #EBF4FF !important;
}

.el-drawer.ltr,
.el-drawer.rtl {
  height: calc(100% - 50px) !important;
}

.custom-drawer-modal {
  top: 50px !important;

  /* position: absolute !important; */
}

.el_tab_search {
  position: absolute !important;
}

.custom-drawer-footer {
  display: flex;
  justify-content: start;
}

.custom-dialog-modal {
  top: 20vh;
}

/* ɸѡ����������붥���߶� */
._drawer {
  position: absolute !important;
  top: 10% !important;
}

.el-form--inline .el-form-item {
  margin-right: 15px !important;
}
</style>
<style lang="scss">
/* ���ఴť��ʽ */
.custom-btn-more {
  font-size: 22px !important;
  letter-spacing: 2px;
}

.custom-btn-more-div {
  padding: 5px 0;
}
</style>