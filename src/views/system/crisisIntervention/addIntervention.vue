<template>
    <div class="backView">
         <backTop :backTitle="backTitle"></backTop>
         <div class="app-container backfroundNone">
            <div class="contentBox">
                <div>
                    <div class="textCCC numBox" v-if="isPl">你已选择<span class="textRed">{{tableCheckedVal.length}}个人</span>，请完善以下信息~</div>
                </div>
                <el-form
                label-width="200px"
                class=""
                :model="form"
                ref="form"
                :rules="rules"
                >   
                    <el-form-item prop="status" label="危机等级 : ">
                        <div class="typeBtnBox" v-if="isEdit != null">
                            <div :class="['typeBtn', 'baccGreen',degreeType == 0 && 'SelbaccGreen' ]">正常  
                            </div>
                            <div :class="['typeBtn', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
                            </div>
                            <div :class="['typeBtn', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
                            </div>
                            <div :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
                            </div>
                            <div :class="['typeBtn', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
                            </div>
                        </div>
                        <div class="typeBtnBox" v-else>
                            <div @click="clickBtn('0')" :class="['typeBtn', 'baccGreen',degreeType == 0 && 'SelbaccGreen' ]">正常  
                            </div>
                            <div @click="clickBtn('1')" :class="['typeBtn', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
                            </div>
                            <div @click="clickBtn('2')" :class="['typeBtn', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
                            </div>
                            <div @click="clickBtn('3')" :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
                            </div>
                            <div @click="clickBtn('4')" :class="['typeBtn', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
                            </div>
                        </div>
                        
                    </el-form-item>
                    <el-form-item prop="type" label="干预方式 : " v-if="degreeType !== '0'">
                        <el-select
                        :disabled="!isEdit && isEdit != null"
                        placeholder="请选择干预方式"
                        v-model="form.type"
                        filterable
                        clearable
                        class="el-drawer-input-width"
                        >
                        <el-option
                            :label="item.label"
                            :value="item.id"
                            v-for="(item, index) of typeList"
                            :key="index"
                        />
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="crisisProcess" label="危机事件经过 : " v-if="degreeType !== '0'">
                        <el-input
                        :disabled="!isEdit && isEdit != null"
                        v-model="form.crisisProcess"
                        placeholder="请输入危机事件经过"
                        class="el-drawer-input-width"
                        maxlength="2000"
                        :rows="6"
                        input-style="width:400px;"
                        type="textarea"
                        />
                    </el-form-item>
                    <el-form-item prop="interventionProcess" label="危机干预过程 : " v-if="degreeType !== '0'">
                        <el-input
                        :disabled="!isEdit && isEdit != null"
                        v-model="form.interventionProcess"
                        placeholder="请输入危机干预过程"
                        class="el-drawer-input-width"
                        maxlength="2000"
                        :rows="6"
                        input-style="width:400px;"
                        type="textarea"
                        />
                    </el-form-item>
                    <el-form-item prop="subsequentProcess" label="后续处理方案 : " v-if="degreeType !== '0'">
                        <el-input
                        :disabled="!isEdit && isEdit != null"
                        v-model="form.subsequentProcess"
                        placeholder="请输入后续处理方案"
                        class="el-drawer-input-width"
                        input-style="width:400px;"
                        maxlength="2000"
                        :rows="6"
                        type="textarea"
                        />
                    </el-form-item>
                    <el-form-item prop="remark" label="出库备注 : " v-if="degreeType === '0'">
                        <el-input
                        :disabled="!isEdit && isEdit != null"
                        v-model="form.remark"
                        placeholder="请输入出库备注"
                        class="el-drawer-input-width"
                        input-style="width:400px;"
                        maxlength="2000"
                        :rows="6"
                        type="textarea"
                        />
                    </el-form-item>
                    <el-form-item label="附件 : " v-if="degreeType !== '0'">
                        <el-upload
                        :action="uploadUrl"
                        accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
                        :before-upload="handleUploadFileBefore"
                        class="avatar-uploader"
                        :headers="headers"
                        :limit="3"
                        :on-success="handleUploadSuccess"
                        :on-exceed="on_exceed"
                        :on-remove="handleRemove"
                        :show-file-list="true"
                        :file-list="fileList"
                        >
                        <el-button :disabled="!isEdit && isEdit != null" size="default">点击上传</el-button>
                        <template #tip>
                            <div class="el-upload__tip">
                            支持上传jpg/jpeg/png/pdf/xlsx/xls/doc上传文件大小不能超过10M
                            </div>
                        </template>
                        </el-upload>
                    </el-form-item>
                    <el-form-item prop="privacyStatus" label="隐私设置 : " v-if="crisisData.crisisInterventionFlag == 1">
                        <el-tooltip
                        class="box-item"
                        effect="dark"
                        content="隐私记录只有自己可查看此记录，公开状态有当前权限的管理员均可查看"
                        placement="bottom-start"
                        >
                            <!-- <el-icon class="tipsBox"><QuestionFilled /></el-icon> -->
                            <img style="margin-right: 5px;" src="@/assets/icons/Frame.png" alt="">
                        </el-tooltip>
                    <el-radio-group :disabled="!isEdit && isEdit != null"  v-model="form.privacyStatus" class="ml-4">
                            <el-radio-button label="0">公开</el-radio-button>
                            <el-radio-button label="1">隐私</el-radio-button>
                        </el-radio-group>
                    </el-form-item>
                </el-form>
            </div>
            <div class="btnBox">
                <el-button @click="cancel('form')">取 消</el-button>
                <el-button type="primary" @click="submitForm('form')" v-if="showBtn">确 定</el-button>
            </div>
         </div>
    </div>
</template>

<script>
import {getStorage,getTenantName,getToken} from '@/utils/auth'
import {batchInterfere,batchInterfereEdit} from '@/api/crisis'
export default {
    data(){
        return{
            crisisData:'',
            headers: {
                Authorization: "Bearer " + getToken(),
                Tenantname: getTenantName(),
            },
            fileList: [],
            uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
            isPl:false,
            backTitle:'',
            degreeType:1,
            form:{
                orgId:getStorage('orgId'),
                status:'',
                type:'',
                crisisProcess:'',
                subsequentProcess:'',
                interventionProcess:'',
                crisisLibraryIds:'',
                remark:'',
                attachment:'',
                attachmentName:'',
                crisisLibraryIds:[],
                privacyStatus:0
            },
            tableCheckedVal :JSON.parse(localStorage.getItem("tableCheckedVal")),
            rules: {
                crisisProcess: [
                    {
                        required: true,
                        trigger: "blur",
                        message:'请输入危机经过'
                    },
                ],
                interventionProcess: [
                    {
                        required: true,
                        trigger: "blur",
                        message:'请输入危机干预过程'
                    },
                ],
                subsequentProcess: [
                    {
                        required: true,
                        trigger: "blur",
                        message:'请输入后续处理方案'
                    },
                ],
                remark: [
                    {
                        required: true,
                        trigger: "blur",
                        message:'请输入出库备注'
                    },
                ],
                status: [
                    {
                        required: true,
                        trigger: "blur",
                        message:'请选择危机等级'
                    },
                ],
            },
            isEdit:false,
            typeList:[{id:0,label:'团体干预'},{id:1,label:'个体干预'}],
            showBtn:false
        }
    },
    created(){
        this.titleInit()
        this.crisisData = JSON.parse(getStorage('crisisSeting'))
    },
    methods:{
        cancel(){
            this.$router.go(-1)
        },
        submitForm(){
            this.form.status = this.degreeType
            this.$refs.form.validate( (val) => {
                if(val){
                    if(this.form.status == 1){
                    }else {
                        let attachment = [];
                        let attachmentName = [];
                        this.fileList.forEach(item => {
                            attachment.push(item.url)
                            if(item.fileName){
                                attachmentName.push(item.fileName)
                            }else if(item.name){
                                attachmentName.push(item.name)
                            }
                        })
                        this.form.attachment = attachment.join(',')
                        this.form.attachmentName = attachmentName.join(',')
                    }
                    this.tableCheckedVal.forEach( item => {
                        this.form.crisisLibraryIds.push(item.id)
                    })
                    if(this.isEdit){
                        batchInterfereEdit(this.form).then(res => {
                            this.$message.success('操作成功')
                            this.$router.go(-1)
                        })
                    } else {
                        batchInterfere(this.form).then(res => {
                            this.$message.success('操作成功')
                            this.$router.go(-1)
                        })
                    }
                }
            })
        },
        titleInit(){
            let queryObj = this.$route.query 
            if(queryObj.handleType == 'noBatch'){
                this.backTitle = '危机干预'
                let editObj = JSON.parse(getStorage('interVenData')) 
                this.isEdit = queryObj.isEdit == 'true' ? true :queryObj.isEdit == 'false' ? false : null
                if(this.isEdit != null){            
                    this.form.id = editObj.id
                    this.degreeType = editObj.status
                    this.form.type = Number(editObj.type)
                    this.form.crisisProcess = editObj.crisisProcess
                    this.form.interventionProcess = editObj.interventionProcess
                    this.form.subsequentProcess = editObj.subsequentProcess
                    this.form.remark = editObj.remark
                   if(editObj.attachment != ''){
                        this.fileList = []
                        editObj.attachment.split(',').forEach((item,index) => {
                            this.fileList.push({url:item,name:editObj.attachmentName.split(',')[index]})
                        })
                   }
                    this.form.privacyStatus = editObj.privacyStatus
                }
                if(this.isEdit || this.isEdit == null){
                    this.showBtn = true
                }
            } else {
                this.backTitle = '批量危机干预'
                this.isPl = true
                this.isEdit = true
                this.showBtn = true
            }
        },
        clickBtn(type){
            this.degreeType = type
            this.form.status = this.degreeType
        },
        handleRemove(res, file) {
            this.fileList.forEach((item, index) => {
                if (item.uid == res.uid) {
                    this.fileList.splice(index, 1);
                }
            });
        },
        handleUploadSuccess(res, file) {
            let data = {
                url: res.data.url,
                uid: file.uid,
                fileName: file.name,
            };
            if (res.code == 200) {
                this.fileList.push(data);
            }
        },
        on_exceed() {
            this.$message.error("附件最多可上传3个!");
        },
        //文件上传前
        handleUploadFileBefore(file) {
            const is10M = file.size / 1024 / 1024 < 10;
            if (!is10M) {
                this.$message.error("上传附件大小不能超过 10MB!");
                return false;
            }
        },
    }
}
</script>

<style scoped>
.contentBox{
    height: 88%;
    overflow-y: auto;
}
.textRed{
    color: red;
}
.textCCC{
    color: #999;
}
.numBox{
    padding: 20px 92px;
    font-size: 18px;
}
.typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
}
.typeBtn{
    padding: 0 21px;
    border-radius: 5px;
    color: #fff;
    font-size: 14px;
    margin: 0 6px;
	cursor: pointer;
}
.baccGreen{
    background-color: #B9FFD8;
    border: 1px solid #13CE66;
	  color: #13CE66;
}
.SelbaccGreen{
    background-color: #13CE66;
    border: 1px solid #13CE66;
	  color: #fff;
}
.baccyellow{
    background-color: #FFEFC8;
    border: 1px solid #FFC230;
	  color: #FFC230;
}
.Selbaccyellow{
    background-color: #FFC230;
    border: 1px solid #FFC230;
	  color: #FFF;
}
.baccOrgin{
    background-color: #FFCD9E;
    border: 1px solid #EE913A;
	  color: #EE913A;
}
.SelbaccOrgin{
    background-color: #EE913A;
    border: 1px solid #EE913A;
	  color: #FFF;
}
.baccRed{
    background-color: #FFBDBE;
    border: 1px solid #FB4D4F;
	  color: #FB4D4F;
}
.SelbaccRed{
    background-color: #FB4D4F;
    border: 1px solid #FB4D4F;
	  color: #FFF;
}
.normal{
    background-color: #CCE4FF;
    border: 1px solid #3794FE;
    color:#3794FE

}
.Selnormal{
    background-color: #3794FE;  
    border: 1px solid #3794FE;
    color:#fff
}
</style>