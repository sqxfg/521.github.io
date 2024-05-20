<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-12 10:33:11
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-05-09 13:53:26
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\consultationRoom\details.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 预约详情 -->
<template>
    <div class="app-container">
        <!-- 预约信息 -->
        <div class="resMsg">
            <!-- <div class="resTit">预约信息</div> -->
            <div class="msgTitle" style="margin-top: 0;">
                <span class="line">排班信息</span> 
            </div>
            <el-row>
              <el-col :span="4">
                <span>咨询室名称：{{ msg.consultingName }}</span>
              </el-col>
              <el-col :span="5">
                <span>地址：{{ msg.consultingAddress }}</span>
              </el-col>
              <el-col :span="4">
                <span>负责人：{{ msg.contactPerson }}</span>
              </el-col>
              <el-col :span="4">
                <span>联系方式：{{ msg.contactPhone }}</span>
              </el-col>
            </el-row>
        </div>
        <!-- 单条预约信息 -->
        <div class="msgs">
            <div class="resNum"><span class="green">{{ msg.currentReservationNum}}</span>/{{ msg.reservationNum }}</div>
            <div class="msgList">
                <el-row class="msgRow" :class="item.status == '1' ? 'cancelBg' : ''" v-for="item in detailsList" :key="item.id">
                    <el-col :span="4">
                        <span>预约人：{{ item.nickName }}</span>
                    </el-col>
                    <el-col :span="5">
                        <span>预约时段：{{ item.reservationDate }}&nbsp&nbsp{{ item.endDate + '-' + item.startDate }}</span>
                    </el-col>
                    <el-col :span="5">
                        <span>联系方式：{{ item.phonenumber }}</span>
                    </el-col>
                    <el-col :span="5">
                        <span>所属组织：{{ item.orgName }}</span>
                    </el-col>
                    <el-col :span="4">
                        <span>当前状态：{{ item.status == 0 ? '预约中' : item.status == 1 ? '已取消' : item.status == 2 ? '进行中' : item.status == 3 ? '未签到' : '已完成'}}</span>
                    </el-col>
                </el-row>
            </div>
        </div>
        <div class="backBtn">
            <el-button type="" @click="back">返回</el-button>
        </div>
    </div>
</template>

<script setup>
import { ref,onMounted } from 'vue'
import { useRoute,useRouter } from 'vue-router';
import { getConsultingRoomReservations,getConsultingRoomList } from '@/api/reservation/roomManage.js'

const resMsgs = ref([
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'已取消'
    },
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'预约中'
    },
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'预约中'
    },
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'预约中'
    },
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'预约中'
    },
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'预约中'
    },
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'预约中'
    },
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'已取消'
    },
    {
        name:'理想',
        time:'2022-03-23 12:30-12:55',
        iphone:'13456412345',
        dept:'综合高中/一年级/二班',
        state:'预约中'
    },
])

const msg = ref([])
// 已取消人数
const cancleNum = ref(0)
const detailsList = ref([])
const route = useRoute()
onMounted(() => {
     getConsultingRoomList({
        date:route.query.reservationDate,
        consultingName:route.query.name
     }).then(res => {
        msg.value = res.data[0]
     })
     initData(route.query.detailId,route.query.roomId,route.query.reservationDate)
    
})
// 获取数据
const initData = (detailId,roomId,reservationDate) => {
    getConsultingRoomReservations(detailId,roomId,reservationDate).then(res => {
        detailsList.value = res
        cancleNum.value = res.filter(item => item.status == 1).length
        msg.value.currentReservationNum = res.length - cancleNum.value 
        msg.value.reservationNum = res[0].reservationNum
    })
}

const router = useRouter()
// 返回
const back = () => {
    router.back()
}
</script>

<style lang="scss" scoped>

.topBack{
    padding: 2vh;
}
.resMsg{
    padding: 1.5vh 2vh 4vh;
    box-shadow: 0 12px 6px -6px #f2f2f2;
    .resTit{
        margin-bottom: 1.5vh;
    }
}

.msgs{
    .resNum{
        padding: 2vh;
        font-size: 25px;
        font-weight: 600;
    }
    .green{
        color: #00bfbf;
    }
    .msgList{
        height: 65vh;
        overflow-y: scroll;
        .msgRow{
            padding: 3vh 2vh;
            margin-bottom: 3vh;
            box-shadow: 0 12px 6px -6px #f2f2f2;
            // border: 1px solid #000;
        }
        .cancelBg{
            background-color: #d7d7d7;
        }
    }
}
.backBtn{
    display: flex;
    justify-content: center;
}

.msgTitle{
    .line::before{
        content:'';
        border:2px solid #797979;
        border-left:2.5px solid #797979;
        border-top: 0px;
        border-bottom: 0px;
        margin-right: 8px;
        
    }
    margin:1.5vh 0;
    .line{
        font-weight: 700;
        font-size: 20px;
    }
}
</style>