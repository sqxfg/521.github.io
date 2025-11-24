<template>
    <div class="contentBox">
        <UniversalTitle :Title="'危机信息'"></UniversalTitle>
        <el-divider border-style="dashed" />
        <div class="infoBox">
            <div class="infoItem">危险等级：<span>{{detailData.gradeLevelName}}</span></div>
            <div class="infoItem">入库来源：<span>{{detailData.sourceName}}</span></div>
            <div class="infoItem">标签：<span>{{detailData.labelName}}</span></div>
            <div class="infoItem">入库时间：<span>{{detailData.createTime}}</span></div>
            <div class="infoItem">负责人：<span>{{detailData.responsibleName ? detailData.responsibleName :'--'}}</span></div>
            <div class="infoItem">操作账号：<span>{{detailData.createBy}}</span></div>
        </div>
        <UniversalTitle :Title="'人员信息'"></UniversalTitle>
        <el-divider border-style="dashed" />
        <div class="infoBox">
            <div class="infoItem">人员姓名：<span>{{detailData.name}}  </span></div>
            <div class="infoItem">人员账号：<span>{{detailData.nickName}}</span></div>
            <div class="infoItem">民族：<span>{{detailData.nationName ? detailData.nationName : '--'}}</span></div>
            <div class="infoItem">人员类型：<span>{{detailData.visTypeLabel}}</span></div>
            <div class="infoItem">性别：<span>{{detailData.sex == 0 ? '男' : detailData.sex == 1 ? '女' : detailData.sex == 2 ? '未知' : '--'}}</span></div>
            <div class="infoItem">出生日期：<span>{{detailData.birthday ? detailData.birthday : '--'}}</span></div>
            <div class="infoItem">所属组织：<span>{{ detailData.strName }}</span></div>
        </div>
        <div class="tabBox iconBox">
            <UniversalTitle :Title="'家庭信息'"></UniversalTitle>
            <div class="iconItem" >
                <div v-if="isEdit1" @click="startEdit(1)">
                    <el-icon
                        class="iconM_R"
                        style="margin-right: 5px"
                        size="20"
                        color="#3794FE"
                    >
                        <edit />
                    </el-icon>
                </div>
                <div v-else>
                    <el-button type="info" @click.stop='cancelEdit(1)' link>
                        取消
                    </el-button>
                    <el-button type="primary" @click.stop="saveEdit(1)" link>
                        保存
                    </el-button>
                </div>
            </div>
        </div>
        <div style="border-bottom: 1px dashed #dcdfe6;height: 1px;margin:10px"></div>
        <div class="infoBox">
            <div class="infoItem">家长姓名：
                <span v-if="isEdit1">{{detailData.parentName ? detailData.parentName : '--'}}  </span>
                <el-input v-else v-model="form1.parentName" placeholder="请输入" class="el-drawer-input-width"/>
            </div>
            <div class="infoItem">与危机人关系：
                <span v-if="isEdit1">{{detailData.parentType ? detailData.parentType : '--'}} </span>
                <el-input v-else v-model="form1.parentType" placeholder="请输入" class="el-drawer-input-width"/>
            </div>
            <div class="infoItem">联系方式：
                <span v-if="isEdit1">{{detailData.contactPhone ? detailData.contactPhone : '--'}} </span>
                <el-input v-else v-model="form1.contactPhone" placeholder="请输入" class="el-drawer-input-width"/>
            </div>
            <div class="infoItem">现居住地址：
                <span v-if="isEdit1">{{detailData.contactAddress ? detailData.contactAddress : '--'}} </span>
                <el-input v-else v-model="form1.contactAddress" placeholder="请输入" class="el-drawer-input-width"/>
            </div>
            <div class="infoItem">是否异地居住：
                <span v-if="isEdit1">
                    {{detailData.differentPlacesFlag == null ? '--' : detailData.differentPlacesFlag == 0 ? '否' : '是'}} 
                </span>
                <el-select  v-else
                    placeholder="请选择..."
                    v-model="form1.differentPlacesFlag"
                    filterable
                    clearable
                    class="el-drawer-input-width"
                    >
                    <el-option
                        :label="item.label"
                        :value="item.id"
                        v-for="(item, index) of [{id:0,label:'否'},{id:1,label:'是'}]"
                        :key="index"
                    />
                </el-select>
            </div>
            <div class="infoItem">家庭结构类型：
                <span v-if="isEdit1">{{detailData.familyType == '' ? '--' : detailData.familyType == 0 ? '原生家庭' : detailData.familyType == 1 ? '单亲' :detailData.familyType == 2 ? '重组':'留守'}} </span>
                <el-select  v-else
                    placeholder="请选择..."
                    v-model="form1.familyType"
                    filterable
                    clearable
                    class="el-drawer-input-width"
                    >
                    <el-option
                        :label="item.label"
                        :value="item.id"
                        v-for="(item, index) of [{id:0,label:'原生家庭'},{id:1,label:'单亲'},{id:2,label:'重组'},{id:3,label:'留守'}]"
                        :key="index"
                    />
                </el-select>
            </div>
            <div class="infoItem">兄弟姐妹数量：
                <span v-if="isEdit1">{{detailData.familyNum}} </span>
                <el-input v-else v-model="form1.familyNum" placeholder="请输入..." class="el-drawer-input-width" type="number" />
            </div>
            <div class="infoItem">亲子关系评分：
                <span v-if="isEdit1">{{detailData.relationshipRating == '' ? '--' :detailData.relationshipRating == 0 ? '亲密' : detailData.relationshipRating == 1 ? '一般' :detailData.relationshipRating == 2 ? '紧张':'敌对'}} </span>
                <el-select
                    v-else
                    placeholder="请选择..."
                    v-model="form1.relationshipRating"
                    filterable
                    clearable
                    class="el-drawer-input-width"
                    >
                    <el-option
                        :label="item.label"
                        :value="item.id"
                        v-for="(item, index) of [{id:0,label:'亲密'},{id:1,label:'一般'},{id:2,label:'紧张'},{id:3,label:'敌对'}]"
                        :key="index"
                    />
                </el-select>
            </div>
            <div class="infoItem">紧急联系人电话1：
                <span v-if="isEdit1">{{detailData.emergencyContactOne}} </span>
                <el-input v-else v-model="form1.emergencyContactOne" placeholder="请输入..." class="el-drawer-input-width"/>

            </div>
            <div class="infoItem">紧急联系人电话2：
                <span v-if="isEdit1">{{detailData.emergencyContactTwo}} </span>
                <el-input v-else v-model="form1.emergencyContactTwo" placeholder="请输入..." class="el-drawer-input-width"/>
            </div>
        </div>
        <div class="tabBox iconBox">
            <UniversalTitle :Title="'其他信息'"></UniversalTitle>
            <div class="iconItem" >
                <div v-if="isEdit2" @click="startEdit(2)">
                    <el-icon
                        class="iconM_R"
                        style="margin-right: 5px"
                        size="20"
                        color="#3794FE"
                    >
                        <edit />
                    </el-icon>
                </div>
                <div v-else>
                    <el-button type="info" @click.stop='cancelEdit(2)' link>
                        取消
                    </el-button>
                    <el-button type="primary" @click.stop="saveEdit(2)" link>
                        保存
                    </el-button>
                </div>
            </div>
        </div>
        <div style="border-bottom: 1px dashed #dcdfe6;height: 1px;margin:10px"></div>
        <div class="infoBox">
            <div class="infoItem">备注：
                <span v-if="isEdit2">{{ detailData.remark ? detailData.remark : '--' }}</span>
                <el-input v-else v-model="form2.remark" placeholder="请输入..." class="el-drawer-input-width"/>
            </div>
            <div class="infoItem">
                附件：
                <div
                    v-if="detailData.attachment && isEdit2"
                    style="
                    display: flex;
                    flex-direction: column;
                    align-items: self-start;
                    "
                >
                    <el-button
                    size="small"
                    type="primary"
                    style="margin: 0"
                    v-for="(item, index) of detailData.attachmentName.split(',')"
                    :key="index"
                    link
                    @click="downLoad(index)"
                    >{{ item }}</el-button>
                </div>
                <span v-if="!detailData.attachment && isEdit2">暂无</span>
                <el-upload
                    v-if="!isEdit2"
                    :action="uploadUrl"
                    accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
                    :before-upload="handleUploadImgBefore"
                    class="avatar-uploader"
                    :headers="headers"
                    :limit="10"
                    :on-success="handleUploadSuccess"
                    :on-exceed="on_exceed"
                    :on-remove="handleRemove"
                    :file-list="fileList"
                    >
                    <el-button size="default">点击上传</el-button>
                    <template #tip>
                        <div class="el-upload__tip">
                        支持上传jpg/jpeg/png/pdf/xlsx/xls/doc上传文件大小不能超过10M
                        </div>
                    </template>
                    </el-upload>
            </div>
        </div>
    </div>
</template>

<script>
import {getDEtailBase,editCrisisPerson} from '@/api/crisis'
import { getTenantName, getToken, getStorage } from "@/utils/auth";
export default {
    data(){
        return{
            detailData:{},
            isEdit1: true,
            isEdit2: true,
            form1:{
                parentName:'',
                parentType:'',
                contactPhone:'',
                contactAddress:'',
                differentPlacesFlag:'',
                familyType:'',
                familyNum:'',
                relationshipRating:'',
                emergencyContactOne:'',
                emergencyContactTwo:'',
            },
            form2:{
                attachment:'',
                attachmentName:'',
                remark:''
            },
            uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
            fileList:[],
            headers: {
                Authorization: "Bearer " + getToken(),
                Tenantname: getTenantName(),
            },
            phoneRegex : /^1[3-9]\d{9}$/
        }
    },
    methods:{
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
        on_exceed() {
            this.$message.error("附件最多可上传10个!");
        },

        //文件上传前
        handleUploadImgBefore(file) {
            const is10M = file.size / 1024 / 1024 < 10;
            if (!is10M) {
                this.$message.error("上传附件大小不能超过 10MB!");
                return false;
            }
        },
        getData(){
            let id = this.$route.query.id
            getDEtailBase({id}).then( res => {
                this.detailData = res.data
            }).catch( err => {

            })
        },
        downLoad(index) {
            window.open(this.detailData.attachment.split(",")[index], "_self");
        },
        startEdit(type) {
            if (type === 1){
                this.isEdit1 = false;
                this.form1.parentName = this.detailData.parentName
                this.form1.parentType = this.detailData.parentType
                this.form1.contactPhone = this.detailData.contactPhone
                this.form1.contactAddress = this.detailData.contactAddress
                this.form1.differentPlacesFlag = this.detailData.differentPlacesFlag ? Number(this.detailData.differentPlacesFlag): ''
                this.form1.familyType = this.detailData.familyType ? Number(this.detailData.familyType) : ''
                this.form1.familyNum = this.detailData.familyNum
                this.form1.relationshipRating = this.detailData.relationshipRating ? Number(this.detailData.relationshipRating) : ''
                this.form1.emergencyContactOne = this.detailData.emergencyContactOne
                this.form1.emergencyContactTwo = this.detailData.emergencyContactTwo
                this.form1.id = this.detailData.id
            } else {
                this.isEdit2 = false;
                this.form2.remark = this.detailData.remark
                this.form2.id = this.detailData.id
                if(this.detailData.attachment){
                    this.detailData.attachmentName.split(',').forEach((item,index) => {
                        this.fileList.push({name:item,url:detailData.attachmentName.split(',')[index]})
                    })
                }

            } 
        },
        cancelEdit(type) {
            if (type === 1){
                this.isEdit1 = true;
                this.form1={
                    parentName:'',
                    parentType:'',
                    contactPhone:'',
                    contactAddress:'',
                    differentPlacesFlag:'',
                    familyType:'',
                    familyNum:'',
                    relationshipRating:'',
                    emergencyContactOne:'',
                    emergencyContactTwo:'',
                    source : 8,
                    labelIds : 8
                }
            } else {
                this.isEdit2 = true;
                this.form2 = {
                    remark:''
                }
            } 
        },
        
        saveEdit(type) {
            if(type == 1){
                if(this.form1.contactPhone != ''){
                    if (!this.phoneRegex.test(this.form1.contactPhone)) {
                        this.$message.error('请输入正确的联系方式格式')
                        return
                    }
                }
                if(this.form1.emergencyContactOne != ''){
                    if (!this.phoneRegex.test(this.form1.emergencyContactOne)) {
                        this.$message.error('请输入正确的紧急联系人电话1格式')
                        return
                    }
                }
                if(this.form1.emergencyContactTwo != ''){
                    if (!this.phoneRegex.test(this.form1.emergencyContactTwo)) {
                        this.$message.error('请输入正确的紧急联系人电话2格式')
                        return
                    }
                }
                editCrisisPerson(this.form1).then(res => {
                    this.$message.success('操作成功')
                    this.getData()
                    this.cancelEdit(type);
                })
            } else {
                if(this.fileList.length > 0){
                    let attachment = [];
                    let attachmentName = [];
                    this.fileList.forEach(item => {
                        attachment.push(item.url)
                        attachmentName.push(item.name)
                    })
                    this.form2.attachment = attachment.join(',')
                    this.form2.attachmentName = attachmentName.join(',')
                }
                editCrisisPerson(this.form2).then(res => {
                    this.$message.success('操作成功')
                    this.getData()
                    this.cancelEdit(type);
                })
            }
        }
    },
    mounted(){
        this.getData()
    }
}
</script>

<style>
.contentBox{
    height: calc(100vh - 180px);
    overflow-y: auto;
}
.infoItem{
    min-width:25%;
    margin: 30px 0;
}
.infoBox{
    width: 100%;
    padding: 0 30px ;
    color: #666;
    font-size: 15px;
}
.tabBox{
    padding: 10px;
    /* background-color: rgb(234, 233, 233); */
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
    border-bottom: 1px dashed #dcdfe6;
}
.titleBox{
    color: #999;
    font-weight: 600;
}

.margin_title {
  margin-left: 48px;
  margin-top: 50px;
}
.iconBox{
    display: flex;
    justify-content: space-between;
}
.iconItem{
    padding-right: 30px;
}
</style>