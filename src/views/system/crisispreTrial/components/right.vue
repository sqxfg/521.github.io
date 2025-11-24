<template>
    <div class="contentBox">
        <UniversalTitle :Title="'危机信息'"></UniversalTitle>
        <el-divider border-style="dashed" />
        <div class="infoBox">
            <div class="infoItem">危险等级：<span>{{detailData.gradeLevelName}}</span></div>
            <div class="infoItem">入库来源：<span>{{detailData.sourceName}}</span></div>
            <div class="infoItem">标签：<span>{{detailData.labelName}}</span></div>
            <div class="infoItem">入库时间：<span>{{detailData.createTime}}</span></div>
            <div class="infoItem">负责人：<span>{{detailData.responsibleName ? detailData.responsibleName :'--'}}</span></div>
            <div class="infoItem">操作账号：<span>{{detailData.createBy}}</span></div>
        </div>
        <UniversalTitle :Title="'人员信息'"></UniversalTitle>
        <el-divider border-style="dashed" />
        <div class="infoBox">
            <div class="infoItem">人员姓名：<span>{{detailData.name}}  </span></div>
            <div class="infoItem">人员账号：<span>{{detailData.nickName}}</span></div>
            <div class="infoItem">民族：<span>{{detailData.nationName ? detailData.nationName : '--'}}</span></div>
            <div class="infoItem">人员类型：<span>{{detailData.visTypeLabel}}</span></div>
            <div class="infoItem">性别：<span>{{detailData.sex == 0 ? '男' : detailData.sex == 1 ? '女' : detailData.sex == 2 ? '未知' : '--'}}</span></div>
            <div class="infoItem">出生日期：<span>{{detailData.birthday ? detailData.birthday : '--'}}</span></div>
            <div class="infoItem">所属组织：<span>{{ detailData.strName }}</span></div>
        </div>
        <div class="tabBox iconBox">
            <UniversalTitle :Title="'家庭信息'"></UniversalTitle>
        </div>
        <div style="border-bottom: 1px dashed #dcdfe6;height: 1px;margin:10px"></div>
        <div class="infoBox">
            <div class="infoItem">家长姓名：
                <span>{{detailData.parentName ? detailData.parentName : '--'}}  </span>
            </div>
            <div class="infoItem">与危机人关系：
                <span>{{detailData.parentType ? detailData.parentType : '--'}} </span>
            </div>
            <div class="infoItem">联系方式：
                <span>{{detailData.contactPhone ? detailData.contactPhone : '--'}} </span>
            </div>
            <div class="infoItem">现居住地址：
                <span>{{detailData.contactAddress ? detailData.contactAddress : '--'}} </span>
            </div>
            <div class="infoItem">是否异地居住：
                <span>
                    {{detailData.differentPlacesFlag == null ? '--' : detailData.differentPlacesFlag == 0 ? '否' : '是'}} 
                </span>
            </div>
            <div class="infoItem">家庭结构类型：
                <span>{{(detailData.familyType == ''||detailData.familyType == null) ? '--' : detailData.familyType == 0 ? '原生家庭' : detailData.familyType == 1 ? '单亲' :detailData.familyType == 2 ? '重组':'留守'}} </span>
            </div>
            <div class="infoItem">兄弟姐妹数量：
                <span>{{detailData.familNum == null ? '--' : detailData.familNum}} </span>
            </div>
            <div class="infoItem">亲子关系评分：
                <span>{{(detailData.relationshipRating == ''||detailData.relationshipRating == null) ? '--' :detailData.relationshipRating == 0 ? '亲密' : detailData.relationshipRating == 1 ? '一般' :detailData.relationshipRating == 2 ? '紧张':'敌对'}} </span>
            </div>
            <div class="infoItem">紧急联系人电话1：
                <span>{{detailData.emergencyContactOne ? detailData.emergencyContactOne : '--'}} </span>
            </div>
            <div class="infoItem">紧急联系人电话2：
                <span>{{detailData.emergencyContactTwo ? detailData.emergencyContactTwo : '--'}} </span>
            </div>
        </div>
        <div class="tabBox iconBox">
            <UniversalTitle :Title="'其他信息'"></UniversalTitle>
        </div>
        <div style="border-bottom: 1px dashed #dcdfe6;height: 1px;margin:10px"></div>
        <div class="infoBox">
            <div class="infoItem">备注：
                <span>{{ detailData.remark ? detailData.remark : '--' }}</span>
            </div>
            <div class="infoItem">
                附件：
                <div
                    v-if="detailData.attachment"
                    style="
                    display: flex;
                    flex-direction: column;
                    align-items: self-start;
                    "
                >
                    <el-button
                    size="small"
                    type="primary"
                    style="margin: 0"
                    v-for="(item, index) of detailRow.attachmentName.split('#')"
                    :key="index"
                    link
                    @click="downLoad(index)"
                    >{{ item }}</el-button
                    >
                </div>
                <span v-else>暂无</span>
            </div>
        </div>
    </div>
</template>

<script>
import {getDEtailBase,editCrisisPerson} from '@/api/crisis'
import { getTenantName, getToken, getStorage } from "@/utils/auth";
export default {
    data(){
        return{
            detailData:{},
            isEdit1: true,
            isEdit2: true,
            form1:{
                parentName:'',
                parentType:'',
                contactPhone:'',
                contactAddress:'',
                differentPlacesFlag:'',
                familyType:'',
                familNum:'',
                relationshipRating:'',
                emergencyContactOne:'',
                emergencyContactTwo:'',
            },
            form2:{
                subsequentProcess:''
            },
        }
    },
    methods:{
        getData(){
            let id = this.$route.query.id
            getDEtailBase({id}).then( res => {
                this.detailData = res.data
            }).catch( err => {

            })
        },
        downLoad(index) {
            window.open(this.detailRow.attachment.split("#")[index], "_self");
        },
    },
    mounted(){
        this.getData()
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
    padding: 0 30px ;
    color: #666;
    font-size: 15px;
}
.tabBox{
    padding: 10px;
    /* background-color: rgb(234, 233, 233); */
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
    border-bottom: 1px dashed #dcdfe6;
}
.titleBox{
    color: #999;
    font-weight: 600;
}

.margin_title {
  margin-left: 48px;
  margin-top: 50px;
}
.iconBox{
    display: flex;
    justify-content: space-between;
}
.iconItem{
    padding-right: 30px;
}
</style>