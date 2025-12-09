<template>
    <div class="backView">
        <backTop :backTitle="title"></backTop>
        <div class="app-container backfroundNone" v-if="detailData.status != 5 || isEdit">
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
                <div>{{detailData.createTime}}</div>
            </div>
            <div class="bottomBox" v-if="tabActive == 1">
                <div class="bottomLeftBox"  v-if="!isShowDetail || isEdit">
                    <UniversalTitle Title="基本信息"></UniversalTitle>
                    <el-form :rules="rules1" ref="form1" :model="formData" prop="name" label-width="auto">
                        <el-form-item prop="name" label="活动名称">
                            <el-input class="el-drawer-input-width" v-model="formData.name" placeholder="活动名称"/>
                        </el-form-item>
                        <el-form-item prop="type" label="活动类型">
                            <el-select class="el-drawer-input-width" v-model="formData.type" placeholder="活动类型">
                                <el-option :label="item.name" :value="item.value" v-for="item in activityTypeList" :key="item.value"/>
                            </el-select>
                        </el-form-item>
                        <el-form-item prop="method" label="活动方式">
                            <el-select class="el-drawer-input-width" v-model="formData.method" placeholder="活动方式" @change="methodChange">
                                 <el-option :label="item.name" :value="item.value" v-for="item in activityWayList" :key="item.value"/>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="活动主办方">
                                <el-input class="el-drawer-input-width" v-model="formData.sponsor" placeholder="活动主办方"/>
                        </el-form-item>
                        <el-form-item prop="time" label="活动时间">
                                <div class="block">
                                    <el-date-picker
                                        v-model="formData.time"
                                        type="datetimerange"
                                        start-placeholder="开始时间"
                                        end-placeholder="结束时间"
                                        format="YYYY-MM-DD HH:mm:ss"
                                        date-format="YYYY/MM/DD ddd"
                                        value-format="YYYY-MM-DD HH:mm:ss"
                                    />
                                </div>
                        </el-form-item>
                        <el-form-item label="人员类型">
                            <el-select v-model="formData.visType" class="el-drawer-input-width" multiple placeholder="人员类型">
                                <el-option :label="item.typeName" :value="item.typeValue" v-for="(item,index) in typeNameList" :key="index"/>
                            </el-select>
                        </el-form-item>
                        <el-form-item prop="picture" label="封面图片">
                            <el-upload
                              :action="actionUrl"
                              accept=".jpg,.jpeg,.png,"
                              :on-success="handleUploadSuccess1"
                              list-type="picture-card"
                              :limit="1"
                              :on-preview="handlePictureCardPreview"
                              :on-exceed="on_exceed"
                              :on-remove="handleRemove1"
                              :file-list="fileList1"
                              >
                                <el-icon><Plus /></el-icon>
                            </el-upload>
                            <el-tooltip
                                class="box-item"
                                effect="dark"
                                content="建议上传700*184尺寸的封面图片，其他尺寸可能存在照片压缩变形导致页面不美观，请您知晓！"
                                placement="bottom-start"
                                >
                                <img style="margin-right: 5px;margin-left: 10px;" src="@/assets/icons/Frame.png" alt="">
                            </el-tooltip>
                        </el-form-item>
                        <el-form-item label="活动须知">
                                <el-input
                                    class="el-drawer-input-width"
                                    v-model="formData.notice"
                                    style="width: 240px"
                                    :rows="3"
                                    type="textarea"
                                    placeholder="活动须知"
                                />
                        </el-form-item>
                    </el-form>
                </div>
                <div class="bottomRightBox" v-if="!isShowDetail || isEdit">
                    <UniversalTitle Title="其他信息"></UniversalTitle>
                    <el-form :rules="rules2" ref="form2" :model="formData" label-width="auto" v-if="!isShowDetail || isEdit">
                        <el-form-item label="是否有活动地点 :">
                            <el-switch
                            :disabled="isDisabled"
                            v-model="formData.addressFlag"
                            active-value="1"
                            inactive-value="0"
                            inactive-color="#C9CDD4">
                            </el-switch>
                        </el-form-item>
                        <el-form-item prop="address" label="活动地点 :" v-if="formData.addressFlag == 1">
                            <el-input class="el-drawer-input-width" v-model="formData.address" placeholder="活动地点"/>
                        </el-form-item>
                        <el-form-item label="是否报名参与 :">
                            <el-switch
                            @change="FileUp"
                            v-model="formData.registrationFlag"
                            active-value="1"
                            inactive-value="0"
                            inactive-color="#C9CDD4">
                            </el-switch>
                        </el-form-item>
                        <el-form-item prop="registrationMaxNum" label="最大报名人数 :" v-if="formData.registrationFlag == 1">
                             <el-input class="el-drawer-input-width" v-model="formData.registrationMaxNum" placeholder="最大报名人数" type="number" min="0"/>
                        </el-form-item>
                        <el-form-item prop="registrationTime" label="报名截止时间 :" v-if="formData.registrationFlag == 1">
                            <el-date-picker
                               class="el-drawer-input-width"
                               v-model="formData.registrationTime"
                               type="datetime"
                               placeholder="报名截止时间"
                               format="YYYY-MM-DD HH:mm:ss"
                               date-format="YYYY/MM/DD ddd"
                               value-format="YYYY-MM-DD HH:mm:ss"
                               />
                        </el-form-item>
                        <el-form-item label="用户提交资料 :">
                            <el-switch
                               :disabled="isFileUp"
                               v-model="formData.userSubmitMaterialFlag"
                               active-value="1"
                               inactive-value="0"
                               inactive-color="#C9CDD4">
                            </el-switch>
                        </el-form-item>
                        <el-form-item prop="userSubmitMaterialType" label="用户提交资料方式 :" v-if="formData.userSubmitMaterialFlag == 1">
                            <el-select class="el-drawer-input-width" v-model="formData.userSubmitMaterialType" placeholder="提交方式">
                                 <el-option :label="item.name" :value="item.value" v-for="item in upWayList" :key="item.value"/>
                            </el-select>
                        </el-form-item>
                        <el-form-item prop="email" label="邮箱 :" v-if="formData.userSubmitMaterialFlag == 1 && formData.userSubmitMaterialType == 0">
                             <el-input class="el-drawer-input-width" v-model="formData.email" placeholder="邮箱"/>
                        </el-form-item>
                        <el-form-item prop="headUser" label="活动负责人 :">
                            <el-input class="el-drawer-input-width" v-model="formData.headUser" placeholder="活动负责人"/>
                        </el-form-item>
                        <el-form-item prop="headUserPhone" label="负责人联系方式 :">
                            <el-input class="el-drawer-input-width" v-model="formData.headUserPhone" placeholder="负责人联系方式"/>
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
                </div>
                <div class="bottomLeftBox" v-if="!(!isShowDetail || isEdit)">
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
                <div class="bottomRightBox" v-if="!(!isShowDetail || isEdit)">
                    <UniversalTitle Title="其他信息"></UniversalTitle>
                    <div class="baseInfoContainer">
                        <div class="baseInfoBox">
                            <div class="baseInfoItem" v-if="detailData.addressFlag == 1">活动地点：{{detailData.address}}</div>
                            <div class="baseInfoItem">是否报名参与：{{detailData.registrationFlag == 0 ? '否' : '是'}}</div>
                            <div class="baseInfoItem" v-if="detailData.registrationFlag == 1">最大报名人数：{{detailData.registrationMaxNum}}</div>
                            <div class="baseInfoItem" v-if="detailData.registrationFlag == 1">报名截止时间：{{detailData.registrationTime}}</div>
                            <div class="baseInfoItem">用户提交资料：{{detailData.userSubmitMaterialFlag == 0 ? '否' : '是'}}</div>
                            <div class="baseInfoItem" v-if="detailData.userSubmitMaterialFlag == 1">用户提交资料方式：{{detailData.userSubmitMaterialType == 0 ? '邮箱提交' : '图片提交'}}</div>
                            <div class="baseInfoItem" v-if="detailData.userSubmitMaterialFlag == 1 && detailData.userSubmitMaterialType == 0">邮箱：{{detailData.email}}</div>
                            <div class="baseInfoItem">活动负责人：{{detailData.headUser ? detailData.headUser : '--'}}</div>
                            <div class="baseInfoItem">负责人联系电话：{{detailData.headUserPhone ? detailData.headUserPhone : '--'}}</div>
                        </div>
                        <div class="baseInfoItem">附件资料：
                            <el-button
                            v-if="detailData.attachmentName"
                            size="small"
                            type="primary"
                            link
                            @click="downLoadRecord(attachmentFile)"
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
                            <div>{{ item.nickName }}</div>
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
                <div v-if="Number(detailData.status) == 4" class="fbbtnBox1">
                    <div class="successBox">
                        <div class="success1">
                            <img src="@/assets/images/Group427319085.png" alt="" style="width: 75px;height: 75px;">
                        </div>
                        <div style="padding-bottom: 20px;">
                            活动发布成功
                        </div>
                        <div style="padding-bottom: 20px;">
                            活动参与时间 {{detailData.time}}
                        </div>
                        <div style="padding-bottom: 20px;">
                            请通知活动用户在该时间内参与本次活动
                        </div>
                        <div>可通过小程序进行参与~</div>
                    </div>
                    <div>
                        <div style="width: 260px; height: 260px;
                        background-color: red;
                        border: 15px solid rgba(55, 148, 254, 0.6);
                        border-radius: 30px;
                        background-color: #fff;">
                            <img :src="qrCode" alt=""  style="width: 100%;height: 100%;border-radius: 30px;">
                        </div>
                        <div style="padding: 10px 0;">可扫描二维码直接参与活动</div>
                        <el-button type="primary" @click="downLoad">下载二维码</el-button>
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
            <div class="confirmBtn" v-if="tabActive == 1 && !isShowDetail">
               <el-button @click="cancel('add')">取 消</el-button>
               <el-button type="primary" @click="submitForm('add')">确 定</el-button>
            </div>
            <div class="confirmBtn" v-if="tabActive == 2 && checkBtn && detailData.reviewerId == null && detailData.status == 0">
               <el-button type="danger" @click="cancel('check')">驳回活动</el-button>
               <el-button type="primary" @click="submitForm('check')">审核通过</el-button>
            </div>
        </div>
        <div class=" app-container backfroundNone" v-else>
            <div style="color: #999;padding: 15px;">
                <div>已撤回</div>
                <div>{{detailData.updateTime}}</div>
            </div>
            <div class="bottomBox">
                <div class="bottomLeftBox" v-if="!(!isShowDetail || isEdit)">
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
                <div class="bottomRightBox" v-if="!(!isShowDetail || isEdit)">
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
                            @click="downLoadRecord(attachmentFile)"
                            >{{detailData.attachmentName}}</el-button>
                            <span v-else>--</span>
                        </div>
                    </div>
                </div>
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
    import { addActivity,getActivityDetail,getActivityConfig,editActivity,getQrCode } from '@/api/activity'
    export default{
        data(){
            return{
                activitySet:{},
                formData:{
                    picture:[],
                    attachmentName:'',
                    attachmentFile:''
                },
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
                fileList:[],
                fileList1:[],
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
                typeNameList:[],
                upWayList:[
                    {name:'邮箱提交',value:'0'},
                    {name:'图片提交',value:'1'},
                ],
                isRevoke:false,
                isShowDetail:false,
                isEdit:false,
                title:'创建活动',
                startTime:'',
                endTime:'',
                rules1:{
                    name:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请输入活动名称'
                        }
                    ],
                    type:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请选择活动类型'
                        }
                    ],
                    method:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请选择活动方式'
                        }
                    ],
                    time:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请选择活动时间'
                        }
                    ],
                    picture:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请上传封面图片'
                        }
                    ],
                },
                rules2:{
                    address:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请输入活动地点'
                        }
                    ],
                    registrationMaxNum:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请输入做大报名人数'
                        }
                    ],
                    registrationTime:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请选择报名截止时间'
                        }
                    ],
                    userSubmitMaterialType:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请选择用户提交资料方式'
                        }
                    ],
                    email:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请输入邮箱'
                        }
                    ],
                    headUser:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请输入活动负责人'
                        }
                    ],
                    headUserPhone:[
                        {
                        required: true,
                        trigger: "blur",
                        message:'请输入负责人联系方式'
                        },
                        {
                        trigger: "change",
                        validator:(rule,value,callback) => {
                            if(!value){
                                return callback(new Error('请输入负责人联系方式'))
                            } else {
                                const phoneRegex = /^1[3-9]\d{9}$/
                                if(phoneRegex.test(value)){
                                    callback()
                                }else {
                                    return callback(new Error('请输入正确的手机号'))
                                }
                            }
                        },
                        }
                    ],
                },
                detailData:{},
                userData:{},
                checkBtn:false,
                qrCode:'',
                isDisabled: false,
                isFileUp:true,
                isFBtn:false,
                isUserName:getStorage('userName'),
            }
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
            if(this.$route.query.isShowDetail || this.$route.query.isEdit) {
                this.getdetail()
            }
            if(this.$route.query && this.$route.query.check){
                this.tabActive = 2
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
            FileUp(val){
                console.log(val);
                
                if(val == 1){
                    this.isFileUp = false
                } else {
                    this.isFileUp = true
                    this.formData.userSubmitMaterialFlag = '0'
                    this.formData.userSubmitMaterialType = null
                }
            },
            methodChange(val){
                if(val == '0'){
                    this.isDisabled = true
                    this.formData.addressFlag = '1'
                } else {
                    this.isDisabled = false
                    this.formData.addressFlag = '0'
                }
            },
            downLoad() {
				const link = document.createElement('a');
				link.href = this.qrCode;
				link.download = `${this.detailData.name}活动.jpg` ; // 可自定义另存为的文件名及格式
				link.style.display = 'none';
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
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
                        if(item.avatar == ''){
                            item.avatar = '/assets/images/Rectangle4082.png'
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
                    if(this.detailData.status == 4){
                        getQrCode(data).then(res => {
                            let objectUrl = URL.createObjectURL(res)
                            this.qrCode = objectUrl
                        })
                    }
                    if(this.isEdit){
                        this.formData.name = this.detailData.name
                        this.formData.type = this.detailData.type
                        this.formData.method = this.detailData.method
                        this.formData.sponsor = this.detailData.sponsor
                        this.formData.time = this.detailData.time.split(' -- ')
                        this.formData.visType = this.detailData.visType.split(',')
                        this.fileList1 = JSON.parse(this.detailData.picture)
                        this.formData.picture = JSON.parse(this.detailData.picture)
                        this.formData.notice = this.detailData.notice
                        this.formData.addressFlag = this.detailData.addressFlag
                        this.formData.address = this.detailData.address
                        this.formData.registrationFlag = this.detailData.registrationFlag
                        this.formData.registrationMaxNum = this.detailData.registrationMaxNum
                        this.formData.registrationTime = this.detailData.registrationTime
                        this.formData.userSubmitMaterialFlag = this.detailData.userSubmitMaterialFlag
                        this.formData.userSubmitMaterialType = this.detailData.userSubmitMaterialType
                        this.formData.email = this.detailData.email
                        this.formData.headUser = this.detailData.headUser
                        this.formData.headUserPhone = this.detailData.headUserPhone
                        this.fileList = [{name:this.detailData.attachmentName,url:this.detailData.attachmentFile,}]
                        this.formData.attachmentName = this.detailData.attachmentName
                        this.formData.attachmentFile = this.detailData.attachmentFile
                        this.formData.id = this.detailData.id
                    }
                    this.getActivityConfig()
                })
            },
            submitForm(type){
                if(type == 'add'){
                    let form1Val = false
                    let form2Val = false
                    this.$refs.form1.validate( val1 => {
                        form1Val = val1
                    })
                    this.$refs.form2.validate( val2 => {
                        form2Val = val2
                    })
                    setTimeout( () => {
                        if(form1Val && form2Val){
                            let testTime = this.formData.time
                            console.log(this.formData.time);
                            let endtime = new Date(this.formData.time[1])
                            let jztime = new Date(this.formData.registrationTime)
                            if(this.formData.registrationFlag == '1' && jztime > endtime){
                                this.$message.error('报名截止时间不能晚于活动结束时间！')
                                return
                            }
                            
                            this.formData.time = this.formData.time.join(' -- ')  
                            if(this.formData.visType){
                                this.formData.visType = this.formData.visType.join(',')  
                            } else{
                                this.formData.visType = ''
                            }
                            this.formData.picture = JSON.stringify(this.fileList1)
                            if(!this.isEdit){
                                addActivity(this.formData).then(res => {
                                    this.$router.back()
                                    this.$message.success('操作成功')
                                }).catch(res => {
                                    this.formData.time = testTime
                                    if(this.formData.visType){
                                        this.formData.visType = this.formData.visType.split(',')  
                                    }  
                                })
                            } else {
                                this.formData.status = 0
                                editActivity(this.formData).then(res => {
                                    this.$router.back()
                                    this.$message.success('操作成功')
                                }).catch(res => {
                                    this.formData.time = testTime
                                    if(this.formData.visType){
                                        this.formData.visType = this.formData.visType.split(',')  
                                    } 
                                })
                            }                          
                           
                        }
                    },1)
                    
                } else {
                    this.$modal.confirm('确定同意该活动？').then(() => {
                        let data = {
                            id:this.$route.query.id,
                            status:3,
                            reviewerId:getStorage('userId')
                        }
                        editActivity(data).then(res => {
                            this.getdetail()
                            this.$message.success('操作成功')
                            this.tabActive = 3
                        })
                    }).catch(() => {});
                }
            },
            cancel(type){
                if(type == 'add'){
                    this.$router.go(-1)
                } else {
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
                }
            },
            tabClick(type){
                this.tabActive = type
            },
            handleUploadSuccess1(res, file){
                this.fileList1=[{name:res.data.name,url:res.data.url,}]
                this.formData.picture=JSON.stringify(this.fileList1)
            },
            handlePictureCardPreview(uploadFile){
                this.dialogImageUrl = uploadFile.url
                this.dialogVisible = true
            },
            handleRemove1(uploadFile, uploadFiles){
                this.fileList1 = uploadFiles
             },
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
                this.fileList.push({name:res.data.name,url:res.data.url,})
                this.formData.attachmentName = res.data.name
                this.formData.attachmentFile = res.data.url
            },
            FbClick(){
                this.tabActive = 3
            },
            on_exceed() {
                this.$message.error("附件最多可上传1个!");
            },
            downLoadRecord(url) {
                window.open(url, "_self");
            },
        },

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
    flex: 0.6;
}
.fbbtnBox{
    text-align: center;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding-top: 200px;
    cursor: pointer;
}
.fbbtnBox1{
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
    padding-top: 120px;
    cursor: pointer;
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
.block {
  text-align: center;
  min-width: 300px;
}
</style>