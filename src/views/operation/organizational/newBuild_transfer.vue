<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form"  :rules="rules">
			<el-form-item prop="orgNature">
				<el-select placeholder="请选择单位名称" v-model="queryParams.orgNature" class="_inputWidth" filterable>
					<el-option label="1" value="1"  />
					<el-option label="1" value="1"  />
					<el-option label="1" value="1"  />
				</el-select>
			</el-form-item>
		</el-form>
		<el-button type="primary" plain @click="searchOrg('queryForm')">加载单位</el-button>
	</div>
</template>

<script>
	import {
		validateSelectRegular
	} from "@/utils/reg.js"
	export default {
		data() {

			return {
				queryParams: {
					orgNature: ""
				},
				natureList: [],
				rules: {
					orgNature: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName:"单位名称"
					}],
				}
			}
		},
		methods: {
			// 检索
			searchOrg(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						this.$router.push({
							path: "/orgAuthority/detachment",
						});
					}
				});
			},
		}
	}
</script>

<style>
</style>