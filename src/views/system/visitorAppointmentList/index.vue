<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-06-15 09:04:41
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-24 08:43:09
 * @FilePath: \daotu-cloud-vue3\src\views\system\visitorAppointmentList\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template> 
    <div class="app-container">
        <div class="topLine">
            <div class="one">
                <el-input placeholder="请输入手机号" class="phoneInput" v-model="searchPhone"></el-input>
                <el-button type="primary" @click="searchByPhone" icon="Search">搜索</el-button>
                <el-button  plain icon="Refresh" @click="resetSearch">重置</el-button>
            </div>
            <el-button type="warning" plain @click="handleExport" icon="Download">数据导出</el-button>
        </div>
        <el-table :data="tableData" v-loading="loading">
            <el-table-column type="index" label="序号" width="80" align="center"></el-table-column>
            <el-table-column prop="touristName" label="登录账号" align="center"></el-table-column>
            <el-table-column prop="nickName" label="姓名" align="center"></el-table-column>
            <el-table-column prop="source" label="来源" align="center">
                <template #default="scope">
                    {{ scope.row.source == 0 ? '网站' : '小程序' }}
                </template>
            </el-table-column>
            <el-table-column prop="status" label="处理状态" align="center">
                <template #default="scope">
                    {{ scope.row.status == 0 ? '未处理' : '已处理' }}
                </template>
            </el-table-column>
            <el-table-column prop="createTime" label="提交时间" align="center"></el-table-column>
            <el-table-column label="操作" align="center">
                <template #default="scope">
                    <div class="editLine">
                        <span @click="showMsgDrawer(scope.row)">查看详情</span>
                        <span @click="handleAppoint(scope.row)" v-if="scope.row.status == 0">处理</span>
                    </div>
                </template>
            </el-table-column>
        </el-table>

        <!-- 查看详情 -->
        <el-drawer :title="msgTitle" v-model="showMsg" @close="handleClose" size="calc( 100% - 150px )" modal-class="custom-drawer-modal">
          <div class="msgBox">
            <div class="counselorMsg">
                <div class="tit">预约咨询师信息</div>
                <div class="msg">
                    <!-- 头像 -->
                    <image :src="consultMsg.imageAvatar" class="headImg"></image>
                    <!-- <div class="headImg"></div> -->
                    <!-- 右侧信息 -->
                    <div class="msgRight">
                        <div class="msgLine1">
                            <div class="name">姓名：{{ consultMsg.name }}</div>
                            <div class="sex">性别：{{ consultMsg.sex == 0 ? '男' : '女' }}</div>
                            <div class="role">职称：{{ consultMsg.professionalTitle == 1 ? '二级心理咨询师' :  consultMsg.professionalTitle == 2 ? '三级心理咨询师' : '心理治疗师'}}</div>
                            <div class="label">擅长领域：{{ greatString }}</div>
                        </div>
                        <div class="info">
                            <span>简介：</span>
                            <span>{{ consultMsg.personalProfile }}</span>
                        </div>
                    </div>
                </div>
            </div>
            <!-- 个人信息 -->
            <div class="personMsg">
                <div class="tit">您的个人信息</div>
                <el-form :model="personMsg" class="msgForm" label-width="100px" label-position="left">
                    <el-form-item label="姓名：" required class="itemForm mr">
                        <el-input disabled v-model="personMsg.nickName"></el-input>
                    </el-form-item>
                    <el-form-item label="民族：" required class="itemForm">
                        <el-select v-model="personMsg.nationality" disabled>
                            <el-option></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="性别：" required class="itemForm mr">
                        <el-select v-model="personMsg.sex" disabled>
                            <el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item, index) of sexList"
						:key="index" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="身高：" required class="itemForm">
                        <el-input disabled v-model="personMsg.height"></el-input>
                    </el-form-item>
                    <el-form-item label="体重：" required class="itemForm mr">
                        <el-input disabled v-model="personMsg.weight"></el-input>
                    </el-form-item>
                    <el-form-item label="出生年月：" required class="itemForm">
                        <el-date-picker
                        style="width: 100%;"
                        disabled
                          v-model="personMsg.birthday"
                          type="date">
                        </el-date-picker>
                    </el-form-item>
                    <el-form-item label="健康状况：" required class="itemForm mr">
                        <el-select v-model="personMsg.healthStatus" disabled></el-select>
                    </el-form-item>
                    <el-form-item label="联系电话：" required class="itemForm">
                        <el-input disabled v-model="personMsg.contactPhone"></el-input>
                    </el-form-item>
                    <el-form-item label="概述：" required class="descItem">
                        <el-input disabled v-model="personMsg.description" type="textarea"></el-input>
                    </el-form-item>
                </el-form>
                <div class="line" v-if="status == 1"></div>
                <!-- 预约信息 -->
                <div class="appointMsg" v-if="status == 1">
                    <div class="titLine">
                        <div class="tit">预约信息</div>
                        <div class="editMsg" @click="editMsg" v-if="isDisabled">编辑</div>
                    </div>
                    <el-form ref="editForm" :model="consultData"  class="appointForm" label-width="150px" label-position="left" :rules="rules">
                        <el-form-item label="请选择心理咨询师：" prop="consultantId" >
                            <el-select v-model="consultData.consultantId" :disabled="isDisabled">
                                <el-option v-for="item in consultList" :key="item.id" :label="item.name" :value="item.id"></el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="预约时间：" prop="appointmentTime" >
                            <el-date-picker
                                style="width: 50%;"
                                :disabled="isDisabled"
                                v-model="consultData.appointmentTime"
                                type="date">
                            </el-date-picker>
                        </el-form-item>
                        <el-form-item label="备注：" prop="remark" >
                            <el-input type="textarea" v-model="consultData.remark" :disabled="isDisabled"></el-input>
                        </el-form-item>
                    </el-form>
                </div>
                <!-- 按钮 -->
                <div class="btnGroup">
                    <el-button type="primary" v-if="isDisabled" @click="back">返回</el-button>
                    <div v-else>
                        <el-button @click="cancle">取消</el-button>
                        <el-button type="primary" @click="saveEdit">保存</el-button>
                    </div>
                    
                </div>
                
            </div>
          </div>
        </el-drawer>
        <!-- 处理 -->
        <el-drawer title="预约" v-model="showHandle" @close="closeHandle" size="500" modal-class="custom-drawer-modal">
            <el-form ref="handleRef" :model="handleForm" label-width="150px" label-position="left" :rules="rules">
                <el-form-item label="请选择心理咨询师：" prop="consultantId">
                        <el-select v-model="handleForm.consultantId" >
                            <el-option v-for="item in consultList" :key="item.id" :label="item.name" :value="item.id"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="预约时间：" prop="appointmentTime">
                        <el-date-picker
                        style="width: 100%;"
                            v-model="handleForm.appointmentTime"
                            type="date">
                        </el-date-picker>
                    </el-form-item>
                    <el-form-item label="备注：" prop="remark">
                        <el-input style="width: 100%;" type="textarea" v-model="handleForm.remark"></el-input>
                    </el-form-item>
            </el-form>
            <div class="btnGroup">
                <el-button @click="closeHandle">取消</el-button>
                <el-button type="primary" @click="saveHandleConsult">保存</el-button>
            </div>
        </el-drawer>
        <pagination :total="total" v-model:page="queryData.pageNum"
				v-model:limit="queryData.pageSize" @pagination="getModel" />
    </div>
</template>

<script setup>
import { ref,onMounted } from 'vue'
import { touristRecords , touristRecordsDetail ,getConsultList , handleConsult} from '@/api/system/touristAppointRecords.js'
import { getData } from "@/api/dictionaryTable";
const {proxy} =getCurrentInstance()
// 分页总数
const total = ref(0)
// 数据源
const tableData = ref([])
const queryData = ref({
    pageNum:1,
    pageSize:10
})
// 擅长领域
const great = ref([
    '人际交往','婚姻家庭','亲子关系','情绪压力','焦虑困扰','身体不适','行为异常'
])
// 查看详情
const showMsg = ref(false)
// 处理
const showHandle = ref(false)
// loading
const loading =ref(false)
// 弹窗标题
const msgTitle = ref('')
// 咨询师列表
const ConsultList = ref([])
// 处理
const handleForm = ref({
    status:'0',
    consultantId:'',
    id:'',
    remark:'',
    appointmentTime:''
})
const ID = ref('')
const status = ref('')
// 显示弹窗
const showMsgDrawer = (res) => {
    showMsg.value = true
    getRecordsDetail(res.id)
    ID.value = res.id
    status.value = res.status
    if(res.status == 0){
        msgTitle.value = '待处理事项'
    }else{
        msgTitle.value = '已处理事项'
    }
}
// 是否能编辑
const isDisabled = ref(true)
const handleAppoint = (res) => {
    showHandle.value = true
    handleForm.value.status = res.status == 0 ? 1 : 0
    handleForm.value.id = res.id
}
// 关闭详情页面
const handleClose = () => {
    isDisabled.value = true
    resetSearch()
}
// 个人信息
const personData = ref({
    name:'张三',
    nation:'汉族',
    sex:'女',
    height:'178',
    weight:'70',
    birthday:'1998-05-30',
    states:'良好',
    phone:'18900000000',
    desc:'1211111111111111111111111111111'

})

// 手机号查询
const searchPhone = ref('')
// 查看详情-咨询师信息
const consultMsg = ref([])
// 查看详情-个人信息
const personMsg = ref([])
 //性别
 const sexList = ref([])
//  咨询师列表
const consultList = ref([])
const getDataList = () => {
    getData("sys_user_sex").then((res) => {
	    sexList.value = res.data;
    });
}
// 提交处理校验
const rules = ref({
    consultantId:[{
        required:true,
        trigger: 'change',
        message:'请选择心理咨询师'
    }],
    appointmentTime:[{
        required:true,
        trigger: 'change',
        message:'请选择预约时间'
    }],
    remark:[{
        required:true,
        trigger: 'blur',
        message:'请填写备注'
    }]
})

const consultRules = ref({

})
onMounted(() => {
    getRecordsList()
    getDataList()
    getConList()
})

// 查询预约记录列表
const getRecordsList = () => {
    loading.value =true
    touristRecords(searchPhone.value).then(res => {
        tableData.value = res.rows
        total.value = res.total
    })
    setTimeout(() => {
        loading.value = false
    },800)
}
// 搜索 
const searchByPhone = () => {
    getRecordsList()
}
// 重置
const resetSearch = () => {
    searchPhone.value = ''
    queryData.value.pageNum = 1
    queryData.value.pageSize = 10
    getRecordsList()
}
// 获取咨询师列表
const getConList = () => {
    getConsultList().then(res => {
        consultList.value = res.data
    })
}
// 擅长领域
const greatString = ref('') 
// 预约信息
const consultData = ref({})
// 查询预约记录详情
const getRecordsDetail = (id) => {
    touristRecordsDetail(id).then(res => {
        greatString.value = ''
        consultMsg.value = res.data.sysConsultant
        personMsg.value = res.data.sysAppointmentRecords
        
        consultData.value.consultantId = res.data.sysAppointmentRecords.consultantId
        consultData.value.id = res.data.sysAppointmentRecords.id
        consultData.value.appointmentTime = res.data.sysAppointmentRecords.appointmentTime
        consultData.value.remark = res.data.sysAppointmentRecords.remark
        let fieldArr =  consultMsg.value.field.split(',')
        fieldArr.forEach((item,index) => {
            if(index != fieldArr.length - 1){
                greatString.value += great.value[item] + ','
            }else{
                greatString.value += great.value[item]
            }
        })
        
    })
}

// 编辑咨询师
const editMsg = () => {
    isDisabled.value = false
}

const handleRef = ref(null)
const editForm = ref(null)

// 保存处理预约
const saveHandleConsult = () => {
    handleRef.value.validate((valid) => {
        if(valid){
            let date = new Date(handleForm.value.appointmentTime)
            let year = date.getFullYear()
            let month = String(date.getMonth() + 1).padStart(2, '0')
            let day = String(date.getDate()).padStart(2, '0')
            handleForm.value.appointmentTime = year + '-' + month + '-' + day
            handleConsult(handleForm.value).then(res => {
                if(res.code == 200){
                    proxy.$modal.msgSuccess("处理成功！")
                }else{
                    proxy.$modal.msgError("处理失败！")
                }
                showHandle.value = false
                handleRef.value.resetFields();  
            })
        }
    })
    
}
// 保存编辑
const saveEdit = () => {
    editForm.value.validate((valid) => {
        if(valid){
            console.log(consultData.value,355)
            let date = new Date(consultData.value.appointmentTime)
            let year = date.getFullYear()
            let month = String(date.getMonth() + 1).padStart(2, '0')
            let day = String(date.getDate()).padStart(2, '0')
            consultData.value.appointmentTime = year + '-' + month + '-' + day
            handleConsult(consultData.value).then(res => {
                if(res.code == 200){
                    proxy.$modal.msgSuccess("保存成功！")
                }else{
                    proxy.$modal.msgError("保存失败！")
                }
                isDisabled.value = true
                getRecordsDetail(ID.value)
                // showHandle.value = false
            })
        }
    })
}
// 返回
const back = () => {
    showMsg.value = false
    resetSearch()
}
// 取消
const cancle = () => {
    consultData.value.consultantId = personMsg.value.consultantId
    // consultData.value.id = personMsg.value.id
    consultData.value.appointmentTime = personMsg.value.appointmentTime
    consultData.value.remark = personMsg.value.remark
    isDisabled.value = true
    resetSearch()
}
// 关闭 
const closeHandle = () => {
    handleRef.value.resetFields();  
    showHandle.value = false
    // searchPhone.value = ''
    resetSearch()
    // getRecordsList()
    
}

// 数据导出
const handleExport = () => {
    proxy.download("/system/records/export", 
        {},
         `系统预约记录_${new Date().getTime()}.xlsx`
    );
}
</script>

<style lang="scss" scoped>
.topLine{
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
}
.one{
    display: flex;
}
.phoneInput{
    margin-right: 8px;
}
.editLine{
    display: flex;
    justify-content: space-evenly;
    color:#00bfbf ;
    cursor: pointer
}
.tit{
        margin-bottom: 2vh;
    }

.counselorMsg{
    
    .headImg{
        width:8vh ;
        height: 8vh;
        border-radius: 4vh;
        margin: auto 0;
        margin-right: 2vw;
    }
    .msg{
        display: flex;
        background: #f2f2f2;
        margin-bottom: 2vh;
        padding: 2vh;
    }
    .msgRight{
        width: 85%;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
    }
    .msgLine1{
        display: flex;
        justify-content: space-between;
        margin-bottom: 2vh;
    }
    
}
.msgForm{
    display: flex;
    flex-wrap: wrap;
    .el-select{
        width: 100%;
    }
    .el-date-editor.el-input{
        width: 100%!important;
    }
    .mr{
        margin-right: 4vh;
    }
    .itemForm.el-form-item{
        width: 40%;
    }
    .el-form .el-form-item__label{
        justify-content: flex-start!important;
    }
    .descItem{
        width: 82%;
    }
}

.appointForm{
    .el-select{
        width: 50%;
    }
    .el-input--default{
        width: 50%;
    }
}
.line{
    width: 100%;
    height: 1px;
    background: #cdcdcd;
}
.appointMsg{
    margin-top: 2vh;
    .titLine{
        display: flex;
        justify-content: space-between
    }
    .editMsg{
        color:#00bfbf ;
        cursor: pointer;
    }
}
.btnGroup{
    width: 100%;
    display: flex;
    justify-content: center;
    margin-top: 20px;
}
</style>