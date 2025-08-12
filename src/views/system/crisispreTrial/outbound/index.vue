<template>
    <div class="app-container" v-loading="showLoading" style="position: relative;">
        <div class="noOpen" v-if="showList">
            <img src="@/assets/icons/666667.png" alt="" style="width: 250px;height: 250px;">
            <div class="tipsBox">您暂未开启入库预审功能，你可以前往设置模块进行开启！</div>
            <div class="btngoBox">
                <div class="btnItem" @click="goStart">
                    前往开启
                </div>
            </div>
        </div>
        <div v-else>
            <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px" >
                <el-form-item prop="userName">
                    <el-input v-model="queryParams.userName" clearable placeholder="请输入危机人员/人员账号" class="_input" />
                </el-form-item>
                <el-form-item prop="strId">
                    <el-cascader :options="treeList" ref="cascader" @change="changeStr"
                    :props="{ checkStrictly: true, value: 'strId', label: 'strName' }" clearable placeholder="请选择所属组织"
                    v-model="queryParams.strId"></el-cascader>
                </el-form-item>
                <el-form-item prop="source">
                    <el-select placeholder="请选择入库来源" clearable v-model="queryParams.source">
                        <el-option v-for="(item,index) in sourceList" :key="index" :label="item.dictLabel" :value="item.dictValue" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="time">
                    <el-date-picker
                    v-model="queryParams.time"
                    type="date"
                    class="_inputWidth"
                    format="YYYY/MM/DD"
                    value-format="YYYY-MM-DD"
                    placeholder="请选择提交日期"
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" icon="Search" @click="search">搜索</el-button>
                    <el-button icon="refresh" @click="reset">重置</el-button>
                </el-form-item>
            </el-form>
            <el-row :gutter="10" class="mb8">
            </el-row>
            <div>
                <el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id" border
                    :tree-props="{children: 'children', hasChildren: 'hasChildren'}">
                    <template #empty>
                        <div class="empty-box">
                            <img class="noDataImage" src="@/assets/images/noData.png" alt="">
                            <p class='noData'>暂无数据~</p>
                        </div>
                    </template>
                    <el-table-column prop="name" label="危机人员" show-overflow-tooltip />
                    <el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
                    <el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
                    <el-table-column prop="visTypeLabel" label="人员类型" show-overflow-tooltip />
                    <el-table-column prop="sourceName" label="入库来源" show-overflow-tooltip />
                    <el-table-column prop="createTime" label="提交时间" show-overflow-tooltip />
                    <el-table-column prop="submittedBy" label="报送人" show-overflow-tooltip />
                    <el-table-column label="操作" width="250">
                        <template #default="scope">
                            <el-button size="small" type="primary" link @click="BatchInter(scope.row)">
                                预审
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
                    @pagination="getList" />
            </div>
        </div>
    </div>
</template>

<script>
import {getStorage,setStorage} from '@/utils/auth'
import {getCrisisSet,getOutRecordsList} from '@/api/crisis'
import {getStructure} from '@/api/system/structure'
import {getDicts} from '@/api/system/dict/data'
export default {
    data(){
        return{
            showList:false,
            showLoading:false,
            loading:false,
            queryParams:{
                pageNum:1,
                pageSize:10,
                userName:'',
                strId:'',
                source:'',
                time:''
            },
            strId:'',
            tableData:[],
            total:0,
            treeList:[],
            sourceList:[],
        }
    },
    mounted(){
        this.getCrisisSet()
        this.getSourceList()
        this.getTree()
    },
    methods:{
        getSourceList(){
			getDicts('crisis_source').then(res => {
				this.sourceList = res.data
			})
		},
        getTree(){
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
        BatchInter(row){
            setStorage('tableCheckedVal',JSON.stringify([row]))
			this.$router.push({
				path:'outboundInter',
				query:{id:row.crisisLibraryId}
			})
        },
        exportFile(){

        },
        search(){
            this.getList()
        },
        reset(){
            this.queryParams = {
                pageNum:1,
                pageSize:10,
                userName:'',
                strId:'',
                source:'',
                time:''
            }
            this.getList()
        },
        getList(){
            let data ={
                pageNum: this.queryParams.pageNum,
                pageSize: this.queryParams.pageSize,
                orgId: getStorage('orgId'),
                userName: this.queryParams.userName,
                source: this.queryParams.source,
                time: this.queryParams.time,
            }
            if (this.queryParams.strId) {
                data.strId = this.queryParams.strId[this.queryParams.strId.length - 1]
            }
            getOutRecordsList(data).then(res => {
                this.tableData = res.rows
                this.showList = false
                this.loading = false
                this.total = res.total

            })
        },
        getCrisisSet(){
            this.showLoading = true
            this.loading = true
            let orgId = getStorage('orgId')
            getCrisisSet(orgId).then(res => {
                if(res.data.outboundReviewFlag == '0'){
                    this.showList = true
                } else {
                    this.getList()
                }
                this.showLoading=false
            })
        },
        goStart(){
            this.$router.push({
                path:'/intervene/crisisSetting',
            })
        }
    }
}
</script>

<style>
.noOpen{
    height: 100%;
    display: flex;
    flex-direction:column;
    justify-content: center;
    align-items: center;
}
.tipsBox{
    font-size: 22px;
    color: #999;
}
.btngoBox{
    margin-top: 65px;
}
.btnItem{
    padding: 12px 100px;
    background-color: rgb(55, 148, 254);
    border-radius: 5px;
    color: #fff;
}   
</style>