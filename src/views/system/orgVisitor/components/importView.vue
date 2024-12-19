<template>
    <div class="backView">
        <backTop backTitle="导入人员数据"></backTop>
        <div class="app-container backfroundNone">
            <div style="padding-top: 55px">
                <el-steps :space="800" :active="active" align-center>
                    <el-step title="下载模板"></el-step>
                    <el-step title="导入数据"></el-step>
                    <el-step title="完成"></el-step>
                </el-steps>
                <div v-if="active == 1" class="stepView ">
                    <div class="textView">
                        <div>
                            1、数据导入时请仔细核对您导入的用户信息；
                        </div>
                        <div>
                            2、根据模板提示必填字段一定要补充完整；
                        </div>
                        <div>
                            3、导入时数据量越大导入时间越长，建议您拆分数据，多批次导入。
                        </div>
                    </div>
                </div>
                <div v-if="active == 2" class="stepView ">

                    <div class="textView " v-if="showProgress">
                        <div>{{fileName}}</div>
                        <el-progress :percentage="progress"></el-progress>
                        <div>
                            正在为您导入请您稍等片刻~
                        </div>
                    </div>
                    <!-- <div v-else class="joinTask">
                        导入人员是否要加入到该组织的测评活动?
                        <el-switch v-model="joinTask"
                            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" />
                    </div> -->
                </div>
                <div v-if="active == 3" class="stepView " style="padding-top: 50px;">
                    <div class="active3Style">
                        <div>
                            {{msg}}
                        </div>
                        <el-button size="small" type="primary" link @click="getVisVal">下载失败数据
                        </el-button>
                    </div>
                    <el-table :data="tableData" border stripe ref="TABLE" v-if="tableData.length>0">
                        <el-table-column type="selection" width="55" reserve-selection />
                        <el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
                            width="100" />
                        <el-table-column prop="visitorName" label="姓名" show-overflow-tooltip />
                        <el-table-column prop="nickName" label="人员账号" show-overflow-tooltip v-if="specification=='4'" />
                        <el-table-column prop="phonenumber" label="手机号" show-overflow-tooltip
                            v-if="specification=='2'" />
                        <el-table-column prop="identity" label="身份证号" show-overflow-tooltip v-if="specification=='3'" />
                        <el-table-column prop="sex" label="性别" show-overflow-tooltip>
                            <template #default="scope">
                                <div v-for="item of sexList">
                                    <div v-if="scope.row.sex == item.dictValue">
                                        {{ item.dictLabel }}
                                    </div>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="strName" label="组织名称" show-overflow-tooltip />
                        <el-table-column prop="birthday" label="出生日期" show-overflow-tooltip />
                        <el-table-column prop="visTypeLabel" label="人员类型" show-overflow-tooltip />
                        <el-table-column prop="nation" label="民族" show-overflow-tooltip>
                            <template #default="scope">
                                <div v-for="item of nationList">
                                    <div v-if="scope.row.nation == item.dictValue">
                                        {{ item.dictLabel }}
                                    </div>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="health" label="健康状况" show-overflow-tooltip>
                            <template #default="scope">
                                <div v-for="item of healthList">
                                    <div v-if="scope.row.health == item.dictValue">
                                        {{ item.dictLabel }}
                                    </div>
                                </div>
                            </template>
                        </el-table-column>

                        <el-table-column prop="note" label="错误原因" show-overflow-tooltip />
                    </el-table>
                    <!-- 到了第三步存取错误数据 存取步骤 active的值 如果点了第三步的按钮 那么删除 -->
                </div>

                <!-- 按钮 -->
                <div class="btnBox" v-if="active==1">
                    <el-button type="primary" @click="downLoadFun">下载模板</el-button>
                    <el-button type="primary" @click="next" class="margin_f_20">下一步</el-button>
                </div>
                <div class="btnBox" v-if="active==2">
                    <el-button v-if="showProgress" type="primary" @click="backTop('1')">后台导入</el-button>
                    <!--  -->
                    <el-upload v-if=" !showProgress" ref="uploadRef" :show-file-list="false" class="upload-demo"
                        :headers="uploadData.headers" :action="uploadData.url" :on-progress="handleFileUploadProgress"
                        :on-success="handleFileSuccess" accept=".xlsx">
                        <el-button type="primary">上传导入数据</el-button>
                    </el-upload>
                </div>
                <div class="btnBox" v-if="active==3">
                    <el-button type="primary" @click="backTop">导入完成</el-button>
                    <el-button type="primary" @click="backTop" class="margin_f_20">重新导入</el-button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    import {
        getToken,
        getTenantName,
        getStorage,
        setStorage,
        removeStorage,
    } from "@/utils/auth";
    import {
        getData
    } from "@/api/dictionaryTable";


    export default {
        data() {
            return {
                active: 1,
                joinTask: false,
                progress: 0,
                fileName: "",
                showProgress: false,
                uploadData: {
                    // 是否显示弹出层（用户导入）
                    open: false,
                    // 弹出层标题（用户导入）
                    title: "",

                    // 是否更新已经存在的用户数据
                    updateSupport: 0,
                    // 设置上传的请求头部
                    headers: {
                        Authorization: "Bearer " + getToken(),
                        Tenantname: getTenantName(),
                    },
                    // 上传的地址
                    url: import.meta.env.VITE_APP_BASE_API + "/system/orgVisitor/importData/" + getStorage("orgId"),
                },
                downLoadUrl: "system/orgVisitor/importTemplate", //模板下载地址
                tableData: [],
                msg: "",
                sexList: [],
                specification: "",
                nationList: "",
                healthList: "",
            };
        },
        mounted() {
            this.specification = getStorage("specification")
            //性别
            getData("sys_user_sex").then((res) => {
                this.sexList = res.data;
            });
            //民族
            getData("org_nation").then((res) => {
                this.nationList = res.data;
            });
            //健康状态
            getData("sys_health").then((res) => {
                this.healthList = res.data;
            });

            if (getStorage("visImportData")) {
                this.tableData = JSON.parse(getStorage("visImportData"))
            }
            if (getStorage("visActive")) {
                this.active = Number(getStorage("visActive"))
            }

            if (getStorage("visMsg")) {
                this.msg = getStorage("visMsg")
            }
        },
        methods: {
            getVisVal() {
                let d = new Date();
                let str = "";
                str += d.getFullYear() + "-"; //获取当前年份
                str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
                str += d.getDate() + " ";

                this.download(
                    "system/orgVisitor/exportVisitorError", this.tableData,
                    `人员列表${str}.xlsx`, "1"
                ).then((res) => {

                });

            },
            indexMethod(index) {
                return (
                    (1 - 1) * 1 + index + 1
                );
            },

            /**文件上传中处理 */
            handleFileUploadProgress(event, file, fileList) {
                
            
                    
                    

            },

            /** 文件上传成功处理 */
            handleFileSuccess(response, file, fileList) {
                
                if (response.code == '500') {
                    this.$message({
                        message: response.msg,
                        type: 'error'
                    });
                    return false
                }
                this.fileName = file.name
                this.showProgress = true
                setTimeout(() => {
                    this.progress = 50;
                    setTimeout(res => {
                        this.progress =  100;
                        this.$message({
                            message: `人员数据导入完成`,
                            type: 'success'
                        });
                    }, 3000)
                }, 1000)
                let data = response.data.data
                this.msg = response.data.msg
                if (data) {
                    data.forEach(item => {
                        if (item.createBy) {
                            this.tableData.push(item)
                        }
                    })

                    setTimeout(res => {
                        this.active = 3
                        setStorage("visImportData", JSON.stringify(this.tableData))
                        setStorage("visMsg", this.msg)
                        setStorage("visActive", 3)
                        // 保存接口返回的错误数据+active
                    }, 5000)
                } else {
                    setTimeout(res => {
                        this.active = 3
                    }, 5000)
                }


            },
            next() {
                this.active = 2
            },
            downLoadFun() {
                if (getStorage("specification") == '3') {
                    window.open(
                        "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E4%BA%BA%E5%91%98%E5%AF%BC%E5%85%A5%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%88%203%28%E8%BA%AB%E4%BB%BD%E8%AF%81%E5%8F%B7%29.xlsx",
                        "_self"
                    );
                } else if (getStorage("specification") == '4' || getStorage("specification") == '5') {
                    window.open(
                        "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E4%BA%BA%E5%91%98%E5%AF%BC%E5%85%A5%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%884%E3%80%815%20%28%E8%87%AA%E5%AE%9A%E4%B9%89%E4%BA%BA%E5%91%98%E8%B4%A6%E5%8F%B7%29.xlsx",
                        "_self"
                    );
                } else if (getStorage("specification") == '0' || getStorage("specification") == '1') {
                    window.open(
                        "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E4%BA%BA%E5%91%98%E5%AF%BC%E5%85%A5%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%880%E3%80%811%20%28%E8%87%AA%E5%AE%9A%E4%B9%89%E5%89%8D%E7%BC%80%2B%E5%BA%8F%E5%88%97%29.xlsx",
                        "_self"
                    );
                } else if (getStorage("specification") == '2') {
                    window.open(
                        "https://dtxl.oss-cn-qingdao.aliyuncs.com/templates/%E4%BA%BA%E5%91%98%E5%AF%BC%E5%85%A5%E7%94%A8%E6%96%87%E4%BB%B6%E6%A8%A1%E7%89%88%202%28%E6%89%8B%E6%9C%BA%E5%8F%B7%29.xlsx",
                        "_self"
                    );
                }


            },
            backTop(index) {
                if (index != '1') {
                    removeStorage("visImportData")
                    removeStorage("visMsg")
                    removeStorage("visActive")
                }
                // 删除存储数据和active
                this.$router.go(-1)
            }
        }
    }
</script>

<style scoped lang="scss">
    .joinTask {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 356px;
    }

    :deep(.el-step__icon) {
        width: 40px;
        height: 40px;
        font-size: 20px;
    }

    :deep(.el-step__title) {
        font-weight: 100 !important;
    }

    :deep(.el-step__line) {
        left: 60% !important;
        right: -40% !important;
        top: 20px !important;
    }

    .active3Style {
        display: flex;
        justify-content: space-between;
        margin-bottom: 20px;
        color: #333;
    }

    :deep(.el-scrollbar) {
        height: 500px;
        min-height: 100%;
    }



    .stepView {
        width: 70%;
        height: 550px;
        margin: 0 auto;
        padding-top: 100px;

        .textView {
            color: #333;
            height: 100px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;

        }
    }
</style>