<template>
	<div class="login-view">
		<el-dialog :model-value="openResetUsername" title="修改用户名" width="600" center class="custom-dialog-modal"
			@close="close">
			<el-form ref="loginRefMobile" :rules="loginRulesMobile" :model="loginFormMobile" class="login-form">
				<el-form-item prop="userName" class="user-view" label="新用户名:" label-width="90px">
					<el-input class="phone-ipt" v-model="loginFormMobile.userName" link size="large"
						auto-complete="off" placeholder="请输入用户名">
					</el-input>
				</el-form-item>
				<el-form-item prop="phonenumber" class="phone-view" label="手机号:" label-width="90px">
					<el-input class="phone-ipt" v-model="loginFormMobile.phonenumber" link size="large" readonly
						 auto-complete="off" placeholder="请输入手机号">
						<template #prefix><svg-icon icon-class="phone" class="el-input__icon input-icon" /></template>
					</el-input>
				</el-form-item>
				<el-form-item label="滑动验证:" label-width="90px">
					<slider-vfc @statu="slide" v-model:width="sliderWidth"/>
				</el-form-item>
				<el-form-item label="短信验证:" label-width="90px">
					<el-input class="phone-ipt" v-model="loginFormMobile.code" link size="large"
						style="width: calc(100% - 100px);" auto-complete="off" placeholder="请输入验证码">
					</el-input>
					<el-button @click="getCodeFun" class="codeBtn">{{btnCodeText}}</el-button>
				</el-form-item>
				<el-form-item style="width:100%;display: flex;justify-content: center;">
					<el-button :loading="loading" size="large" type="primary" style="width:250px;margin: 0 auto;"
						@click.prevent="mobileLogin">
						<span v-if="!loading">确定修改</span>
						<span v-else>修 改 中...</span>
					</el-button>
				</el-form-item>
			</el-form>
		</el-dialog>
	</div>
</template>

<script setup>
	import {
		getCodeImg,
		getMobileCode,
		sliderVfcFun
	} from "@/api/login";
	import SliderVfc from "@/components/SliderVfc/SliderVfc"
	import {
		updateUserProfile
	} from "@/api/system/user";
	import {
		isMobilePhone
	} from "@/utils/validate"
	import {
		toRefs
	} from "@vueuse/core";
	import {
		ElMessage
	} from 'element-plus'
	import {
		validateNickName,
		
	} from "@/utils/reg.js"
	import useUserStore from '@/store/modules/user'
	import {
    getStorage,
		removeMenuRoute,
		removeMenuStatus
	} from "@/utils/auth.js"
	const phoneCodeVal = "+86"
	//验证状态
	const isPassing = ref(false)
	const props = defineProps({
		openResetUsername: {
			type: Boolean,
			default: null
		},
		phoneNumer: {
			type: String,
			default: null
		}
	})
	const sliderWidth = ref(350);
	const {
		proxy
	} = getCurrentInstance();
	const {
		openResetUsername
	} = toRefs(props);
	const {
		phoneNumer
	} = toRefs(props);
	const emit = defineEmits(['update:openResetUsername'])
	const btnCodeText = ref("获取验证码");
	const disabledBtn = ref(false);
	const loading = ref(false);
	const loginRulesMobile = {
		userName: [{
			required: true,
			trigger: "change",
			validator: validateNickName,
		}],
		phonenumber: [{
			validator: isMobilePhone,
			required: true,
			trigger: "blur"
		}],
		code: [{
			required: true,
			trigger: "change",
			message: "请输入验证码"
		}]
	};
	const loginFormMobile = ref({
		phonenumber: "",
		userName: '',
		code: "",
    userId: "",
		uuid: ""
	});
	loginFormMobile.value.phonenumber=phoneNumer.value
	const slide = (vfcStatu, slideInfo) => {
		/**
		这里可以做一些自定义验证  
		- vfcStatu.statu有2状态，必须赋值状态
		- success 验证成功状态
		- tail 验证失败状态
		- 可配合后端验证
		*/
		const statu = vfcStatu.statu
		if (statu == 'servertest') {
			sliderVfcFun(JSON.stringify(slideInfo)).then(res => {
				vfcStatu.statu = res.data
				if (vfcStatu.statu === 'success') {
					console.log('验证成功')
					isPassing.value = true;
				} else if (vfcStatu.statu === 'tail') {
					isPassing.value = false;
					console.log('验证失败')
				}
			})
		}
	}

	function mobileLogin() {

		proxy.$refs.loginRefMobile.validate(valid => {

			// loginFormMobile.value.userName = loginFormMobile.value.phonenumber
			if (valid) {
				loading.value = true;
        loginFormMobile.value.userId = getStorage("userId");
				// 调用action的登录方法
				updateUserProfile(loginFormMobile.value).then(response => {
					proxy.$modal.confirm('修改用户名后会退出系统,是否确定？').then(() => {
						useUserStore().logOut().then(() => {
							proxy.$modal.msgSuccess("修改成功");
							removeMenuRoute("menuRoute")
							removeMenuStatus("MenuStatus")
							setTimeout(() => {
								location.href = '/index';
							}, 1000)
						})
					});
				}).catch(() => {
					loading.value = false;
				});


			}
		});


	}

	function getCodeFun() {
		if (isPassing.value && loginFormMobile.value.phonenumber) {
			getMobileCode(loginFormMobile.value.phonenumber).then(res => {
				let countDown = 60;
				btnCodeText.value = "已发送"
				const timer = setInterval(() => {
					if (countDown > 0) {
						disabledBtn.value = true
						btnCodeText.value = `${countDown}s 后重试`;
					} else {
						disabledBtn.value = false
						btnCodeText.value = '获取验证码';
						clearInterval(timer);
					}
					countDown--;
				}, 1000);
			})
		} else {
			if (!loginFormMobile.value.phonenumber) {
				ElMessage({
					message: '请输入手机号',
					type: 'warning'
				})
				return false
			}
			if (!isPassing.value) {
				ElMessage({
					message: '请先通过滑块验证',
					type: 'warning'
				})
				return false
			}
		}
	}
	/** 关闭按钮 */
	function close() {
		emit('update:openResetUsername', !openResetUsername)

	};
</script>

<style lang="scss">
	.login-view {

		border-radius: 6px;
		background: #ffffff;
		width: 400px;
		padding: 25px 25px 5px 25px;

		.login-form {
			width: 80%;
			margin: 0 auto;

			.codeBtn {
				height: 40px;
				border: none;
				color: #3794FE;
			}

			.el-input {
				height: 40px;

				input {
					height: 40px;
				}
			}

			.input-icon {
				height: 39px;
				width: 14px;
				margin-left: 0px;
			}
		}

	}

	.phone-view {
		.el-select {
			.el-input__wrapper {
				border-top-right-radius: 0;
				border-bottom-right-radius: 0;
				border-right: 0;
			}
		}

		.phone-ipt {
			margin-left: -1px;

			.el-input__wrapper {
				border-top-left-radius: 0;
				border-bottom-left-radius: 0;
			}
		}

	}
</style>