<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryFormRef" :inline="true" label-width="68px" class="_form"
            @submit.native.prevent>
            <el-form-item prop="title">
                <el-input v-model="queryParams.name" placeholder="请输入图书名称" clearable @keyup.enter="handleQuery"
                    style="width: 200px" />
            </el-form-item>
            <el-form-item prop="status">
                <el-select v-model="queryParams.status" placeholder="请选择状态">
                    <el-option
                        v-for="item in statusList"
                        :key="item.id"
                        :label="item.label"
                        :value="item.id"
                    />
                </el-select>
            </el-form-item>
            <el-form-item prop="pickerVal">
                <el-date-picker @change="pickerChange" v-model="queryParams.createTime" type="daterange" value-format="YYYY-MM-DD"
                    start-placeholder="添加时间" end-placeholder="添加时间" />
            </el-form-item>
            <el-form-item>
                <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
                <el-button icon="refresh" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>
        <el-row class="mb8">
            <el-button type="primary" plain @click="handleAddFun"  v-if="userType == '01'">添加图书</el-button>
            <el-button type="warning" :disabled="tableCheckedVal.length == 0" plain @click="handleBachStatus(1)">批量上架</el-button>
            <el-button type="warning" :disabled="tableCheckedVal.length == 0" plain @click="handleBachStatus(0)">批量下架</el-button>
        </el-row>
        <el-table :data="tableList" border v-loading="loading" style="width: 100%" @select="selectVal" @select-all="getSelectAllVal">
            <template #empty>
                <div class="empty-box">
                    <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
                    <p class="noData">暂无数据~</p>
                </div>
            </template>
            <el-table-column type="selection" width="50" align="center" />
            <el-table-column type="index" width="70" align="center" label="序号" />
            <el-table-column prop="name" show-overflow-tooltip  align="center" label="图书名称" />
            <el-table-column prop="description" width="500" show-overflow-tooltip align="center" label="图书简介">
            </el-table-column>
            <el-table-column prop="author" show-overflow-tooltip align="center" label="作者" />
            <el-table-column prop="createBy" show-overflow-tooltip  align="center" label="添加人" />
            <el-table-column prop="createTime" show-overflow-tooltip align="center" label="添加时间" />
            <el-table-column label="状态">
                <template #default="scope" v-if="userType != '01'">
                    {{ scope.row.flag == '0' ? '下架' : '上架' }}
                </template>
                <template #default="scope" v-else>
                    {{ scope.row.status == '0' ? '下架' : '上架' }}
                </template>
            </el-table-column>
            <el-table-column label="操作" width="300">
                <template #default="scope">
                    <el-button link size="small" type="primary" @click="handleLook(scope.row)">查看</el-button>
                    <el-button link size="small" type="primary" @click="handleEdit(scope.row)" v-if="userType == '01'">编辑</el-button>
                    <!-- <el-button link size="small" type="primary" @click="handleAddNode(scope.row)">添加章节</el-button> -->
                    <el-button link size="small" type="primary" v-if="scope.row.status == 0 && userType == '01'" @click="handleLaunch(scope.row,1)">上架</el-button>
                    <el-button link size="small" type="primary" v-if="scope.row.status == 1 && userType == '01'" @click="handleLaunch(scope.row,0)">下架</el-button>
                    <el-button link size="small" type="primary" v-if="scope.row.flag == 0 && userType != '01'" @click="handleLaunch(scope.row,1)">上架</el-button>
                    <el-button link size="small" type="primary" v-if="scope.row.flag == 1 && userType != '01'" @click="handleLaunch(scope.row,0)">下架</el-button>
                    <el-button link size="small" type="primary" @click="handleDel(scope.row)" v-if="userType == '01'">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
                    @pagination="getDataList" />
    </div>
</template>

<script>
import {launchBooks,getBookList,delBooks,batchlaunchBooks} from '@/api/library'
import {getStorage} from '@/utils/auth.js'
export default {
    data() {
        return {
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                createTime: '',
                name: '',
                status:'',
            },
            loading:false,
            tableList:[],
            tableCheckedVal:[],
            total:0,
            userType:getStorage('userType'),
            statusList:[
                {id:0,label:'下架'},
                {id:1,label:'上架'},
            ]
        }
    },
    mounted(){
        this.getDataList()
    },
    methods: {
        getDataList(){
            let data = {
                pageNum:this.queryParams.pageNum,
                pageSize:this.queryParams.pageSize,
                name:this.queryParams.name,
                beginTime:this.queryParams.createTime == '' ? '':this.queryParams.createTime[0],
                endTime:this.queryParams.createTime == '' ? '':this.queryParams.createTime[1],
                educationStage: this.userType == '01' ? '' : getStorage('stage'),
                orgNature:this.userType == '01' ? '' : getStorage('orgNature'),
            }
            console.log(data);
            if(this.userType == '01'){
                data.status = this.queryParams.status
            } else{
                data.flag = this.queryParams.status                
            }
            getBookList(data).then(res => {
                this.tableList = res.rows
                this.total = res.total
            })
        },
        pickerChange(val) {
            
        },
        handleQuery() {
          this.getDataList()  
        },
        resetQuery(){
            this.queryParams = {
                pageNum: 1,
                pageSize: 10,
                createTime: '',
                name: '',
                status:'',
            }
            this.getDataList()
        },
        handleAddFun() {
            this.$router.push(
                {
                    path:'addBooks',
                    query:''
                }
            )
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
        handleBachStatus(status) {
            if(this.tableCheckedVal.length == 0){
                this.$message.error('请选择图书！')
                return
            }
            let title = ''
            if(status == 0){
                title = '确认批量下架图书？'
            } else {
                title = '确认批量上架图书？'
            }
            let arr = []
            for(let i=0 ; i < this.tableCheckedVal.length; i++){
                arr.push(this.tableCheckedVal[i].id)
            }
            this.$confirm(title, '提示', {
                title:'确认',
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                if(this.userType == '01'){
                    let data = {
                        ids:arr.join(','),
                        status:status
                    }
                    launchBooks(data).then(res => {
                        this.getDataList()
                        this.$message.success('操作成功'); 
                    })
                } else {
                    let data = {
                        ids:arr.join(','),
                        flag:status
                    }
                    batchlaunchBooks(data).then(res => {
                        this.getDataList()
                        this.$message.success('操作成功'); 
                    })
                }
                this.tableCheckedVal = []
            }).catch(() => {});
        },
        handleLook(row){
            this.$router.push({
                path:'bookDetail',
                query:{
                    id: row.id
                }
                
            })
        },
        handleEdit(row){
            this.$router.push(
                {
                    path:'addBooks',
                    query:{
                        id:row.id
                    }
                }
            )
        },
        handleAddNode(row){
            this.$router.push(
                {
                    path:'addNode',
                    query:{
                        id:row.id,
                        type:'add'
                    }
                }
            )
        },
        //上下架
        handleLaunch(row,status){
            let title = ''
            if(status == 1){
                title = '确认上架该图书？'
            } else {
                title = '确认下架该图书？'
            }
            this.$confirm(title, '提示', {
                title:'确认',
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                if(this.userType == '01'){
                    let data = {
                        ids:row.id,
                        status:status
                    }
                    launchBooks(data).then(res => {
                        this.getDataList()
                        this.$message.success('操作成功'); 
                    })
                } else {
                    let data = {
                        ids:row.id,
                        flag:status
                    }
                    batchlaunchBooks(data).then(res => {
                        this.getDataList()
                        this.$message.success('操作成功'); 
                    })
                }
                this.tableCheckedVal = []
            }).catch(() => {});
        },
        handleDel(row){
            this.$confirm('确认删除该图书?', '提示', {
                    title:'删除图书',
                    confirmButtonText: '确认',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    let data = {
                        ids:row.id,
                    }
                    delBooks(data).then(res => {
                        this.getDataList()
                        this.$message.success('操作成功'); 
                    })

                }).catch(() => {});
        },
    }
}
</script>