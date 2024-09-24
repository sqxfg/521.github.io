<template>
  <div>
      <button @click="processData">处理数据</button>
      <div>{{ result }}</div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
const result = ref('')
function processData() {
  console.time('洗衣机洗完衣服了，所用时长1')
    let worker = new Worker("./worker.js"); // 开启副线程
    let length_1 = 300000000;
    let sum1 = 0
    worker.postMessage(length_1); // 发送消息给副线程
    worker.onmessage = e => { // 监听副线程返回的消息
        sum1 = e.data
        console.log('%c循环1执行完了2：' + e.data, 'color:green')
        console.timeEnd('洗衣机洗完衣服了，所用时长3')
        worker.terminate() // 关闭线程
    }
    console.time('洗完澡了，所用时长4')
    let length_2 = 200000000;
    let sum2 = 0
    for (let i = 0; i <= length_2; i++) {
        sum2 += i
    }
    console.log('%c循环2执行完5了：' + sum2, 'color:green')
    console.timeEnd('洗完澡了，所用时长6')

}

onMounted(() => {

});
</script>