<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" size="25%" class="el-drawer-pr"
		@close="beforeClose" @open="openDrawer" title="添加人员前，请设置人员账号生成规则">
		<div class="el-drawer-line"></div>
		<el-form label-width="150px" class="el-form-height" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="specification" label="人员账号生成规则 : " >
				<el-select placeholder="请选择生成规则" v-model="formVal.specification" class="el-drawer-input-width"
					@change="changeRule">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of ruleList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="namePrefix" label="人员账号前缀 : " v-if="showRuleInput">
				<el-input class="el-drawer-input-width" v-model="formVal.namePrefix" placeholder="请输入人员账号前缀" />
			</el-form-item>
		</el-form>
		<div slot="footer" class="el-drawer-btns">
			<el-button @click="cancel">取 消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
		</div>
		
	</el-drawer>
</template>

<script>
	import {
		validateSelectRegular,
		validateNamePrefix,
	} from "@/utils/reg.js";
	import {
		setSpecification,
	} from "@/api/system/orgAnizational";
	import {
		getStorage,
		setStorage
	} from "@/utils/auth";
	import {
		getData
	} from "@/api/dictionaryTable";

	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					specification: "",
					namePrefix: "",
					orgId: "",
				},
				ruleList: "",
				showRuleInput: false,
				rules: {
					specification: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName: "生成规则"
					}],
					namePrefix: [{
						required: true,
						validator: validateNamePrefix,
						trigger: 'blur',
						regName: "账号前缀",
						oldNamePrefix: ""
					}],
				},
			};
		},
		props: [
			"specificationShow",
		],
		methods: {
			changeRule(e) {
				if (e == 1 || e == 0 || e == 5) {
					this.showRuleInput = true
				} else {
					this.showRuleInput = false
				}
			},

			beforeClose() {
				this.$refs.formVal.resetFields();
				this.$parent.specificationShow = false;
			},

			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						this.formVal.orgId = getStorage("orgId");
						setSpecification(this.formVal).then((res) => {
							if (res.code == "200") {
								setStorage("specification", this.formVal.specification)
								this.$message({
									message: "设置成功。",
									type: "success",
								});
								this.$parent.specificationShow = false;
							}
						});
					}
				});
			},
			cancel(formName) {
				this.$parent.specificationShow = false;
				this.$refs[formName].resetFields();
			},
			openDrawer() {
				getData("num_rule").then(res => {
					this.ruleList = res.data;
				})
			},
		},
		watch: {
			specificationShow(val) {
				this.isShow = val;
			},
		},
	};
</script>

