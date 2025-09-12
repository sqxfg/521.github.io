<template>
    <div class="backView">
         <backTop :backTitle="title"></backTop>
         <div class="app-container backfroundNone">
            <div class="topBox" v-if="!isRevoke">
                <div v-for="(item,index) in tabList" :key="index">
                    <div class="tabItem" @click="tabClick(item.id)">
                        <div class="tabItemBox">
                            <img v-if="tabActive != item.id" :src="item.back" alt="" width="320" height="80"/>
                            <img v-else :src="item.activeBack" alt="" width="320" height="80"/>
                            <div :class="[index == 0 ? 'tabText' : 'tabText1',tabActive != item.id ? 'textColor':'textColor1']">
                                <div>{{item.name}}</div>
                                <div>{{item.text}}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else class="revokeBox">
                <div>已撤回</div>
                <div>2025-10-10</div>
            </div>
            <div class="bottomBox" v-if="tabActive == 1">
                <div class="bottomLeftBox">
                    <UniversalTitle Title="基本信息"></UniversalTitle>
                    <el-form :model="formData" label-width="auto" v-if="!isShowDetail || isEdit">
                        <el-form-item label="活动名称">
                            <el-input class="el-drawer-input-width" v-model="formData.name" placeholder="活动名称"/>
                        </el-form-item>
                        <el-form-item label="活动类型">
                            <el-select class="el-drawer-input-width" v-model="formData.region" placeholder="活动类型">
                                <el-option :label="item.name" :value="item.value" v-for="item in activityTypeList" :key="item.value"/>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="活动方式">
                            <el-select class="el-drawer-input-width" v-model="formData.region" placeholder="活动方式">
                                 <el-option :label="item.name" :value="item.value" v-for="item in activityWayList" :key="item.value"/>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="活动主办方">
                                <el-input class="el-drawer-input-width" v-model="formData.name" placeholder="活动主办方"/>
                        </el-form-item>
                        <el-form-item label="活动开始时间">
                                <el-date-picker
                                class="el-drawer-input-width"
                                v-model="formData.date1"
                                type="datetime"
                                placeholder="开始时间"
                                format="YYYY-MM-DD HH:mm:ss"
                                date-format="YYYY/MM/DD ddd"
                                time-format="HH:mm:ss"
                                />
                        </el-form-item>
                        <el-form-item label="活动结束时间">
                                <el-date-picker
                                class="el-drawer-input-width"
                                v-model="formData.date1"
                                type="datetime"
                                placeholder="结束时间"
                                format="YYYY-MM-DD HH:mm:ss"
                                date-format="YYYY/MM/DD ddd"
                                time-format="HH:mm:ss"
                                />
                        </el-form-item>
                        <el-form-item label="人员类型">
                            <el-select v-model="formData.region" class="el-drawer-input-width" placeholder="人员类型">
                                <el-option :label="item.typeName" :value="item.typeValue" v-for="(item,index) in typeNameList" :key="index"/>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="封面入库图片">
                            <el-upload
                              v-model:file-list="coverList"
                              :action="actionUrl"
                              list-type="picture-card"
                              :on-preview="handlePictureCardPreview"
                              :on-remove="handleRemove"
                              >
                                <el-icon><Plus /></el-icon>
                            </el-upload>
                            <el-tooltip
                                class="box-item"
                                effect="dark"
                                content="建议上传700*184尺寸的封面图片，该图片将会占用小程序banner位置，其他尺寸可能存在照片压缩变形导致页面不美观，请您知晓！"
                                placement="bottom-start"
                                >
                                <img style="margin-right: 5px;margin-left: 10px;" src="@/assets/icons/Frame.png" alt="">
                            </el-tooltip>
                        </el-form-item>
                        <el-form-item label="活动须知">
                                <el-input
                                    class="el-drawer-input-width"
                                    v-model="formData.textarea"
                                    style="width: 240px"
                                    :rows="3"
                                    type="textarea"
                                    placeholder="活动须知"
                                />
                        </el-form-item>
                    </el-form>
                    <div class="baseInfoContainer" v-else>
                        <div class="baseInfoBox">
                            <div class="baseInfoItem">活动名称：1111111111111111111111111111111111111111111111111111</div>
                            <div class="baseInfoItem">活动类型：1111</div>
                            <div class="baseInfoItem">活动方式：111</div>
                            <div class="baseInfoItem">活动主办方：1111111111111111111111111111</div>
                            <div class="baseInfoItem">活动时间：1111111</div>
                            <div class="baseInfoItem">人员类型：111111</div>
                            <div class="baseInfoItem">创建时间：111</div>
                            <div class="baseInfoItem">发起人：11111111</div>
                        </div>
                        <div>活动须知：
                            <div style="word-wrap: break-word;padding-right: 33px;">
                                11111111111111111111111111111111111111111111111111111111111111111111111111111111111111
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bottomRightBox">
                    <UniversalTitle Title="其他信息"></UniversalTitle>
                    <el-form :model="formData" label-width="auto" v-if="!isShowDetail || isEdit">
                        <el-form-item label="活动地点 :">
                            <el-switch
                            v-model="formData.psychologicalRecordsFlag"
                            active-value="1"
                            inactive-value="0"
                            inactive-color="#C9CDD4">
                            </el-switch>
                        </el-form-item>
                        <el-form-item label="活动地点 :">
                            <el-input class="el-drawer-input-width" v-model="formData.name" placeholder="活动地点"/>
                        </el-form-item>
                        <el-form-item label="是否报名参与 :">
                            <el-switch
                            v-model="formData.psychologicalRecordsFlag"
                            active-value="1"
                            inactive-value="0"
                            inactive-color="#C9CDD4">
                            </el-switch>
                        </el-form-item>
                        <el-form-item label="最大报名人数 :">
                             <el-input class="el-drawer-input-width" v-model="formData.name" placeholder="最大报名人数" type="number" min="0"/>
                        </el-form-item>
                        <el-form-item label="报名截止时间 :">
                            <el-date-picker
                               class="el-drawer-input-width"
                               v-model="formData.date1"
                               type="datetime"
                               placeholder="报名截止时间"
                               format="YYYY-MM-DD HH:mm:ss"
                               date-format="YYYY/MM/DD ddd"
                               time-format="HH:mm:ss"
                               />
                        </el-form-item>
                        <el-form-item label="用户提交资料 :">
                            <el-switch
                               v-model="formData.psychologicalRecordsFlag"
                               active-value="1"
                               inactive-value="0"
                               inactive-color="#C9CDD4">
                            </el-switch>
                        </el-form-item>
                        <el-form-item label="用户提交资料方式 :">
                            <el-select class="el-drawer-input-width" v-model="formData.region" placeholder="提交方式">
                                 <el-option :label="item.name" :value="item.value" v-for="item in upWayList" :key="item.value"/>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="邮箱 :">
                             <el-input class="el-drawer-input-width" v-model="formData.name" placeholder="邮箱"/>
                        </el-form-item>
                        <el-form-item label="活动负责人 :">
                            <el-input class="el-drawer-input-width" v-model="formData.name" placeholder="活动负责人"/>
                        </el-form-item>
                        <el-form-item label="负责人联系方式 :">
                            <el-input class="el-drawer-input-width" v-model="formData.name" placeholder="负责人联系方式"/>
                        </el-form-item>
                        <el-form-item label="附件资料 : " style="margin-bottom: 0;">
                            <el-upload
                            :action="actionUrl"
                            accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx,.rar,.zip,.tar"
                            :before-upload="handleUploadImgBefore"
                            class="avatar-uploader"
                            :headers="headers"
                            :limit="1"
                            :on-success="handleUploadSuccess"
                            :on-exceed="on_exceed"
                            :on-remove="handleRemove"
                            :file-list="fileList"
                            >
                            <el-button size="default">点击上传</el-button>
                            <template #tip>
                                <div class="el-upload__tip">
                                支持上传jpg/jpeg/png/pdf/xlsx/xls/doc/rar/zip/tar上传文件大小不能超过200M
                                </div>
                            </template>
                        </el-upload>
                </el-form-item>
                    </el-form>
                    <div class="baseInfoContainer" v-else>
                        <div class="baseInfoBox">
                            <div class="baseInfoItem">活动地点：1111111111111111111111111111111111111111111111111111</div>
                            <div class="baseInfoItem">是否报名参与：1111</div>
                            <div class="baseInfoItem">最大报名人数：111</div>
                            <div class="baseInfoItem">报名截止时间：1111111111111111111111111111</div>
                            <div class="baseInfoItem">用户提交资料：1111111</div>
                            <div class="baseInfoItem">活动负责人：111111</div>
                            <div class="baseInfoItem">负责人联系电话：111</div>
                        </div>
                        <div class="baseInfoItem">附件资料：
                            <div style="word-wrap: break-word;padding-right: 33px;">
                                11111111111111111111111111111111111111111111111111111111111111111111111111111111111111
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="bottomBox1" v-if="tabActive == 2">
                <div>
                    <div>您的单位配置了活动审核流程等待超级管理员/审核人审核后即可发布该活动</div>
                    <div style="padding: 20px 0;">系统默认审核方式为或签，以下人员有一人统一即可发布该活动</div>
                    <div class="proPeopleList">
                        <div class="proPeopleItem">
                            <div style="padding: 1px;">
                                <img src="@/assets/images/Rectangle 4082.png" alt="" width="40px" height="40px" style="border-radius: 50%;">
                            </div>
                            <div class="proPeoNameBox">
                                <div>李阳</div>
                                <div style="color: #666;">13696587452</div>
                                <div style="padding-top: 10px">
                                    <img src="@/assets/images/Group1.png" alt="" />
                                    <img src="@/assets/images/Group2.png" alt="" />
                                    <img src="@/assets/images/Group3.png" alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div>您单位未开启活动审批权限;该活动无需审批，你可在步骤三中
                    <span class="Fbtext" @click="FbClick">发布/查看</span>
                </div>
            </div>
            <div class="bottomBox1" v-if="tabActive == 3">
                <!-- <div>暂无发布信息</div> -->
                <!-- <div class="fbbtnBox">
                   <div>
                        <div>该活动已审核通过，点击发布活动按钮可发布到微信小程序</div>
                        <div>
                            <div class="fbBtn">发布该活动</div>
                        </div>
                   </div>
                   <div>
                    <div style="width: 150px;height: 150px;background-color: #409EFF;"></div>
                   </div>
                </div> -->
                <div>
                    <div class="successBox">
                        <div class="success1">
                            <img src="@/assets/images/Group 427319085.png" alt="" style="width: 75px;height: 75px;">
                        </div>
                        <div style="padding-bottom: 20px;">
                            活动发布成功
                        </div>
                        <div>
                            活动参与时间2024-10-10至2024-12-12；请通知活动用户在该时间内参与本次活动，可通过小程序进行参与~
                        </div>
                    </div>
                </div>
            </div>
            <div class="confirmBtn" v-if="tabActive == 1 && !isShowDetail">
               <el-button @click="cancel('form')">取 消</el-button>
               <el-button type="primary" @click="submitForm('form')">确 定</el-button>
            </div>
            <div class="confirmBtn" v-if="tabActive == 2">
               <el-button type="danger" @click="cancel('form')">驳回活动</el-button>
               <el-button type="primary" @click="submitForm('form')">审核通过</el-button>
            </div>
        </div>
        <el-dialog v-model="dialogVisible">
            <img w-full :src="dialogImageUrl" alt="Preview Image" />
        </el-dialog>
    </div>
</template>

<script>
    import { getTenantName, getToken, getStorage } from "@/utils/auth";
    import { getPersonneTypeList } from "@/api/system/orgVisitor";
    export default{
        data(){
            return{
                formData:{},
                tabActive:1,
                tabList:[
                    {
                        id:1,
                        name:'步骤一',
                        text:'活动信息',
                        back:'/src/assets/images/Union (5).png',
                        activeBack:'/src/assets/images/Union.png'
                    },
                    {
                        id:2,
                        name:'步骤二',
                        text:'审核活动信息',
                        back:'/src/assets/images/Union (1).png',
                        activeBack:'/src/assets/images/Union (3).png'
                    },
                    {
                        id:3,
                        name:'步骤三',
                        text:'发布活动信息',
                        back:'/src/assets/images/Union (2).png',
                        activeBack:'/src/assets/images/Union (4).png'
                    }
                ],
                coverList:[],
                fileList:[],
                headers: {
                    Authorization: "Bearer " + getToken(),
                    Tenantname: getTenantName(),
                },
                actionUrl:import.meta.env.VITE_APP_BASE_API + "/file/upload",
                dialogVisible:false,
                dialogImageUrl:'',
                activityTypeList:[
                    {
                        name:'主题活动',
                        value:'0'
                    },
                    {
                        name:'专题讲座',
                        value:'1'
                    },
                    {
                        name:'教研活动',
                        value:'2'
                    },
                    {
                        name:'宣教活动',
                        value:'3'
                    },
                    {
                        name:'其他',
                        value:'4'
                    },
                ],
                activityWayList:[
                    {
                        name:'线下参与',
                        value:'0'
                    },
                    {
                        name:'线上提交',
                        value:'1'
                    }
                ],
                peopleList:[
                    {
                        name:'线下参与',
                        value:'0'
                    },
                    {
                        name:'线上提交',
                        value:'1'
                    }
                ],
                typeNameList:[],
                upWayList:[
                    {name:'邮箱提交',value:'0'},
                    {name:'图片提交',value:'1'},
                ],
                isRevoke:false,
                isShowDetail:false,
                isEdit:false,
                phoneRegex : /^1[3-9]\d{9}$/,
                title:'创建活动',
            }
        },
        methods:{
            tabClick(type){
                this.tabActive = type
            },
            handlePictureCardPreview(uploadFile){
                this.dialogImageUrl = uploadFile.url
                this.dialogVisible = true
            },
            handleRemove(uploadFile, uploadFiles){ },
            //文件上传前
            handleUploadImgBefore(file) {
                const is10M = file.size / 1024 / 1024 < 200;
                if (!is10M) {
                    this.$message.error("上传附件大小不能超过 200MB!");
                    return false;
                }
            },
            handleRemove(file, fileList) {
                this.fileList = fileList;
            },

            handleUploadSuccess(res, file) {
                if (res.code === 200) {
                    let data = {
                        name: res.data.name,
                        url: res.data.url,
                    };
                    this.fileList.push(data);
                }
            },
            FbClick(){
                this.tabActive = 3
            },
            on_exceed() {
                this.$message.error("附件最多可上传10个!");
            },
            },
            mounted(){
                if(this.$route.query && this.$route.query.isShowDetail){
                    this.isShowDetail = this.$route.query.isShowDetail
                    this.title = '活动详情'
                }else {
                    this.isShowDetail = false
                }
                if(this.$route.query && this.$route.query.isEdit){
                    this.isEdit = this.$route.query.isEdit
                    this.title = '编辑活动'
                }else {
                    this.isEdit = false
                }
                if(this.$route.query && this.$route.query.isRelease){
                    this.tabActive = 3
                    this.title = '活动详情'
                }
                let data = {
                    typeKey: "org_members",
                    pageNum: 1,
                    pageSize: 100,
                    orgId: localStorage.getItem("orgId")
                }
                getPersonneTypeList(data).then(res => {
                    this.typeNameList = res.rows
                })
            }
    }
</script>

<style scoped>
.Fbtext{
    color: #409EFF;
    cursor: pointer;
}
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
    background-image: url('@/assets/images/Group 427319086.png');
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