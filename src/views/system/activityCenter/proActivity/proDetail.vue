<template>
    <div class="backView">
         <backTop :backTitle="title"></backTop>
         <div class="app-container backfroundNone">
            <div class="topBox" v-if="!isRevoke">
                <div >
                    <div class="tabItem" @click="tabClick(1)">
                        <div class="tabItemBox">
                            <img v-if="tabActive != 1" src="/src/assets/images/Union(5).png" alt="" width="320" height="80"/>
                            <img v-else src="/src/assets/images/Union.png" alt="" width="320" height="80"/>
                            <div :class="[index == 0 ? 'tabText' : 'tabText1',tabActive != 1 ? 'textColor':'textColor1']">
                                <div>步骤一</div>
                                <div>活动信息</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div >
                    <div class="tabItem" @click="tabClick(2)">
                        <div class="tabItemBox">
                            <img v-if="tabActive != 2" src="/src/assets/images/Union(1).png" alt="" width="320" height="80"/>
                            <img v-else src="/src/assets/images/Union(3).png" alt="" width="320" height="80"/>
                            <div :class="[index == 0 ? 'tabText' : 'tabText1',tabActive != 2 ? 'textColor':'textColor1']">
                                <div>步骤二</div>
                                <div>审核活动信息</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div >
                    <div class="tabItem" @click="tabClick(3)">
                        <div class="tabItemBox">
                            <img v-if="tabActive != 3" src="/src/assets/images/Union(2).png" alt="" width="320" height="80"/>
                            <img v-else src="/src/assets/images/Union(4).png" alt="" width="320" height="80"/>
                            <div :class="[index == 0 ? 'tabText' : 'tabText1',tabActive != 3 ? 'textColor':'textColor1']">
                                <div>步骤三</div>
                                <div>发布活动信息</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else class="revokeBox">
                <div>已撤回</div>
                <div>{{detailDate.createTime}}</div>
            </div>
            <div class="bottomBox" v-if="tabActive == 1">
                <div class="bottomLeftBox">
                    <UniversalTitle Title="基本信息"></UniversalTitle>
                    <div class="baseInfoContainer">
                        <div class="baseInfoBox">
                            <div class="baseInfoItem">活动名称：{{detailData.name}}</div>
                            <div class="baseInfoItem">活动类型：{{detailData.typeName}}</div>
                            <div class="baseInfoItem">活动方式：{{detailData.method == 0 ? '线下参与' : '线上提交'}}</div>
                            <div class="baseInfoItem">活动主办方：{{detailData.sponsor}}</div>
                            <div class="baseInfoItem">活动时间：{{detailData.time}}</div>
                            <div class="baseInfoItem">人员类型：{{detailData.visTypeLabel ? detailData.visTypeLabel : '--'}}</div>
                            <div class="baseInfoItem">创建时间：{{detailData.createTime}}</div>
                            <div class="baseInfoItem">发起人：{{detailData.nickName}}</div>
                        </div>
                        <div>活动须知：
                            <div style="word-wrap: break-word;padding-right: 33px;">
                                {{detailData.notice ? detailData.notice : '--'}}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bottomRightBox">
                    <UniversalTitle Title="其他信息"></UniversalTitle>
                    <div class="baseInfoContainer">
                        <div class="baseInfoBox">
                            <div class="baseInfoItem" v-if="detailData.addressFlag == 1">活动地点：{{detailData.address}}</div>
                            <div class="baseInfoItem">是否报名参与：{{detailData.registrationFlag == 0 ? '否' : '是'}}</div>
                            <div class="baseInfoItem" v-if="detailData.registrationFlag == 1">最大报名人数：{{detailData.registrationMaxNum}}</div>
                            <div class="baseInfoItem" v-if="detailData.registrationFlag == 1">报名截止时间：{{detailData.registrationTime}}</div>
                            <div class="baseInfoItem">用户提交资料：{{detailData.userSubmitMaterialFlag == 0 ? '否' : '是'}}</div>
                            <div class="baseInfoItem" v-if="detailData.userSubmitMaterialFlag == 1">用户提交资料方式：{{detailData.method == 0 ? '邮箱提交' : '图片提交'}}</div>
                            <div class="baseInfoItem" v-if="detailData.userSubmitMaterialFlag == 1 && detailData.method == 0">邮箱：{{detailData.email}}</div>
                            <div class="baseInfoItem">活动负责人：{{detailData.headUser ? detailData.headUser : '--'}}</div>
                            <div class="baseInfoItem">负责人联系电话：{{detailData.headUserPhone ? detailData.headUserPhone : '--'}}</div>
                        </div>
                        <div class="baseInfoItem">附件资料：
                            <el-button
                            v-if="detailData.attachmentName"
                            size="small"
                            type="primary"
                            link
                            @click="downLoadRecord(detailData.attachmentFile)"
                            >{{detailData.attachmentName}}</el-button>
                            <span v-else>--</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="bottomBox1" v-if="tabActive == 2">
                <div v-if="activitySet.flag == 1">您的单位配置了活动审核流程等待超级管理员/审核人审核后即可发布该活动</div>
                <div v-if="activitySet.flag == 1" style="padding: 20px 0;">系统默认审核方式为或签，以下人员有一人同意即可发布该活动</div>
                <div class="proPeopleList" v-if="activitySet.flag == 1">
                    <div class="proPeopleItem" v-for="item in activitySet.sysUserVoList" :key="item.userId">
                        <div style="padding: 1px;" >
                            <img src="@/assets/images/Rectangle4082.png" alt="" />
                        </div>
                        <div class="proPeoNameBox">
                            <div>{{ item.nickName }}1</div>
                            <div style="color: #666;">{{item.userName}}</div>
                            <div style="padding-top: 10px;width: 200px;">
                                <img v-if="detailData.reviewerId == null" src="@/assets/images/Group1.png" alt="" />
                                <img v-if="(detailData.status == 2 || detailData.status == 4) && detailData.reviewerId == item.userId" src="@/assets/images/Group2.png" alt="" />
                                <img v-if="(detailData.status == 1 || detailData.status == 3) && detailData.reviewerId == item.userId" src="@/assets/images/Group3.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
                <div style="padding-top: 20px;" v-if="activitySet.flag == 1 && detailData.reviewerId && detailData.status == 2">审核流程结束：
                    <span>{{ userData.nickName }} ({{ userData.userName }})</span>
                    已拒绝该活动申请。您可以重新发布您的活动
                    <div style="padding-top: 10px;">拒绝原因：<span>{{ detailData.reason }}</span></div>
                    <div style="padding-top: 10px;"><span>{{ detailData.updateTime }}</span></div>
                </div>
                <div style="padding-top: 20px;" v-if="activitySet.flag == 1 && detailData.reviewerId && detailData.status == 1">审核流程结束：
                    <span>{{ userData.nickName }} ({{ userData.userName }})</span>
                    审核完成。您可以前往发布您的活动
                </div>
                <div v-if="activitySet.flag == 0">您单位未开启活动审批权限;该活动无需审批，你可在步骤三中
                    <span class="Fbtext" @click="FbClick">发布/查看</span>
                </div>
            </div>
            <div class="bottomBox1" v-if="tabActive == 3">
                <div v-if="Number(detailData.status) == 0 
                    || Number(detailData.status) == 1 
                    || Number(detailData.status) == 2 || Number(detailData.status) == 5">暂无发布信息</div>
                <div v-if="Number(detailData.status) == 7">该活动已结束</div>
                <div v-if="Number(detailData.status) == 4">
                    <div class="successBox">
                        <div class="success1">
                            <img src="@/assets/images/Group427319085.png" alt="" style="width: 75px;height: 75px;">
                        </div>
                        <div style="padding-bottom: 20px;">
                            活动发布成功
                        </div>
                        <div>
                            活动参与时间{{detailData.time}}；请通知活动用户在该时间内参与本次活动，可通过小程序进行参与~
                        </div>
                    </div>
                </div>
                <div class="fbbtnBox" v-if="detailData.status == 3">
                   <div v-if="isUserName == detailData.createBy || (isFBtn && isCheckUser())">
                        <div>该活动已审核通过，点击发布活动按钮可发布到微信小程序</div>
                        <div>
                            <div class="fbBtn" @click="releaseClick">发布该活动</div>
                        </div>
                   </div>
                   <div v-else>
                        <div>该活动已审核通过，等待发布</div>
                   </div>
                </div>
            </div>
            <div class="confirmBtn" v-if="tabActive == 2 && checkBtn && detailData.reviewerId == null && detailData.status == 0">
               <el-button type="danger" @click="cancel('form')">驳回活动</el-button>
               <el-button type="primary" @click="submitForm('form')">审核通过</el-button>
            </div>
        </div>
    </div>
</template>

<script>
    import { getStorage } from "@/utils/auth";
    import { getActivityDetail,getActivityConfig,editActivity } from '@/api/activity'
    export default{
        data(){
            return{
                tabActive:1,
                tabList:[
                    {
                        id:1,
                        name:'步骤一',
                        text:'活动信息',
                        back:'/src/assets/images/Union(5).png',
                        activeBack:'/src/assets/images/Union.png'
                    },
                    {
                        id:2,
                        name:'步骤二',
                        text:'审核活动信息',
                        back:'/src/assets/images/Union(1).png',
                        activeBack:'/src/assets/images/Union(3).png'
                    },
                    {
                        id:3,
                        name:'步骤三',
                        text:'发布活动信息',
                        back:'/src/assets/images/Union(2).png',
                        activeBack:'/src/assets/images/Union(4).png'
                    }
                ],
                actionUrl:import.meta.env.VITE_APP_BASE_API + "/file/upload",
                isRevoke:false,
                isShowDetail:false,
                isEdit:false,
                title:'审核活动',
                detailData:{},
                activitySet:{},
                userData:{},
                checkBtn:false,
                isFBtn:false,
                isUserName:getStorage('userName'),
            }   
        },
        methods:{
            isFb(){
                if(this.activitySet.permissionFlag == 1){
                    this.isFBtn = true
                } else {
                    this.isFBtn = false
                }
            },
            isCheckUser(){
                return this.activitySet.sysUserVoList.some( item => item.userId == getStorage('userId'))
            },
            releaseClick(){
                this.$modal.confirm('确定发布该活动？').then(() => {
                    let data = {
                        id:this.$route.query.id,
                        status:4
                    }
                    editActivity(data).then(res => {
                        this.getdetail()
                        this.$message.success('操作成功')
                    })
                }).catch(() => {});
            },
            submitForm(){
                this.$modal.confirm('确定同意该活动？').then(() => {
                    let data = {
                        id:this.$route.query.id,
                        status:3,
                        reviewerId:getStorage('userId')
                    }
                    editActivity(data).then(res => {
                        this.getdetail()
                        this.tabActive = 3
                        this.$message.success('操作成功')
                    })
                }).catch(() => {});
            },
            cancel(){
                this.$prompt('请输入审核不通过原因', '提示', {
                    title:'审核不通过',
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    inputValidator: (type) => {
                        if(type === null){
                            return false
                        }
                        return true
                    },
                    inputErrorMessage: '请输入审核不通过原因'
                }).then(({ value }) => {
                    let data = {
                        id:this.$route.query.id,
                        status:2,
                        reason:value,
                        reviewerId:getStorage('userId')
                    }
                    editActivity(data).then(res => {
                        this.$message.success('操作成功'); 
                        this.$router.go(-1)
                    })
                }).catch(() => {       
                });
            },
            tabClick(type){
                this.tabActive = type
            },
            getActivityConfig(){
                let orgId = getStorage('orgId')
                getActivityConfig(orgId).then( res => {
                    this.activitySet = res.data
                    this.isFb()
                    this.activitySet.sysUserVoList.forEach(item => {
                        if(item.userId == this.detailData.reviewerId){
                            this.userData = item
                        }
                        if(item.userId == getStorage('userId')){
                            this.checkBtn = true
                        }
                    });
                })
            },
            getdetail(){
                let data = {
                    id : this.$route.query.id
                }
                getActivityDetail(data).then(res => {
                    this.detailData = res.data
                    this.getActivityConfig()
                })
            },
            downLoadRecord(url) {
                window.open(url, "_self");
            },
        },
        mounted(){ 
            this.getdetail()
            if(this.$route.query && this.$route.query.check){
                this.tabActive = 2
            }
         }
    }
</script>

<style scoped>
.revokeBox{
    color: #333;
    padding-left: 15px;
}
.baseInfoContainer{
    padding:14px;
    color: #333;
}
/* .baseInfoBox{
    display: flex;
    flex-wrap: wrap;
} */
.baseInfoItem{
    padding-right: 20px;
    margin-bottom: 20px;
}
.success1{
    width: 190px;
    background-image: url('@/assets/images/Group427319086.png');
    background-repeat: no-repeat; /* 防止图片重复 */
    background-position: center center; /* 居中显示 */
    text-align: center;
    background-size: contain;
    margin-bottom: 20px;
}
.successBox{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-top: 40px;
}
.fbbtnBox{
    text-align: center;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding-top: 200px;
}
.fbBtn{
    background-color: #409EFF;
    color: #fff;
    display: inline-block;
    padding: 10px 25px;
    border-radius: 3px;
    margin-top: 50px;
}
.proPeoNameBox{
    padding-left: 7px;
}
.proPeopleList{
    display: flex;
    padding-top: 20px;
}
.proPeopleItem{
    display: flex;
    border: 1px solid #D7D7D7;
    padding: 15px;
    border-radius: 8px;
    margin-right: 20px;
}
.confirmBtn{
    height: 60px;
	line-height: 60px;
	box-shadow: -1.33px -5.33px 13.33px 0px rgba(0, 0, 0, 0.05);
	display: flex;
	align-items: center;
	color: #666;
	font-size: 15px;
	justify-content: center;
	position: absolute;
	width: 100%;
	left: 0%;
	bottom: 50px;
}
.bottomLeftBox{
    width: 40%;
}
.bottomRightBox{
    width: 45%
}
.contentBox{
    padding: 40px 50px;
    height: 94%;
}
.topBox{
    display: flex;
}
.bottomBox{
    position: relative;
    padding-top: 40px;
    display: flex;
    height: 78%;
    overflow: auto;
}
.bottomBox1{
    position: relative;
    padding-top: 40px;
    height: 78%;
    overflow: auto;
    color: #333;
}
.tabItem{
    font-size: 15px;
}
.tabItemBox{
    position: relative;
}
.tabText{
    position: absolute;
    top: 0;
    left: 0;
}
.tabText{
    position: absolute;
    top: 18px;
    left: 15px;
}
.tabText1{
    position: absolute;
    top: 18px;
    left: 40px;
}
.textColor{
    color: #3794FE;
}
.textColor1{
    color: #fff;
}
</style>