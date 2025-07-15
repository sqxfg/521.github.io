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
                        <div :class="['typeBtn', 'SelbaccGreen']">正常  
                        </div>
                        <div :class="['typeBtn', 'Selnormal']">关注  
                        </div>
                        <div :class="['typeBtn', 'Selbaccyellow']">风险
                        </div>
                        <div :class="['typeBtn', 'SelbaccOrgin']">高危
                        </div>
                        <div :class="['typeBtn', 'SelbaccRed']">管控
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
.SelbaccGreen{
    background-color: #13CE66;
    border: 1px solid #13CE66;
	  color: #fff;
}
.Selbaccyellow{
    background-color: #FFC230;
    border: 1px solid #FFC230;
	  color: #FFF;
}
.SelbaccOrgin{
    background-color: #EE913A;
    border: 1px solid #EE913A;
	  color: #FFF;
}
.SelbaccRed{
    background-color: #FB4D4F;
    border: 1px solid #FB4D4F;
	  color: #FFF;
}
.Selnormal{
    background-color: #3794FE;  
    border: 1px solid #3794FE;
    color:#fff
}
</style>