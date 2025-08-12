<template>
    <div class="backView">
         <backTop backTitle="添加危机人"></backTop>
         <div class="app-container backfroundNone">
            <el-form
            label-width="200px"
            class="formBox1"
            :model="form"
            ref="form"
            :rules="rules"
            >
                <el-form-item prop="userId" label="危机人员 : ">
                    <el-select
                    placeholder="请选择危机人员"
                    v-model="form.userId"
                    filterable
                    clearable
                    class="el-drawer-input-width"
                    >
                    <el-option
                        :label="item.visitorName"
                        :value="item.visitorId"
                        v-for="(item, index) of personList"
                        :key="index"
                    />
                    </el-select>
                </el-form-item>
                 <el-form-item prop="grade" label="危机等级 : ">
                     <div class="typeBtnBox">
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
                <el-form-item prop="crisisProcess" label="危机经过 : ">
                    <el-input
                    v-model="form.crisisProcess"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    maxlength="2000"
                    type="textarea"
                    />
                </el-form-item>
                <el-form-item prop="subsequentProcess" label="初步处理及后续计划: ">
                    <el-input
                    v-model="form.subsequentProcess"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    maxlength="2000"
                    type="textarea"
                    />
                </el-form-item>
                <el-form-item label="添加附件 : " style="margin-bottom: 0;">
                    <el-upload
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
                </el-form-item>
               <!-- <div class="formBox"> -->
                 <el-form-item prop="parentName" label="家长姓名 : ">
                    <el-input
                    v-model="form.parentName"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    maxlength="2000"
                    type="input"
                    />
                </el-form-item>
                <el-form-item prop="parentType" label="与危机人关系: ">
                    <el-input
                    v-model="form.handleText"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    maxlength="2000"
                    type="input"
                    />
                </el-form-item>
                <el-form-item prop="contactPhone" label="联系方式 : ">
                    <el-input
                    v-model="form.contactPhone"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    maxlength="2000"
                    type="input"
                    />
                </el-form-item>
                <el-form-item prop="contactAddress" label="现住址: ">
                    <el-input
                    v-model="form.contactAddress"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    maxlength="2000"
                    type="textarea"
                    />
                </el-form-item>
                <el-form-item prop="differentPlacesFlag" label="是否异地居住 : ">
                    <el-select
                    placeholder="请选择..."
                    v-model="form.differentPlacesFlag"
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
                </el-form-item>
                <el-form-item prop="familyType" label="家庭结构类型: ">
                    <el-select
                    placeholder="请选择..."
                    v-model="form.familyType"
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
                </el-form-item>
                <el-form-item prop="familNum" label="兄弟姐妹数量 : ">
                    <el-input
                    v-model="form.familNum"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    min="0"
                    type="number"
                    />
                </el-form-item>
                <el-form-item prop="relationshipRating" label="亲子关系评分: ">
                    <el-select
                    placeholder="请选择..."
                    v-model="form.relationshipRating"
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
                </el-form-item>
                <el-form-item prop="emergencyContactOne" label="紧急联系人电话1 : ">
                     <el-input
                    v-model="form.emergencyContactOne"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    type="type"
                    />
                </el-form-item>
                <el-form-item prop="emergencyContactTwo" label="紧急联系人电话2 : ">
                     <el-input
                    v-model="form.emergencyContactTwo"
                    placeholder="请输入..."
                    class="el-drawer-input-width"
                    type="type"
                    />
                </el-form-item>
               <!-- </div> -->
            </el-form>
            <div class="btnBox">
                <el-button @click="cancel('form')">取 消</el-button>
                <el-button type="primary" @click="submitForm('form')">确 定</el-button>
            </div>
         </div>
    </div>
</template>

<script>
import { getTenantName, getToken, getStorage } from "@/utils/auth";
import {addCrisisPerson} from '@/api/crisis'
import { getOrgVisitor } from "@/api/system/orgVisitor";

export default {
    data(){
        return{
            uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
            fileList:[],
            headers: {
                Authorization: "Bearer " + getToken(),
                Tenantname: getTenantName(),
            },
            degreeType:'1',
            form:{
                userId:'',
                grade:'',
                crisisProcess:'',
                subsequentProcess:'',
                parentName:'',
                parentType:'',
                contactPhone:'',
                contactAddress:'',
                differentPlacesFlag:'',
                familyType:'',
                familNum:'',
                relationshipRating:'',
                emergencyContactOne:'',
                emergencyContactTwo:'',
                source:8,
                labelIds:8
            },
            rules:{
                userId:[
                    {
                        required: true,
                        trigger: "blur",
                        message:'请选择危机人'
                    },
                ],
                crisisProcess:[
                    {
                        required: true,
                        trigger: "blur",
                        message:'请输入危机经过'
                    },
                ],
                grade:[
                    {
                        required: true,
                    },
                ],
            },
            personList:[],
            phoneRegex : /^1[3-9]\d{9}$/
        }
    },
    mounted(){
       this.getPerson()
    },
    methods:{
        getPerson(strId) {
            let visData = {
                // strId: strId,
                pageNum: 1,
                pageSize: 100000,
                userId: getStorage("userId"),
                orgId: getStorage("orgId"),
                roleId: getStorage("roleId"),
            };
            getOrgVisitor(visData).then((res) => {
                this.personList = res.rows;
            });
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
        clickBtn(type){
            this.degreeType = type
        },
        submitForm(){
            this.form.grade = this.degreeType
            this.$refs['form'].validate((val) => {
                if(val){
                    this.form.orgId = getStorage('orgId')
                    if(this.fileList.length > 0 ){
                        let attachment = [];
                        let attachmentName = [];
                        this.fileList.forEach(item => {
                            attachment.push(item.url)
                            attachmentName.push(item.name)
                        })
                        this.form.attachment = attachment.join(',')
                        this.form.attachmentName = attachmentName.join(',')
                    }
                    if(this.form.contactPhone != ''){
                        if (!this.phoneRegex.test(this.form.contactPhone)) {
                            this.$message.error('请输入正确的联系方式格式')
                            return
                        }
                    }
                    if(this.form.emergencyContactOne != ''){
                        if (!this.phoneRegex.test(this.form.emergencyContactOne)) {
                            this.$message.error('请输入正确的紧急联系人电话1格式')
                            return
                        }
                    }
                    if(this.form.emergencyContactTwo != ''){
                        if (!this.phoneRegex.test(this.form.emergencyContactTwo)) {
                            this.$message.error('请输入正确的紧急联系人电话2格式')
                            return
                        }
                    }
                    addCrisisPerson(this.form).then(res => {
                        this.$message.success('操作成功')
                        this.$router.go(-1)
                    })
                }
            })
        },
        cancel(){
            this.$refs.form.resetFields()
            this.$router.go(-1)

        }
    }
    
}
</script>

<style>
.lineBox{
    /* width: 100%; */
    background-color: #ebebeb;
    height: 1px;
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
/* .selectDegreeBtn{
    border-color: rgb(45, 80, 183);
    color: rgb(45, 80, 183);
} */
.formBox1{
    height: 88%;
    overflow-y: auto;
}
.formBox{
    padding-top: 20px;
    height: 50%;
    overflow-y: auto;
}
</style>