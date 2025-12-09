<template>
    <div class="backView">
        <backTop backTitle="添加章节"></backTop>
        <div class="app-container backfroundNone" style="padding: 0;padding-bottom: 115px;">
            <el-form class="formBox1">
                <div class="nodeItemBox" v-for="(item,index) in addNodeForm.chapterList">
                    <el-form-item prop="title" label="标题 : " class="nodeItemForm">
                        <el-input
                            :disabled="type == 'detail'"
                            v-model="item.title"
                            placeholder="请输入..."
                            class="inputWidth"
                            maxlength="50"
                            type="input"
                        />
                    </el-form-item>
                    <el-form-item prop="content" label="内容 : ">
                        <el-input
                            :disabled="type == 'detail'"
                            v-model="item.content"
                            :autosize="{ minRows: 6}"
                            placeholder="请输入..."
                            class="inputWidth"
                            maxlength="2000"
                            type="textarea"
                        />
                        <div class="delBtn">
                            <el-button type="danger" v-if="index > 0" size="mini" @click="delNode(index)">删除</el-button>
                        </div>
                    </el-form-item>
                </div>
                <div class="addNodeBtn" v-if="type == 'add'">
                    <el-button type="primary" @click="handleAddNode">添加章节</el-button>
                </div>
            </el-form> 
            <div class="btnBox aabox" v-if="type != 'detail'">
                <el-button @click="cancel('form')">取 消</el-button>
                <el-button type="primary" @click="submitForm('form')">保 存</el-button>
            </div>
        </div>
    </div>
</template>

<script>
import {addBooksContent,editBooksContent,getBooksContent} from '@/api/library'
    export default{
        data(){
            return{
                addNodeForm:{
                    booksId:this.$route.query.id,
                    chapterList:[
                        {
                            title:'',
                            content:''
                        }
                    ]
                },
                type:'add',
                nodeId:''
            }
        },
        mounted(){
            this.type = this.$route.query.type
            if(this.$route.query.type == 'detail' || this.$route.query.type == 'edit'){
                this.getNodeDetail(this.$route.query.id)
            }
        },
        methods:{
            getNodeDetail(id){
                getBooksContent({id:id}).then(res => {
                    this.nodeId = res.data.id
                    this.addNodeForm.chapterList[0].title = res.data.title
                    this.addNodeForm.chapterList[0].content = res.data.content
                })
            },
            handleAddNode(){
                this.addNodeForm.chapterList.push({title:'',content:''})
            },
            delNode (index){
                this.addNodeForm.chapterList.splice(index)
            },
            cancel(){
                this.$router.back()
            },
            submitForm(){
                this.addNodeForm.chapterList.forEach(item => {
                    if(item.title == ''){
                        this.$message.error('请输入章节标题') 
                        return
                    }
                    if(item.content == ''){
                        this.$message.error('请输入章节内容')
                        return
                    }
                })
                if(this.type == 'edit'){
                    let data = {
                        id:this.nodeId,
                        title:this.addNodeForm.chapterList[0].title,
                        content:this.addNodeForm.chapterList[0].content
                    }
                    editBooksContent(data).then(res =>{
                        if(res.code == 200){
                            this.$message.success('操作成功')
                            this.$router.back()
                        }
                    })
                }else {
                     addBooksContent(this.addNodeForm).then(res =>{
                        if(res.code == 200){
                            this.$message.success('操作成功')
                            this.$router.back()
                        }
                    })
                }

            }
        },
    }
</script>

<style>
.formBox1{
    height: 100%;
    overflow-y: auto;
}
.nodeItemBox{
    padding: 10px 80px;
    width: 70%;
    position: relative;
    /* margin:  0 auto; */
}
.inputWidth{
    width: 100%;
}
.titleBox{
    padding-bottom: 20px;
}
.nodeForm{
    
}
.addNodeBtn{
    padding: 0 80px;
}
.delBtn{
    position: absolute;
    top:-50px;
    right:-115px
}
.nodeItemForm{
    position: relative;
}
.aabox{
    background-color: #fff;
}
</style>