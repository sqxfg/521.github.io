<template>
	<div class="backView">
		<backTop backTitle="查看信件"></backTop>
		<div class="app-container backfroundNone" style="position: relative">
			<div style="padding: 20px">
				<el-form label-width="100px" label-position="left">
					<el-row>
						<el-col :span="4" v-if="detailRow.equipmentName">
							<el-form-item label="设备名称 :">
								{{ detailRow.equipmentName }}
							</el-form-item>
						</el-col>
						<el-col :span="4">
							<el-form-item label="写信人姓名 :">
								{{ detailRow.visName }}
							</el-form-item>
						</el-col>
						<el-col :span="4">
							<el-form-item label="账号 :">
								{{ detailRow.account }}
							</el-form-item>
						</el-col>
						<el-col :span="4">
							<el-form-item label="所属组织 :">
								{{ detailRow.orgName }}
							</el-form-item>
						</el-col>
						<el-col :span="4">
							<el-form-item label="信件来源 :">
								{{ detailRow.softwareBrandName }}
							</el-form-item>
						</el-col>
						<el-col :span="4">
							<el-form-item label="添加时间 :">
								{{ detailRow.addTime }}
							</el-form-item>
						</el-col>
						<el-col :span="24">
							<el-form-item label="内容 :">
								{{ detailRow.mailboxContent }}
							</el-form-item>
						</el-col>
						<el-divider border-style="dashed" />
						<el-col :span="24" v-if="replytype == 0">
							<el-form-item label="回复 :">
								{{ detailRow.replyContent }}
							</el-form-item>
						</el-col>
						<el-col :span="16" v-if="replytype == 0"> </el-col>
						<el-col :span="4" v-if="replytype == 0">
							<el-form-item label="">
								{{ detailRow.replyTime }}
							</el-form-item>
						</el-col>
						<el-col :span="4" v-if="replytype == 0">
							<el-form-item label="">
								{{ detailRow.replyName }}
							</el-form-item>
						</el-col>
						<el-col :span="24" v-if="replytype == 1">
							<el-form-item label="回复 :">
								<el-input v-model="replyContent" type="textarea" :rows="6" placeholder="请输入回复内容" />
							</el-form-item>
						</el-col>
						<el-col :span="10" v-if="replytype == 1"> </el-col>
						<el-col :span="4" v-if="replytype == 1" style="margin-top: 40px">
							<el-form-item label="">
								<el-button type="primary" @click="reply">回复信件</el-button>
							</el-form-item>
						</el-col>
						<el-col :span="10" v-if="replytype == 1"> </el-col>
					</el-row>
				</el-form>
			</div>
		</div>
	</div>
</template>

<script>
	import {
		psychologicalReply,
	} from "@/api/system/mailbox";
	export default {
		data() {
			return {
				detailRow: {}, //详情数据
				replytype:"",
				replyContent: "",
			}
		},
		methods:{
			reply() {
				if (!this.replyContent) {
					this.$message.error("回复内容不能为空");
					return;
				} else {
					let data = {
						id: this.detailRow.id,
						replyContent: this.replyContent,
					};
					psychologicalReply(data).then((res) => {
						this.$message.success("回复成功");
						setTimeout(res=>{
							this.$router.go(-1)
						})
						
					});
				}
			},
		},
		mounted() {
			this.detailRow=JSON.parse(this.$route.query.detailRow) 
			this.replytype=this.$route.query.replytype
		}
	}
</script>

<style>
</style>