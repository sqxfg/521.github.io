<template>
    <div class="backView">
        <backTop backTitle="图书详情"></backTop>
        <div class="app-container backfroundNone">
            <div class="contentBox">
                <UniversalTitle :Title="'图书信息'"></UniversalTitle>
                <el-divider border-style="dashed" />
                <div style="padding-bottom: 20px;">
                    <div class="infoBox">
                        <div class="infoItem">图书名称：{{ dataDetail.name }}</div>
                        <div class="infoItem">图书作者：{{ dataDetail.author }}</div>
                        <div class="infoItem">发布终端：{{ dataDetail.softwareBrandStr }}</div>
                    </div>
                    <div class="infoBox">
                        <div class="infoItem">教育阶段：{{ dataDetail.stageStr }}</div>
                        <div class="infoItem">单位性质：{{ dataDetail.orgNatureStr }}</div>
                        <div class="infoItem">图书简介：{{ dataDetail.description }}</div>
                    </div>
                    <div class="infoBox">
                        <div class="infoItem">封面图片：
                            <img :src="dataDetail.picture" alt="" class="avatar">
                        </div>
                        <div class="infoItem">图书文件：
                            <a style="color: #409eff;" target="_blank" :href="dataDetail.fileContentUrl">{{  dataDetail.fileContentName  }}</a>
                        </div>
                    </div>
                </div>
                <!-- <UniversalTitle :Title="'章节信息'"></UniversalTitle> -->
                <!-- <el-row class="mb8" type="flex" justify="end">
                    <el-button type="primary" plain @click="handleAddFun">添加章节</el-button>
                </el-row>
                <el-table :data="tableNodeList" border v-loading="loading" style="width: 100%">
                    <template #empty>
                        <div class="empty-box">
                            <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
                            <p class="noData">暂无数据~</p>
                        </div>
                    </template>
                    <el-table-column type="selection" width="50" align="center" />
                    <el-table-column type="index" width="70" align="center" label="序号" />
                    <el-table-column prop="title" align="center" label="章节标题" />
                    <el-table-column prop="content" width="500" show-overflow-tooltip align="center" label="内容" />
                    <el-table-column prop="createTime" align="center" label="添加时间" />
                    <el-table-column label="操作" width="300">
                        <template #default="scope">
                            <el-button link size="small" type="primary" @click="handleLook(scope.row)">查看</el-button>
                            <el-button link size="small" type="primary" @click="handleEdit(scope.row)">编辑</el-button>
                            <el-button link size="small" type="primary" @click="handleDel(scope.row)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table> -->
            </div> 
        </div>
    </div>
</template>

<script>
import { getBooksDetail,getNodeList,delBooksContent } from '@/api/library';
    export default{
        data(){
            return{
                loading:false,
                tableNodeList:[],
                dataDetail:{}
            }
        },
        mounted() {
            this.getBookDetail()
            this.getBookNode()
        },
        methods:{
            openPdf(url){
                window.open(url)
            },
            getBookDetail(){
                getBooksDetail({id:this.$route.query.id}).then(res => {
                    this.dataDetail = res.data
                })
            },
            getBookNode(){
                getNodeList({booksId:this.$route.query.id}).then(res => {
                    this.tableNodeList = res.data
                })
            },
            handleAddFun(){
                this.$router.push(
                    {
                        path:'addNode',
                        query:{
                            id:this.$route.query.id,
                            type:'add'
                        }
                    }
                )
            },
            handleLook(row){
                this.$router.push(
                    {
                        path:'addNode',
                        query:{
                            id:row.id,
                            type:'detail'
                        }
                    }
                )
            },
            handleEdit(row){
                this.$router.push(
                    {
                        path:'addNode',
                        query:{
                            id:row.id,
                            type:'edit'
                        }
                    }
                )
            },
            handleDel(row){
                this.$confirm('确认删除该章节?', '提示', {
                    title:'删除章节',
                    confirmButtonText: '确认',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    delBooksContent({ids:row.id}).then(res => {
                        this.getBookNode()
                        this.$message.success('操作成功')
                    })
                }).catch(() => {});

            },
        }
    }
</script>

<style>
.fileNameBox:hover{
    color: #409eff;
}
.contentBox{
    height: 95%;
    overflow-y: auto;
}
.infoItem{
    min-width:28%;
    margin: 10px 0;
}
.infoBox{
    width: 100%;
    padding: 0 15px ;
    color: #666;
    font-size: 15px;
    display: flex;
    flex-wrap: wrap;
}
.avatar {
        width: 158px;
        height: 178px;
        display: block;
    }
</style>