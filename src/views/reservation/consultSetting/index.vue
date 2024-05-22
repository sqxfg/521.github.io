<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-15 14:16:48
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-05-22 14:48:55
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\consultSetting\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 设置 -->
<template>
    <div class="app-container">
        <!-- 心理咨询预约须知 -->
        <div class="msgTitle">
            <span class="line">心理咨询预约须知</span> 
            <el-switch  class="switch" v-model="notice" @change="noticeChange"></el-switch>
            <span class="editTit" @click="save(0)">{{ noticeEdit == 0 ? '编辑须知内容' : '保存'}}</span>
        </div>
        <el-input :disabled="noticeEdit == 0" class="marginB" type="textarea" maxlength="300"  v-model="data.counselorNotice"></el-input>

        <!-- 咨询室预约须知 -->
        <div class="msgTitle">
            <span class="line">咨询室预约须知</span> 
            <el-switch  class="switch" v-model="roomNotice" @change="roomNoticeChange"></el-switch>
            <span class="editTit" @click="save(1)">{{ roomNoticeEdit == 0 ? '编辑须知内容' : '保存'}}</span>
        </div>
        <el-input :disabled="roomNoticeEdit == 0" class="marginB" type="textarea" maxlength="300"  v-model="data.consultationNotice"></el-input>

        <!-- 失约人员 -->
        <div class="msgTitle">
            <span class="line">失约人员</span> 
            <span class="editTit edit1" @click="closeName">{{ isSave == 0 ? '编辑' : '保存'}}</span>
        </div>
        <span class="notice" v-if="isSave == 1">点击"x"可移除失约人员，移除后将重置失约次数。</span>
        <ul class="names marginB" >
            <li class="nameItem" v-for="(item,index) in names" :key="item.userId">
                {{ item.name }}
                <span class="closeIcon" v-if="isSave == 1" @click="deleteUser(item)">x</span>
            </li>
        </ul>

         <!-- 失约次数设置 -->
         <div class="msgTitle">
            <span class="line">失约次数设置</span>   
        </div>
        <span>
            最大可容忍失约次数为<span v-if="num == 0">{{ data.misses ? data.misses : 5 }}</span><el-input v-else v-model="data.misses" @input="handleInput" class="numInput"></el-input>次</span>
        <span class="editTit edit1" @click="save(2)">{{ num == 0 ? '编辑' : '保存' }}</span>
        
    </div>
</template>

<script setup>
import { ref ,onMounted } from 'vue';
import { getBlackList,deleteBlackByUserId,setting,getInfo } from '@/api/reservation/setting.js'
const { proxy } =getCurrentInstance()


onMounted(() => {
    getBlacks()
    getSettingInfo()
    // getSetting()
})
// 是否开启心理预约须知
const notice = ref(false)
// 是否开启咨询室预约须知
const roomNotice = ref(false)
// 心理预约须知  0编辑 1保存
const noticeEdit = ref(0)
// 咨询室预约须知  0编辑 1保存
const roomNoticeEdit = ref(0)
// 失约次数  0编辑 1保存
const num = ref(0)
// 
const isSave = ref(0)
const data = ref({
    consultationNotice:'',//咨询室须知
    consultationActive:'',//咨询室激活 0否1是
    counselorNotice:'',//咨询师须知
    counselorActive:'',//咨询师激活 0否1是
    misses:'',//失约次数
    id:'',
})

const settingMsg = ref([])
// 心理预约须知内容
const noticeContext = ref('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo. Proin sodales pulvinar sic tempor. Sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus mollis orci, sed rhoncus pronin sapien nunc accuan eget.')

// 心理预约须知内容
const noticeRoomContext = ref('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo. Proin sodales pulvinar sic tempor. Sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus mollis orci, sed rhoncus pronin sapien nunc accuan eget.')

// 失信人员name
const names = ref([])

// 获取所有失约人员
const getBlacks = () => {
    getBlackList().then(res => {
        names.value = res.data
    })
}

// 编辑
const closeName = () => {
    if(isSave.value == 0) {
        isSave.value = 1
    }else{
        isSave.value = 0
    }
}
// 删除失约
const deleteUser = (data) => {
    proxy.$modal.confirm(`是否要将${data.nickName}从失约名单中移除?移除后将重置失约次数`).then(() => {
        deleteBlackByUserId(data.userId).then(res => {
            getBlacks()
        })
  })
    
}
const handleInput = (value) => {
    data.value.misses = value.replace(/[^\d]/g, '')
    if(data.value.misses <= 0){
        data.value.misses = ''
    }
}
// 保存
const save = (e) => {
    if(e == 0){
        // 心理咨询预约须知
        noticeEdit.value = noticeEdit.value == 0 ? '1' : '0'
        if(noticeEdit.value == 0){
            // 保存
            getSetting()
        }
    }else if(e == 1){
        // 咨询室预约须知
        roomNoticeEdit.value = roomNoticeEdit.value == 0 ? '1' : '0'
        if(roomNoticeEdit.value == 0){
            // 保存
            getSetting()
        }
    }else{
        // 失约次数设置
        if(data.value.misses.length == 0 && num.value == 1){
            proxy.$modal.msgError("失约次数不能为空!")
            return
        }
        num.value = num.value == 0 ? '1' : '0'
        if(num.value == 0){ 
            // 保存
            getSetting()
        }
    }

    // delete data.value.enterFlag
    // getSetting()
}
// 开启关闭心理须知
const noticeChange = () => {
    if(notice.value){
        data.value.counselorActive = 1
    }else{
        data.value.counselorActive = 0
    }
    getSetting()
}
// 
const roomNoticeChange = () => {
    if(roomNotice.value){
        data.value.consultationActive = 1
    }else{
        data.value.consultationActive = 0
    }
    getSetting()
}
// 保存编辑
const saveSetting = () => {
    // setting

}
// 获取信息
const getSettingInfo = () => {
    getInfo().then(res => {
        settingMsg.value = res.data
        data.value.counselorActive = settingMsg.value.counselorActive ? settingMsg.value.counselorActive : ''
        data.value.counselorNotice = settingMsg.value.counselorNotice ? settingMsg.value.counselorNotice : ''
        data.value.consultationActive = settingMsg.value.consultationActive ? settingMsg.value.consultationActive : ''
        data.value.consultationNotice = settingMsg.value.consultationNotice ? settingMsg.value.consultationNotice : ''
        data.value.misses = settingMsg.value.misses ? settingMsg.value.misses : ''
        data.value.id = settingMsg.value.id ? settingMsg.value.id : ''
        data.value.createBy = settingMsg.value.createBy
        data.value.createTime = settingMsg.value.createTime
        data.value.orgId = settingMsg.value.orgId
        data.value.updateBy = settingMsg.value.updateBy
        data.value.updateTime = settingMsg.value.updateTime
        if(data.value.counselorActive == 0){
            notice.value = false
        }else{
            notice.value = true
        }

        if(data.value.consultationActive == 0){
            roomNotice.value = false
        }else{
            roomNotice.value = true
        }
    })
}
// 调用 编辑内容接口  
const getSetting = () =>{
    setting(data.value).then(res => {

        getSettingInfo()
        // settingMsg.value = res.data
        // data.value.counselorActive = settingMsg.value.counselorActive ? settingMsg.value.counselorActive : ''
        // data.value.counselorNotice = settingMsg.value.counselorNotice ? settingMsg.value.counselorNotice : ''
        // data.value.consultationActive = settingMsg.value.consultationActive ? settingMsg.value.consultationActive : ''
        // data.value.consultationNotice = settingMsg.value.consultationNotice ? settingMsg.value.consultationNotice : ''
        // data.value.misses = settingMsg.value.misses ? settingMsg.value.misses : ''
        // data.value.id = settingMsg.value.id ? settingMsg.value.id : ''

        // notice.value = settingMsg.value.counselorActive || settingMsg.value.counselorActive == 0? false : true
        // roomNotice.value = settingMsg.value.consulationActive || settingMsg.value.consulationActive == 0 ? false : true
    })
}
// 初始化数据
</script>

<style lang="scss" scoped>
.msgTitle{
    .line::before{
        content:'';
        border:2px solid #3794FE;
        border-left:2.5px solid #3794FE;
        border-top: 0px;
        border-bottom: 0px;
        margin-right: 8px;
        border-radius:10px ;
    }
    .switch{
        margin: 0 1.5vw;
    }
    .editTit{
        color: #3794FE;
        cursor: pointer;
    }
    margin-bottom:15px;
}
.edit1{
    margin-left: 1.5vw;
    color: #3794FE;
    cursor: pointer;
}
.closeIcon{
    cursor: pointer;
    color: #3794FE;
}
.names{
    list-style: none;
    display: flex;
    .nameItem{
        padding: 1vh 1vw;
    }
    
}
.numInput.el-input{
    width: 5vw;
    height: 3vh;
}
.notice{
    font-size: 12px;
    color: #b3afa4;
}
.marginB{
    margin-bottom: 5vh;
}
</style>