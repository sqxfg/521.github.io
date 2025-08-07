<!-- <template>
	<div class="backView">
		<backTop backTitle="谈心谈话详情"></backTop>
		<div class="app-container backfroundNone" style="position: relative">
			<div>
				<el-descriptions class="el-descriptions-style" border column="2">
					<div>
						<el-descriptions-item label="姓名 :">
							{{detailRow.visName}}
						</el-descriptions-item>
						<el-descriptions-item label="所属组织 :">
							{{detailRow.strName}}
						</el-descriptions-item>
						<el-descriptions-item label="性别 :">
							{{sex}}
						</el-descriptions-item>
						<el-descriptions-item label="谈话地点 :">
							{{detailRow.place}}
						</el-descriptions-item>
						<el-descriptions-item label="谈话时间 :">
							{{detailRow.communicateDate}}
						</el-descriptions-item>
						<el-descriptions-item label="心理状况 :">
							{{detailRow.mentalityStatus=='0'?'正常':'异常'}}
							<span v-if="detailRow.mentalityStatus=='1'">-</span>
							{{mentalityWarn}}
						</el-descriptions-item>
					</div>
				</el-descriptions>
			</div>
			<div class="margin_title">
				<span>谈话原因: </span>
				<div class="_talkContent">{{detailRow.reason}}</div>
			</div>
			<div class="margin_title">
				<span>谈话内容: </span>
				<div class="_talkContent">
					<editor v-model="detailRow.communicateText " :min-height="200" />
				</div>
			</div>
			<div class="margin_title" v-if="detailRow.uploadName">
				附件 :
				<div v-if="detailRow.uploadName" style="display: flex;flex-direction: column;align-items: self-start; ">
					<el-button size="small" type="primary" style="margin: 0;"
						v-for="(item,index) of detailRow.uploadName.split('#')" :key="index" link
						@click="downLoad(index)">{{item}}</el-button>
				</div>
				<span v-else>暂无</span>
			</div>
		</div>
	</div>
</template>

<script>
	export default {
		data() {
			return {

				mentalityWarn: '',
				sex: '',
				detailRow: "",
			}
		},
		methods: {
			downLoad(index) {

				window.open(this.detailRow.uploadFile.split("#")[index], '_self')
			},

		},
		mounted() {
			this.detailRow = JSON.parse(this.$route.query.detailRow)
			if (this.detailRow.sex == 0) {
				this.sex = "男"
			} else if (this.detailRow.sex == 1) {
				this.sex = "女"
			} else {
				this.sex = "未知"
			}
			if (this.detailRow.mentalityWarn) {
				if (this.detailRow.mentalityWarn == '1') {
					this.mentalityWarn = "轻度"
				} else if (this.detailRow.mentalityWarn == '2') {
					this.mentalityWarn = "中度"
				} else {
					this.mentalityWarn = "重度"
				}
			}

		}


	}
</script>
<style scoped>
	.margin_title {
		margin-top: 50px;
		font-size: 14px;
	}

	._talkContent {
		margin: 20px 0 20px 30px;
	}
</style> -->

<template>
	<div class="contentBox">
		<backTop backTitle="谈心谈话详情"></backTop>			
        <div class="heightBox">
            <div style="padding: 10px 5px;">
				<div class="tabBox">
                    <div class="tabBoxLeft">
                        <div class="lineBox"></div>
                        <div class="titleBox">基本信息</div>
                    </div>
                </div>
				<div class="topBox1">
					<el-descriptions class="el-descriptions-style" border column="2">
						<el-descriptions-item label="人员账号：">
							{{ detailRow.nickName }}
						</el-descriptions-item>
						<el-descriptions-item label="姓名：">
							{{ detailRow.visName }}
						</el-descriptions-item>
						<el-descriptions-item label="性别：">
							{{ sexName }}
						</el-descriptions-item>
						<el-descriptions-item label="人员类型：">
							{{ detailRow.visTypeLabel }}
						</el-descriptions-item>
						<el-descriptions-item label="所属组织：">
							{{ detailRow.strName }}
						</el-descriptions-item>
						<el-descriptions-item label="危险等级：">
							{{detailRow.mentalityStatusStr}}
						</el-descriptions-item>
					</el-descriptions>
				</div>
                <div class="tabBox">
                    <div class="tabBoxLeft">
                        <div class="lineBox"></div>
                        <div class="titleBox">谈话内容信息</div>
                    </div>
                </div>
                <div class="infoBox infoItem1">
                    <div class="infoItem">谈话时间：<span>{{detailRow.communicateDate}}</span></div>
                    <div class="infoItem">谈话地点：<span>{{detailRow.place}}</span></div>
                    <div class="infoItem">谈话原因：<span>{{detailRow.reason}}</span></div>
                    <div class="infoItem">谈话内容：<span>{{detailRow.communicateText}}</span></div>
                    <!-- <div class="infoItem">隐私设置：<span>{{detailRow.differentPlacesFlag == 1 ? '是' :'否'}}</span></div> -->
                    <div class="infoItem">
						附件 :
						<div v-if="detailRow.uploadName" style="display: flex;flex-direction: column;align-items: self-start; ">
							<el-button 
							size="small" 
							type="primary" 
							style="margin: 0;"
							v-for="(item,index) of detailRow.uploadName.split('#')" 
							:key="index" link
							@click="downLoad(index)">{{item}}</el-button>
						</div>
						<span v-else>暂无</span>
					</div>
                </div>
            </div>
        </div>
        <div class="btnBox" style="bottom: 0;">
            <el-button type="primary" @click="goBack">返回</el-button>
            <el-button type="primary" @click="addTalk">添加记录</el-button>
        </div>
    </div>
</template>

<script>
	import {getTalkDetail} from '@/api/crisis'
	import { getData } from "@/api/dictionaryTable";
	export default {
		data() {
			return {
				sexList: [],
				detailRow: "",
				sexName:''
			}
		},

		methods: {
			addTalk(){
				this.$router.push({
					path: "addTalk",
					name: "",
				});
			},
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
				getTalkDetail(data).then(res => {
					console.log(res);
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
	.topBox1{
		padding: 0 10px;
	}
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