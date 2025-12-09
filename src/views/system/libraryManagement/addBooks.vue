<template>
    <div class="backView">
        <backTop backTitle="添加图书"></backTop>
        <div class="app-container backfroundNone">
            <el-form label-width="200px" class="formBox1" :model="form" ref="form" :rules="rules">
                <el-form-item prop="name" label="图书名称 : ">
                    <el-input v-model="form.name" placeholder="请输入..." class="el-drawer-input-width" maxlength="2000"
                        type="input" />
                </el-form-item>
                <el-form-item prop="description" label="图书简介: ">
                    <el-input v-model="form.description" placeholder="请输入..." class="el-drawer-input-width"
                        maxlength="2000" type="textarea" />
                </el-form-item>
                <!-- <div class="formBox"> -->
                <el-form-item prop="author" label="图书作者 : ">
                    <el-input v-model="form.author" placeholder="请输入..." class="el-drawer-input-width" maxlength="2000"
                        type="input" />
                </el-form-item>
                <el-form-item prop="orgNature" label="单位性质 : ">
                    <el-select placeholder="请选择..." @change="orgChange" v-model="form.orgNature" multiple filterable clearable
                        class="el-drawer-input-width">
                        <el-option :label="item.dictLabel" :value="item.dictValue"
                            v-for="(item, index) of orgNatureList" :key="index" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="educationStage" label="教育阶段: " v-if="isSchool">
                    <el-select placeholder="请选择..." v-model="form.educationStage" multiple filterable clearable
                        class="el-drawer-input-width">
                        <el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item, index) of stageList"
                            :key="index" />
                    </el-select>
                </el-form-item>
                <el-form-item label="发布终端:" prop="softwareBrand">
                    <el-checkbox-group v-model="form.softwareBrand" style="margin-top: -4px;">
                        <el-checkbox v-for="(item, index) in sys_software_brand" size="large"
                            :label="item.value">{{ item.label }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item label="封面:" prop="picture">
                    <el-upload class="avatar-uploader" :action="upload.url" :show-file-list="false"
                        :on-success="handleUploadSuccess" :before-upload="handleUploadImgBefore">
                        <img v-if="form.picture" :src="form.picture" class="avatar">
                        <el-icon v-else class="avatar-uploader-icon1">
                            <Plus />
                        </el-icon>
                    </el-upload>
                </el-form-item>
                <el-form-item label="图书文件 : " prop="fileContentUrl" style="margin-bottom: 0;">
                    <el-upload :action="upload.url" accept=".pdf,.doc,.docx" :before-upload="handleUploadImgBefore1"
                        class="avatar-uploader1" :headers="upload.headers" :limit="1" :on-success="handleUploadSuccess1"
                        :on-exceed="on_exceed" :on-remove="handleRemove1" :file-list="fileList">
                        <el-button size="default">点击上传</el-button>
                        <template #tip>
                            <div class="el-upload__tip">
                                支持上传 pdf/doc/docx 上传文件
                            </div>
                        </template>
                    </el-upload>
                </el-form-item>
            </el-form>
            <div class="btnBox">
                <el-button @click="cancel('form')">取 消</el-button>
                <el-button type="primary" @click="submitForm('form')">确 定</el-button>
            </div>
        </div>
    </div>
</template>

<script>
import { getData } from "@/api/dictionaryTable";
import { addBooks, getBooksDetail, editBooks } from '@/api/library'
import { getToken } from "@/utils/auth";
export default {
    data() {
        return {
            form: {
                name: '',
                description: '',
                author: '',
                orgNature: [],
                educationStage: [],
                softwareBrand: [],
                picture: '',
                fileContentName:'',
                fileContentUrl:''
            },
            sys_software_brand: [],
            stageList: [],
            orgNatureList: [],
            upload: {
                headers: { Authorization: "Bearer " + getToken() },
                url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
            },
            imageUrl: '',
            rules: {
                name: [
                    {
                        required: true,
                        message: "请输入图书名称",
                        trigger: "blur",
                    },
                ],
                description: [
                    {
                        required: true,
                        message: "请输入图书简介",
                        trigger: "blur",
                    },
                ],
                author: [
                    {
                        required: true,
                        message: "请输入图书作者",
                        trigger: "blur",
                    },
                ],
                orgNature: [
                    {
                        required: true,
                        message: '请选择单位性质',
                        trigger: "blur",
                    },
                ],
                educationStage: [
                    {
                        required: true,
                        message: "请选择教育阶段",
                        trigger: "blur",
                    },
                ],
                softwareBrand: [
                    {
                        required: true,
                        message: "请选择终端设备",
                        trigger: "blur",
                    },
                ],
                picture: [
                    {
                        required: true,
                        message: "请上传封面图片",
                        trigger: "blur",
                    },
                ],
                fileContentUrl: [
                    {
                        required: true,
                        message: "请上传图书文件",
                        trigger: "blur",
                    },
                ],
            },
            dataDetail: {},
            fileList:[],
            isSchool:false
        }
    },
    mounted() {
        this.getDict()
        this.getList()
        if (this.$route.query.id) {
            this.getBookDetail()
        }
    },
    methods: {
        orgChange(val){
            console.log(val);
            this.isSchool = val.includes('0')
        },
        handleRemove(uploadFile, uploadFiles){ },
            //文件上传前
        handleUploadImgBefore1(file) {
            // const is10M = file.size / 1024 / 1024 < 200;
            // if (!is10M) {
            //     this.$message.error("上传附件大小不能超过 200MB!");
            //     return false;
            // }
        },
        handleRemove1(file, fileList) {
            this.fileList = fileList;
            this.form.fileContentName = ''
            this.form.fileContentUrl = ''
        },

        handleUploadSuccess1(res, file) {
            if (res.code === 200) {
                let data = {
                    name: res.data.name,
                    url: res.data.url,
                };
                this.fileList.push(data);
                this.form.fileContentName = this.fileList[0].name
                this.form.fileContentUrl = this.fileList[0].url
            }
        },
        getBookDetail() {
            getBooksDetail({ id: this.$route.query.id }).then(res => {
                this.dataDetail = res.data
                this.form.name = this.dataDetail.name
                this.form.description = this.dataDetail.description
                this.form.author = this.dataDetail.author
                this.form.orgNature = this.dataDetail.orgNature.split(',')
                this.isSchool = this.form.orgNature.includes('0')
                // this.form.orgNature = this.dataDetail.orgNature.split(',')
                this.form.educationStage = this.dataDetail.educationStage.split(',')
                // this.form.educationStage = this.dataDetail.educationStage
                this.form.fileContentName = this.dataDetail.fileContentName
                this.form.fileContentUrl = this.dataDetail.fileContentUrl
                if(Array.isArray(this.form.softwareBrand)){
                    this.form.softwareBrand = this.dataDetail.softwareBrand.split(',')
                }
                this.form.picture = this.dataDetail.picture
                this.fileList = [ {name:this.dataDetail.fileContentName, url:this.dataDetail.fileContentUrl,}]
            })
        },
        getDict() {
            this.sys_software_brand = this.useDict('sys_software_brand').sys_software_brand;
        },
        getList() {
            // 教育阶段
            getData("org_stage").then((res) => {
                this.stageList = res.data;
            });
            // 单位性质
            getData("org_nature").then((res) => {
                this.orgNatureList = res.data;
            });
        },
        handleUploadSuccess(res, file) {
            this.imageUrl = res.data.url
            this.form.picture = res.data.url
        },
        handleUploadImgBefore(file) {
            if (file.type.indexOf("image/") == -1) {
                this.$message.error("文件格式错误，请上传图片类型,如：JPG，PNG后缀的文件。");
                return false;
            }
        },
        cancel() {
            this.$router.back()
        },
        submitForm() {
            this.$refs.form.validate((val) => {
                if (val) {
                    this.form.softwareBrand = this.form.softwareBrand.join(',')
                    this.form.orgNature = this.form.orgNature.join(',')
                    this.form.educationStage = this.form.educationStage.join(',')
                    if (this.$route.query.id) {
                        this.form.id = this.dataDetail.id
                        editBooks(this.form).then(res => {
                            if (res.code == 200) {
                                this.$message.success('操作成功')
                                this.$router.back()
                            }
                        }).catch( err => {
                            this.form.orgNature = this.form.orgNature.split(',')
                            this.form.educationStage = this.form.educationStage.split(',')
                        })
                    } else {
                        addBooks(this.form).then(res => {
                            if (res.code == 200) {
                                this.$message.success('操作成功')
                                this.$router.back()
                            }
                        }).catch( err => {
                            this.form.orgNature = this.form.orgNature.split(',')
                            this.form.educationStage = this.form.educationStage.split(',')
                        })
                    }
                }
            })
        }
    }
}
</script>

<style scoped>
.formBox1 {
    height: 88%;
    overflow-y: auto;
}

.imgBox {
    width: 130px;
    height: 160px;
    border: 1px solid #808080;
    text-align: center;
    line-height: 10;
}

.avatar-uploader {
    height: 178px;
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
}

.avatar-uploader:hover {
    border-color: #409EFF;
}

.avatar-uploader-icon1 {
    font-size: 28px;
    color: #8c939d;
    width: 158px;
    height: 178px;
    line-height: 178px;
    text-align: center;
}

.avatar {
    width: 158px;
    height: 178px;
    display: block;
}
</style>