<template>
    <div class="app-container" style="height: calc(100vh - 50px); overflow-y: auto;">
        <div class="tabBox">
            <div class="tabBoxLeft">
                <div class="lineBox"></div>
                <div class="titleBox">活动审核人设置</div>
            </div>
        </div>
        <div style="padding-top: 20px;padding-left: 12px;">
            <el-form :model="formData" class="formData" label-width="auto">
                <div style="padding: 20px 0;">
                    <el-row :gutter="24">
                        <el-col :span="4">
                            <el-form-item label="开启活动审批">
                                <el-switch
                                v-model="formData.flag"
                                @change="editChange()"
                                active-value="1"
                                inactive-value="0"
                                inactive-color="#C9CDD4">
                                </el-switch>
                            </el-form-item>
                        </el-col>
                        <el-col :span="3">
                            <el-form-item label="审核人发布权限">
                                <el-switch
                                v-model="formData.permissionFlag"
                                @change="editChange()"
                                active-value="1"
                                inactive-value="0"
                                inactive-color="#C9CDD4">
                                </el-switch>
                            </el-form-item>
                        </el-col>
                    </el-row>
               </div>
                <div style="padding-bottom: 20px;">
                    <el-form-item label="活动审批人员">
                        <el-select
                        placeholder="请选择..."
                        v-model="reviewerIds"
                        multiple
                        filterable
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
                        content="系统默认审核方式为或签，审核人中任意一人同意即可发布该活动"
                        placement="bottom-start"
                        >
                            <img style="margin-right: 5px;margin-left: 10px;" src="@/assets/icons/Frame.png" alt="">
                        </el-tooltip>
                    </el-form-item>     
                </div>   
                <el-row :gutter="24">
                    <el-col :span="9">
                        <el-form-item label="选择发布方式">
                            <el-select
                            placeholder="请选择..."
                            v-model="formData.type"
                            filterable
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
            </el-form>
        </div>
    </div>
</template>

<script>
import { getListUser } from '@/api/system/orgUser'
import { getStorage } from '@/utils/auth'
import { getActivityConfig, editActivityConfig } from '@/api/activity'
export default {
    data(){
        return{
            formData:{
                flag:'',
                type:'',
                reviewerIds:[],
                permissionFlag:''
            },
            reviewerIds:[],
            userList:[],
            roleList:[
                {roleName:'手动发布',roleId:'0'},
                {roleName:'审核后自动发布',roleId:'1'}
            ],
            isMounted:false
        }
    },
    watch:{
    },
    mounted(){
        this.getActivityConfig()
        this.getUserList()
        this.isMounted = true;
    },
    methods:{
        getActivityConfig(){
            let orgId = getStorage('orgId')
            getActivityConfig(orgId).then( res => {
                this.formData.flag = res.data.flag
                this.formData.reviewerIds = res.data.reviewerIds == null || res.data.reviewerIds == '' ? [] : res.data.reviewerIds.split(',')
                this.formData.type = res.data.type
                this.formData.permissionFlag = res.data.permissionFlag
                this.formData.id = res.data.id
                this.reviewerIds = res.data.reviewerIds ? res.data.reviewerIds.split(',') : []
            })
        },
        editChange(){
            if(!this.isMounted) return
            this.formData.reviewerIds = Array.isArray(this.reviewerIds) ? this.reviewerIds.join(',') : ''
            editActivityConfig(this.formData).then( res => {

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
        // getRoleList(){
        //     let data = {
        //         pageNum:1,
        //         pageSize:10000,
        //         orgId:getStorage("orgId")   
        //     }
        //     getOrgRole(data).then(res => {
        //         this.roleList = res.rows
        //     })
        // }
    }
}
</script>

<style scoped>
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