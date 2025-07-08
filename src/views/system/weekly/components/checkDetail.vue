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
							<div v-if="detailRow.crisisGrade == 0" :class="['typeBtn', 'normal' ]">正常  
							</div>
							<div v-if="detailRow.crisisGrade == 1"  :class="['typeBtn', 'baccGreen' ]">关注  
							</div>
							<div v-if="detailRow.crisisGrade == 2"  :class="['typeBtn', 'baccyellow' ]">风险
							</div>
							<div v-if="detailRow.crisisGrade == 3"  :class="['typeBtn', 'baccOrgin' ]">高危
							</div>
							<div v-if="detailRow.crisisGrade == 4"  :class="['typeBtn', 'baccRed' ]">管控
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
<<<<<<< HEAD
					<el-form-item prop="educational" label="危机人员 : " v-if="detailRow.nickNames">
						<el-tooltip class="item" effect="dark" :content="detailRow.nickNames" placement="top-start">
							{{detailRow.nickNames}}&nbsp;
						</el-tooltip>
					</el-form-item>
					<el-form-item prop="crisisGrade" label="危机等级 : ">
						<div class="typeBtnBox">
							<div v-if="detailRow.crisisGrade == 0" :class="['typeBtn', 'normal' ]">正常  
							</div>
							<div v-if="detailRow.crisisGrade == 1"  :class="['typeBtn', 'baccGreen' ]">关注  
							</div>
							<div v-if="detailRow.crisisGrade == 2"  :class="['typeBtn', 'baccyellow' ]">风险
							</div>
							<div v-if="detailRow.crisisGrade == 3"  :class="['typeBtn', 'baccOrgin' ]">高危
							</div>
							<div v-if="detailRow.crisisGrade == 4"  :class="['typeBtn', 'baccRed' ]">管控
							</div>
						</div>
					</el-form-item>
=======
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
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