<template>
    <div class="backView" style="height: 100%;">
         <backTop backTitle="危机档案"></backTop>
         <div class="app-container backfroundNone">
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
         </div>
    </div>
</template>

<script>
import process from './components/left.vue'
import baseInfo from './components/right.vue'
export default {
    components:{
        process,baseInfo
    },
    data(){
        return{
           activeName:'first' 
        }
    },
}
</script>

<style></style>