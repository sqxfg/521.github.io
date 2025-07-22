<template>
    <div class="app-container" style="height: calc(100vh - 50px); overflow-y: auto;">
        <div class="tabBox">
            <div class="tabBoxLeft">
                <div class="lineBox"></div>
                <div class="titleBox">危机库预审设置</div>
            </div>
            <div class="tipsText" style="font-size: 12px;">默认只有当前超级管理员具备直接入库的功能权限；其他角色和人员操作时需要进行入库/出库预审，预审通过后方可入库</div>
            <div class="bottomlineBox"></div>
        </div>
        <el-form :model="formData" class="formData" label-width="auto">
            <el-form-item label="是否开启入库预审">
                <el-switch
                v-model="formData.storeReviewFlag"
                @change="editChange()"
                active-value="1"
                inactive-value="0"
                inactive-color="#C9CDD4">
                </el-switch>
            </el-form-item>
            <el-row :gutter="24">
                <el-col :span="10">
                    <el-form-item label="请选择入库预审的白名单人员">
                        <el-select
                        placeholder="请选择..."
                        v-model="formData.storeReviewStaffIds"
                        multiple
                        @change="editChange"
                        class="input-width"
                        >   
                            <el-option
                                :label="item.nickName + '(' + item.userName + ')'"
                                :value="item.userId"
                                v-for="(item, index) of userList"
                                :key="index"
                            >
                                <span style="float: left">{{ item.nickName }}</span>
                                <span style="font-size: 13px; " >
                                    ({{ item.userName }})
                                </span>
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="10">
                    <el-form-item label="请选择入库预审的白名单角色">
                        <el-select
                        placeholder="请选择..."
                        v-model="formData.storeReviewRoleIds"
                        filterable
                        multiple
                        @change="editChange"
                        class="input-width"
                        >
                            <el-option
                                :label="item.roleName"
                                :value="item.roleId"
                                v-for="(item, index) of roleList"
                                :key="index"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>           
            <el-form-item label="是否开启出库预审">
                <el-switch
                v-model="formData.outboundReviewFlag"
                @change="editChange()"
                active-value="1"
                inactive-value="0"
                inactive-color="#C9CDD4">
                </el-switch>
            </el-form-item>
            <el-row :gutter="24">
                <el-col :span="10">
                    <el-form-item label="请选择出库预审的白名单人员">
                        <el-select
                        placeholder="请选择..."
                        v-model="formData.outboundReviewStaffIds"
                        filterable
                        multiple
                        @change="editChange"
                        class="input-width"
                        >
                             <el-option
                                :label="item.nickName + '(' + item.userName + ')'"
                                :value="item.userId"
                                v-for="(item, index) of userList"
                                :key="index"
                            >
                                <span style="float: left">{{ item.nickName }}</span>
                                <span style="font-size: 13px; " >
                                    ({{ item.userName }})
                                </span>
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="10">
                    <el-form-item label="请选择出库预审的白名单角色">
                        <el-select
                        placeholder="请选择..."
                        v-model="formData.outboundReviewRoleIds"
                        filterable
                        multiple
                        @change="editChange"
                        class="input-width"
                        >
                            <el-option
                                :label="item.roleName"
                                :value="item.roleId"
                                v-for="(item, index) of roleList"
                                :key="index"
                            />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>
            <el-form-item label="请选择审核人">
               <el-select
                placeholder="请选择..."
                v-model="formData.reviewerIds"
                filterable
                multiple
                @change="editChange"
                class="input-width"
                >
                    <el-option
                        :label="item.nickName + '(' + item.userName + ')'"
                        :value="item.userId"
                        v-for="(item, index) of userList"
                        :key="index"
                    >
                        <span style="float: left">{{ item.nickName }}</span>
                        <span style="font-size: 13px; " >
                            ({{ item.userName }})
                        </span>
                    </el-option>
                </el-select>
                <el-tooltip
                class="box-item"
                effect="dark"
                content="审核人可对入/出库数据进行审核，通过后方可入库。超级管理员默认拥有审核权限"
                placement="bottom-start"
                >
                    <img style="margin-right: 5px;margin-left: 10px;" src="@/assets/icons/Frame.png" alt="">
                </el-tooltip>
            </el-form-item>
            <div class="tabBox">
                <div class="tabBoxLeft">
                    <div class="lineBox"></div>
                    <div class="titleBox">数据隐私权限设置</div>
                    <el-tooltip
                        class="box-item"
                        effect="dark"
                        content="打开后该模块添加的记录可设置隐私/公开状态；关闭后均为公开不可设置为隐私"
                        placement="bottom-start"
                        >
                            <img style="margin-right: 5px;margin-left: 10px;" src="@/assets/icons/Frame.png" alt="">
                    </el-tooltip>
                </div>
                <div class="bottomlineBox2"></div>
            </div>
            <el-form-item>
                <div class="tabBoxItem">
                    <div class="formItem">心理记录</div>
                    <el-switch
                    v-model="formData.psychologicalRecordsFlag"
                    @change="editChange()"
                    active-value="1"
                    inactive-value="0"
                    inactive-color="#C9CDD4">
                    </el-switch>
                    <div class="formItem1">谈心谈话</div>
                    <el-switch
                    v-model="formData.heartToHeartTalkFlag"
                    @change="editChange()"
                    active-value="1"
                    inactive-value="0"
                    inactive-color="#C9CDD4">
                    </el-switch>
                    <div class="formItem1">心理预约</div>
                    <el-switch
                    v-model="formData.psychologicalAppointmentFlag"
                    @change="editChange()"
                    active-value="1"
                    inactive-value="0"
                    inactive-color="#C9CDD4">
                    </el-switch>
                    <div class="formItem1">危机干预</div>
                    <el-switch
                    v-model="formData.crisisInterventionFlag"
                    @change="editChange()"
                    active-value="1"
                    inactive-value="0"
                    inactive-color="#C9CDD4">
                    </el-switch>
                </div>
            </el-form-item>
            <div class="tabBox" style="padding: 20px 10px;">
                <div class="tabBoxLeft">
                    <div class="lineBox"></div>
                    <div class="titleBox" style="padding-right: 20px;">危机人员通知设置</div>
                    <el-switch
                    v-model="formData.noticeFlag"
                    @change="editChange(1)"
                    active-value="1"
                    inactive-value="0"
                    inactive-color="#C9CDD4">
                    </el-switch>
                </div>
            <div class="bottomlineBox1" style=""></div>
            <el-form-item v-if="formData.noticeFlag == 1" label="设置间隔时间">
                <el-input style="width: 420px;" @blur="editChange" v-model="formData.intervalTime" placeholder="请输入..." type="number" />
                <span style="color: #999;">天</span>
                <span class="tipsText" style="padding-left: 40px;">当危机人员持续没有干预记录添加时可设置间隔时间多久通知提醒</span>
            </el-form-item>
            <el-form-item v-if="formData.noticeFlag == 1" label="设置提醒的预警等级状态">
                <el-select
                placeholder="请选择..."
                v-model="formData.promptWarningLevel"
                style="width: 420px;"
                clearable
                @change="editChange()"
                >
                    <el-option
                        :label="item.name"
                        :value="item.id"
                        v-for="(item, index) of warningLevelList"
                        :key="index"
                    />
                </el-select>
                <span class="tipsText" style="padding-left: 76px;">可设置主动提醒的危机人员危机等级。例如：关注不需要提醒可以不用设置</span>
            </el-form-item>
             <el-form-item v-if="formData.noticeFlag == 1" label="请设置提醒内容">
                <el-input @blur="editChange" style="width: 420px;" v-model="formData.content" placeholder="请输入..." type="textarea" rows="1" />
            </el-form-item>
        </div>
        </el-form>
        <!-- <div class="tabBoxItem">
            <div class="formItem">是否开启入库预审</div>
            <el-switch
            v-model="formData.storeReviewFlag"
            @change="editChange()"
            active-value="1"
            inactive-value="0"
             inactive-color="#C9CDD4">
            </el-switch>
        </div> -->
        <!-- <div class="tabBoxItem1">
            <div class="itemBox">
                <div class="formItem1">
                请选择入库预审的白名单人员
                </div>
                <el-select
                placeholder="请选择..."
                v-model="formData.storeReviewStaffIds"
                filterable
                multiple
                @change="editChange"
                class="input-width"
                >
                    <el-option
                        :label="item.userName"
                        :value="item.userId"
                        v-for="(item, index) of userList"
                        :key="index"
                    />
                </el-select>
            </div>
            <div class="itemBox">
                <div class="formItem1">
                请选择入库预审的白名单角色
                </div>
                <el-select
                placeholder="请选择..."
                v-model="formData.storeReviewRoleIds"
                filterable
                multiple
                @change="editChange"
                class="input-width"
                >
                    <el-option
                        :label="item.roleName"
                        :value="item.roleId"
                        v-for="(item, index) of roleList"
                        :key="index"
                    />
                </el-select>
            </div>
        </div> -->
        <!-- <div class="tabBoxItem">
            <div class="formItem">是否开启出库预审</div>
            <el-switch
            v-model="formData.outboundReviewFlag"
            @change="editChange()"
            active-value="1"
            inactive-value="0"
            inactive-color="#C9CDD4">
            </el-switch>
        </div> -->
        <!-- <div class="tabBoxItem1">
            <div class="itemBox">
                <div class="formItem1">
                请选择出库预审的白名单人员
                </div>
                <el-select
                placeholder="请选择..."
                v-model="formData.outboundReviewStaffIds"
                filterable
                multiple
                @change="editChange"
                class="input-width"
                >
                    <el-option
                        :label="item.userName"
                        :value="item.userId"
                        v-for="(item, index) of userList"
                        :key="index"
                    />
                </el-select>
            </div>
            <div class="itemBox">
                <div class="formItem1">
                    请选择出库预审的白名单角色
                </div>
                <el-select
                placeholder="请选择..."
                v-model="formData.outboundReviewRoleIds"
                filterable
                multiple
                @change="editChange"
                class="input-width"
                >
                    <el-option
                        :label="item.roleName"
                        :value="item.roleId"
                        v-for="(item, index) of roleList"
                        :key="index"
                    />
                </el-select>
            </div>
        </div> -->
        <!-- <div class="tabBoxItem1">
            <div class="itemBox">
                <div class="formItem1">
                请选择审核人
                </div>
                <div class="flexItemBox" style="margin-bottom: 20px;">
                    <el-select
                    placeholder="请选择..."
                    v-model="formData.reviewerIds"
                    filterable
                    multiple
                    @change="editChange"
                    class="input-width"
                    >
                        <el-option
                            :label="item.userName"
                            :value="item.userId"
                            v-for="(item, index) of userList"
                            :key="index"
                        />
                    </el-select>
                    <el-tooltip
                    class="box-item"
                    effect="dark"
                    content="审核人可对入/出库数据进行审核，通过后方可入库。超级管理员默认拥有审核权限"
                    placement="bottom-start"
                    >
                        <el-icon class="tipsBox"><QuestionFilled /></el-icon>
                    </el-tooltip>
                </div>
            </div>
        </div> -->
        <!-- <div class="tabBoxItem">
            <div class="formItem">心理预约</div>
            <el-switch
            v-model="formData.psychologicalAppointmentFlag"
            @change="editChange()"
            active-value="1"
            inactive-value="0"
             inactive-color="#C9CDD4">
            </el-switch>
            <div class="formItem margin-right-box-item">危机干预</div>
            <el-switch
            v-model="formData.crisisInterventionFlag"
            @change="editChange()"
            active-value="1"
            inactive-value="0"
             inactive-color="#C9CDD4">
            </el-switch>
        </div> -->
        <!-- <div class="tabBoxItem1 padding-box" v-if="formData.noticeFlag == 1">
            <div class="itemBox">
                <span class="formItem1"  style="padding-right: 100px;">
                设置间隔时间
                </span>
                <el-input style="width: 204px;margin: 0 20px;" @blur="editChange" v-model="formData.intervalTime" placeholder="请输入..." type="number" />
                <span style="color: #999;">天</span>
                <span class="tipsText" style="padding-left: 100px;">当危机人员持续没有干预记录添加时可设置间隔时间多久通知提醒</span>
            </div>
        </div>
        <div class="tabBoxItem1 padding-box" v-if="formData.noticeFlag == 1">
            <div class="itemBox">
                <span class="formItem1">
                设置提醒的预警等级状态
                </span>
                <el-select
                placeholder="请选择..."
                v-model="formData.promptWarningLevel"
                style="padding-left: 32px;"
                clearable
                @change="editChange()"
                >
                    <el-option
                        :label="item.name"
                        :value="item.id"
                        v-for="(item, index) of warningLevelList"
                        :key="index"
                    />
                </el-select>
                <span class="tipsText" style="padding-left: 136px;">可设置主动提醒的危机人员危机等级。例如：关注不需要提醒可以不用设置</span>
            </div>
        </div>
        <div class="tabBoxItem1 padding-box" v-if="formData.noticeFlag == 1">
            <div class="itemBox" style="display: flex;">
                <span style="font-size: 18px;color: #999;">
                请设置提醒内容
                </span>
                <el-input @blur="editChange" style="width: 400px;margin: 0 20px;padding-left: 13px;" v-model="formData.content" placeholder="请输入..." type="textarea" rows="1" />
            </div>
        </div> -->
    </div>
</template>

<script>
import {getCrisisSet,editCrisisSet} from '@/api/crisis/index'
import {getListUser} from '@/api/system/orgUser'
import {getOrgRole} from '@/api/system/orgRole'
import {getStorage,setStorage} from '@/utils/auth'
export default {
    data(){
        return{
            warningLevelList:[
                {
                    id:0,
                    name:'正常'
                },
                {
                    id:1,
                    name:'关注'
                },
                {
                    id:2,
                    name:'风险'
                },
                {
                    id:3,
                    name:'高危'
                },
                {
                    id:4,
                    name:'管控'
                },
            ],
            formData:{
                storeReviewFlag:'',
                storeReviewStaffIds:[],
                storeReviewRoleIds:[],
     	        outboundReviewFlag:'',
                outboundReviewStaffIds:[],
                outboundReviewRoleIds:[],
    	        reviewerIds:[],
                psychologicalRecordsFlag:'',
                psychologicalAppointmentFlag:'',
                heartToHeartTalkFlag:'',
                crisisInterventionFlag:'',
                noticeFlag:'',
                intervalTime:7,
                promptWarningLevel:0,
                content:'',
            },
            isMounted: false,
            userList:[],
            roleList:[]
        }
    },
    watch:{
    },
    mounted(){
        this.getUserList()
        this.getRoleList()
        this.getData()
        this.isMounted = true;
    },
    methods:{
          // 根据 userId 获取显示名称
        getUserName(userId) {
            console.log(userId);
            
            const user = this.userList.find(u => u.userId === userId);
            return user ? `${user.nickName} (${user.userId})` : userId;
        },
        getData(){
            let orgId = getStorage("orgId")
            getCrisisSet(orgId).then(res => {
                this.formData = res.data    
                this.formData.storeReviewStaffIds = this.formData.storeReviewStaffIds == '' ? []: this.formData.storeReviewStaffIds.split(',')
                this.formData.storeReviewRoleIds = this.formData.storeReviewRoleIds == '' ? []: this.formData.storeReviewRoleIds.split(',')
                this.formData.outboundReviewStaffIds = this.formData.outboundReviewStaffIds == '' ? []: this.formData.outboundReviewStaffIds.split(',')
                this.formData.outboundReviewRoleIds = this.formData.outboundReviewRoleIds == '' ? []: this.formData.outboundReviewRoleIds.split(',')
                this.formData.reviewerIds = this.formData.reviewerIds == '' ? []: this.formData.reviewerIds.split(',') 
                this.formData.promptWarningLevel = Number(this.formData.promptWarningLevel) 
                setStorage('crisisSeting',JSON.stringify(res.data))
            })
        },
        editChange(type){
            if(!this.isMounted) return
            if(type == 1){
                if(this.formData.noticeFlag == 1){
                    this.formData.promptWarningLevel == 0
                } else {
                    this.formData.promptWarningLevel = null
                    this.formData.intervalTime = null
                    this.formData.content = ''
                }
            }
            
            const safeJoin = (value) => {
                return Array.isArray(value) ? value.join(',') : '';
            };
            let parmarsData = {
                id:this.formData.id,
                storeReviewFlag:this.formData.storeReviewFlag,
                storeReviewStaffIds: safeJoin(this.formData.storeReviewStaffIds),
                storeReviewRoleIds:safeJoin(this.formData.storeReviewRoleIds),
     	        outboundReviewFlag:this.formData.outboundReviewFlag,
                outboundReviewStaffIds:safeJoin(this.formData.outboundReviewStaffIds),
                outboundReviewRoleIds:safeJoin(this.formData.outboundReviewRoleIds),
    	        reviewerIds:safeJoin(this.formData.reviewerIds),
                psychologicalRecordsFlag:this.formData.psychologicalRecordsFlag,
                psychologicalAppointmentFlag:this.formData.psychologicalAppointmentFlag,
                heartToHeartTalkFlag:this.formData.heartToHeartTalkFlag,
                crisisInterventionFlag:this.formData.crisisInterventionFlag,
                noticeFlag:this.formData.noticeFlag,
                intervalTime:this.formData.intervalTime,
                promptWarningLevel:this.formData.promptWarningLevel,
                content:this.formData.content,
            }
            editCrisisSet(parmarsData).then(res => {
                this.getData()
            })
        },
        getUserList(){
            let data = {
                pageNum:1,
                pageSize:10000,
                orgId:getStorage("orgId")
            }
            getListUser(data).then(res => {
                this.userList = res.rows
            })
        },
        getRoleList(){
            let data = {
                pageNum:1,
                pageSize:10000,
                orgId:getStorage("orgId")   
            }
            getOrgRole(data).then(res => {
                this.roleList = res.rows
            })
        }
    }
}
</script>

<style scoped>
 /* ::v-deep .el-form .el-form-item--default{
    font-size: 16px !important;
    color: #999 !important;
} */
.formData ::v-deep .el-form-item__label {
  font-size: 16px;
  color: #666;
}
.bottomlineBox{
    height: 1px;
    background-color: #E1E3E6;
    margin-top: 8px;
}
.bottomlineBox1{
    height: 1px;
    background-color: #E1E3E6;
    margin-top: 28px;
    margin-bottom:10px;
}
.bottomlineBox2{
    height: 1px;
    background-color: #E1E3E6;
    margin-top: 28px;
}
.padding-box{
    padding: 10px;
}
.margin-right-box-item{
    margin-left: 300px;
}
.tipsBox{
    margin-left: 20px;
}
.flexItemBox{
    display: flex;
    align-items: center;
}
.input-width{
    width: 450px;
}
.itemBox{
    flex: 1;
}
.formItem{
    font-size: 16px;
    margin-right: 20px;
    color: #666;
}
.formItem1{
    font-size: 16px;
    color: #666;
    margin-left: 40px;
    margin-right: 20px;
}
.tabBoxItem{
    display: flex;
    align-items: center;
    padding-left: 9px;
    /* padding: 20px 0 0 25px; */
}
.tabBoxItem1{
    padding-left: 25px;
    display: flex;
}
.tabBox{
    padding: 10px;
}
.lineBox{
    width: 4px;
    height:20px;
    background-color: #3794FE;
    margin-right: 3px;
    border-radius: 3px;
}
.tabBoxLeft{
    display: flex;
    align-items: center;
}
.titleBox{
    color: #282D30;
    font-size: 18px;
    padding-left: 10px;
}
.tipsText{
    padding-left: 15px;
    padding-top: 5px;
    color: #999;
    font-size: 18px;
}
</style>