<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-12 08:58:18
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-04-12 09:33:11
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\components\dateList.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 获取当前日期li -->
<template>
    <div class="dateBox">
        <div class="dateItem" v-for="(item,index) in timeList" :key="index">
            <span>{{ item }}</span>
        </div>
    </div>
</template>

<script setup>
import { onMounted , ref  } from 'vue';



onMounted (() => {
    setTimeList()
})


// 获取并设置日期数据列表
const timeList = ref([])
function setTimeList(){
    for(let i = 0;i < 6;i++){
        if(i == 0){
            timeList.value.push('今日')
        }else{
            timeList.value.push(getDay(i))
        }
    }
    timeList.value.push('更多日期')
    console.log(timeList.value,'timelist')
}

// 获取当前日期前后n天的日期
function getDay(day){
    const today = new Date()
    const targetday_milliseconds = today.getTime() + 1000 * 60 * 60 * 24 * day
    today.setTime(targetday_milliseconds)

    const tMonth = today.getMonth()
    const tDate = today.getDate()
    return (Number(tMonth) + 1) + '月' + tDate + '日(' + weekDay(today.getDay()) + ')' 
}

// 获取当前是周几
function weekDay(days){
    const weeks = ref(['周日','周一','周二','周三','周四','周五','周六'])
    return weeks.value[days]

}


</script>

<style lang="scss" scoped>
.dateBox{
    height: 80%;
    width: 100%;
    display: flex;
    align-items: center;
    .dateItem{
        width: 12.5%;
        height: 100%;
        display: flex;
        font-size: 0.8rem;
        justify-content: center;
        align-items: center;                
        border: 1px solid #000;
        background-color: pink;
    }
}
</style>