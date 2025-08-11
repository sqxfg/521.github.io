<template>
    <div class="backView">
        <backTop backTitle="查看周报"></backTop>
        <div class="app-container backfroundNone" style="position: relative; padding-bottom: 5vw" >
            <el-descriptions
                :column="1"
                :size="size"
                label-align="right"
                direction="horizontal"
                :style="blockMargin"
            >
                <el-descriptions-item label="周报编号:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="关注对象:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="危机人员:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="危机等级:">
                    <div class="typeBtnBox">
                        <div :class="['typeBtn', 'normal']">正常  
                        </div>
                        <div :class="['typeBtn', 'baccGreen']">关注  
                        </div>
                        <div :class="['typeBtn', 'baccyellow']">风险
                        </div>
                        <div :class="['typeBtn', 'baccOrgin']">高危
                        </div>
                        <div :class="['typeBtn', 'baccRed']">管控
                        </div>
                    </div>
                </el-descriptions-item>
                <el-descriptions-item label="本部门人员的心理动向:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="您对本部门人员心理健康的建议:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="您的经历及感悟:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="其他问题及建议:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="您对自己工作的评价:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="发布时间:">{{  }}</el-descriptions-item>
                <el-descriptions-item label="上传附件:">
            
                </el-descriptions-item>
            </el-descriptions>
        </div>
    </div>
</template>

<script>
export default {
    data(){
        return{

        }
    }
}
</script>

<style>
.typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
}
.typeBtn{
    padding: 0 12px;
    border-radius: 5px;
    color: #fff;
    font-size: 12px;
    margin: 0 10px;
    cursor: pointer;
}
.baccGreen{
    background-color: rgb(25, 179, 11);
    border: 2px solid rgb(25, 179, 11);

}
.baccyellow{
    background-color: rgb(212, 202, 9);
    border: 2px solid rgb(212, 202, 9);
}
.baccOrgin{
    background-color: rgb(234, 143, 7);
    border: 2px solid rgb(234, 143, 7);
}
.baccRed{
    background-color: rgb(156, 9, 9);
    border: 2px solid rgb(156, 9, 9);
}
.normal{
    background-color: rgb(14, 195, 223);
    border: 2px solid rgb(14, 195, 223)
}
</style>