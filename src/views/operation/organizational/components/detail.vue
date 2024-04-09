<template>
	<div class="app-container">
		<div>
			<el-descriptions title="基本信息">
				<el-descriptions-item label="单位名称">{{formVal.orgName}}</el-descriptions-item>
				<el-descriptions-item label="单位性质">
					<span v-for="item of natureList">
						<span v-if="formVal.orgNature==item.dictValue">{{item.dictLabel}}</span>
					</span>
				</el-descriptions-item>
				<el-descriptions-item label="教育阶段">
					<span v-for="item of stageList">
						<span v-if="formVal.stage==item.dictValue">{{item.dictLabel}}</span>
					</span>
				</el-descriptions-item>
				<el-descriptions-item label="教育学制">
					<span v-for="item of educationalList">
						<span v-if="formVal.educational==item.dictValue">{{item.dictLabel}}</span>
					</span>
				</el-descriptions-item>
				<el-descriptions-item label="单位地址">{{formVal.areaRegion}}</el-descriptions-item>
				<el-descriptions-item label="详细地址">{{formVal.areaAddress}}</el-descriptions-item>
				<el-descriptions-item label="单位简介">{{formVal.introduce}}</el-descriptions-item>
			</el-descriptions>
		</div>
		<div>
			<el-descriptions title="账号设置">
				<el-descriptions-item label="登陆手机号">{{formVal.phonenumber}}</el-descriptions-item>
				<el-descriptions-item label="账号归属人">{{formVal.nickName}}</el-descriptions-item>
				<el-descriptions-item label="功能角色">{{formVal.roleIds}}</el-descriptions-item>
				<el-descriptions-item
					label="是否允许创建下属单位">{{formVal.subordinateLimitation=='0'?'是':'否'}}</el-descriptions-item>
				<el-descriptions-item label="允许创建下属层级">{{formVal.subordinateLevel}}</el-descriptions-item>
				<el-descriptions-item label="允许创建下属个数">{{formVal.subordinateNum}}</el-descriptions-item>
				<el-descriptions-item label="人员账号生成规则">
					<span v-for="item of ruleList">
						<span v-if="formVal.specification==item.dictValue">{{item.dictLabel}}</span>
					</span>
				</el-descriptions-item>
				<el-descriptions-item label="人员账号前缀">{{formVal.namePrefix}}</el-descriptions-item>
				<el-descriptions-item
					label="团体报告是否进行即时生成">{{formVal.reportsLimitation=='0'?'是':'否'}}</el-descriptions-item>
				<el-descriptions-item label="合同期限">{{formVal.contractPeriod}}</el-descriptions-item>

			</el-descriptions>
		</div>

		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')">返回</el-button>
		</div>
	</div>
</template>

<script>
	import {
		getData,
	} from "@/api/dictionaryTable";
	export default {
		data() {
			return {
				formVal: {},
				natureList: "",
				ruleList: "",
				stageList: "",
				educationalList: "",
			}
		},
		methods: {
			cancel() {
				this.$router.go(-1)
			},
			getList() {
				getData("num_rule").then(res => {
					this.ruleList = res.data;
				})
				getData("org_nature").then(res => {
					this.natureList = res.data;
				})
				//教育阶段
				getData("org_stage").then(res => {
					this.stageList = res.data
				})
				//学制
				getData("org_educational").then(res => {
					this.educationalList = res.data
				})
			}
		},
		mounted() {
			this.getList()
			this.formVal = JSON.parse(this.$route.query.detail)
		}

	}
</script>

<style scoped lang="scss">
	.app-container {
		display: flex;
		flex-direction: column;
		justify-content: space-around;

		._addInputs {
			display: flex;
			flex-wrap: wrap;
			align-items: center;
			width: 1200px;
		}
	}
</style>