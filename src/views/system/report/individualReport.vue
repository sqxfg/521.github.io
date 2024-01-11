<template>
	<div class="allContent">
		<div class="_content">
			<div class="_top">
				<div class="scaleTitle">
					青少年心理测评活动报告
				</div>
				<el-form class="_form information " label-position="left">
					<el-form-item prop="userName" :label="item  " v-for="item of informationArr"
						class="form_item_content">
						<div class="item_content">
							7777
						</div>
					</el-form-item>
				</el-form>
			</div>
			<div class="_body">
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
					<div class="topIcon">测评结果</div>
					<div class="titleStyle">
						<div class="_display_row">
							<div>
								预警程度:重度预警
							</div>
							<div>
								效度判定:无效度判定
							</div>
						</div>
						<div class="_display_row">
							<div v-for="item of degree" class="everyOne">
								<div class="icon" :style="{'background-color':item.color}"></div>
								<div>{{item.value}}</div>
							</div>
						</div>
					</div>
					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe>
							<el-table-column prop="value" label="因子名称" show-overflow-tooltip />
							<el-table-column :label="item" show-overflow-tooltip v-for="(item,index) of factorList">
								<template #default="scope">
									{{score}}
								</template>
							</el-table-column>
						</el-table>
					</div>
					<div>
						提示：轻中重度参考值，仅作为测评人员在本次测评活动中心理健康状态的评估参考。
					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">因子分析</div>
					<div class="titleStyle" style="justify-content: end;">
						<div class="_display_row">
							<div v-for="item of degree" class="everyOne">
								<div class="icon" :style="{'background-color':item.color}"></div>
								<div>{{item.value}}</div>
							</div>
						</div>
					</div>
					<div class="factorContent">
						<div class="everyFactor" v-for="p of 1">
							<div class="factorTitle">
								<div class="margin_f_10">因子名称:冲动倾向</div>
								<div class="margin_f_10">得分:13.0</div>
								<div class="margin_f_10">因子结果:低分者</div>
							</div>
							<div class="factorText">
								<div class="margin_t_10">因子分析 :</div>
								<div>
									测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少，很不能满足自己的需要，或者很少能够找到亲密接近的他人，自己总是不被别人理解，时刻感觉到孤单。这种严重孤立的实际情况会使得您在生活中缺乏亲密感，很少与自己相爱的人在一起，对目前的生活状态很不满意，相对其他人而言，经常处在孤单的环境中。如果这种状况持续下去，会给您的工作和学习产生很大程度的影响，很可能时常感觉到自己形单影只，与关系密切的人产生隔阂，在需要的时候得不到亲切的关怀和帮助，情感的压力很大。
								</div>
								<div class="margin_t_10">指导建议 :</div>
								<div>
									测验结果表明被测试者在最近一段时间内具有相当程度的孤立状态，与最亲近的人之间情绪表达的氛围很不好，沟通交流的渠道很不畅通。您会觉得那些值得依赖和信任的亲密他人总是在疏远自己，他们与自己相处的时间在逐渐减少，很不能满足自己的需要，或者很少能够找到亲密接近的他人，自己总是不被别人理解，时刻感觉到孤单。这种严重孤立的实际情况会使得您在生活中缺乏亲密感，很少与自己相爱的人在一起，对目前的生活状态很不满意，相对其他人而言，经常处在孤单的环境中。如果这种状况持续下去，会给您的工作和学习产生很大程度的影响，很可能时常感觉到自己形单影只，与关系密切的人产生隔阂，在需要的时候得不到亲切的关怀和帮助，情感的压力很大。
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="intriduce border">
					<div class="topIcon">答题情况</div>
					<div class="titleStyle">
						<div class="_display_row" style="width: 380px;">
							该量表主要测查测试群体在十个因子上的情况，结果如下：
						</div>
						<div class="_display_row">
							<div v-for="item of degree" class="everyOne">
								<div class="icon" :style="{'background-color':item.color}"></div>
								<div>{{item.value}}</div>
							</div>
						</div>
					</div>
					<div>
						<el-table :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="orgId" border
							:tree-props="{children: 'children', hasChildren: 'hasChildren'}" stripe
							:span-method="objectSpanMethod">
							<el-table-column prop="value" label="分类" show-overflow-tooltip />
							<el-table-column prop="value" label="题号" show-overflow-tooltip />
							<el-table-column prop="value" label="题目" show-overflow-tooltip />
							<el-table-column prop="value" label="选项" show-overflow-tooltip />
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
		</div>
	</div>

</template>

<script>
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
					"测评负责人 :", "组织 :", "姓名 :", "测评用时 :", "年龄 :", "测评时间 :", "性别 :", "报告生成时间 :",
				],
				degree: [{
					color: "rgba(255, 199, 0, 1)",
					value: "轻度预警"
				}, {
					color: "rgba(235, 97, 0, 1)",
					value: "中度预警"
				}, {
					color: "rgba(255, 0, 27, 1)",
					value: "重度预警"
				}, ]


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
			}
		},
	}
</script>

<style scoped>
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
