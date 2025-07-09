<template>
    <div class="backView" style="height: 100%;">
         <backTop backTitle="危机档案"></backTop>
         <div class="app-container1 backfroundNone">
             <el-tabs v-model="activeName">
                <el-tab-pane label="干预流程" name="first">
                    <div>
                        <process></process>
                    </div>
                </el-tab-pane>
                <el-tab-pane label="基本信息" name="second">
                    <div style="height: 90%;overflow-y: auto;">
                        <baseInfo></baseInfo>
                    </div>
                </el-tab-pane>
            </el-tabs>
            <div class="btnBox1">
                <el-button @click="cancel">取 消</el-button>
                <el-button type="danger" @click="refuse">审核不通过</el-button>
                <el-button type="primary" @click="agree">审核通过</el-button>
            </div>
         </div>
    </div>
</template>

<script>
import process from '../components/left.vue'
import baseInfo from '../components/right.vue'
import {getStorage} from '@/utils/auth'
import {batchOutExamine} from '@/api/crisis'
export default {
    components:{
        process,baseInfo
    },
    data(){
        return{
           activeName:'first',
           handleData:JSON.parse(getStorage('tableCheckedVal'))
        }
    },
    methods:{
         agree(){
             this.$confirm('审核通过后该人员将解除所有的危机记录, 请确认是否出库?', '提示', {
                    title:'审核通过',
                    confirmButtonText: '同意出库',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    let data = {
                        ids:[this.handleData[0].id],
                        reviewStatus:5,
                    }
                    batchOutExamine(data).then(res => {
                        this.$message.success('审核成功!'); 
                        this.$router.go(-1)
                    })

                }).catch(() => {});
        },
        refuse(){
            this.$prompt('请输入审核不通过原因', '提示', {
                    title:'审核不通过',
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    inputValidator: (type) => {
                        if(type === null){
                            return false
                        }
                        return true
                    },
                    inputErrorMessage: '请输入审核不通过原因'
                }).then(({ value }) => {
                    let data = {
                        ids:[this.handleData[0].id],
                        reviewStatus:4,
                        outboundExamineReason:value
                    }
                    batchOutExamine(data).then(res => {
                        this.$message.success('审核成功!'); 
                        this.$router.go(-1)
                    })
                }).catch(() => {       
                });
        },
        cancel(){
            this.$router.go(-1)
        }
    }
}
</script>

<style>
.app-container1 {
  padding: 15px;
  width: 100%;
  height: calc(100vh - 50px) ;
  overflow-y: auto;
  position: relative;
  background-color: #fff;
}
.btnBox1 {
		height: 60px;
		line-height: 60px;
		/* padding: 0 10px; */
		box-shadow: -1.33px -5.33px 13.33px 0px rgba(0, 0, 0, 0.05);

		display: flex;
		align-items: center;
		color: #666;
		font-size: 15px;
		justify-content: center;
		position: absolute;
		width: 100%;
		left: 0%;
		bottom: 50px;
        background-color: #fff;
	}
</style>