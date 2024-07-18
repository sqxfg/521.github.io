<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="查看谈话" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent">
		<div>
			<el-form class="_everyForm" label-position="left">
				<el-form-item label="姓名 :">
					{{detailRow.visName}}
				</el-form-item>
				<el-form-item label="所属组织 :">
					{{detailRow.strName}}
				</el-form-item>

				<el-form-item label="性别 :">
					{{sex}}
				</el-form-item>
				<el-form-item label="谈话地点 :">
					{{detailRow.place}}
				</el-form-item>
				<el-form-item label="谈话时间 :">
					{{detailRow.communicateDate}}
				</el-form-item>
				<el-form-item label="心理状况 :">
					<!-- （0正常1异常） -->
					{{detailRow.mentalityStatus=='0'?'正常':'异常'}}
					<span v-if="detailRow.mentalityStatus=='1'">-</span>
					{{mentalityWarn}}
				</el-form-item>
				<el-form-item label="隐私设置 :" v-if="type=='0'">
					{{detailRow.privacyStatus=="1"?'否':'是'}}
				</el-form-item>
			</el-form>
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
		<div class="margin_title" v-if="type=='0'">
			附件 :
			<div v-if="detailRow.uploadName" style="display: flex;flex-direction: column;align-items: self-start; ">
				<el-button size="small" type="primary" style="margin: 0;"
					v-for="(item,index) of detailRow.uploadName.split('#')" :key="index" link
					@click="downLoad(index)">{{item}}</el-button>
			</div>
			<span v-else>暂无</span>
		</div>
	</el-drawer>
</template>

<script>
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	export default {
		data() {
			return {
				isShow: false,
				mentalityWarn: '',
				sex: '',
			}
		},

		components: {
			UniversalTitle,
		},
		props: ["checkDetail", "detailRow", "type"],
		methods: {
			downLoad(index) {

				window.open(this.detailRow.uploadFile.split("#")[index], '_self')
			},
			beforeClose() {
				this.$parent.checkDetail = false
			},
		},
		watch: {
			checkDetail(val) {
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

				console.log(this.detailRow, "detailRow");
				this.isShow = val
			}
		},

	}
</script>
<style scoped>
	.margin_title {
		margin-left: 48px;
		margin-top: 50px;
	}

	._talkContent {
		margin: 20px 0 20px 30px;
	}



	._everyForm {
		display: flex;
		justify-content: space-between;
		width: 80%;
		flex-wrap: wrap;
		margin-left: 50px;
	}

	._bodyContent {
		padding: 30px;

	}
</style>