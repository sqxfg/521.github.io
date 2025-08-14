<template>
    <div class="app-container" style="position: relative;">
        <div class="noOpen" v-if="showList">
            <img src="@/assets/icons/666667.png" alt="" style="width: 250px;height: 250px;">
            <div class="tipsBox">您暂未开启入库预审功能，你可以前往设置模块进行开启！</div>
            <div class="btngoBox">
                <div class="btnItem" @click="toSeting">
                    前往开启
                </div>
            </div>
        </div>
        <div v-else>
            <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
                <el-form-item prop="userName">
                    <el-input v-model="queryParams.userName" placeholder="请输入危机人员/人员账号" class="_input" />
                </el-form-item>
                <el-form-item prop="strId">
                    <el-cascader :options="treeList" ref="cascader" @change="changeStr"
                        :props="{ checkStrictly: true, value: 'strId', label: 'strName' }" clearable
                        placeholder="请选择所属组织" v-model="queryParams.strId"></el-cascader>
                </el-form-item>
                <el-form-item prop="source">
                    <el-select placeholder="请选择入库来源" v-model="queryParams.source">
                        <el-option v-for="(item, index) in sourceList" :key="index" :label="item.dictLabel"
                            :value="item.dictValue" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="status">
                    <el-select placeholder="请选择危机等级" v-model="queryParams.status">
                        <el-option label="正常" value="0" />
                        <el-option label="关注" value="1" />
                        <el-option label="风险" value="2" />
                        <el-option label="高危" value="3" />
                        <el-option label="管控" value="4" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="time">
                    <el-date-picker v-model="queryParams.time" type="date" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
                        placeholder="请选择提交时间" align="right">
                    </el-date-picker>
                </el-form-item>
                <el-form-item prop="reviewStatus">
                    <el-select placeholder="请选择预审状态" v-model="queryParams.reviewStatus">
                        <el-option label="全部" value="" />
                        <el-option label="入库预审中" value="1" />
                        <el-option label="入库预审通过" value="2" />
                        <el-option label="入库预审拒绝" value="6" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" icon="Search" @click="search">搜索</el-button>
                    <el-button icon="refresh" @click="reset">重置</el-button>
                </el-form-item>
            </el-form>
            <el-row :gutter="10" class="mb8">
                <el-col :span="1.5">
                    <el-button class="_btn" plain type="primary" @click="approvalClick">一键预审</el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button class="_btn" plain type="primary" @click="exportFile()">导出列表数据</el-button>
                </el-col>
            </el-row>
            <div>
                <el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id"
                    border :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" @select="selectVal"
                    @select-all="getSelectAllVal">
                    <template #empty>
                        <div class="empty-box">
                            <img class="noDataImage" src="@/assets/images/noData.png" alt="">
                            <p class='noData'>暂无数据~</p>
                        </div>
                    </template>
                    <el-table-column type="selection" width="55" reserve-selection />
                    <el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
                        width="60" />
                    <el-table-column prop="name" label="危机人员" show-overflow-tooltip width="100" />
                    <el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
                    <el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
                    <el-table-column prop="visTypeLabel" label="人员类型" show-overflow-tooltip />
                    <el-table-column prop="gradeLevelName" label="报送危机等级" show-overflow-tooltip width="120" />
                    <el-table-column prop="remark" label="入库原因" show-overflow-tooltip />
                    <el-table-column prop="sourceName" label="入库来源" show-overflow-tooltip />
                    <el-table-column prop="createTime" label="提交时间" show-overflow-tooltip width="180" />
                    <el-table-column prop="submittedBy" label="报送人" show-overflow-tooltip width="120" />
                    <el-table-column prop="submittedBy" label="预审状态" show-overflow-tooltip width="120">
                        <template #default="scope">
                            <div>
                                {{ scope.row.reviewStatus == 1 ? '预审中' : scope.row.reviewStatus == 2 ? '预审通过' :
                                    scope.row.reviewStatus == 6 ? '预审拒绝':''}}
                            </div>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column prop="scaleName" label="预审状态" show-overflow-tooltip /> -->
                    <el-table-column label="操作" width="150">
                        <template #default="scope">
                            <el-button size="small" type="primary" link @click="lookDetail(scope.row)">
                                查看
                            </el-button>
                            <el-button size="small" type="primary" v-if="scope.row.reviewStatus == 1" link
                                @click="BatchInter(scope.row)">
                                预审
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
                    @pagination="getList" />
            </div>
            <el-drawer :title="title" v-model="open" size="25%" @close="close" modal-class="custom-drawer-modal"
                class="el-drawer-pr">
                <div class="el-drawer-line"></div>
                <div class="contentBox">
                    <div class="contentItem">
                        <div v-if="title == '查看详情'">
                            <div class="detailItem">
                                <div>危机人员：</div>
                                <div>{{ showDetail.name }}</div>
                            </div>
                            <div class="detailItem">
                                <div>人员账号：</div>
                                <div>{{ showDetail.nickName }}</div>
                            </div>
                            <div class="detailItem">
                                <div>所属组织：</div>
                                <div>{{ showDetail.strName }}</div>
                            </div>
                            <div class="detailItem">
                                <div>人员类型：</div>
                                <div>{{ showDetail.visTypeLabel }}</div>
                            </div>
                            <div class="detailItem">
                                <div>入库来源：</div>
                                <div>{{ showDetail.sourceName }}</div>
                            </div>
                            <div class="detailItem">
                                <div>提交时间：</div>
                                <div>{{ showDetail.createTime }}</div>
                            </div>
                            <div class="detailItem">
                                <div>报送人：</div>
                                <div>{{ showDetail.submittedBy }}</div>
                            </div>
                            <div class="items">
                                <div class="typeBtnBox1">
                                    <span style="color: #666;font-size: 14px;">报送危机等级：</span>
                                    <div v-if="showDetail.gradeLevelName == '正常'" :class="['typeBtn', 'SelbaccGreen']">
                                        正常</div>
                                    <div v-if="showDetail.gradeLevelName == '关注'" :class="['typeBtn', 'Selnormal']">关注
                                    </div>
                                    <div v-if="showDetail.gradeLevelName == '风险'" :class="['typeBtn', 'Selbaccyellow']">
                                        风险</div>
                                    <div v-if="showDetail.gradeLevelName == '高危'" :class="['typeBtn', 'SelbaccOrgin']">
                                        高危</div>
                                    <div v-if="showDetail.gradeLevelName == '管控'" :class="['typeBtn', 'SelbaccRed']">管控
                                    </div>
                                </div>
                            </div>
                            <div class="items">
                                <div class="yuayin">入库原因：</div>
                                <div style="">
                                    {{ showDetail.remark }}
                                </div>
                            </div>
                        </div>
                        <div v-if="title == '预审'">
                            <div class="items">
                                <div>危机人员：</div>
                                <div>{{ showDetail.name }}</div>
                            </div>
                            <div class="items">
                                <div class="typeBtnBox1">
                                    <span style="color: #666;">危机等级：</span>
                                    <div v-if="showDetail.gradeLevelName == '正常'" :class="['typeBtn', 'SelbaccGreen']">
                                        正常</div>
                                    <div v-if="showDetail.gradeLevelName == '关注'" :class="['typeBtn', 'Selnormal']">关注
                                    </div>
                                    <div v-if="showDetail.gradeLevelName == '风险'" :class="['typeBtn', 'Selbaccyellow']">
                                        风险</div>
                                    <div v-if="showDetail.gradeLevelName == '高危'" :class="['typeBtn', 'SelbaccOrgin']">
                                        高危</div>
                                    <div v-if="showDetail.gradeLevelName == '管控'" :class="['typeBtn', 'SelbaccRed']">管控
                                    </div>
                                </div>
                            </div>
                            <div class="items">
                                <div class="yuayin">入库原因：</div>
                                <div style="">
                                    {{ showDetail.remark ? showDetail.remark : '--' }}
                                </div>
                            </div>
                        </div>
                        <div v-if="title == '批量预审'">
                            <div class="items">
                                <div style="min-width: 18%;">危机人员：</div>
                                <div class="peoBox">
                                    <div class="peoItem" v-for="item in tableCheckedVal" :key="item.id">{{ item.name }}
                                    </div>
                                    <div class="peoItem" style="color: red;">共计{{ tableCheckedVal.length }}人</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="proEditBox" v-if="title != '查看详情'">
                        <div class="proTitile">请选择你的审核等级，审核后点击确定即可</div>
                        <div>
                            <div class="typeBtnBox">
                                <span style="color: red;">*</span><span style="color: #666;">危机等级：</span>
                                <div @click="clickBtn('0')"
                                    :class="['typeBtn1', 'baccGreen', degreeType == 0 && 'SelbaccGreen']">正常
                                </div>
                                <div @click="clickBtn('1')"
                                    :class="['typeBtn1', 'normal', degreeType == 1 && 'Selnormal']">关注
                                </div>
                                <div @click="clickBtn('2')"
                                    :class="['typeBtn1', 'baccyellow', degreeType == 2 && 'Selbaccyellow']">
                                    风险
                                </div>
                                <div @click="clickBtn('3')"
                                    :class="['typeBtn1', 'baccOrgin', degreeType == 3 && 'SelbaccOrgin']">高危
                                </div>
                                <div @click="clickBtn('4')"
                                    :class="['typeBtn1', 'baccRed', degreeType == 4 && 'SelbaccRed']">管控
                                </div>
                            </div>
                            <div style="font-size: 12px;color: #999;padding-left: 100px;">
                                <div>危机等级将作为加入危机库的等级标识</div>
                                <div>若预审为正常，则这条数据记录为未入库</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div slot="footer" v-if="title != '查看详情'" class="el-drawer-btns">
                    <el-button @click="cancel">取 消</el-button>
                    <el-button type="primary" @click="submitForm">确 定</el-button>
                </div>
            </el-drawer>
        </div>
    </div>
</template>

<script>
import { getStorage } from '@/utils/auth'
import { getCrisisSet, getStoreRecordsList, storeExamine } from '@/api/crisis'
import { getStructure } from '@/api/system/structure'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getDicts } from '@/api/system/dict/data'
export default {
    data() {
        return {
            showList: false,
            loading: false,
            title: '',
            open: false,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                status: '',
                source: '',
                userName: '',
                reviewStatus: '',
                time: ''
            },
            tableCheckedVal: [],
            postTableChecked: [],
            tableData: [],
            total: 0,
            degreeType: 5,
            rules: {
                visId: [{
                    required: true,
                    message: "请选择危机等级",
                    trigger: "blur",
                },],
            },
            form: {

            },
            showDetail: {},
            treeList: [],
            sourceList: []
        }
    },
    mounted() {
        this.getCrisisSet()
        this.getTree()
        this.getSourceList()
    },
    methods: {
        getSourceList() {
            getDicts('crisis_source').then(res => {
                this.sourceList = res.data
            })
        },
        toSeting() {
            this.$router.push({
                path: "/intervene/crisisSetting",
            });
        },
        getTree() {
            let data = {};
            data.orgId = getStorage("orgId");
            if ("02" === getStorage("userType")) {
                data.userId = getStorage("userId");
                data.roleId = getStorage("roleId");
            }
            // 过滤掉已毕业、停用的组织
            data.status = "0";
            getStructure(data).then((res) => {
                this.treeList = res.data;
            });
        },
        changeStr(e) {
            this.$refs.cascader.togglePopperVisible(false);
        },
        close() {
            this.showDetail = {}
            this.postTableChecked = []
            this.degreeType = 5
            this.title = ''
        },
        lookDetail(row) {
            this.title = '查看详情'
            this.open = true
            this.showDetail = row
        },
        BatchInter(row) {
            this.title = '预审'
            this.open = true
            this.showDetail = row
            this.postTableChecked.push(row)
        },
        approvalClick() {
            if (this.tableCheckedVal.length == 0) {
                ElMessageBox.alert('你还未勾选需要预审的数据，请先勾选需要预审的数据后再次点击一键预审', '提醒', {
                    confirmButtonText: '确认',
                })
                return
            }
            this.title = '批量预审'
            this.open = true
        },
        exportFile() {
            if (this, this.tableCheckedVal.length == 0) {
                this.$message.error('请选择需要导出的数据')
                return
            }
            let arr = []
            this.tableCheckedVal.forEach(item => {
                arr.push(item.id)
            })
            this.download('/system/crisisInterventionRecords/export', { id: arr.join(',') }, `入库预审列表${new Date().getTime()}.xlsx`)
        },
        cancel() {
            this.open = false
        },
        submitForm() {
            if (this.degreeType == 5) {
                this.$message.error('请选择危机等级')
                return
            }
            if (this.title == '批量预审') {
                this.postTableChecked = this.tableCheckedVal
            }
            let arr = []
            this.postTableChecked.forEach(item => {
                arr.push(item.id)
            })
            let data = {
                ids: arr,
                status: this.degreeType,

            }
            if (this.title == '预审') {
                data.remark = this.postTableChecked[0].remark
                if (data.status == 0) {
                    data.reviewStatus = 4
                } else {
                    data.reviewStatus = 5
                }
            }
            storeExamine(data).then(res => {
                this.$message.success('操作成功')
                this.showDetail = {}
                this.tableCheckedVal = []
                this.open = false
                this.getList()

            })
        },
        search() {
            this.getList()
        },
        reset() {
            this.queryParams = {
                pageNum: 1,
                pageSize: 10,
                status: '',
                source: '',
                userName: '',
                reviewStatus:''
            }
            this.getList()
        },
        //单选操作
        selectVal(rows, row) {
            this.tableCheckedVal = rows
        },
        //全选
        getSelectAllVal(val) {
            if (val.length == 0) {
                this.tableCheckedVal = [];
            } else {
                this.tableCheckedVal = val;
            }
        },
        indexMethod(index) {
            return (
                (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
            );
        },
        clickBtn(type) {
            this.degreeType = type
        },
        getList() {
            let data = {
                pageNum: this.queryParams.pageNum,
                pageSize: this.queryParams.pageSize,
                orgId: getStorage('orgId'),
                userName: this.queryParams.userName,
                status: this.queryParams.status,
                source: this.queryParams.source,
                time: this.queryParams.time,
                reviewStatus:this.queryParams.reviewStatus
            }
            if (this.queryParams.strId) {
                data.strId = this.queryParams.strId[this.queryParams.strId.length - 1]
            }
            this.loading = true
            getStoreRecordsList(data).then(res => {
                this.tableData = res.rows
                this.total = res.total
                this.loading = false
                this.showList = false
            })
        },
        getCrisisSet() {
            let orgId = getStorage('orgId')
            getCrisisSet(orgId).then(res => {
                if (res.data.storeReviewFlag == '0') {
                    this.showList = true
                } else {
                    this.getList()
                }

            })
        },
    }
}
</script>

<style>
.peoBox {
    display: flex;
    flex-wrap: wrap;
}

.peoItem {
    padding-left: 15px;
}

.proTitile {
    color: #999;
}

.proEditBox {
    padding: 25px 15px;
    border: 1px dashed #ccc;
}

.typeBtnBox {
    display: flex;
    font-size: 14px;
    align-items: center;
    color: #606266;
    padding: 20px 0;
}

.typeBtnBox1 {
    display: flex;
    align-items: center;
    font-size: 14px;
    color: #606266;
}

.typeBtn {
    padding: 5px 12px;
    border-radius: 5px;
    color: #fff;
    font-size: 13px;
    cursor: pointer;
}

.typeBtn1 {
    padding: 5px 12px;
    border-radius: 5px;
    color: #fff;
    font-size: 13px;
    cursor: pointer;
}

.typeBtn1 {
    padding: 5px 8px;
    border-radius: 5px;
    color: #fff;
    font-size: 13px;
    margin: 0 10px;
    cursor: pointer;
}

.baccGreen {
    background-color: #B9FFD8;
    border: 1px solid #13CE66;
    color: #13CE66;
}

.SelbaccGreen {
    background-color: #13CE66;
    border: 1px solid #13CE66;
    color: #fff;
}

.baccyellow {
    background-color: #FFEFC8;
    border: 1px solid #FFC230;
    color: #FFC230;
}

.Selbaccyellow {
    background-color: #FFC230;
    border: 1px solid #FFC230;
    color: #FFF;
}

.baccOrgin {
    background-color: #FFCD9E;
    border: 1px solid #EE913A;
    color: #EE913A;
}

.SelbaccOrgin {
    background-color: #EE913A;
    border: 1px solid #EE913A;
    color: #FFF;
}

.baccRed {
    background-color: #FFBDBE;
    border: 1px solid #FB4D4F;
    color: #FB4D4F;
}

.SelbaccRed {
    background-color: #FB4D4F;
    border: 1px solid #FB4D4F;
    color: #FFF;
}

.normal {
    background-color: #CCE4FF;
    border: 1px solid #3794FE;
    color: #3794FE
}

.Selnormal {
    background-color: #3794FE;
    border: 1px solid #3794FE;
    color: #fff
}

.yuayin {
    /* min-width: 20%; */
}

.contentItem {
    padding: 20px 0;
}

.items {
    margin-bottom: 20px;
    display: flex;
    color: #666;
    font-size: 14px;
}

.noOpen {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.tipsBox {
    font-size: 22px;
    color: #999;
}

.btngoBox {
    /* display: flex; */
    margin-top: 65px;
}

.btnItem {
    padding: 12px 100px;
    background-color: rgb(55, 148, 254);
    border-radius: 5px;
    color: #fff;
    cursor: pointer;
}

.contentBox {
    height: 92%;
    overflow-y: auto;
    padding-right: 20px;
}

.detailItem {
    font-size: 14px;
    display: flex;
    /* padding: 20px 20px 10px 0; */
    padding-bottom: 20px;
    color: #666;
}
</style>