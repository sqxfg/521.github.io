<template>
  <div class="nodataBox">
    <img src="@/assets/images/nd.png" alt="" />
    <div class="title">
      您的企业还未购买
      {{ name }} ；您可以联系您的销售经理或客服人员进行咨询和购买~
    </div>
  </div>
</template>
<script setup>
const { proxy } = getCurrentInstance();
const props = defineProps({
  name: {
    type: String,
    default: "",
  },
});
const { name } = toRefs(props);
</script>

<style lang="scss" scoped>
.nodataBox {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  img {
    width: 200px;
    height: 200px;
  }
}
</style>
