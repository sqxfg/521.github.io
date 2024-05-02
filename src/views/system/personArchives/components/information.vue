<template>
	<div class="_content_">
		<UniversalTitle :Title="'基本信息'"></UniversalTitle>

		<el-form label-width="120px" class="_form" v-if="temLabelList.length>0">
			<div v-for="item of temLabelList">
				<el-form-item prop="userName" :label="item.label+'：' " v-if="item.value">
					<div class="item_content overFloa">
						<el-tooltip :content="item.value">
							{{item.value}}
						</el-tooltip>
					</div>
				</el-form-item>
			</div>
		</el-form>
		<el-form label-width="120px" class="_form">
			<div v-for="item of labelList">
				<el-form-item prop="userName" :label="item.label+'：' " v-if="item.value">
					<div class="item_content">
						{{item.value}}
					</div>
				</el-form-item>
			</div>
		</el-form>
		<UniversalTitle :Title="'心理状态跟踪记录'"></UniversalTitle>
		<div>
			<div class="headContent">
				<div class="_text">折线图表默认展示近一个月内的所有心理记录数据，您可以根据时间进行筛选展示。</div>
				<div class="groupBtns">
					<div>
						<el-button size="small" type="primary" link @click="changeTime_btn(item.value)"
							v-for="item of btns" :key="item.value">
							{{item.name}}
						</el-button>

						<el-date-picker v-model="customizeTime" type="daterange" range-separator="~" format="YYYY/MM/DD"
							value-format="YYYY-MM-DD" start-placeholder="开始时间" end-placeholder="结束时间"
							@change="changeTime_select()" />
					</div>
					<div class="right">
						<!-- <el-select v-model="typeValue" @change="changeType">
							<el-option :label="item.name" :value="item.value" v-for="(item,index) of typeList"
								:key="index" />
						</el-select> -->
						<el-dropdown size="small">
							<el-button plain>
								更多操作<el-icon class="el-icon--right">
									<arrow-down />
								</el-icon>
							</el-button>
							<template #dropdown>
								<el-dropdown-menu>
									<el-dropdown-item @click="importVal('0')">数据导出</el-dropdown-item>
									<el-dropdown-item @click="importVal('1')">数据标记</el-dropdown-item>
								</el-dropdown-menu>
							</template>
						</el-dropdown>
					</div>
				</div>
				<div class="Echart">
					<v-chart class="chart" :option="option"></v-chart>
				</div>
			</div>

		</div>
	</div>
</template>

<script>
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import {
		getOrgVisitor,
	} from "@/api/system/orgVisitor";
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getTemDetail,
	} from "@/api/system/personArchives";
	import {
		getStorage
	} from "@/utils/auth"
	export default {
		data() {
			return {
				customizeTime: "", //时间近一年 六个月...
				typeValue: "0", //选择类型 测评活动 自主测评...
				typeList: [{
						name: "测评活动",
						value: "0"
					},
					{
						name: "自主测评",
						value: "1"
					},
					{
						name: "心理记录",
						value: "2"
					},
					{
						name: "心理工作",
						value: "3"
					}, {
						name: "心理咨询",
						value: "4"
					},
				],
				btns: [{
						name: "近一年记录",
						value: "0"
					},
					{
						name: "近6个月记录",
						value: "1"
					},
					{
						name: "近1个月记录",
						value: "2"
					},
					{
						name: "自定义时间 ：",
						value: "3"
					},
				],
				option: {
					title: {
						text: '人员心理状态跟踪记录'
					},
					tooltip: {
						trigger: 'axis'
					},
					legend: {
						data: ['测评活动', '心理记录', '心理工作', '心理咨询'],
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
						name: "日期（年月日）",
						type: 'category',
						boundaryGap: false,
						data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
					},
					yAxis: {
						name: "预警状态",
						type: 'value',
						min: 0,
						max: 3,
						axisLabel: {
							formatter: function(value) {
								var texts = [];
								if (value == 0) {
									texts.push('正常');
								} else if (value == 1) {
									texts.push('轻度');
								} else if (value == 2) {
									texts.push('中度');
								} else if (value == 3) {
									texts.push('重度');
								}
								return texts;
							}
						}
					},
					series: [{
							name: '测评活动',
							type: 'line',
							data: [0, 1, 2, 3, 1, 2, 1],
							itemStyle: {
								lineStyle: {
									color: '#517bc8'
								}
							},
						},
						{
							name: '心理记录',
							type: 'line',
							data: [1, 1, 2, 2, 2, 3, 1],
							itemStyle: {
								lineStyle: {
									color: '#ed7d31'
								}
							},
						},
						{
							name: '心理工作',
							type: 'line',
							data: [3, 1, 2, 1, 2, 3, 1],
							itemStyle: {
								lineStyle: {
									color: '#a4a4a4'
								}
							},
						},
						{
							name: '心理咨询',
							type: 'line',
							data: [0, 2, 3, 1, 1, 0, 0],
							itemStyle: {
								lineStyle: {
									color: '#ffc000'
								}
							},
						}
					]
				},
				labelList: [],
				content: "",
				temLabelList: []
			}
		},
		props: ["visId", "temId"],
		components: {
			UniversalTitle,
		},
		methods: {

			// 更多操作
			importVal(e) {
				// 0 数据导出 1 数据标记
				console.log(e, "e");
			},
			// 类型变化
			changeType(e) {
				console.log(e, "e");
			},
			// 时间变化
			changeTime_select() {
				// console.log(this.customizeTime,"ee"); ["2023-1-1","2023-1-1"]
			},
			changeTime_btn(value) {
				console.log(value, "value");
			},
			getList() {
				// 信息接口
				// 图形接口
				console.log("1");
			},
			getDetail() {
				let data = {
					temId: this.temId
				}
				getTemDetail(data).then(res => {
					let arr = []
					this.formList = res.rows
					if(this.content){
						this.formList.forEach((item, index) => {
							let data = {}
							data.label = item.name
							data.value = this.content.split("#")[index]=='null'?'未填写':this.content.split("#")[index]
							arr.push(data)
						})
						this.temLabelList = arr
					}
					
				})
			}
		},
		mounted() {
			let nationList = ""
			getData('org_nation').then(res => {
				nationList = res.data
			})

			setTimeout(res => {
				let data = {}
				console.log(this.visId, "？？");
				data.orgId = getStorage("orgId")
				data.visitorId = this.visId

				getOrgVisitor(data).then(res => {
					let informationList = res.rows
					this.content = informationList[0].content
					if (this.content) {

						let health = ""
						if (informationList[0].health == '0') {
							health = '良好'
						} else if (informationList[0].health == '1') {
							health = '健康'
						} else if (informationList[0].health == '2') {
							health = '不良'
						}
						let arr = [{
							label: "手机号",
							value: informationList[0].phonenumber
						}, {
							label: "身份证号",
							value: informationList[0].identity
						}, {
							label: "人员类型",
							value: informationList[0].visType
						}, {
							label: "健康状态",
							value: health
						}]
						this.labelList = arr
						this.getDetail()
					} else {
						let health = ""
						if (informationList[0].health == '0') {
							health = '良好'
						} else if (informationList[0].health == '1') {
							health = '健康'
						} else if (informationList[0].health == '2') {
							health = '不良'
						}
						let sex = ""
						if (informationList[0].sex == '0') {
							sex = '男'
						} else if (informationList[0].sex == '1') {
							sex = '女'
						} else if (informationList[0].sex == '2') {
							sex = '未知'
						}
						let nation = ""
						nationList.forEach(item => {
							if (informationList[0].nation == item.dictValue) {
								nation = item.dictLabel
							}
						})
						let arr = [{
								label: "姓名",
								value: informationList[0].visitorName
							},
							{
								label: "手机号",
								value: informationList[0].phonenumber
							}, {
								label: "身份证号",
								value: informationList[0].identity
							}, {
								label: "性别",
								value: sex
							}, {
								label: "民族",
								value: nation
							}, {
								label: "人员类型",
								value: informationList[0].visType
							}, {
								label: "健康状态",
								value: health
							},
							{
								label: "所属组织",
								value: informationList[0].strName.slice(0, -1)
							}
						]
						this.labelList = arr
					}
				})
			}, 100)
		}
	}
</script>

<style scoped>
	.Echart {
		width: 1200px;
		margin-top: 50px;
	}

	.chart {
		height: 400px;
	}

	.overFloa {
		white-space: nowrap;
		/* 防止文本换行 */
		overflow: hidden;
		/* 隐藏溢出内容 */
		text-overflow: ellipsis;
		/* 显示省略号 */
	}

	.groupBtns {
		display: flex;
		margin-top: 20px;
		width: 1200px;
	}

	.right {
		margin-left: 30px;
	}

	._form {
		display: flex;
		flex-wrap: wrap;
	}

	.item_content {
		width: 200px;
	}
</style>