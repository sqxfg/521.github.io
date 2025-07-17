<template>
	    <div class="contentBox">
        <div class="topBox1">
            <div class="topBox">
                <div class="topBoxItem" style="margin-bottom: 20px;"> 
                    <div class="item-margin-left">姓名：{{ detailRow.visName }}</div>
                    <div class="item-margin-left">账号：{{detailRow.nickName}}</div>
                </div>
                <div class="topBoxItem1">
                    <div class="item-margin-left">所属组织：<span>{{detailRow.strName}}</span></div>
                    <div class="item-margin-left">性别：<span>{{sexName}}</span></div>
                    <div class="item-margin-left">人员类型：<span>{{detailRow.strName}}</span></div>
                    <div class="item-margin-left">生命体征：<span>{{detailRow.vitalSignsStatus == 0 ? '正常' : detailRow.vitalSignsStatus == 1 ? '异常':'死亡' }}</span></div>
                    <div class="item-margin-left">危险等级：<span>{{detailRow.grade == 1 ? '关注' : detailRow.grade == 2 ? "风险": detailRow.grade == 3 ? '高危' :'管控'}}</span></div>
                </div>
            </div>
        </div>
        <div class="heightBox">
            <div style="padding: 30px;">
                <div class="tabBox">
                    <div class="tabBoxLeft">
                        <div class="lineBox"></div>
                        <div class="titleBox">基本信息</div>
                    </div>
                </div>
                <div class="infoBox infoItem1">
                    <div class="infoItem">家长姓名：<span>{{detailRow.parentName ? detailRow.parentName : '--'}}</span></div>
                    <div class="infoItem">与危机人关系：<span>{{detailRow.parentType ? detailRow.parentType : '--'}}</span></div>
                    <div class="infoItem">联系方式：<span>{{detailRow.contactPhone ? detailRow.contactPhone : '--'}}</span></div>
                    <div class="infoItem">现居住地址：<span>{{detailRow.contactAddress ? detailRow.contactAddress: '--'}}</span></div>
                    <div class="infoItem">是否异地居住：<span>{{detailRow.differentPlacesFlag == 1 ? '是' :'否'}}</span></div>
                    <div class="infoItem">家庭结构类型：<span>{{detailRow.familyType == 0 ? '原生': detailRow.familyType == 1 ? '单亲': detailRow.familyType == 2 ? '重组':'留守'}}</span></div>
                    <div class="infoItem">兄弟姐妹数量：<span>{{detailRow.familNum}}</span></div>
                    <div class="infoItem">亲子评分关系：
						<span>
							{{detailRow.relationshipRating == 0 ? '亲密': detailRow.relationshipRating == 1 ? '一般':detailRow.relationshipRating == 2 ? '紧张' : "敌对"}}
						</span></div>
                    <div class="infoItem">紧急联系人电话1：
						<span>{{detailRow.emergencyContactOne ? detailRow.emergencyContactOne : '--'}}</span>
					</div>
                    <div class="infoItem">紧急联系人电话2：
						<span>{{detailRow.emergencyContactTwo ? detailRow.emergencyContactTwo : '--'}}</span>
					</div>
                </div>
                <div class="tabBox" style="margin-top: 30px;">
                    <div class="tabBoxLeft">
                        <div class="lineBox"></div>
                        <div class="titleBox">事件内容</div>
                    </div>
                </div>
                <div class="infoBox">
                    <div class="infoItem1">
                        <div class="infoItem">发生时间<span>{{detailRow.happenDate ? detailRow.happenDate : '--'}}</span></div>
                        <div class="infoItem">处理时间：<span>{{detailRow.conversationDate ? detailRow.conversationDate : '--'}}</span></div>
                        <div class="infoItem">相关人员：<span>{{detailRow.relevantUserName ? detailRow.relevantUserName : '--'}}</span></div>
                    </div>
                    <div class="infoItem">事件概述<span>{{detailRow.summary ? detailRow.summary : '--'}}</span></div>
                    <div class="infoItem">处理方案：<span>{{detailRow.programme ? detailRow.programme : '--'}}</span></div>
                    <div class="infoItem">处理结果：<span>{{detailRow.result ? detailRow.result :'--'}}</span></div>
                    <div class="infoItem">备注：<span>{{detailRow.remark ? detailRow.remark : '--'}}</span></div>
                    <div class="infoItem">
						附件 :
						<div v-if="detailRow.enclosureName" style="display: flex;flex-direction: column;align-items: self-start; ">
							<el-button size="small" type="primary" style="margin: 0;"
								v-for="(item,index) of detailRow.enclosureName.split('#')" :key="index" link
								@click="downLoad(index)">{{item}}</el-button>
						</div>
						<span v-else>暂无</span>
					</div>

                </div>
            </div>
        </div>
        <div class="btnBox" style="bottom: 0;">
            <el-button type="primary" @click="goBack">返回</el-button>
        </div>
    </div>
</template>

<script>
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getOrgTree
	} from "@/api/system/orgAnizational";
	import {getEventDetail} from '@/api/crisis'
	export default {
		data() {
			return {
				isShow: false,
				sexList: [],
				detailRow: "",
				sexName:''
			}
		},

		methods: {
			downLoad(index) {
				window.open(this.detailRow.uploadFile.split("#")[index], '_self')
			},
			goBack(){
            	this.$router.back()
        	},
			open() {
				//性别
				let data = {
					id:this.$route.query.id
				}
				getEventDetail(data).then(res => {
					this.detailRow = res.data
					if (this.detailRow.enclosureName) {
						this.detailRow.enclosureName = this.detailRow.enclosureName.split(",");
						this.detailRow.enclosure = this.detailRow.enclosure.split(",");
					}
					getData("sys_user_sex").then(res => {
						this.sexList = res.data
						this.sexList.forEach(item => {
							if(item.dictValue == this.detailRow.sex){
								this.sexName = item.dictLabel
							}
						})
					})
				})
				
			},
		},
		mounted() {
			this.open()
		}
	}
</script>
<style scoped>
	._textarea {
		width: 500px;
	}

	._form {
		display: flex;
		flex-direction: column;
		align-items: baseline;
	}

	._bodyContent {
		padding: 30px;

	}
	.heightBox{
    height: 76%;
    overflow-y: auto;
}
.item-margin-left{
    width: 20%;
	padding-right: 30px;
}
.topBox{
    width: 98%;
    background-color: rgb(252, 210, 159);
    margin: 0 auto;
    padding: 30px 80px;
    border-radius: 0 0 10px 10px;
}
.topBoxItem{
    display: flex;
}
.topBoxItem1{
    display: flex;
}
.contentBox{
    height:calc(100vh - 50px);
    overflow-y: auto;
    width: 100%;
    background-color: #fff;
    position: relative;
}
.infoItem{
    min-width:25%;
    padding: 30px 0 0 0;
}
.infoBox{
    width: 100%;
    padding: 0 30px ;
    color: #999;
    font-size: 14px;
    flex-wrap: wrap;
}
.infoItem1{
    display: flex;
}
.tabBox{
    padding: 10px;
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