<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-15 09:51:26
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-09 15:14:33
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\consultationRoom\roomRank.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 咨询室排班 新增排班 编辑排班 -->
<template>
    <div class="app-container">
        <!-- 顶部 -->
        <!-- <div class="backBox">
            返回
        </div> -->
        <div class="msgTitle" style="margin-top: 0;">
            <span class="line">排班信息</span> 
        </div>
        <!-- title -->
        <div class="tit">
            <el-row>
              <el-col :span="4">
                <span>咨询室名称：{{ msg.consultingName }}</span>
              </el-col>
              <el-col :span="6">
                <span>地址：{{  msg.consultingAddress }}</span>
              </el-col>
              <el-col :span="4">
                <span>负责人：{{ msg.contactPerson }}</span>
              </el-col>
              <el-col :span="4">
                <span>联系方式：{{ msg.contactPhone }}</span>
              </el-col>
            </el-row>
        </div>
        <!-- edit -->
        <div class="editBody">
            <el-form :rules="rules" :model="fromData" style="width:30%" ref="formRef">
                <el-form-item label="请选择排班日期：" prop="date">
                    <el-date-picker
                      :disabled="type == 0 && !isEdit? true : false"
                      v-model="fromData.date"
                      type="daterange"
                      range-separator="To"
                      @change="changeDate"
                      value-format="YYYY-MM-DD"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                      :disabled-date="disabledDate"
                    />
                </el-form-item>
                <el-form-item label="请选择排班模版：" prop="model">
                    <el-select v-model="fromData.model" placeholder="" @change="selectModel" :disabled="type == 0 && !isEdit? true : false">
                      <el-option v-for="item in temList" :key="item.value" :label="item.label" :value="item.value"></el-option>
                    </el-select>
                </el-form-item>
                
                <el-form-item label="以下为排班时段概览" class="label"></el-form-item>
                <!-- <el-form-item class="btnRow">
                  <el-button>取消</el-button>
                  <el-button type="primary" >保存</el-button>
                </el-form-item> -->
            </el-form>
        </div>

        <div class="rankSee">
            <div class="amRank">
                <span class="label">上午时间安排</span>
                <el-table :data="amTable" height="300">
                    <el-table-column label="序号" width="80" type="index"  align="center"></el-table-column>
                    <el-table-column label="开始时间" prop="startDate" align="center"></el-table-column>
                    <el-table-column label="结束时间" prop="endDate" align="center"></el-table-column>
                    <el-table-column label="单位时间段/分/人" prop="periodAm" align="center"></el-table-column>
                    <el-table-column label="可接人员" prop="reservationNum" align="center"></el-table-column>
                </el-table>
            </div>
        
            <div class="pmRank">
                <span class="label">下午时间安排</span>
                <el-table :data="pmTable" height="300">
                    <el-table-column label="序号" width="80" type="index"  align="center"></el-table-column>
                    <el-table-column label="开始时间" prop="startDate" align="center"></el-table-column>
                    <el-table-column label="结束时间" prop="endDate" align="center"></el-table-column>
                    <el-table-column label="单位时间段/分/人" prop="periodPm" align="center"></el-table-column>
                    <el-table-column label="可接人员" prop="reservationNum" align="center"></el-table-column>
                </el-table>
            </div>
        </div>


        <div v-if="type == 0">
            <div class="msgTitle">
                <span class="line">排班记录</span> 
            </div>
            <div class="history" >
                <div class="itemMsg" v-for="item in historyMsg" :key="item.modelId">
                    <div class="time">{{ item.updateTime }}</div>
                    <div class="desc">排班时间{{ item.scheduleStartdate }}至{{ item.scheduleEnddate }}；排班模版<span class="green" @click="showTemplateDialog(item.modelId)">{{ item.modelName }}</span></div>
                </div>
            </div>
        </div>


        <div class="btns">
            <div v-if="type == 1 || (type == 0 && isEdit)">
                <el-button type="" @click="back" v-if="!isEdit">取消</el-button>
                <el-button type="" @click="cancle" v-else>取消</el-button>
                <el-button type="primary" @click="saveInsertSchedule">保存</el-button>
            </div>
            <div v-if="type == 0 && !isEdit">
                <el-button @click="back">返回</el-button>
                <el-button type="primary" @click="editClick">编辑</el-button>
            </div>
        </div>
        <!-- 查看模版弹窗 -->
        <el-dialog title="模版查看" v-model="show" append-to-body width="90%" class="modelDialog" style="position: absolute;top: 20%;left: 5%;">
            <div class="rankSee">
                <div class="amRank">
                    <span class="label">上午时间安排</span>
                    <el-table :data="amTable" height="300" width="200">
                        <el-table-column label="序号" width="80" type="index"  align="center"></el-table-column>
                        <el-table-column label="开始时间" prop="startDate" align="center"></el-table-column>
                        <el-table-column label="结束时间" prop="endDate" align="center"></el-table-column>
                        <el-table-column label="单位时间段/分/人" prop="periodAm" align="center"></el-table-column>
                        <el-table-column label="可接人员" prop="reservationNum" align="center"></el-table-column>
                    </el-table>
                </div>
        
                <div class="pmRank">
                    <span class="label">下午时间安排</span>
                    <el-table :data="pmTable" height="300" width="200">
                        <el-table-column label="序号" width="80" type="index"  align="center"></el-table-column>
                        <el-table-column label="开始时间" prop="startDate" align="center"></el-table-column>
                        <el-table-column label="结束时间" prop="endDate" align="center"></el-table-column>
                        <el-table-column label="单位时间段/分/人" prop="periodPm" align="center"></el-table-column>
                        <el-table-column label="可接人员" prop="reservationNum" align="center"></el-table-column>
                    </el-table>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script setup>
import { onMounted , ref ,watch,nextTick } from 'vue';
import { useRoute ,useRouter} from 'vue-router';
import {
	validateSelectRegular,
    validateTime
} from "@/utils/reg.js"

import { getModelList ,insertSchedule,getSchedulesHistory,getConsultingRoomSchedule} from '@/api/reservation/roomManage.js'
const { proxy } = getCurrentInstance();
const route = useRoute()
const router = useRouter()
const date = ref('')
const model = ref('')
// 1是新增 0是编辑
const type = ref('0')
const disabledDate = (time) => {
  return time.getTime() <= Date.now()
}
const fromData = ref({
    date:'',
    model:''
})
const msg = ref({
    consultingName:'',
    consultingAddress:'',
    contactPerson:'',
    contactPhone:''
})
const data = ref({
    scheduleStartdate:'',//排班开始时间
    scheduleEnddate:'',//排班结束时间
    roomId:'',//咨询室id
    modelId:'',//模版id
})

// 控制是否可编辑
const isEdit = ref(false)
// 咨询室模版数据
const modelData = ref([])

// 排班历史记录
const historyMsg  = ref([])

// 上午table
const amTable = ref([])
// 下午table
const pmTable = ref([])
// 模版list
const temList = ref([])
onMounted (async() => {
    if(route.query){
        type.value= route.query.type
        data.value.roomId = route.query.id
        msg.value.consultingName = route.query.consultingName
        msg.value.consultingAddress = route.query.consultingAddress
        msg.value.contactPerson = route.query.contactPerson
        msg.value.contactPhone = route.query.contactPhone
        if(route.query.type == 0){
            initData()
        }
    }
    const res =  await getModelList(1)
    let obj = []
    res.forEach(item => {
        let arr = {}
        arr.value = item.id
        arr.label = item.modelName
        temList.value.push(arr)
    })
    modelData.value = res
})

const initData = async() => {
            // 编辑
            const history = await getSchedulesHistory(route.query.id)
            historyMsg.value = history
            const res = await getConsultingRoomSchedule(route.query.id)
            data.value.id = res.scheduleId
            fromData.value.date = [res.scheduleStartdate,res.scheduleEnddate]
            fromData.value.model = res.modelId

           
            res.reservationModel.reservationModelDetailList.forEach(item => {
                item.periodAm = res.reservationModel.periodAm
                item.periodPm = res.reservationModel.periodPm
            })

            nextTick(() => {
                amTable.value = res.reservationModel.reservationModelDetailList.filter(tab => tab.ampm == 'am')
                pmTable.value = res.reservationModel.reservationModelDetailList.filter(tab => tab.ampm == 'pm')
            })
}
// form校验
const rules = ref({
    date:[
        {
            required: true,
			validator: validateTime,
			trigger: 'blur',
		    regName: "排班日期"
        }
    ],
    model:[
        {
            required: true,
			validator: validateSelectRegular,
			trigger: 'blur',
		    regName: "排班模版"
        }
    ]
})

watch(() => fromData.value.date,() => {
    changeDate()
}, { deep: true })

// 选择日期
const changeDate = () => {
    data.value.scheduleStartdate = fromData.value.date[0]
    data.value.scheduleEnddate = fromData.value.date[1]
}

watch(() => fromData.value.model,() => {
    selectModel()
}, { deep: true })

// 查看对应模版
const showTemplateDialog = (id) => {
    show.value = true
    formModel(id)
}
// 选择模版
const selectModel = () => {
    let modelId = fromData.value.model
    formModel(modelId) 
}

// 格式化模版 用于渲染
const formModel = (modelId) => {
    let tableList = []
    modelData.value.forEach(item => {
        if(item.id == modelId){
            item.reservationModelDetailList.forEach(list => {
                list.periodAm = item.periodAm
                list.periodPm = item.periodPm
            })
            return tableList = item.reservationModelDetailList
        }
    })
    amTable.value = tableList.filter(tab => tab.ampm == 'am')
    pmTable.value = tableList.filter(tab => tab.ampm == 'pm')
}

// 查看模版弹窗是否展示
const show = ref(false)


const formRef = ref(null)
// 保存
const saveInsertSchedule = () => {
    formRef.value.validate(async(valid) => {
        if(valid){
            
            if(!isNaN(new Date(Date.parse(data.value.scheduleStartdate)))  && new Date(Date.parse(data.value.scheduleStartdate)) < Date.now()){
                proxy.$modal.msgError('排班开始时间不能早于或等于今日！')
                return
            }
            data.value.modelId = fromData.value.model
            
            
            const res =  await insertSchedule(data.value)
            if(type == 0){
                // 编辑
                if(res.code == 200){
                    proxy.$modal.msgSuccess('编辑成功！')
                    router.back()
                } 
            }else{
                // 新增
                if(res.code == 200){
                    proxy.$modal.msgSuccess('新增成功！')
                    router.back()
                } 
            }
            
            
        }
    })
}


// 点击编辑按钮
const editClick = () => {
    isEdit.value = true
}

// 取消
const cancle = async() => {
    if(type.value == 0){
        // 编辑
        isEdit.value = false
        await initData()
    }else{
        back()
    }
}

// 初始化数据
const refreshData = () => {
    fromData.value = {
        date:'',
        model:''
    }
    msg.value = {
        consultingName:'',
        consultingAddress:'',
        contactPerson:'',
        contactPhone:''
    }
    data.value = {
        scheduleStartdate:'',//排班开始时间
        scheduleEnddate:'',//排班结束时间
        roomId:'',//咨询室id
        modelId:'',//模版id
    }

    isEdit.value = false
    modelData.value = []
    historyMsg.value  = []
    amTable.value =[]
    pmTable.value = []
    temList.value =[]
}
// 返回
const back = () => {
    refreshData()
    router.back()
    formRef.value.clearValidate()
}
</script>

<style lang="scss" scoped>
*{
    // font-size: 16px!important;
    // font-family: DTFont!important;
    // font-weight: 400!important;
}
.backBox{
    height: 5vh;
    border-bottom: 1px solid #000;
}
.tit{
    padding: 2.5vh 0;
    box-shadow: 0 12px 6px -6px #f2f2f2;
}
.editBody{
    padding-top: 4vh;
    
    .btnRow{
        position: absolute;
        bottom: 0;
        right: 50%;
        transform: translateX(-50%);
    }
}
.msgTitle{
    .line::before{
        content:'';
        border:2px solid #3794fe;
        border-radius: 10px;
        margin-right: 8px;
        
    }
    margin:1.5vh 0;
    .line{
        font-weight: 700;
        font-size: 20px;
    }
}
.history{
    // overflow-y: scroll;
    // height: 30vh;
    .itemMsg{
        margin: 3vh 0;
    }
    .green{
        color: #00bfbf;
        cursor: pointer;
    }
}

.rankSee{
        display: flex;
        justify-content: space-between;
        margin-top: 2vh;
        .amRank,.pmRank{
            width: 40vw;
        }
    }
::v-deep .el-dialog {
    --el-dialog-width:88%;
}
::v-deep .el-select{
    width: 100%!important;
}
.label{
    font-size: 16px;
    // color: #606266;
    color: #000;
    font-weight: 400;
    margin-left: 10px;
}
// ::v-deep .el-range-editor{
//     width: 30%!important;
// }
.btns{
    width: 100%;
    display: flex;
    justify-content: center;
    // position: absolute;
    margin-bottom: 3vh;
    margin-top: 8vh;
}
::v-deep .el-dialog__header{
    text-align: center;
}
// .modelDialog{
//     position: absolute!important;
//     top:40%!important;
// }
::v-deep .el-form-item__label{
    font-size: 16px!important;
    color: #000!important;
    font-weight: 400!important;
}
::v-deep .el-range-input{
    width: 30%!important;
}
::v-deep .el-range-separator{
    flex: 0!important;
}
::v-deep .el-range-editor.el-input__wrapper{
    justify-content: flex-start!important;
}
</style>