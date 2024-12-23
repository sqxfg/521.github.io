<template>
	<el-dialog :model-value="pwDialog" title="修改密码" width="600" center class="custom-dialog-modal">
		<el-form ref="pwdRef" :model="user" :rules="rules" label-width="80px">
			<el-form-item label="旧密码" prop="oldPassword" v-if="password">
				<el-input v-model="user.oldPassword" placeholder="请输入旧密码" type="password" show-password />
			</el-form-item>
			<el-form-item label="新密码" prop="newPassword">
				<el-input v-model="user.newPassword" placeholder="请输入新密码" type="password" show-password
					@input="checkPWD" />
			</el-form-item>


			<el-form-item prop="hasMinLength">
				<div class="tipsText" :class="{green: user.hasMinLength=='0', red: user.hasMinLength=='1'}">
					<el-icon v-if="user.hasMinLength=='0'" color="#00A854" class="iconM_R">
						<CircleCheckFilled />
					</el-icon>
					<el-icon v-else-if="user.hasMinLength=='1'" color="#F04134" class="iconM_R">
						<CircleCloseFilled />
					</el-icon>
					<el-icon v-else color="#CCCCCC" class="iconM_R">
						<WarningFilled />
					</el-icon>
					长度在 8 到 18 个字符
				</div>
			</el-form-item>
			<el-form-item prop="hasUpperCase">

				<div class="tipsText" :class="{green: user.hasUpperCase=='0', red: user.hasUpperCase=='1'}">
					<el-icon v-if="user.hasUpperCase=='0'" color="#00A854" class="iconM_R">
						<CircleCheckFilled />
					</el-icon>
					<el-icon v-else-if="user.hasUpperCase=='1'" color="#F04134" class="iconM_R">
						<CircleCloseFilled />
					</el-icon>
					<el-icon v-else color="#CCCCCC" class="iconM_R">
						<WarningFilled />
					</el-icon>
					至少含大写字母
				</div>
			</el-form-item>
			<el-form-item prop="hasLowerCase">
				<div class="tipsText" :class="{green: user.hasLowerCase=='0', red: user.hasLowerCase=='1'}">
					<el-icon v-if="user.hasLowerCase=='0'" color="#00A854" class="iconM_R">
						<CircleCheckFilled />
					</el-icon>
					<el-icon v-else-if="user.hasLowerCase=='1'" color="#F04134" class="iconM_R">
						<CircleCloseFilled />
					</el-icon>
					<el-icon v-else color="#CCCCCC" class="iconM_R">
						<WarningFilled />
					</el-icon>
					至少含小写字母
				</div>

			</el-form-item>
			<el-form-item prop="hasSpecial">
				<div class="tipsText" :class="{green: user.hasSpecial=='0', red: user.hasSpecial=='1'}">
					<el-icon v-if="user.hasSpecial=='0'" color="#00A854" class="iconM_R">
						<CircleCheckFilled />
					</el-icon>
					<el-icon v-else-if="user.hasSpecial=='1'" color="#F04134" class="iconM_R">
						<CircleCloseFilled />
					</el-icon>
					<el-icon v-else color="#CCCCCC" class="iconM_R">
						<WarningFilled />
					</el-icon>
					至少含特殊字符
					~!@#$%^&*()_+ 等
				</div>
			</el-form-item>
			<el-form-item label="确认密码" prop="confirmPassword">
				<el-input v-model="user.confirmPassword" placeholder="请确认新密码" type="password" show-password />
			</el-form-item>
		</el-form>
		<template #footer>
			<span class="dialog-footer">
				<el-button @click="close">关闭</el-button>
				<el-button type="primary" @click="submit"> 保存 </el-button>
			</span>
		</template>
	</el-dialog>
</template>
<style scoped lang="scss">
	.iconM_R {
		margin-right: 5px;
	}

	.green {
		color: #333333 !important;
	}

	.red {
		color: #F04134 !important;
	}

	.tipsText {
		font-size: 12px;
		color: #333333;
		display: flex;
		align-items: center;
		margin-bottom: -20px;
		margin-top: -6px;
	}
</style>
<script setup>
	import {
		updateUserPwd
	} from "@/api/system/user";

	import {
		removeMenuRoute,
		removeMenuStatus
	} from "@/utils/auth.js";
	import useUserStore from "@/store/modules/user";
	const {
		proxy
	} = getCurrentInstance();
	const checkPWD = (val) => {
		let reg = /^(?=.*[A-Z])/
		let reg2 = /^(?=.*[a-z])/
		let reg3 = /[!@#$%^&*()\-_=+~\[\]{}|\\;:'",.<>/?]/

		if (val.length > 18 || val.length < 8) {
			user.hasMinLength = '1'
		} else {
			user.hasMinLength = '0'
		}
		if (reg.test(val)) {
			user.hasUpperCase = '0'
		} else {
			user.hasUpperCase = '1'
		}
		if (reg2.test(val)) {
			user.hasLowerCase = '0'
		} else {
			user.hasLowerCase = '1'
		}
		if (reg3.test(val)) {
			user.hasSpecial = '0'
		} else {
			user.hasSpecial = '1'
		}
	};
	const props = defineProps({
		password: {
			type: String,
			default: null,
		},
		pwDialog: {
			type: Boolean,
			default: null,
		},
	});
	const {
		pwDialog,
		password
	} = toRefs(props);
	const emit = defineEmits(["update:pwDialog"]);
	const user = reactive({
		newPassword: undefined,
		confirmPassword: undefined,
		hasMinLength: "2", //是否满足密码长度
		hasSpecial: "2", //密码是否满足含有特殊字符
		hasUpperCase: "2", //密码是否满足含有大写
		hasLowerCase: "2", //密码是否满足含有小写
	});

	const equalToPassword = (rule, value, callback) => {
		if (user.newPassword !== value) {
			callback(new Error("两次输入的密码不一致"));
		} else {
			callback();
		}
	};
	const rules = ref({
		oldPassword: [{
			required: true,
			message: "旧密码不能为空",
			trigger: "blur",
		}],
		newPassword: [{
				required: true,
				message: "新密码不能为空",
				trigger: "blur",
			},
			// {
			// 	min: 8,
			// 	max: 18,
			// 	message: "长度在 8 到 18 个字符",
			// 	trigger: "blur",
			// },
			// {
			// 	pattern: /^(?=.*[A-Z])/,
			// 	message: "至少含大写字母",
			// 	trigger: "blur",
			// },
			// {
			// 	pattern: /^(?=.*[a-z])/,
			// 	message: "至少含小写字母",
			// 	trigger: "blur",
			// },
			// {
			// 	pattern: /^(?=.*[~!@#$%^&*()_+])/,
			// 	message: "至少含特殊字符",
			// 	trigger: "blur",
			// },
		],
		confirmPassword: [{
				required: true,
				message: "确认密码不能为空",
				trigger: "blur",
			},
			{
				required: true,
				validator: equalToPassword,
				trigger: "blur",
			},
		],
	});

	/** 提交按钮 */
	function submit() {
		proxy.$refs.pwdRef.validate((valid) => {
			if (user.hasMinLength == '0' && user.hasSpecial == '0' && user.hasUpperCase == '0' && user
				.hasLowerCase == '0'
			) {
				if (valid) {
					proxy.$modal
						.confirm("重置密码后会退出系统,是否确定？")
						.then(() => {
							updateUserPwd(user.oldPassword, user.newPassword).then((response) => {
								
								useUserStore()
									.logOut()
									.then(() => {
										proxy.$modal.msgSuccess("修改成功");
										removeMenuRoute("menuRoute");
										removeMenuStatus("MenuStatus");
										setTimeout(() => {
											location.href = "/index";
										}, 1000);
									});

							});
						})
						.catch(() => {});
				}
			} else {
				proxy.$modal
					.confirm("请根据提示正确填写密码！")
			}
		});
	}
	/** 关闭按钮 */
	function close() {
		proxy.$refs.pwdRef.resetFields();
		console.log(user, "??");
		emit("update:pwDialog", !pwDialog);
	}
</script>