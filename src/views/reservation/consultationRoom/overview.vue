<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-08 09:08:17
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-10 13:54:55
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\consultationRoom\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 预约概况 -->
<template>
    <div class="app-container">
        <div class="topHeader">
        <div class="time1">
            <el-button @click="beforeWeek">上一周</el-button>
            <span class="nowTime">{{ getNowDay() }}</span>
            <el-button type="primary" @click="afterWeek">下一周</el-button>
            <span class="backWeek" @click="currentWeek">返回本周</span>
        </div>
        <ul class="weeks">
            <li class="weekItem" @click="changeDay(item.date)" v-for="(item,index) in weeks" :key="index" :class="{'bgBlue':item.date == nowDay}">
                <span>{{ item.week }}</span>
                <span>（{{ item.date }}）</span>
            </li>
        </ul>
       </div>
        <!-- 可预约 -->
        <div class="conBody">
            <div class="todayRoom">
                <span class="tit">今日可预约咨询室：</span>
                <div class="names">
                    <div class="nameItem" v-for="(item,index) in names" :key="index" >
                        <span :class="{'bgBlue':index == roomIndex}"  @click="selectRoom(index,item)">{{ item }}</span><span v-if="index < names.length - 1">、</span>
                    </div>
                </div>
            </div>
            <!-- datas -->
            <el-table :data="tables" :row-class-name="tabRowClassName" v-loading="loading"
            :span-method="objectSpanMethod"
 height="600" >
              <el-table-column label="咨询室名称" prop="consultingName" align="center"></el-table-column>
              <el-table-column label="时间" prop="time"  align="center"></el-table-column>
              <el-table-column label="预约人数" prop="people" align="center"></el-table-column>
              <el-table-column label="预约状态" prop="workInterval" align="center">
                <template #default="scope">
                    {{ scope.row.isExpired == 1 ? '已过期' : scope.row.currentReservationNum == 0 ? '未预约' : scope.row.currentReservationNum < scope.row.reservationNum ? '未约满' : '已约满'}}
                </template>
              </el-table-column>
              <el-table-column label="操作" align="center">
                <template #default="scope">
                    <span @click="goDetails(scope.row)" class="blue" style="cursor: pointer;">预约详情</span>
                </template>
              </el-table-column>
            </el-table>
        </div>
        
    </div>
</template>

<script setup>
import { ref,onMounted } from 'vue'
import { useRouter } from 'vue-router';
import { getConsultingRoomList,getWeeks } from '@/api/reservation/roomManage.js'
const { proxy } = getCurrentInstance();
const loading = ref(false)
// names
const names = ref([])

// tabledate
const tables = ref([])

const router = useRouter()

// 偏移量：第几周
const offset = ref(0)
const weeks = ref([])
// 今日日期
const nowDay = ref('')
// 默认查询全部咨询室
const roomIndex = ref(0)

// 获取当前日期
const getNowDay = () => {
    let now = new Date()
    let year = now.getFullYear()
    let month = now.getMonth() + 1 < 10 ? '0'+ (now.getMonth() + 1 ) : now.getMonth() + 1 
    let day = now.getDate() < 10 ? '0' + now.getDate() : now.getDate()
    return year +'-' + month + '-' + day
}
// 参数
const data = ref({
    date:'',
    consultingName:''
})
onMounted(() => {
    data.value.date = getNowDay()
     initData(0)
    setrowspans()
    getDate(1)
    nowDay.value = getNowDay()
    
})

// 获取table数据
const initData = (type) => {
    loading.value = true
    tables.value = []
    
    getConsultingRoomList(data.value).then(res => {
        if(type !== 1){
            // 不需要重新搜索names
            names.value = []
            res.data.forEach(item => {
                names.value.push(item.consultingName)
            })
            names.value.unshift('全部')
        }
    
        res.data.forEach(detail => {
            detail.reservationModelDetails.forEach(item => {
                item.consultingName = detail.consultingName
                item.time = item.startDate + '-' + item.endDate
                item.people = item.currentReservationNum + '/' +item.reservationNum
                // 咨询室id
                item.roomId = detail.id
                tables.value.push({...item})
            })

        })
    }).catch(() => {
            names.value = []
            tables.value = []
            return
    })
    
    
    setTimeout(() => {
		loading.value = false
	}, 800)
    
    
    // tables.value = res.reservationModelDetails
}

// 获取日期数据
const getDate = async(type) => {
    let arr = {}
   weeks.value = [] 
   
   getWeeks(offset.value).then(res => {
    res.forEach(item => {
        arr = {
             date:item.split('#')[0],
             week:item.split('#')[1]
         }
         weeks.value.push(arr)
        })
        if(type == 0){
            changeDay(weeks.value[0].date)
            roomIndex.value = 0
        }
        
   })
   
   
   
}

// 按照咨询室name进行查询
const selectRoom = async(index,name) => {
    if(index == 0){
        data.value.consultingName = ''
    }else{
        data.value.consultingName = name
    }
    roomIndex.value = index
    initData(1)
}

// 切换周后进行咨询室查询
const changeDay = async(date) => {
    nowDay.value = date
    data.value.date = date
    data.value.consultingName = ''
    roomIndex.value = 0
    initData(0)
}
// 相同数据进行合并
function  objectSpanMethod({ row, column, rowIndex, columnIndex }) {
    if (columnIndex === 0) {
    // 获取当前单元格的值
     const currentValue = row[column.property];
     // 获取上一行相同列的值
      const preRow = tables.value[rowIndex - 1];
     
      const preValue = preRow ? preRow[column.property] : null;
      // 如果当前值和上一行的值相同，则将当前单元格隐藏
      if (currentValue === preValue) {
            return { rowspan: 0, colspan: 0 };
          } else {
            // 否则计算当前单元格应该跨越多少行
            let rowspan = 1;
            for (let i = rowIndex + 1; i < tables.value.length; i++) {
              const nextRow = tables.value[i];
              const nextValue = nextRow[column.property];
              if (nextValue === currentValue) {
                rowspan++;
              } else {
                break;
              }
            }
            return { rowspan, colspan: 1 };
        }
    }   
}


// 用于区分出id相同的值
function setrowspans() {
  // 先给所有的数据都加一个v.rowspan = 1
  tables.value.forEach(v => {
    v.rowspan = 1
    v.classStripe = false
  })
  // 双层循环
  for (let i = 0; i < tables.value.length; i++) {
    // 内层循环，上面已经给所有的行都加了v.rowspan = 1
    // 这里进行判断
    // 如果当前行的id和下一行的id相等
    // 就把当前v.rowspan + 1
    // 下一行的v.rowspan - 1
    for (let j = i + 1; j < tables.value.length; j++) {
      if (tables.value[i].consultingName === tables.value[j].consultingName) {
        tables.value[i].rowspan++
        tables.value[j].rowspan--
        tables.value[j].classStripe = tables.value[i].classStripe
      }else{
        tables.value[j].classStripe = !tables.value[i].classStripe
      }
    }
    // 这里跳过已经重复的数据
    i = i + tables.value[i].rowspan - 1
  }
}

function tabRowClassName({row,rowIndex}){
      if(row.classStripe){
        return 'warning-row'
      }
}

// 跳转预约详情
const goDetails = (e) => {
    if(e.currentReservationNum == 0){
        proxy.$modal.msgError("该时段暂无预约信息！")
        return
    }
    router.push({
        path:'reservationDetail',
        query:{
            detailId:e.id,
            roomId:e.roomId,
            reservationDate:data.value.date,
            name:e.consultingName
        }
    })
}

// 上一周
const beforeWeek = async() => {
    offset.value--
    getDate(0)
}
// 下一周
const afterWeek = async() => {
    offset.value++
    getDate(0)
}
// 本周
const currentWeek = async() => {
    offset.value = 0
    changeDay(getNowDay())
    getDate(1)
}
</script>

<style lang="scss" scoped>
.topRow{
    width: 75vw;
    height: 5vh;
}
.conBody{
    .todayRoom{
       width: 100vw;
       height: 5vh;
       display: flex;
       align-items: center;
       margin-bottom: 3vh;
       .names{
        display: flex;
        flex-wrap: wrap;
        width: 90%;
        .nameItem{
            text-align: center;
            cursor: pointer;
        }
       } 
    }
}

.topHeader{
        height: 5vh;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        margin-bottom: 10vh;
        .time1{
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 4vh;
            .backWeek{
                position: absolute;
                right: 15px;
                font-size: 16px;
                color: #3794FE;
                cursor: pointer;
            }
            .nowTime{
                margin: 0 2vw;
                font-size: 16px;
            }
        }
        .weeks{
            background-color: #F2F1F4;
            border-color: #f2f1f4;
            display: flex;
            .weekItem{
                font-size: 14px;
                padding:1vh 0;
                width: 14%;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                cursor: pointer;
            }
        }
        .leftDate{
            width: 75vw;
            height: 100%;
        }
    }
    .blue{
        color: #3794FE;
    }
    .bgBlue{
        color: #3794FE;
    }

    
.el-table {
  ::v-deep .warning-row {
    background: #f8f8f9;
  }
}

</style>