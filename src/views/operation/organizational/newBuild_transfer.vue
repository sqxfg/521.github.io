<template>
	<div class="app-container">
		<el-button class="" type="primary" plain @click="cancel()">返回</el-button>
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" :rules="rules">
			<el-form-item prop="orgId" style="margin: 0;">
				<el-select placeholder="请选择单位名称" v-model="queryParams.orgId" size="large" class="_inputWidth" filterable>
					<el-option :label="item.orgName" :value="item.orgId" v-for="item of tableData" />
				</el-select>
			</el-form-item>
			<el-button class="btn" type="primary" size="large" plain @click="searchOrg('queryForm')">加载单位</el-button>
		</el-form>
	</div>
</template>

<script>
	import {
		validateSelectRegular
	} from "@/utils/reg.js"
	import {
		getCustomer,
	} from "@/api/system/operation_customer";
	export default {
		data() {

			return {
				queryParams: {
					pageNum: 1,
					pageSize: 100,
					orgId: "",
				},
				tableData: [],
				rules: {
					orgId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "单位名称"
					}],
				}
			}
		},
		methods: {
			cancel() {
				this.$router.go(-1)
			},
			// 检索
			searchOrg(formName) {
				// 根据 value 获取当前选中对象
				      let option = this.tableData.find(option => option.orgId === this.queryParams.orgId);
				this.$refs[formName].validate((valid) => {
					if (valid) {
						this.$router.push({
							path: "/orgAuthority/detachment",
							query:{
								orgId:option.orgId,
								roleId:option.roleId
							}
						});
					}
				});
			},
			getList() {
				getCustomer(this.queryParams).then(res => {
					this.tableData = res.rows
				})
			}
		},
		mounted() {
			this.getList()
		}
	}
</script>

<style scoped lang="scss">
	._form {
		align-items: center;
		justify-content: center;
		margin-top: 300px;
		._inputWidth{
			width: 400px !important;
		}
		.btn {
			margin-left: 20px;
		}
	}
</style>