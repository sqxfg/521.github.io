<template>
    <div class="backView" style="position: relative;">
         <backTop backTitle="添加危机人"></backTop>
        <div class="app-container backfroundNone">
            <el-form
                label-width="200px"
                :model="queryParams"
                ref="queryForm"
                class="formBox"
                :rules="rules"
                >
                    <el-form-item prop="visId" label="姓名 : ">
                        <el-select
                        placeholder="请选择人员"
                        v-model="queryParams.visId"
                        filterable
                        clearable
                        class="el-drawer-input-width "
                        @change="changeName"
                        >
                        <el-option
                            :label="item.visitorName"
                            :value="item.visitorId"
                            v-for="(item, index) of visitorList"
                            :key="index"
                        />
                        </el-select>
                    </el-form-item>
                    <el-form-item prop="vitalSignsStatus" label="当前生命体征 : ">
                        <el-select
                        @change="liveSelect"
                        placeholder="请选择"
                        v-model="queryParams.vitalSignsStatus"
                        filterable
                        clearable
                        class="el-drawer-input-width"
                        >
                            <el-option
                                :label="item.name"
                                :value="item.id"
                                v-for="(item, index) of liveList"
                                :key="index"
                            />
                        </el-select>
                    </el-form-item>
                    <el-form-item v-if="queryParams.vitalSignsStatus != 2" prop="grade" label="危机等级 : ">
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
                    <div class="topTips">该人员数据将自动同步到危机库</div>
                    <div class="bottomContent">
                        <div class="tabBox" v-if="queryParams.vitalSignsStatus != 2">
                            <div class="tabBoxLeft">
                                <div class="lineBox"></div>
                                <div class="titleBox">家庭信息</div>
                            </div>
                        </div> 
                        <div class="flexBox" v-if="queryParams.vitalSignsStatus != 2">
                            <el-form-item label-width="150px" prop="parentName" label="家长姓名: ">
                                <el-input
                                v-model="queryParams.parentName"
                                 class="el-drawer-input-width"
                                placeholder="请输入..."
                                type="input"
                                />
                            </el-form-item>
                             <el-form-item label-width="150px" prop="parentType" label="与危机人关系: ">
                                <el-input
                                v-model="queryParams.parentType"
                                class="el-drawer-input-width"
                                placeholder="请输入..."
                                type="input"
                                />
                            </el-form-item> 
                            <el-form-item label-width="150px" prop="contactPhone" label="联系方式: ">
                                <el-input
                                v-model="queryParams.contactPhone"
                                 class="el-drawer-input-width"
                                placeholder="请输入..."
                                type="input"
                                />
                            </el-form-item>
                            <el-form-item label-width="150px" prop="contactAddress" label="现居住地址: ">
                                <el-input
                                v-model="queryParams.contactAddress"
                                 class="el-drawer-input-width"
                                placeholder="请输入..."
                                type="input"
                                />
                            </el-form-item>
                            <el-form-item label-width="150px" prop="differentPlacesFlag" label="是否异地居住: ">
                                <el-select
                                placeholder="请选择..."
                                v-model="queryParams.differentPlacesFlag"
                                filterable
                                clearable
                                class="el-drawer-input-width"
                                >
                                    <el-option
                                        :label="item.name"
                                        :value="item.id"
                                        v-for="(item, index) of [{id:0,name:'否'},{id:1,name:'是'},]"
                                        :key="index"
                                    />
                                </el-select>
                            </el-form-item> 
                            <el-form-item label-width="150px" prop="familyType" label="家庭结构类型: ">
                                <el-select
                                placeholder="请选择人员"
                                v-model="queryParams.familyType"
                                filterable
                                clearable
                                class="el-drawer-input-width"
                                >
                                    <el-option
                                        :label="item.name"
                                        :value="item.id"
                                        v-for="(item, index) of familyTypeList"
                                        :key="index"
                                    />
                                </el-select>
                            </el-form-item>
                             <el-form-item label-width="150px" prop="familNum" label="兄弟姐们数量: ">
                                <el-input
                                v-model="queryParams.familNum"
                                 class="el-drawer-input-width"
                                placeholder="请输入..."
                                min="0"
                                type="number"
                                />
                            </el-form-item> 
                            <el-form-item label-width="150px" prop="relationshipRating" label="亲子关系评分: ">
                                <el-select
                                placeholder="请选择..."
                                v-model="queryParams.relationshipRating"
                                filterable
                                clearable
                                class="el-drawer-input-width"
                                >
                                    <el-option
                                        :label="item.name"
                                        :value="item.id"
                                        v-for="(item, index) of relationshipList"
                                        :key="index"
                                    />
                                </el-select>
                            </el-form-item>
                            <el-form-item label-width="150px" prop="emergencyContactOne" label="紧急联系方式1: ">
                                <el-input
                                v-model="queryParams.emergencyContactOne"
                                 class="el-drawer-input-width"
                                placeholder="请输入..."
                                type="input"
                                />
                            </el-form-item>
                            <el-form-item label-width="150px" prop="emergencyContactTwo" label="紧急联系方式2: ">
                                <el-input
                                v-model="queryParams.emergencyContactTwo"
                                 class="el-drawer-input-width"
                                placeholder="请输入..."
                                type="input"
                                />
                            </el-form-item>
                        </div>
                        <div class="tabBox">
                            <div class="tabBoxLeft">
                                <div class="lineBox"></div>
                                <div class="titleBox">事件内容</div>
                            </div>
                        </div> 
                        <div class="flexBox">
                            <el-form-item label-width="150px" prop="happenDate" label="发生时间">      
                                <el-date-picker 
                                v-model="queryParams.happenDate" 
                                clearable 
                                value-format="YYYY-MM-DD"
                                class="el-drawer-input-width" 
                                type="date"
                                placeholder="开始日期"></el-date-picker>
                            </el-form-item>
                            <el-form-item label-width="150px" prop="conversationDate" label="处理时间">      
                                <el-date-picker 
                                v-model="queryParams.conversationDate" 
                                clearable 
                                value-format="YYYY-MM-DD" 
                                class="el-drawer-input-width"
                                type="date"
                                placeholder="请选择"></el-date-picker>
                            </el-form-item>
                            <el-form-item label-width="150px" prop="RelevantUser" label="相关人员: ">
                                <el-select
                                    placeholder="请选择人员"
                                    v-model="queryParams.RelevantUser"
                                    filterable
                                    clearable
                                    multiple
                                    class="el-drawer-input-width "
                                    >
                                    <el-option
                                        :label="item.visitorName"
                                        :value="item.visitorId"
                                        v-for="(item, index) of visitorList"
                                        :key="index"
                                    />
                                </el-select>
                            </el-form-item>
                        </div>
                        <el-form-item label-width="150px" prop="summary" label="事件概述: ">
                            <el-input
                            v-model="queryParams.summary"
                            placeholder="请输入..."
                            type="textarea"
                            />
                        </el-form-item>
                        <el-form-item label-width="150px" prop="programme" label="处理方案: ">
                            <el-input
                            v-model="queryParams.programme"
                            placeholder="请输入..."
                            type="textarea"
                            />
                        </el-form-item>
                        <el-form-item label-width="150px" prop="result" label="处理结果: ">
                            <el-input
                            v-model="queryParams.result"
                            placeholder="请输入..."
                            type="textarea"
                            />
                        </el-form-item>
                        <el-form-item label-width="150px" prop="remark" label="备注: ">
                            <el-input
                            v-model="queryParams.remark"
                            placeholder="请输入..."
                            type="textarea"
                            />
                        </el-form-item>
                        <el-form-item label-width="150px" label="添加附件 : ">
                            <el-upload
                            :action="uploadUrl"
                            accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
                            :before-upload="handleUploadImgBefore"
                            class="avatar-uploader"
                            :headers="headers"
                            :limit="3"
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
                    </div>
                    
            </el-form>
        </div>
        <div class="btnBox">
            <el-button @click="cancel('form')">取 消</el-button>
            <el-button type="primary" @click="submitForm('form')">保存</el-button>
        </div>
    </div>
</template>

<script>
import { getOrgVisitor } from "@/api/system/orgVisitor";
import { getTenantName, getToken, getStorage } from "@/utils/auth";
import { addCrisisevents } from "@/api/system/psychologicalWork";
import { phonePass } from "@/utils/validate"
export default {
    data(){
        return{
            queryParams: {
                strId:'',
                orgId:'',
				visId: "",
                vitalSignsStatus:'',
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
                happenDate:'',
                conversationDate:'',
                summary:'',
				RelevantUser: "",
				relevantUser: "",
				relevantUserName: "",
				programme: "",
                result:'',
				remark: "",
                phone:'',
                sex:'',
                visName:'',
                grade:''
			}, 
            degreeType:'1',
            uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
            fileList:[],
            headers: {
                Authorization: "Bearer " + getToken(),
                Tenantname: getTenantName(),
            },
            liveList:[
                {id:0,name:'正常'},
                {id:1,name:'异常'},
                {id:2,name:'死亡'},
            ],
            familyTypeList:[
                {id:0,name:'原生'},
                {id:1,name:'单亲'},
                {id:2,name:'重组'},
                {id:3,name:'留守'},
            ],
            relationshipList:[
                {id:0,name:'亲密'},
                {id:1,name:'一般'},
                {id:2,name:'紧张'},
                {id:3,name:'敌对'},
            ],
            visitorList:[],
            rules:{
                visId: [{
					required: true,
					trigger: 'blur',
					message: "请选择人员"
				}],
                vitalSignsStatus: [{
					required: true,
					trigger: 'blur',
					message: "请选择生命体征"
				}],
                happenDate: [{
					required: true,
					trigger: 'blur',
					message: "请选择发生时间"
				}],
                conversationDate: [{
					required: true,
					trigger: 'blur',
					message: "请选择处理时间"
				}],
                summary: [{
					required: true,
					trigger: 'blur',
					message: "请选择事件概述"
				}],
                programme: [{
					required: true,
					trigger: 'blur',
					message: "请输入处理方案"
				}],
                result: [{
					required: true,
					trigger: 'blur',
					message: "请输入处理结果"
				}],
                grade: [{
					required: true,
					trigger: 'blur',
					message: "请选择危机等级"
				}],
                contactPhone: [{
					validator:phonePass,
					trigger: 'blur',
				}],
                emergencyContactOne: [{
                    validator:phonePass,
					trigger: 'blur',
				}],
                emergencyContactTwo: [{
					validator:phonePass,
					trigger: 'blur',
				}],

            }
        }
    },
    methods:{
        liveSelect(e){
            if(e == 2){
                this.queryParams.grade = ''
                this.degreeType = 1
            }
        },
        changeName(e){
			this.visitorList.forEach(item => {
				if (item.visitorId == e) {
					this.queryParams.strId = item.strId
                    this.queryParams.phone = item.phonenumber
                    this.queryParams.visName = item.visitorName
                    this.queryParams.sex = item.sex
				}
			})
        },
        getList() {
            let Data = {
                pageNum:1,
                pageSize:100000,
                userId: getStorage("userId"),
                orgId: getStorage("orgId"),
                roleId: getStorage("roleId"),
            };
            getOrgVisitor(Data).then((res) => {
                this.visitorList = res.rows;
            });
        },
        cancel() {
			this.$router.go(-1)
		},
        submitForm() {
            if(this.queryParams.vitalSignsStatus != 2){
                this.queryParams.grade = this.degreeType
            }
			this.$refs['queryForm'].validate((val) => {
				if (val) {
					let enclosure = []
					let enclosureName = []
					if (this.fileList.length > 0) {
						this.fileList.forEach(item => {
							enclosure.push(item.url)
							enclosureName.push(item.name)
						})
					}
                    if(this.queryParams.RelevantUser.length > 0){
                        let arr1=[]
                        let arr2=[]
                        this.visitorList.forEach(e => {
                            if(this.queryParams.RelevantUser.some(item => item==e.visitorId )){
                                arr1.push(e.visitorId)
                                arr2.push(e.visitorName)
                            }
                        })
                        this.queryParams.relevantUser= arr1.join(",")
                        this.queryParams.relevantUserName= arr2.join(",")
                    }
					this.queryParams.enclosure = enclosure.join(",")
					this.queryParams.enclosureName = enclosureName.join(",")
					this.queryParams.orgId = getStorage("orgId")
                    console.log(this.queryParams);
					addCrisisevents(this.queryParams).then(res => {
						if (res.code == "200") {
							this.$message({
								message: '添加成功',
								type: 'success'
							});
							this.cancel()
						}
					})
				}
			})
		},
        clickBtn(type){
            this.degreeType = type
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
            this.$message.error("附件最多可上传3个!");
        },

            //文件上传前
        handleUploadImgBefore(file) {
            const is10M = file.size / 1024 / 1024 < 10;
            if (!is10M) {
                this.$message.error("上传附件大小不能超过 10MB!");
                return false;
            }
        },

    },
    mounted(){
        this.getList()
    }
}
</script>

<style>
.flexBox{
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
}
.formBox{
    height: 89%;
    overflow-y: auto;
}
.topTips{
    padding-left: 200px;
    font-size: 12px;
    color: #999;
}
.tabBox{
    padding: 10px;
}
.lineBox{
    width: 5px;
    height:30px;
    background-color: #3794FE;
    margin-right: 8px;
}
.tabBoxLeft{
    display: flex;
    align-items: center;
}
.titleBox{
    color: #999;
    font-weight: 600;
    padding-left: 10px;
}
.bottomContent{
    height: 76%;
    overflow-y: auto;
    padding: 0 65px;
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