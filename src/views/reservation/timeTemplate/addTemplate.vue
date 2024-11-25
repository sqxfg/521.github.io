<!-- 新增/编辑时间模版 -->
<template>
    <div class="app-container">
        <el-form :rules="addRules" ref="addForm" :model="data">
            <el-form-item label="请选择应用场景：" v-if="!queryDataEdit.id.length">
                <el-button :type="type == 0 ? 'primary' : ''" @click="changeType(0)">心理咨询师</el-button>
                <el-button :type="type == 1 ? 'primary' : ''" @click="changeType(1)">咨询室</el-button>
            </el-form-item>

            <el-form-item label="模版名称：" prop="modelName">
                <el-input  v-model="data.modelName"  placeholder="请输入模版名称" style="width: 20%;"></el-input>
            </el-form-item>

            <el-form-item label="上午时间安排："></el-form-item>
            <el-form-item  class="wrapline" >
                <div class="timeBox">
                    <!-- 左侧条件选择 -->
                    <el-form class="left-form" :rules="amRules" :model="data" ref="amForm">
                        <el-form-item :label="type == 0 ? '上班时间：' : '开始时间：'" prop="startdateAm">
                            <el-time-picker 
                                :placeholder="type == 0 ? '请选择上班时间' : '请选择开始时间'" 
                                format="HH:mm"
                                v-model="data.startdateAm "
                                value-format="HH:mm">
                            </el-time-picker>
                        </el-form-item>
                        <el-form-item :label="type == 0 ? '下班时间：' : '结束时间：'" prop="enddateAm">
                            <el-time-picker 
                                :placeholder="type == 0 ? '请选择下班时间' : '请选择结束时间'" 
                                v-model="data.enddateAm"
                                format="HH:mm"
                                value-format="HH:mm">
                            </el-time-picker>
                        </el-form-item>
                        <el-form-item :label="type == 0 ? '单位时段/分/人：' : '单位时段/分：'" prop="periodAm">
                            <el-select v-model="data.periodAm" placeholder="请选择预约的最大时段" >
                              <el-option 
                                v-for="item in spanOptions"
                                :key="item.value"
                                :label="item.label" 
                                :value="item.value">
                              </el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item v-if="type == 1" label="每时段最大可预约人数：" prop="roomReservationNumAm">
                            <el-input v-model="data.roomReservationNumAm" placeholder="请输入每时段最大可预约人数"  @input="handleInput"></el-input>人
                        </el-form-item>
                        <el-form-item label="间隔休息时长：" prop="resttimeAm">
                            <el-select v-model="data.resttimeAm" placeholder="请选择间隔休息时长" >
                              <el-option 
                                v-for="item in relaxOptions"
                                :key="item.value"
                                :label="item.label" 
                                :value="item.value">
                              </el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item class="model" label="" style="width: 100%; display: flex;justify-content: center;">
                            <el-button type="primary" @click="makeModel('am')">生成时间模版</el-button>
                        </el-form-item>
                    </el-form> 
                    <!-- 分割线 -->
                    <div class="line"></div>
                    <!-- 渲染时间模版 -->
                    <div class="rightTemplate">
                        <el-table :data="amTable" v-loading="loadAm" max-height="250">
                            <el-table-column label="序号" width="80" type="index" align="center"></el-table-column>
                            <el-table-column prop="startDate" label="开始时间" align="center"></el-table-column>
                            <el-table-column prop="endDate" label="结束时间" align="center"></el-table-column>
                            <el-table-column prop="workInterval" label="单位时间段/分" align="center"></el-table-column>
                            <el-table-column prop="reservationNum" label="可预约人数" align="center"></el-table-column>
                        </el-table>
                    </div>
                    
                </div>
                
               
            </el-form-item>

            <el-form-item label="下午时间安排："></el-form-item>
            <el-form-item  class="wrapline" >
                <div class="timeBox">
                    <!-- 左侧条件选择 -->
                    <el-form class="left-form" :model="data" :rules="rulesPm" ref="pmForm">
                        <el-form-item :label="type == 0 ? '上班时间：' : '开始时间：'" prop="startdatePm">
                            <el-time-picker 
                                :placeholder="type == 0 ? '请选择上班时间' : '请选择开始时间'" 
                                v-model="data.startdatePm"
                                format="HH:mm"
                                value-format="HH:mm">
                            </el-time-picker>
                        </el-form-item>
                        <el-form-item :label="type == 0 ? '下班时间：' : '结束时间：'" prop="enddatePm">
                            <el-time-picker 
                                :placeholder="type == 0 ? '请选择下班时间' : '请选择结束时间'"
                                v-model="data.enddatePm"
                                format="HH:mm"
                                value-format="HH:mm">
                            </el-time-picker>
                        </el-form-item>
                        <el-form-item :label="type == 0 ? '单位时段/分/人：' : '单位时段/分：'" prop="periodPm">
                            <el-select v-model="data.periodPm" placeholder="请选择预约的最大时段" >
                              <el-option 
                                v-for="item in spanOptions"
                                :key="item.value"
                                :label="item.label" 
                                :value="item.value">
                              </el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item v-if="type == 1" label="每时段最大可预约人数：" prop="roomReservationNumPm">
                            <el-input v-model="data.roomReservationNumPm" @input="handleInput2" placeholder="请输入每时段最大可预约人数"></el-input>人
                        </el-form-item>
                        <el-form-item label="间隔休息时长：" prop="resttimePm">
                            <el-select v-model="data.resttimePm" placeholder="请选择间隔休息时长" >
                              <el-option 
                                v-for="item in relaxOptions"
                                :key="item.value"
                                :label="item.label" 
                                :value="item.value">
                              </el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item class="model" label="" style="display: flex;justify-content: center;">
                            <el-button type="primary" @click="makeModel('pm')">生成时间模版</el-button>
                        </el-form-item>
                    </el-form> 
                    <!-- 分割线 -->
                    <div class="line"></div>
                    <!-- 渲染时间模版 -->
                    <div class="rightTemplate">
                        <el-table :data="pmTable" v-loading="loadPm" max-height="250" >
                            <el-table-column label="序号" width="80" type="index" align="center"></el-table-column>
                            <el-table-column prop="startDate" label="开始时间" align="center"></el-table-column>
                            <el-table-column prop="endDate" label="结束时间" align="center"></el-table-column>
                            <el-table-column prop="workInterval" label="单位时间段/分" align="center"></el-table-column>
                            <el-table-column prop="reservationNum" label="可预约人数" align="center"></el-table-column>
                        </el-table>
                    </div>
                </div>
                
            </el-form-item>

            <el-form-item class="endBtns">
              <el-button  @click="cancle">取消</el-button>
              <el-button type="primary" @click="onSubmit">保存</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script setup>
import {
	validateInputRegular,
	validateSelectRegular,
    validateTime
} from "@/utils/reg.js"
import { ref,onMounted } from 'vue';
import { addModel,getSchedulingInformation,saveTemplate,getModelList } from '@/api/reservation/time'
import { useRouter,useRoute } from "vue-router";


const { proxy } = getCurrentInstance();
const router = useRouter()
const route = useRoute()

const queryDataEdit = ref({
    id:''
})

// 是否是编辑
const isEdit = ref(false)
onMounted(async() => {
    if(route.query.id){
        isEdit.value = true
        // 编辑
        queryDataEdit.value.id = route.query.id
        const res = await getModelList(queryDataEdit.value)
        data.value =  res.rows[0]
        let periodAm = res.rows[0].periodAm
        let periodPm = res.rows[0].periodPm
        let modelScenario = res.rows[0].modelScenario
        data.value.reservationNum = 1
        type.value = modelScenario
        amTable.value = res.rows[0].reservationModelDetailList.filter(item => {
            if(item.ampm == 'am'){
                if(modelScenario == '0'){
                    // 咨询师
                    item.reservationNum = 1
                }else{
                    // 咨询室
                    // item.reservationNum = roomReservationNumAm
                }
                item.workInterval = periodAm
                return item
            }
        })
        pmTable.value = res.rows[0].reservationModelDetailList.filter(item => {
            if(item.ampm == 'pm'){
                if(modelScenario == '0'){
                    // 咨询师
                    item.reservationNum = 1
                }else{
                    // 咨询室
                    // item.reservationNum = roomReservationNumPm
                }
                item.workInterval = periodPm
                return item
            }
        })

        data.value.roomReservationNumAm = amTable.value[0].reservationNum
        data.value.roomReservationNumPm = pmTable.value[0].reservationNum
        delete data.value.reservationModelDetailList
    }
})

// 上午校验
const amRules = ref({
    startdateAm:[
        {
            required: true,
			validator: validateTime,
			trigger: 'blur',
		    regName: "上班时间"
        }
    ],
    enddateAm:[
        {
            required: true,
			validator: validateTime,
			trigger: 'blur',
		    regName: "下班时间"
        }
    ],
    periodAm:[
        {
            required: true,
			validator: validateSelectRegular,
			trigger: 'blur',
		    regName: "单位时间段/分/人"
        }
    ],
    resttimeAm:[
        {
            required: true,
			validator: validateSelectRegular,
			trigger: 'blur',
		    regName: "间隔休息时长"
        }
    ],
    roomReservationNumAm:[
    {
            required: true,
			validator: validateInputRegular,
			trigger: 'blur',
		    regName: "每时段最大可预约人数"
        }
    ]
})

// 下午校验
const rulesPm = ref({
    startdatePm :[
        {
            required: true,
			validator: validateTime,
			trigger: 'blur',
		    regName: "上班时间"
        }
    ],
    enddatePm:[
        {
            required: true,
			validator: validateTime,
			trigger: 'blur',
		    regName: "下班时间"
        }
    ],
    periodPm:[
        {
            required: true,
			validator: validateSelectRegular,
			trigger: 'blur',
		    regName: "单位时间段/分/人"
        }
    ],
    resttimePm:[
        {
            required: true,
			validator: validateSelectRegular,
			trigger: 'blur',
		    regName: "间隔休息时长"
        }
    ],
    roomReservationNumPm:[
    {
            required: true,
			validator: validateInputRegular,
			trigger: 'blur',
		    regName: "每时段最大可预约人数"
        }
    ]
})

// form校验
const addRules = ref({
    modelName:[
        {
            required: true,
			validator: validateInputRegular,
			trigger: 'blur',
		    regName: "模版名称"
        }
    ]
})
// 单位时段
const spanOptions = ref([
    {
        value:'10',
        label:'10'
    },
    {
        value:'20',
        label:'20'
    },
    {
        value:'30',
        label:'30'
    },
    {
        value:'40',
        label:'40'
    },
    {
        value:'50',
        label:'50'
    },
    {
        value:'60',
        label:'60'
    },
])
// 间隔休息时长
const relaxOptions = ref([
    {
        label:'5',
        value:'5'
    },
    {
        label:'10',
        value:'10'
    },
    {
        label:'15',
        value:'15'
    },
    {
        label:'20',
        value:'20'
    },
    {
        label:'25',
        value:'25'
    },
    {
        label:'30',
        value:'30'
    },
])

// 类型0咨询师 1咨询室
const type = ref(0)


// 数据源
const data = ref({
    modelName:'',//模版名称
    startdateAm:'',//上午上班时间
    enddateAm:'',//上午下班时间
    periodAm:'',//单位时间段/分/人
    resttimeAm:'',//间隔休息时长/分
    startdatePm:'',//下午上班时间
    enddatePm:'',//下午下班时间
    periodPm:'',//单位时间段/分/人
    resttimePm:'',//间隔休息时长/分
    modelScenario:'0',//模版场景（0：心理咨询师，1：咨询室）
    roomReservationNumAm:'',//咨询室上午最多可约
    roomReservationNumPm:'',
    reservationNum:'1',//咨询师最多可约(默认是1)
})

const modelData = ref({
    startTime:'',//开始时间
    endTime:'',//结束时间
    reservationNum:'',//预约人数
    workInterval:'',//间隔时间
    breakTime:'',//休息时间
})
// 切换 咨询师还是咨询室
const changeType = state => {
    refresh()
    type.value = state
    data.value.modelScenario = state
}
const handleInput = (value) => {
    data.value.roomReservationNumAm = value.replace(/[^\d]/g, '')
}
const handleInput2 = (value) => {
    data.value.roomReservationNumPm = value.replace(/[^\d]/g, '')
}
// 比较时间大小
function compareTimeStrings(time1, time2) { 
    if(time1 && time2){
        const [hour1, minute1] = time1.split(':').map(Number);  
        const [hour2, minute2] = time2.split(':').map(Number);  
        
        const date1 = new Date();  
        date1.setHours(hour1, minute1, 0, 0);  
        
        const date2 = new Date();  
        date2.setHours(hour2, minute2, 0, 0);  
        
        if (date1 > date2) {  
            return true
        } else {  
            return false
        } 
    } 
    
}  
 

const amForm = ref(null)
const pmForm = ref(null)
const addForm = ref(null)
const amTable = ref([])
const pmTable = ref([])
const loadAm = ref(false)
const loadPm = ref(false)
// 生成模版
const makeModel = type => {
    // type: am 上午 pm下午
    if(type == 'am'){
        if(compareTimeStrings(data.value.startdateAm,data.value.enddateAm)){
            if(data.value.modelScenario == 0){
                proxy.$modal.msgError("下班时间不能早于上班时间！")
                return
            }else{
                proxy.$modal.msgError("结束时间不能早于开始时间！")
                return
            }
            
        }else if(!data.value.startdateAm || !data.value.enddateAm){
            if(data.value.modelScenario == 0){
                proxy.$modal.msgError("上班时间或下班时间不能为空！")
                return
            }else{
                proxy.$modal.msgError("开始时间或结束时间不能为空！")
                return
            }
        }else if(data.value.startdateAm == data.value.enddateAm){
            if(data.value.modelScenario == 0){
                proxy.$modal.msgError("上班时间和下班时间不能相同！")
                return
            }else{
                proxy.$modal.msgError("开始时间和结束时间不能相同！")
                return
            }
        }

        amForm.value.validate((valid) => {
            if(valid){
                loadAm.value = true
                modelData.value.startTime = data.value.startdateAm,
                modelData.value.endTime = data.value.enddateAm,
                data.value.modelScenario == 0 ? modelData.value.reservationNum = 1 :  modelData.value.reservationNum = data.value.roomReservationNumAm
                modelData.value.workInterval = data.value.periodAm
                modelData.value.breakTime = data.value.resttimeAm
                getModel(modelData.value,'am')
                console.log(amTable.value,470)
                setTimeout(() => {
	            	loadAm.value = false
	            }, 800)
                
            }

        }) 
    }else{
        if(compareTimeStrings(data.value.enddateAm,data.value.startdatePm)){
            if(data.value.modelScenario == 0){
                proxy.$modal.msgError("下午上班时间不能早于上午下班时间！")
                return
            }else{
                proxy.$modal.msgError("下午开始时间不能早于上午结束时间！")
                return
            }
            
        }
        if(compareTimeStrings(data.value.startdatePm,data.value.enddatePm)){
            if(data.value.modelScenario == 0){
                proxy.$modal.msgError("下班时间不能早于上班时间！")
                return
            }else{
                proxy.$modal.msgError("结束时间不能早于开始时间！")
                return
            }
            
        }else if(!data.value.startdatePm || !data.value.enddatePm){
            if(data.value.modelScenario == 0){
                proxy.$modal.msgError("上班时间或下班时间不能为空！")
                return
            }else{
                proxy.$modal.msgError("开始时间或结束时间不能为空！")
                return
            }
        }else if(data.value.startdatePm == data.value.enddatePm){
            if(data.value.modelScenario == 0){
                proxy.$modal.msgError("上班时间和下班时间不能相同！")
                return
            }else{
                proxy.$modal.msgError("开始时间和结束时间不能相同！")
                return
            }
        }
        pmForm?.value.validate((valid) => {
            if(valid){
                loadPm.value = true
                modelData.value.startTime = data.value.startdatePm,
                modelData.value.endTime = data.value.enddatePm,
                data.value.modelScenario == 0 ? modelData.value.reservationNum = 1 :  modelData.value.reservationNum = data.value.roomReservationNumPm
                modelData.value.workInterval = data.value.periodPm
                modelData.value.breakTime = data.value.resttimePm
                getModel(modelData.value,'pm')
                setTimeout(() => {
	            	loadPm.value = false
	            }, 800)

            }
        })
    }
}
// 生成模版
function getModel(data,time){
    getSchedulingInformation(data).then(res => {
        if(res.code == 200){
            if(time == 'am'){
                amTable.value = res.data
            }else{
                pmTable.value = res.data
            }
        }else{
            if(time == 'am'){
                amTable.value = []
            }else{
                pmTable.value = []
            }
        }
    })
     
}
const emptyOrValue = (arr) =>  {  
    console.log(arr,564)
    let empty = 0
    let value = 0
    arr.forEach(item => {
        if(item === "" || item === null || item === undefined || item === 0){
            empty += 1
        }else{
            value += 1
        }
    })

    if(empty == 0 || value == 0) {
        return true
    }else{
        return false
    }

  }  


// 保存模版
const onSubmit = () => {
    addForm.value.validate((valid) => {
        if(valid){
            // 只要四个值都为空或者四个值都有才能保存
            // 只要四个值有一个值不为空其余为空 就让用户生成模版
            if(queryDataEdit.value.id){
                if(data.value.modelScenario == 0){
                    if(emptyOrValue([data.value.enddateAm,data.value.periodAm,data.value.resttimeAm,data.value.startdateAm]) &&
                    emptyOrValue([data.value.enddatePm,data.value.periodPm,data.value.resttimePm,data.value.startdatePm])){

                    }else{
                        proxy.$modal.msgError("请先生成时间模版！")
                        return
                    }
                    console.log(emptyOrValue([data.value.enddateAm,data.value.periodAm,data.value.resttimeAm,data.value.startdateAm]),emptyOrValue([data.value.enddatePm,data.value.periodPm,data.value.resttimePm,data.value.startdatePm]))
                }else{
                    if(emptyOrValue([data.value.enddateAm,data.value.periodAm,data.value.resttimeAm,data.value.startdateAm,data.value.roomReservationNumAm]) &&
                    emptyOrValue([data.value.enddatePm,data.value.periodPm,data.value.resttimePm,data.value.startdatePm,data.value.roomReservationNumPm])){

                    }else{
                        proxy.$modal.msgError("请先生成时间模版！")
                        return
                    }
                }
            }
            // 只要四个值都是空 就清除校验让用户保存
            if(data.value.enddateAm == '' && data.value.periodAm == '' && data.value.resttimeAm == '' && data.value.roomReservationNumAm == '' &&  data.value.startdateAm == ''){
                amForm.value.resetFields()
            }
            if(data.value.enddatePm == '' && data.value.periodPm == '' && data.value.resttimePm == '' && data.value.roomReservationNumPm == '' &&  data.value.startdatePm == ''){
                pmForm.value.resetFields()
            }
            // 只要任意一个值不为空 就提示用户生成模版
            if((data.value.enddateAm || data.value.periodAm || data.value.resttimeAm || data.value.roomReservationNumAm || data.value.startdateAm) && amTable.value.length == 0){
                proxy.$modal.msgError("请先生成时间模版！")
                return 
            }
            if((data.value.enddatePm || data.value.periodPm || data.value.resttimePm || data.value.roomReservationNumPm || data.value.startdatePm) && pmTable.value.length == 0){
                proxy.$modal.msgError("请先生成时间模版！")
                return 
            }
            if(amTable.value.length > 0 || pmTable.value.length > 0){
                if(data.value.startdateAm == data.value.startdatePm || data.value.enddateAm == data.value.startdatePm || data.value.startdateAm == data.value.enddatePm || data.value.enddateAm == data.value.enddatePm){
                    proxy.$modal.msgError('所选时间存在冲突，请重新选择！')
                    return
                }
                if(
                    compareTimeStrings(data.value.startdateAm,data.value.enddateAm) || 
                    compareTimeStrings(data.value.enddateAm,data.value.startdatePm) || 
                    compareTimeStrings(data.value.startdatePm,data.value.enddatePm) || 
                    compareTimeStrings(data.value.startdateAm,data.value.startdatePm) || 
                    compareTimeStrings(data.value.startdateAm,data.value.enddatePm) || 
                    compareTimeStrings(data.value.enddateAm,data.value.enddatePm))
                {
                    proxy.$modal.msgError('所选时间存在冲突，请重新选择！')
                    return
                }
                // 判断是否是编辑
                if(isEdit.value){
                    data.value.id = route.query.id
                }
                // if(amTable.value.length == 0){
                //     data.value.enddateAm = ''
                //     data.value.periodAm = ''
                //     data.value.resttimeAm = ''
                //     data.value.roomReservationNumAm = ''
                //     data.value.startdateAm = ''
                //     amForm.value.clearValidate()
                // }else if(pmTable.value.length == 0){
                //     data.value.enddatePm = ''
                //     data.value.periodPm = ''
                //     data.value.resttimePm = ''
                //     data.value.roomReservationNumPm = ''
                //     data.value.startdatePm = ''
                //     pmForm.value.clearValidate()
                // }
                // addForm.value.clearValidate()
                addModel(data.value).then(res => {
                    router.push('timeTemplate')
                    cancle()
                })
            }else{
                proxy.$modal.msgError("请先生成时间模版！")
                return
            }
        }
    })
}




const refresh = () => {
    data.value = {
        modelName:'',//模版名称
        startdateAm:'',//上午上班时间
        enddateAm:'',//上午下班时间
        periodAm:'',//单位时间段/分/人
        resttimeAm:'',//间隔休息时长/分
        startdatePm:'',//下午上班时间
        enddatePm:'',//下午下班时间
        periodPm:'',//单位时间段/分/人
        resttimePm:'',//间隔休息时长/分
        modelScenario:'0',//模版场景（0：心理咨询师，1：咨询室）
        roomReservationNumAm:'',//咨询室上午最多可约
        roomReservationNumPm:'',
        reservationNum:'1',//咨询师最多可约(默认是1)
    }


    modelData.value = {
        startTime:'',//开始时间
        endTime:'',//结束时间
        reservationNum:'',//预约人数
        workInterval:'',//间隔时间
        breakTime:'',//休息时间
    }

    addForm.value.clearValidate()
    amForm.value.clearValidate()
    pmForm.value.clearValidate()
    addForm.value.resetFields()
    amForm.value.resetFields()
    pmForm.value.resetFields()

    pmTable.value = []
    amTable.value = []

}
// 取消
const cancle = () => {
    
    refresh()
    router.back()
}
</script>

<style lang="scss" scoped>
.wrapline{
    display: flex;
    flex-direction: column;
}

.timeBox{
    width: 100%;
    display: flex;
    justify-content: flex-start;
    background-color: #ebf5ff;
    border: 1px solid #9FCEFF;
    padding: 10px 5px;
    
    ::v-deep .el-form-item__label{
        width: 35%;
        justify-content:flex-end;
    }



    ::v-deep .el-input{ 
        // width: 75%;
        width: 13vw;
    }
    .left-form{
        width: 30%;
        ::v-deep .el-form-item{
            margin-bottom: 18px;
        }
    }
    .rightTemplate{
        width: 60%;
    }
    .line{
        border: 1px solid #d7d7d7;
        margin-right: 2%;
    }
}
::v-deep .model .el-form-item__content{
    justify-content: center;
}

::v-deep .endBtns .el-form-item__content{
    justify-content: center;
}
</style>