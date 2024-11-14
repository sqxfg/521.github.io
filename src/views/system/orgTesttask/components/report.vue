<template>
	<div class="allContent">
		<div>
			<div class="_btns">
				<el-button class="_btn" plain type="primary" @click="goExports()">导出</el-button>
				<el-button class="_btn" plain type="primary" @click="back()">返回</el-button>
			</div>
			<div class="_content">
				<div class="_top">
					<div class="scaleTitle">
						{{inspectName}}
					</div>
					<div class="inspectTitle">
						以下采集样本数量共计{{sampleNum}}个，通过对数据的分析对比生成以下T检验报告，报告数据仅供参考。
					</div>
					<el-form class="_form information " label-position="left">
						<el-form-item label="测评任务 : " v-for="item of orgTesttaskList" class="form_item_content">
							<div class="item_content">
								{{item.taskName}}
							</div>
						</el-form-item>
						<el-form-item label="测评时间 : " v-for="item of orgTesttaskList" class="form_item_content">
							<div class="item_content">
								{{item.taskStartAndEndTime}}
							</div>
						</el-form-item>
						<el-form-item label="生成账号 : " class="form_item_content">
							<div class="item_content">
								{{detail.createBy}}
							</div>
						</el-form-item>
						<el-form-item label="报告生成时间 : " class="form_item_content">
							<div class="item_content">
								{{convertMillisecondsToDateTime(detail.createTime)}}
							</div>
						</el-form-item>
					</el-form>
				</div>
				<div class="_body" v-for="(item,index) of inspectGroupList" :key="index">
					<div class="scaleName">{{item.groupName}}</div>
					<div class="intriduce border">
						<div class="topIcon">差异检验统计表</div>
						<div>
							<el-table :data="item.dataVal" border style="width: 100%" :span-method="arraySpanMethod">
								<!-- 自定义表头 -->
								<el-table-column label="差异检验统计表" prop="leftName"></el-table-column>
								<el-table-column :label="item.inspectSampleList[0].sampleName"
									prop="val1"></el-table-column>
								<el-table-column :label="item.inspectSampleList[1].sampleName"
									prop="val2"></el-table-column>
							</el-table>
						</div>
						<div class="msg">
							<p>检验的零假设H0：两个组之间没有显著差异</p>
							<p>H1：两个组之间有显著差异</p>
							<p>结论：按0.05水准拒绝H0，接受H1，即两个组在该项可能存在显著差异。（拒绝零假设为“是”时，即p ≤0.05时）</p>
							<p>结论：按0.05水准不能拒绝H0，即两个组在该项可能没有显著差异。（拒绝零假设为“否”时，即p＞0.05时）</p>
						</div>
					</div>
					<div class="intriduce border">
						<div class="topIcon">正态分布图</div>
						<div class="Echart">
							<v-chart class="chart"
								:option="getOptions(item.inspectSampleBasicsList[0].distribution)"></v-chart>
						</div>

					</div>
					<div class="intriduce border">
						<div class="topIcon">因子分析</div>
						<div class="titleStyle" style="justify-content: end;">

						</div>
						<div class="factorContent">
							<div class="everyFactor" v-for="(ITEM,INDEX) of item.factorVal">
								<div class="factorTitle">
									<div class="margin_f_10">因子名称:{{ITEM[0].factorName}}</div>
								</div>
								<div>
									<el-table :data="ITEM" border style="width: 100%" :span-method="arraySpanMethod">
										<!-- 自定义表头 -->
										<el-table-column label="差异检验统计表" prop="leftName"></el-table-column>
										<el-table-column :label="item.inspectSampleList[0].sampleName"
											prop="val1"></el-table-column>
										<el-table-column :label="item.inspectSampleList[1].sampleName"
											prop="val2"></el-table-column>
									</el-table>
								</div>
								<div class="msg">
									<p>检验的零假设H0：两个组之间没有显著差异</p>
									<p>H1：两个组之间有显著差异</p>
									<p>结论：按0.05水准拒绝H0，接受H1，即两个组在该项可能存在显著差异。（拒绝零假设为“是”时，即p ≤0.05时）</p>
									<p>结论：按0.05水准不能拒绝H0，即两个组在该项可能没有显著差异。（拒绝零假设为“否”时，即p＞0.05时）</p>
								</div>
								<div class="Echart">
									<v-chart class="chart"
										:option="getOptions(item.inspectSampleFactorList[INDEX].distribution)"></v-chart>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

		</div>
		<div class="_btns">
			<el-button class="_btn" plain type="primary" @click="goExports()">下载</el-button>
			<el-button class="_btn" plain type="primary" @click="back()">返回</el-button>
		</div>
	</div>
</template>

<script>
	import {
		getInspectList,
	} from "@/api/system/orgTesttask";
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth"
	export default {
		data() {
			return {
				inspectGroupList: "",
				orgTesttaskList: "", //测评信息
				sampleNum: "",
				detail: "",
				inspectName: "",
				option: {
					title: {
						text: '正态分布值'
					},
					tooltip: {
						trigger: 'axis'
					},
					legend: {
						data: ['正态分布值'],
					},
					grid: {
						left: '3%',
						right: '12%',
						bottom: '3%',
						containLabel: true
					},
					toolbox: {
						feature: {
							saveAsImage: {}
						}
					},
					xAxis: {
						type: 'category',
						boundaryGap: false,
						// data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
					},
					yAxis: {
						type: 'value',
					},
					series: [{
						type: 'line',
						smooth: true,
						data: [0.5, 1, 2, 3, 2, 1, 0.5],
						itemStyle: {
							color: 'rgba(255, 145, 146, 0.4)',

						},
					}, ]
				},

			}
		},
		methods: {
			convertMillisecondsToDateTime(ms) {
				let date = new Date(ms);
				let year = date.getFullYear();
				let month = ("0" + (date.getMonth() + 1)).slice(-2); // getMonth() returns 0-11, so we add 1
				let day = ("0" + date.getDate()).slice(-2);
				let hours = ("0" + date.getHours()).slice(-2);
				let minutes = ("0" + date.getMinutes()).slice(-2);
				let seconds = ("0" + date.getSeconds()).slice(-2);

				return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
			},
			getOptions(dataVal) {
				let val = []
				dataVal.forEach(item => {
					const basePart = item.toString().split('e')[0];
					// 提取小数点前的所有数字和小数点后的两位数字
					let TwoNum = basePart.split('.')[1] ? basePart.split('.')[1].substring(0, 2) : ""
					const extractedPart = basePart.split('.')[0] + "." + TwoNum;
					val.push(extractedPart)
				})
				let options = {
					title: {
						text: '正态分布值'
					},
					tooltip: {
						trigger: 'axis'
					},
					legend: {
						data: ['正态分布值'],
					},
					grid: {
						left: '3%',
						right: '12%',
						bottom: '3%',
						containLabel: true
					},
					toolbox: {
						feature: {
							saveAsImage: {}
						}
					},
					xAxis: {
						type: 'category',
						boundaryGap: false,
						// data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
					},
					yAxis: {
						type: 'value',
					},
					series: [{
						type: 'line',
						smooth: true,
						data: val,
						itemStyle: {
							color: 'rgba(255, 145, 146, 0.4)',
						},
					}, ]
				}
				return options
			},
			arraySpanMethod({
				row,
				column,
				rowIndex,
				columnIndex
			}) {
				if (rowIndex > 3 && columnIndex === 1) {
					// 第二列并且不是第一行，则合并成一列
					return {
						rowspan: 1,
						colspan: 2
					};
				}
			},
			getReport() {
				let data = {}
				data.orgId = getStorage('orgId')
				data.tenantName = getTenantName()
				data.id = this.$route.query.id
				getInspectList(data).then(res => {
					this.detail = JSON.parse(res.rows[0].inspectContent).taskInspect
					console.log(JSON.parse(res.rows[0].inspectContent).taskInspect, "？？？");
					this.orgTesttaskList = this.detail.orgTesttaskList
					this.inspectGroupList = this.detail.inspectGroupList
					let arr = ["样本数", "平均值", "标准差", "方差", "a显著性水平", "F值", "P值(F,双尾)", "t值", "p值(T,双尾)", "拒绝零假设"]
					this.inspectGroupList.forEach((item, idx) => {
						let dataVal = []
						arr.forEach((pp, index) => {
							let dataObj = {}
							dataObj.leftName = pp
							if (index == 0) {
								dataObj.val1 = item.inspectSampleList[0]['sampleNum']
								dataObj.val2 = item.inspectSampleList[1]['sampleNum']
							} else if (index == 1) {
								dataObj.val1 = item.inspectSampleList[0]['average']
								dataObj.val2 = item.inspectSampleList[1]['average']
							} else if (index == 2) {
								dataObj.val1 = item.inspectSampleList[0]['standardDeviation']
								dataObj.val2 = item.inspectSampleList[1]['standardDeviation']
							} else if (index == 3) {
								dataObj.val1 = item.inspectSampleList[0]['variance']
								dataObj.val2 = item.inspectSampleList[1]['variance']
							} else if (index == 4) {
								dataObj.val1 = "0.05(固定值)"
							} else if (index == 5) {
								dataObj.val1 = item.inspectSampleBasicsList[0]['fValue']
							} else if (index == 6) {
								dataObj.val1 = item.inspectSampleBasicsList[0]['fPValue']
							} else if (index == 7) {
								dataObj.val1 = item.inspectSampleBasicsList[0]['tValue']
							} else if (index == 8) {
								dataObj.val1 = item.inspectSampleBasicsList[0]['tPValue']
							} else if (index == 9) {
								dataObj.val1 = item.inspectSampleBasicsList[0]['hypothesis']
							}
							dataVal.push(dataObj)

						})
						item.dataVal = dataVal
						item.factorVal = []
						item.inspectSampleFactorList.forEach((ITEM, INDEX) => {
							let factorVal = []
							arr.forEach((pp, index) => {
								let factorObj = {}
								factorObj.leftName = pp
								factorObj.factorName = ITEM.factorName
								if (index == 0) {
									factorObj.val1 = ITEM.inspectSampleList[0]['sampleNum']
									factorObj.val2 = ITEM.inspectSampleList[1]['sampleNum']
								} else if (index == 1) {
									factorObj.val1 = ITEM.inspectSampleList[0]['average']
									factorObj.val2 = ITEM.inspectSampleList[1]['average']
								} else if (index == 2) {
									factorObj.val1 = ITEM.inspectSampleList[0][
										'standardDeviation'
									]
									factorObj.val2 = ITEM.inspectSampleList[1][
										'standardDeviation'
									]
								} else if (index == 3) {
									factorObj.val1 = ITEM.inspectSampleList[0]['variance']
									factorObj.val2 = ITEM.inspectSampleList[1]['variance']
								} else if (index == 4) {
									factorObj.val1 = "0.05(固定值)"
								} else if (index == 5) {
									factorObj.val1 = ITEM['fValue']
								} else if (index == 6) {
									factorObj.val1 = ITEM['fPValue']
								} else if (index == 7) {
									factorObj.val1 = ITEM['tValue']
								} else if (index == 8) {
									factorObj.val1 = ITEM['tPValue']
								} else if (index == 9) {
									factorObj.val1 = ITEM['hypothesis']
								}
								factorVal.push(factorObj)
							})

							item.factorVal.push(factorVal)
						})
					})
					console.log(this.inspectGroupList, "inspectGroupList");
					this.inspectName = res.rows[0].inspectName
					this.sampleNum = this.detail.sampleNum
				})
			},
			goExports() {
				let d = new Date();
				let str = "";
				str += d.getFullYear() + "-"; //获取当前年份
				str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
				str += d.getDate() + " ";

				let data = {}
				data.orgId = getStorage('orgId')
				data.tenantName = getTenantName()
				data.id = this.$route.query.id

				this.download(
					"testtask/dataCheck/exportInspect", {
						...data
					}, `${this.inspectName}${str}.docx`
				).then(res => {
					console.log(res, "res");
				})
			},
			back() {
				this.$router.go(-1)
			},
		},
		mounted() {
			this.getReport()
		}
	}
</script>

<style scoped>
	.msg {
		font-size: 13px;
		color: #5c5c5c;
		margin-top: 20px;
	}

	.inspectTitle {
		font-size: 14px;
		margin-top: 20px;
	}

	.Echart {
		width: 100%;
		margin-top: 50px;
	}

	.chart {
		height: 400px;
	}

	.border_t {
		border-bottom: 1px solid #ebeef5;
	}

	.spanRowView {
		width: 100%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 10px 0;
	}

	.fontStyle {
		font-weight: bold;
	}

	._btns {
		position: absolute;
		right: 10%;
		top: 4%;
	}

	.scaleName {
		font-size: 16px;
		font-weight: bold;
		width: 100%;
		height: 40px;
		line-height: 40px;
		text-align: center;
		color: #4d4b4b;
		background: #afd4ff;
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
		background-color: #afd4ff;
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
		background: #afd4ff;
		position: absolute;
		top: 7px;
		border-radius: 15px;
		color: #3794fe;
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



	._form {
		flex-wrap: wrap;
	}

	.information {
		width: 585px;
		font-size: 14px;
		border-radius: 10px;
		padding: 20px 10px;
		margin-top: 10px;
	}

	.border {
		border: 2px dashed #D2D2D2;
	}

	._top {
		width: 100%;
		height: 340px;
		background-image: url("@/assets/images/bgImage/reportBG.png");
		background-size: 100% 100%;
		padding: 20px;
		color: #000;
		font-size: 20px;
	}

	._content {
		width: 55vw;
		padding: 10px;
		background-color: #fff;
		height: 94vh;
		overflow-y: auto;
	}

	.allContent {
		width: 100%;
		background-color: #aaa;
		display: flex;
		justify-content: center;
		display: flex;
		justify-content: center;
	}
</style>