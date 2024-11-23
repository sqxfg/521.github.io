<template>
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
</style>