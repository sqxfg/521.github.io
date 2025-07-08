<template>
    <div class="contentBox">
        <div class="tabBox">
            <div class="tabBoxLeft">
                <div class="lineBox"></div>
                <div class="titleBox">危机信息</div>
            </div>
        </div>
        <div class="infoBox">
            <div class="infoItem">危险等级：<span>关注</span></div>
            <div class="infoItem">入库来源：<span>关注</span></div>
            <div class="infoItem">标签：<span>谈心谈话、心里记录、咨询记录、心理日记</span></div>
            <div class="infoItem">入库时间：<span>关注</span></div>
            <div class="infoItem">负责人：<span>关注</span></div>
            <div class="infoItem">操作账号：<span>关注</span></div>
        </div>
        <div class="tabBox">
            <div class="tabBoxLeft">
                <div class="lineBox"></div>
                <div class="titleBox">人员信息</div>
            </div>
        </div>
        <div class="infoBox">
            <div class="infoItem">人员姓名：<span>李想  </span></div>
            <div class="infoItem">人员账号：<span>zzj1638903667</span></div>
            <div class="infoItem">民族：<span>汉族</span></div>
            <div class="infoItem">人员类型：<span>学生</span></div>
            <div class="infoItem">性别：<span>男</span></div>
            <div class="infoItem">出生日期：<span>1997-1-19</span></div>
            <div class="infoItem">所属组织：<span>济南大学/经济管理系/250345班</span></div>
        </div>
        <div class="tabBox">
            <div class="tabBoxLeft">
                <div class="lineBox"></div>
                <div class="titleBox">家庭信息信息</div>
            </div>
        </div>
        <div class="infoBox">
            <div class="infoItem">家长姓名：<span>李想  </span></div>
            <div class="infoItem">与学生关系：<span>父亲</span></div>
            <div class="infoItem">联系方式：<span>16754345672</span></div>
            <div class="infoItem">现居住地址：<span>济南市章丘区圣经街道</span></div>
            <div class="infoItem">是否异地居住：<span>否</span></div>
            <div class="infoItem">家庭结构类型：<span>原生家庭</span></div>
            <div class="infoItem">兄弟姐妹数量：<span>6</span></div>
            <div class="infoItem">亲子关系评分：<span>亲密</span></div>
            <div class="infoItem">紧急联系人电话1：<span>13245367829</span></div>
            <div class="infoItem">紧急联系人电话2：<span>13245367829</span></div>
        </div>
        <div class="tabBox">
            <div class="tabBoxLeft">
                <div class="lineBox"></div>
                <div class="titleBox">其他信息</div>
            </div>
        </div>
        <div class="infoBox">
            <div class="infoItem">备注
                <span>李想李想李想李想李想李想李想李想李想李想李想李想李想李想
                    李想李想李想李想李想李想李想李想李想李想李想李想李想李想李
                    想李想李想李想李想李想李想李想李想李想李想李想李想李想李想  </span>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data(){
        return{

        }
    },
    methods:{
        
    }
}
</script>

<style>
.contentBox{
    height: calc(100vh - 230px);
    overflow-y: auto;
}
.infoItem{
    min-width:25%;
    margin: 30px 0;
}
.infoBox{
    width: 100%;
    display: flex;
    padding: 0 30px ;
    color: #999;
    font-size: 14px;
    flex-wrap: wrap;
}
.tabBox{
    padding: 10px;
    background-color: rgb(234, 233, 233);
}
.lineBox{
    width: 4px;
    height:20px;
    background-color: #3794FE;
    margin-right: 3px;
    border-radius: 3px;
}
.tabBoxLeft{
    display: flex;
    align-items: center;
}
.titleBox{
    color: #999;
    font-weight: 600;
}
</style>