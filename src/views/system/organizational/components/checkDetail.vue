<template>
	<el-drawer v-model="isShow" title="查看"  direction="rtl" size="100%" @closed="beforeClose"
		class="_bodyContent">
		<div>
			<UniversalTitle :Title="'账号信息'"></UniversalTitle>
			<el-form label-width="100px" class="_everyForm" label-position="left">
				<el-form-item label="用户名 :">
					{{detailRow.nickName}}
				</el-form-item>
				<el-form-item label="使用人姓名 :">
					{{detailRow.userName}}
				</el-form-item>
				<el-form-item label="手机号 :">
					{{detailRow. phonenumber }}
				</el-form-item>
				<el-form-item label="创建者 :">
					{{detailRow. createBy }}
				</el-form-item>
			</el-form>
		</div>
		<div>
			<UniversalTitle :Title="'单位信息'"></UniversalTitle>
			<el-form label-width="100px" class="_everyForm" label-position="left">
				<el-form-item label="单位性质 :">
					<div v-for="(item ,index) in LabelList">
						<div v-if="item.dictValue==detailRow.orgNature">
							{{item.dictLabel}}
						</div>
					</div>
				</el-form-item>
				<el-form-item label="单位名称 :">
					{{detailRow. orgName }}

				</el-form-item>
				<el-form-item label="单位地址 :">
					{{detailRow. areaRegion }}

				</el-form-item>
				<el-form-item label="详细地址 :">
					{{detailRow. areaAddress }}

				</el-form-item>
				<el-form-item label="单位人数 :">
					{{111}}
				</el-form-item>
				<el-form-item label="上级组织 :">
					<div v-for="(item ,index) in orgTree">
						<div v-if="item.orgId==detailRow.parentId">
							{{item.orgName}}
						</div>
					</div>
				</el-form-item>
				<el-form-item label="注册时间 :">
					{{detailRow. createTime }}

				</el-form-item>
				<el-form-item label="合同期限 :">
					{{detailRow.contractPeriod }}

				</el-form-item>
				<el-form-item label="单位简介 :">
					{{detailRow.introduce }}

				</el-form-item>
			</el-form>
		</div>
		<div>
			<UniversalTitle :Title="'编辑日志'"></UniversalTitle>
			<div class="_timeline">
				<el-timeline>
					<el-timeline-item v-for="(activity, index) in activities" :key="index"
						:timestamp="activity.timestamp">
						{{activity.content}}
					</el-timeline-item>
				</el-timeline>
			</div>
		</div>
	</el-drawer>
</template>

<script>
	import {
		getOrgTree
	} from "@/api/system/orgAnizational";
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	export default {
		data() {
			return {
				isShow: false,
				orgTree:"",
				activities: [{
					content: '活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始活动按期开始',
					timestamp: '2018-04-15'
				}, {
					content: '通过审核',
					timestamp: '2018-04-13'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}, {
					content: '创建成功',
					timestamp: '2018-04-11'
				}]
			}
		},

		components: {
			UniversalTitle,
		},
		props: ["checkDetail", "detailRow", "LabelList"],
		methods: {
			beforeClose() {
				this.$parent.checkDetail = false
			},
		},
		watch: {
			checkDetail(val) {
				this.isShow = val
				console.log(this.detailRow,this.LabelList, "detailRow");
			}
		},
		mounted() {
			getOrgTree(localStorage.getItem("orgId")).then(res => {
				this.orgTree = res.data
			})
		}
	}
</script>
<style scoped>
	._timeline {
		height: 400px;
		overflow-y: auto;
		padding: 10px;
	}

	:deep(.el-drawer) {
		height: 100% !important;
	}

	:deep(.el-form-item__content) {
		width: 200px;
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
