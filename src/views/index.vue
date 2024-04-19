<template>
  <div class="app-container home">
    <div class="h-image">
      <div class="item" v-for="(i,index) of list" :key="index" @click="toRouter(i.router)">
        {{ i.title }}
      </div>
    </div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      list: [
        {
          title: "创建组织",
          router: "orgAuthority/detachment",
        },
        {
          title: "添加人员",
          router: "authority/user",
        },
        {
          title: "预约记录",
          router: "reservation/counselor",
        },
        {
          title: "创建测评",
          router: "",
        },
        {
          title: "人员排班",
          router: "",
        },
        {
          title: "添加科普",
          router: "popular/handpick",
        },
      ],
    };
  },
  methods: {
    toRouter(url) {
      console.log(url);
      this.$router.push({
        path: url,
      });
    },
  },
};
</script>

<style scoped lang="scss">
.home {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url("../assets/images/bj.png") no-repeat center center;
  overflow: hidden;
  .h-image {
    width: 943px;
    height: 812px;
    background-image: url("../assets/images/bj1.png");
    background-size: 100% 100%;
    position: relative;
  }
  .item {
    cursor: pointer;
    font-size: 18px;
  }
  .item:nth-child(1) {
    position: absolute;
    top: 21%;
    left: 6%;
  }
  .item:nth-child(2) {
    position: absolute;
    top: 21%;
    right: 6%;
  }
  .item:nth-child(3) {
    position: absolute;
    top: 48%;
    left: -9%;
  }
  .item:nth-child(4) {
    position: absolute;
    top: 48%;
    right: -9%;
  }
  .item:nth-child(5) {
    position: absolute;
    top: 77%;
    left: 8%;
  }
  .item:nth-child(6) {
    position: absolute;
    top: 77%;
    right: 8%;
  }
}
</style>

