<template>
    <div class="backView">
        <backTop backTitle="报名人员详情"></backTop>
        <div class="app-container backfroundNone">
            <div class="containerBox">
                <div class="topBox">
                    <UniversalTitle Title="基本信息"></UniversalTitle>
                    <div class="baseInfoBox">
                        <div class="baseInfoItem">人员姓名：{{ perDetail.name }}</div>
                        <div class="baseInfoItem">人员账号：{{ perDetail.nickName }}</div>
                        <div class="baseInfoItem">人员类型：{{ perDetail.visTypeLabel }}</div>
                        <div class="baseInfoItem">性别：{{ perDetail.sexStr }}</div>
                        <div class="baseInfoItem">所属组织：{{ perDetail.strName }}</div>
                    </div>
                </div>
                <div>
                    <UniversalTitle Title="参与情况"></UniversalTitle>
                    <div class="baseInfoBox1">
                        <div class="baseInfoItem">报名时间：{{ perDetail.createTime }}</div>
                        <div class="baseInfoItem">是否提交资料：{{ perDetail.submitFlag == 0 ? '已报名' : '已提交' }}</div>
                        <div class="baseInfoItem" v-if="perDetail.submitTime">提交时间：{{ perDetail.submitTime }}</div>
                        <div class="baseInfoItem">提交类型：{{ perDetail.submitType == 0 ? '邮箱提交' : '图片提交'}}</div>
                    </div>
                    <div class="baseInfoItem" v-if="perDetail.submitType == 1" style="padding-left: 14px;word-wrap: break-word">
                        提交内容：
                        <span v-if="!perDetail.submitFile"> -- </span>
                    </div>
                    <div class="" style="padding-left: 14px;display: flex;" v-if="perDetail.submitFile">
                        <div style="padding-right: 15px;" v-for="(item,index) in JSON.parse(perDetail.submitFile)">
                            <img  style="width: 250px;"  :src="item.url" alt="" srcset="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import {getPersonnelDetail} from '@/api/activity'
export default {
    data(){
        return{
            perDetail:{},

        }
    },
    mounted(){
        this.getDetail()
    },
    methods:{
        getDetail(){
            let data = {
                activityId:this.$route.query.id,
                userId:this.$route.query.userId
            }
            getPersonnelDetail(data).then(res => {
                this.perDetail = res.data
            })
        }
    }
}
</script>

<style>
.containerBox{
    padding: 20px;
}
.topBox{
}
.baseInfoBox{
    display: flex;
    flex-wrap: wrap;
    padding: 30px 50px 30px 14px;
}
.baseInfoBox1{
    display: flex;
    flex-wrap: wrap;
    padding: 30px 50px 0 14px;
}
.baseInfoItem{
    padding-right: 20px;
    margin-bottom: 20px;
}
</style>