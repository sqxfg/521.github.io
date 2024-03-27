<template>
	<div class="allContent">
		<div class="_content">
			<div class="_top">
				<div class="scaleTitle">
					青少年心理测评活动报告
				</div>
				<el-form class="_form information " label-position="left">
					<el-form-item prop="userName" :label="item.label  " v-for="item of informationArr"
						class="form_item_content">
						<div class="item_content">
							{{item.value}}
						</div>
					</el-form-item>
				</el-form>
			</div>
			<div class="intriduce border">
				<div class="topIcon">活动引导</div>
				<div class="textStyle">
					《抑郁自评量表》（Self-RatingDepressionScale，SDS）是由美国杜克大学医学院的WilliamW.K.Zung于1965年编制的，是目前应用最广泛的抑郁自评量表之一，由20个陈述句组成，每一条目按1-4级评分。本量表为短程自评量表，评定时间跨度为最近一周，能有效地反映抑郁状态的有关症状及其严重程度和变化情况，可用于心理咨询中判断来访者的抑郁程度，也可特别应用于综合医院以发现抑郁症病人。
				</div>
			</div>
			<div class="_body">
				<div class="scaleName">症状自评量表（SCL-90）</div>
				<div class="intriduce border">
					<div class="topIcon">量表介绍</div>
					<div class="textStyle">
						《抑郁自评量表》（Self-RatingDepressionScale，SDS）是由美国杜克大学医学院的WilliamW.K.Zung于1965年编制的，是目前应用最广泛的抑郁自评量表之一，由20个陈述句组成，每一条目按1-4级评分。本量表为短程自评量表，评定时间跨度为最近一周，能有效地反映抑郁状态的有关症状及其严重程度和变化情况，可用于心理咨询中判断来访者的抑郁程度，也可特别应用于综合医院以发现抑郁症病人。
					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">量表说明</div>
					<div class="textStyle">
						《抑郁自评量表》（Self-RatingDepressionScale，SDS）是由美国杜克大学医学院的WilliamW.K.Zung于1965年编制的，是目前应用最广泛的抑郁自评量表之一，由20个陈述句组成，每一条目按1-4级评分。本量表为短程自评量表，评定时间跨度为最近一周，能有效地反映抑郁状态的有关症状及其严重程度和变化情况，可用于心理咨询中判断来访者的抑郁程度，也可特别应用于综合医院以发现抑郁症病人。
					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">测评信息</div>
					<div class="titleStyle">
						以下结果统计均以有效测评人数为准
					</div>
					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
							<el-table-column prop="value" label="量表名称" show-overflow-tooltip />
							<el-table-column prop="value" label="应测人数" show-overflow-tooltip />
							<el-table-column prop="value" label="实测人数" show-overflow-tooltip />
							<el-table-column prop="value" label="有效测评" show-overflow-tooltip />
							<el-table-column prop="value" label="无效测评" show-overflow-tooltip />
							<el-table-column prop="value" label="正常人数" show-overflow-tooltip />
							<el-table-column prop="value" label="正常率" show-overflow-tooltip />
							<el-table-column prop="value" label="预警人数" show-overflow-tooltip />
							<el-table-column prop="value" label="预警率" show-overflow-tooltip />
						</el-table>
					</div>
					<div class="titleStyle">
						男女生统计信息
					</div>
					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
							<el-table-column prop="value" label="量表名称" show-overflow-tooltip />
							<el-table-column prop="value" label="男生人数" show-overflow-tooltip />
							<el-table-column prop="value" label="男生占比" show-overflow-tooltip />
							<el-table-column prop="value" label="男生正常人数" show-overflow-tooltip />
							<el-table-column prop="value" label="男生预警人数" show-overflow-tooltip />
							<el-table-column prop="value" label="女生人数" show-overflow-tooltip />
							<el-table-column prop="value" label="女生占比" show-overflow-tooltip />
							<el-table-column prop="value" label="女生正常人数" show-overflow-tooltip />
							<el-table-column prop="value" label="女生预警人数" show-overflow-tooltip />
						</el-table>
					</div>
					<div class="titleStyle">
						无效测评处理建议：
					</div>
					<div class="titleStyle">
						当某个学生的测试结果无效时，建议学校采取以下措施来进一步对该学生进行评估和支持：
						1.帮助学生明确心理测评不是考试，答案没有对错之分，请同学们在答题时不要反复思考，也不要左顾右盼，更不必相互交流讨论，应该听从自己直觉的声音。心理普查中一定要根据你的第一反应来作答。
						2.心理测验中忌讳猜测如何才能拿到高分。猜测会使心理测验的结果不正确，老师需要告诉学生应该坦诚自己真实的情绪，自己目前是什么感受，就根据自己的感受来认真答题，才能让心理测评得出最真实，最可靠的结果，否则测评报告就失去了它应有的意义。
						3.重新安排测试。学校可以安排对该学生进行重新测试。重新测试可以帮助确定测试结果的准确性和可靠性，并排除测试过程中的可能误差。这可以通过与学生本人和相关专业人员（如心理咨询师、教育专家等）合作来完成。
						4.个别评估。除了重新测试，学校可以考虑进行更为个别化的评估。这可能包括针对该学生的综合测评、观察、访谈等方式，以便更全面地了解该学生的能力、特点和需求。个别评估将帮助学校更好地制定教育计划和支持措施。
						5.多元评估。为确保评估结果的全面性和客观性，学校可以采取多元评估的方式。除了量表测试，可以结合其他评估工具和方法，如实际表现评估、任务评估等，综合考虑学生的各方面能力和表现。这可以提供更全面和准确的评估结果，为制定适合学生的教育措施提供基础。
						6.社交和情绪支持。测试无效的学生可能面临心理压力和情绪困扰。学校可以提供专业的心理咨询服务，帮助学生调适情绪，增强心理韧性。此外，可以鼓励学生参与社交活动，与同学建立良好的人际关系，提供社会支持。
						7.施加外部奖惩。在与无效答题人员沟通得知，对方认为答题是无趣和没有意义的，则需要对其进行奖惩说明，以保障测试过程中保持较高的作答动机。如：在答题前向测试人员承诺，认真答题后会给与物质奖励或精神奖励；不认真答题将给与批评。
						8.承诺与反馈。在与无效答题人员沟通开导后，要求对方写下“我会认真读题，准确答题”的签名承诺书，并告知对方答题结束后第一时间向班主任或心理老师汇报个人答题情况（反馈此次答题数量、答题感受、关注题目说明等）。
						9.答题理解提升。为提升答题有效率的提升，不仅要从无效答题人员的答题动机方向进行引导，同时要考量该类人员的理解能力的因素，因此在与该类人员沟通时，要求对方陈述“答题引导语内容”，询问对方“对题目的理解”。若对方对题目的理解与常识认知不同，则需基于题目内容进行适当引导与解读。
						通过多角度、多层次的支持和跟进措施，学校可以更全面地支持测试无效的学生。关键在于理解学生的个体差异和需求，提供适合他们的教育和支持，帮助他们获得更好的学习和发展。
						备注：效度量表—A型行为类型问卷（TABP）、艾森克人格测验EPQ(成人版)、卡特尔16PF性格测试、明尼苏达多项人格测验（MMPI）、大学生人格问卷、中小学生心理健康量表。

					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">阳性检测状况统计表</div>

					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
							:span-method="objectSpanMethod">
							<el-table-column prop="value" label="总分" show-overflow-tooltip />
							<el-table-column prop="value" label="轻度预警" show-overflow-tooltip />
							<el-table-column prop="value" label="中度预警" show-overflow-tooltip />
							<el-table-column prop="value" label="重度预警" show-overflow-tooltip />
						</el-table>
					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">总分统计分析</div>

					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
							:span-method="objectSpanMethod">
							<el-table-column prop="value" label="总分" show-overflow-tooltip />
							<el-table-column prop="value" label="正常" show-overflow-tooltip />
							<el-table-column prop="value" label="轻度预警" show-overflow-tooltip />
							<el-table-column prop="value" label="中度预警" show-overflow-tooltip />
							<el-table-column prop="value" label="重度预警" show-overflow-tooltip />
							<el-table-column prop="value" label="总计" show-overflow-tooltip />
						</el-table>
					</div>

					<div>
						说明一：本测评结果从总分和因子分两方面来评估测试者的心理健康状况。咨询师可以从总分维度了解测试者基本心理健康情况，结合测试者在各因子分上的表现，提供针对性的帮助和辅导。
					</div>
					<div>
						说明二：量表总分不等于各因子分简单加和。
					</div>
				</div>

				<div class="intriduce border">
					<div class="topIcon">因子统计分析</div>

					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
							:span-method="objectSpanMethod">
							<el-table-column prop="value" label="总分" show-overflow-tooltip />
							<el-table-column prop="value" label="正常" show-overflow-tooltip />
							<el-table-column prop="value" label="轻度预警" show-overflow-tooltip />
							<el-table-column prop="value" label="中度预警" show-overflow-tooltip />
							<el-table-column prop="value" label="重度预警" show-overflow-tooltip />
							<el-table-column prop="value" label="总计" show-overflow-tooltip />
						</el-table>
					</div>
					<div>
						说明一：不同量表之间因预警分值的不同，预警程度(纬度)不同;
					</div>
					<div>
						说明二：同一量表内总分与因子分预警分值不同，预警程度(纬度)不同;。
					</div>
					<div>
						说明三：黄色预警:轻度;橙色预警:中度，红色预警:重度。
						不同表格因上述原因展示的预警程度(纬度)也不同。
					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">测评情况</div>
					<div class="textStyle">该量表主要测查测试群体在十个因子上的情况，十个因子各自的定义如下：</div>

					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
							:span-method="objectSpanMethod">
							<el-table-column prop="value" label="因子名称" show-overflow-tooltip />
							<el-table-column prop="value" label="设计题目" show-overflow-tooltip />
							<el-table-column prop="value" label="因子定义" show-overflow-tooltip />

						</el-table>
					</div>
					<div class="textStyle">所有题目选项详情统计如下：</div>
					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
							:span-method="objectSpanMethod">
							<el-table-column prop="value" label="题号" show-overflow-tooltip />
							<el-table-column prop="value" label="题目" show-overflow-tooltip />
							<el-table-column prop="value" label="选项" show-overflow-tooltip />
							<el-table-column prop="value" label="选项分数" show-overflow-tooltip />
							<el-table-column prop="value" label="选项人数" show-overflow-tooltip />
							<el-table-column prop="value" label="百分比" show-overflow-tooltip />
						</el-table>
					</div>
				</div>
			</div>
			<div class="_foot">
				<div class="intriduce border">
					<div class="topIcon">心理训练</div>
					<div v-for="p of 3" class="everyArticle">
						<div class="_left_img">
							<img class="images" src="../../../assets/images/bgImage/reportBG.png" alt="" srcset="">
						</div>
						<div class="articleContent">
							<div class="articleTitle">如何正确的看待心理健康</div>
							<div class="contentStyle">
								测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少...测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少...
							</div>
							<div class="love">
								<div class="iconBox">
									<img class="images" src="../../../assets/icons/love.png" alt="" srcset="">
								</div>
								<div>999</div>
							</div>
						</div>

					</div>

				</div>
				<div class="intriduce border">
					<div class="topIcon">专属推荐</div>
					<div v-for="p of 3" class="everyArticle">
						<div class="_left_img">
							<img class="images" src="../../../assets/images/bgImage/reportBG.png" alt="" srcset="">
						</div>
						<div class="articleContent">
							<div class="articleTitle">如何正确的看待心理健康</div>
							<div class="contentStyle">
								测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少...测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少...
							</div>
							<div class="love">
								<div class="iconBox">
									<img class="images" src="../../../assets/icons/love.png" alt="" srcset="">
								</div>
								<div>999</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="intriduce border remarks">
				<div class="topIcon">备注</div>
			</div>
		</div>
	</div>

</template>

<script>
	import {
		getWebGroupData,
		getWebSeparateData
	} from "@/api/system/orgTesttask";
	import {
		getTenantName
	} from '@/utils/auth'
	export default {
		data() {
			return {
				tableData: [{
					value: "原始分",

				}, {
					value: "标准分",

				}, {
					value: "标准分",

				}, {
					value: "标准分",

				}, {
					value: "标准分",

				}, {
					value: "标准分",

				}],
				factorList: ["冲动", "冲动2"],
				score: [
					["1", "2"],
					["3", "4"]
				],

				informationArr: [

				],
				templates: "",
				taskId: "",
				visitorId: "",
				scaleData: "",
				factorData: ""

			}
		},
		methods: {
			objectSpanMethod({
				row,
				column,
				rowIndex,
				columnIndex
			}) {
				if (columnIndex === 0) {
					if (rowIndex % 2 === 0) {
						return {
							rowspan: 2,
							colspan: 1
						};
					} else {
						return {
							rowspan: 0,
							colspan: 0
						};
					}
				}
			},
			getReport() {
				this.taskId = this.$route.query.taskId
				this.visitorId = this.$route.query.visitorId

				let data = {
					taskId: this.taskId,
					tenantName: getTenantName(),
					visitorId: this.visitorId
				}
				getWebGroupData(data).then(res => {
					console.log(res, "？？");
					this.scaleData = res.scaleData
					this.factorData = res.factorData
					this.templates = res.templates
				})

				this.informationArr = [{
					label: "测评负责人 :",
					value: this.templates.contactName
				}, {
					label: "组织 :",
					value: this.templates.strName
				}, , {
					label: "测评名称 :",
					value: this.templates.strName
				}, {
					label: "姓名 :",
					value: this.templates.visitorName
				}, {
					label: "测评用时 :",
					value: this.templates.testTime
				}, {
					label: "年龄  :",
					value: this.templates.age
				}, {
					label: "测评时间 :",
					value: this.templates.taskStartAndEndTime
				}, {
					label: "性别 :",
					value: this.templates.sex
				}, {
					label: "报告生成时间 :",
					value: this.templates.taskCreateTime
				}]
			}

		},
		mounted() {
			this.getReport()
		}
	}
</script>

<style scoped>
	.scaleName {
		font-size: 16px;
		font-weight: bold;
		width: 100%;
		height: 40px;
		line-height: 40px;
		text-align: center;
		background: #FF919266;
		margin-top: 20px;
	}

	.iconBox {
		width: 15px;
		height: 15px;
	}

	.love {
		display: flex;
		justify-content: space-around;
		width: 45px;
		align-items: center;
		margin-top: 10px;
	}

	.articleTitle {
		margin-bottom: 5px;
		font-size: 17px;
		font-weight: bold;
	}

	.contentStyle {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		width: 100%;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	.articleContent {
		width: 80%;
	}

	.everyArticle {
		display: flex;
		justify-content: space-around;
		margin-top: 10px;
	}

	._left_img {
		width: 120px;
		height: 100px;
		border-radius: 2px;
		overflow: hidden;
	}

	.images {
		width: 100%;
		height: 100%;
	}

	.margin_t_10 {
		margin-top: 10px;
	}

	.factorText {
		font-size: 13px;
	}

	.margin_f_10 {
		margin-left: 10px;
	}

	.factorTitle {
		width: 100%;
		background-color: #eb6100;
		border-radius: 30px;
		color: #fff;
		height: 30px;
		line-height: 30px;
		font: 14px;
		display: flex;
		justify-content: center;
		margin-top: 20px;
	}

	.factorContent {
		width: 100%;
		padding: 0 10px 20px 10px;
	}

	.everyOne {
		display: flex;
		width: 75px;
		justify-content: space-between;
		align-items: center;
	}

	._display_row {
		display: flex;
		justify-content: space-between;
		width: 280px;
	}

	.titleStyle {
		display: flex;
		justify-content: space-between;
	}

	.icon {
		width: 12px;
		height: 12px;
		border-radius: 50%;
	}

	.textStyle {
		text-indent: 30px;
	}

	.topIcon {
		width: 150px;
		height: 43px;
		background: rgba(255, 145, 146, 0.4);
		position: absolute;
		top: 7px;
		border-radius: 15px;
		color: rgba(255, 0, 27, 1);
		text-align: center;
		line-height: 54px;
		left: 50%;
		transform: translate(-50%, -50%);
		font-weight: 700;
	}

	.remarks {
		min-height: 400px !important;
	}

	.intriduce {
		width: 100%;
		min-height: 100px;
		padding: 15px;
		position: relative;
		border-radius: 20px;
		overflow: hidden;
		padding-top: 50px;
		margin-top: 20px;
		color: rgba(92, 92, 92, 1);
		font-size: 14px;

	}

	.form_item_content {
		margin-left: 20px;
		width: 250px;
		margin-bottom: 0px !important;
	}

	:deep(.el-form-item__label) {
		color: #fff !important;
		font-weight: 100;
	}

	._form {
		flex-wrap: wrap;
	}

	.information {
		width: 585px;
		height: 200px;
		font-size: 14px;
		border-radius: 10px;
		border: 1px dashed #fff;
		padding: 0;
		margin-top: 10px;
	}

	.border {
		border: 2px dashed #D2D2D2;
	}

	._top {
		width: 100%;
		height: 280px;
		background-image: url("@/assets/images/bgImage/reportBG.png");
		background-size: 100% 100%;
		padding: 20px;
		color: #fff;
		font-size: 20px;
	}

	._content {
		width: 50vw;
		padding: 10px;
		background-color: #fff;
		margin: 0 auto;
		height: 94vh;
		overflow-y: auto;
	}

	.allContent {
		width: 100%;
		background-color: #aaa;
		display: flex;
		justify-content: center;
	}
</style>