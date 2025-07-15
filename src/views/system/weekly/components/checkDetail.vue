<template>
	<div class="backView">

		<backTop backTitle="周报详情"></backTop>
		<div class="app-container backfroundNone" style="position: relative">
			<div v-if="isWeek=='1'">
				<el-form ref="queryForm" :inline="true" class="_form" label-width="230px">
					<UniversalTitle :Title="'基本信息'"></UniversalTitle>
					<el-form-item label="周报编号 :">
						{{detailRow.reportCode}}
					</el-form-item>

					<UniversalTitle :Title="'周报内容'"></UniversalTitle>
					<el-form-item prop="educational" label="特别关注对象 : " v-if="detailRow.followStudent">
						<el-tooltip class="item" effect="dark" :content="detailRow.followStudent" placement="top-start">
							{{detailRow.followStudent}}&nbsp;
						</el-tooltip>
					</el-form-item>
					<el-form-item prop="educational" label="危机人员 : " v-if="detailRow.nickNames">
						<el-tooltip class="item" effect="dark" :content="detailRow.nickNames" placement="top-start">
							{{detailRow.nickNames}}&nbsp;
						</el-tooltip>
					</el-form-item>
					<el-form-item prop="crisisGrade" label="危机等级 : ">
						<div class="typeBtnBox">
							<div v-if="detailRow.crisisGrade == 0" :class="['typeBtn', 'SelbaccGreen' ]">正常  
							</div>
							<div v-if="detailRow.crisisGrade == 1"  :class="['typeBtn', 'Selnormal' ]">关注  
							</div>
							<div v-if="detailRow.crisisGrade == 2"  :class="['typeBtn', 'Selbaccyellow' ]">风险
							</div>
							<div v-if="detailRow.crisisGrade == 3"  :class="['typeBtn', 'SelbaccOrgin' ]">高危
							</div>
							<div v-if="detailRow.crisisGrade == 4"  :class="['typeBtn', 'SelbaccRed' ]">管控
							</div>
						</div>
					</el-form-item>
					<el-form-item prop="educational" label="提交时间 : ">
						{{detailRow.createTime}}
					</el-form-item>
					<div v-if="isStu=='1'">
						<el-form-item prop="remark" label="学生特殊情况说明 : ">
							<el-input v-model="detailRow.studentTrends" placeholder="请输入..." class="_textarea"
								maxlength="200" readonly type="textarea" />
						</el-form-item>
						<el-form-item prop="remark" label="本周心理工作总结 : ">
							<el-input v-model="detailRow.evaluation" placeholder="请输入..." class="_textarea"
								maxlength="200" readonly type="textarea" />
						</el-form-item>
					</div>
					<div v-else>
						<el-form-item prop="remark" label="本班级学生心理动向 : ">
							<el-input v-model="detailRow.studentTrends" placeholder="请输入..." class="_textarea"
								maxlength="200" readonly type="textarea" />
						</el-form-item>
						<el-form-item prop="remark" label="您对本班级学生心理健康的建议 : ">
							<el-input v-model="detailRow.psychologyAdvice" placeholder="请输入..." class="_textarea"
								maxlength="200" readonly type="textarea" />
						</el-form-item>
						<el-form-item prop="remark" label="您的经历及感悟 : ">
							<el-input v-model="detailRow.perception" placeholder="请输入..." class="_textarea"
								maxlength="200" readonly type="textarea" />
						</el-form-item>
						<el-form-item prop="remark" label="其他问题及建议 : ">
							<el-input v-model="detailRow.proposal" placeholder="请输入..." class="_textarea"
								maxlength="200" readonly type="textarea" />
						</el-form-item>
						<el-form-item prop="remark" label="您对自己的工作评价 : ">
							<el-input v-model="detailRow.evaluation" placeholder="请输入..." class="_textarea"
								maxlength="200" readonly type="textarea" />
						</el-form-item>
					</div>
				</el-form>
			</div>
			<div v-else>
				<el-form ref="queryForm" :inline="true" class="_form" label-width="230px">
					<UniversalTitle :Title="'基本信息'"></UniversalTitle>
					<el-form-item label="月报编号 :">
						{{detailRow.reportCode}}
					</el-form-item>

					<UniversalTitle :Title="'月报内容'"></UniversalTitle>
					<el-form-item prop="educational" label="特别关注对象 : ">
						<el-tooltip class="item" effect="dark" :content="detailRow.followStudent" placement="top-start">
							{{detailRow.followStudent}}&nbsp;
						</el-tooltip>
					</el-form-item>
					<el-form-item prop="educational" label="危机人员 : " v-if="detailRow.nickNames">
						<el-tooltip class="item" effect="dark" :content="detailRow.nickNames" placement="top-start">
							{{detailRow.nickNames}}&nbsp;
						</el-tooltip>
					</el-form-item>
					<el-form-item prop="crisisGrade" label="危机等级 : ">
						<div class="typeBtnBox">
							<div v-if="detailRow.crisisGrade == 0" :class="['typeBtn', 'SelbaccGreen' ]">正常  
							</div>
							<div v-if="detailRow.crisisGrade == 1"  :class="['typeBtn', 'Selnormal' ]">关注  
							</div>
							<div v-if="detailRow.crisisGrade == 2"  :class="['typeBtn', 'Selbaccyellow' ]">风险
							</div>
							<div v-if="detailRow.crisisGrade == 3"  :class="['typeBtn', 'SelbaccOrgin' ]">高危
							</div>
							<div v-if="detailRow.crisisGrade == 4"  :class="['typeBtn', 'SelbaccRed' ]">管控
							</div>
						</div>
					</el-form-item>
					<el-form-item prop="remark" label="※本班级学生心理动向 : ">
						<el-input v-model="detailRow.studentTrends" placeholder="请输入..." class="_textarea"
							maxlength="200" readonly type="textarea" />
					</el-form-item>
					<el-form-item prop="remark" label="您对本班级学生心理健康的建议 : ">
						<el-input v-model="detailRow.psychologyAdvice" placeholder="请输入..." class="_textarea"
							maxlength="200" readonly type="textarea" />
					</el-form-item>
					<el-form-item prop="remark" label="您的经历及感悟 : ">
						<el-input v-model="detailRow.perception" placeholder="请输入..." class="_textarea" maxlength="200"
							readonly type="textarea" />
					</el-form-item>
					<el-form-item prop="remark" label="其他问题及建议 : ">
						<el-input v-model="detailRow.proposal" placeholder="请输入..." class="_textarea" maxlength="200"
							readonly type="textarea" />
					</el-form-item>
					<el-form-item prop="remark" label="※您对自己的工作评价 : ">
						<el-input v-model="detailRow.evaluation" placeholder="请输入..." class="_textarea" maxlength="200"
							readonly type="textarea" />
					</el-form-item>
				</el-form>
			</div>
		</div>
	</div>
</template>

<script>
	import {
		getOrgTree
	} from "@/api/system/orgAnizational";
	import {getWeekMonday} from '@/api/crisis'
	export default {
		data() {
			return {
				isShow: false,
				orgTree: "",
				tableData: [],
				weekNumber: "",
				showVisitor: false,
				detailRow: "",
				isStu: "",
				isWeek: ""
			}
		},
		methods: {
			// 表格序号

			beforeClose() {
				this.$parent.checkDetail = false
			},


		},

		mounted() {
			this.isStu = this.$route.query.isStu
			this.isWeek = this.$route.query.isWeek
			getWeekMonday({id:this.$route.query.id}).then(res => {
				this.detailRow = res.data
			})
			//上级组织
			getOrgTree(localStorage.getItem("orgId")).then(res => {
				this.orgTree = res.data
			})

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