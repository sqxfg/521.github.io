<template>
	<div class="cardView">
		<div class="codeView">
			<div class="leftView">
				<div class="QRcode">
					<!-- <img src="../../assets/images/bgImage/cardImg.png" alt="" style="width: 100%;height: 100%;" /> -->
					<img :src="imgUrl" alt="" style="width: 100%;height: 100%;" />
				</div>
			</div>
			<div class="rightView">
				<div class="QRtitle">可通过以下两种方式邀请别人进入到您的单位~</div>
				<div>1、通过扫描左侧的二维码可用游客的身份加入到本单位，赶快行动起来邀请您的小伙伴加入吧~</div>
				<div>2、可通过微信将此链接发送给您要邀请的人，对方授权后将以游客的身份加入到您的单位~ </div>

				<div class="">
					<el-button type="primary" @click="downLoad">下载二维码</el-button>
					<el-button type="primary" @click="cvLink" class="margin_f_20">复制链接</el-button>
				</div>

			</div>
		</div>
	</div>
</template>

<script>
	import {
		getWXQrCode,
		getWXShareLink
	} from "@/api/businessCard";
	import {
		getStorage
	} from "@/utils/auth";
	export default {
		data() {
			return {
				imgUrl: "",
				msg: ""
			}
		},
		methods: {
			downLoad() {
				const link = document.createElement('a');
				link.href = this.imgUrl;
				link.download = `${getStorage('orgName')}名片.jpg` ; // 可自定义另存为的文件名及格式
				link.style.display = 'none';
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			},
			cvLink() {
				console.log(getStorage('touristTask'));
				if(getStorage('touristTask') == '0'){
					navigator.clipboard.writeText(this.msg);
					this.$message({
						message: '复制成功',
						type: 'success'
					});
				}else {
					this.$message.warning('该单位暂未开启游客功能')
					return
				}

			},
			getQrCode() {
				getWXQrCode().then(res => {
					let objectUrl = URL.createObjectURL(res) //生成一个url
					this.imgUrl = objectUrl; //image是图片的路径
				})
				getWXShareLink().then(res => {
					this.msg = res.msg
				})
			},
		},
		mounted() {
			this.getQrCode()
		}
	}
</script>
<style>
	.app-main {
		min-height: calc(100vh - 50px) !important;
	}
</style>
<style scoped lang="scss">
	.link {
		display: inline-block;
		width: 50px;

	}

	.cardView {
		width: 100%;
		height: 100%;
		background-image: url("../../assets/images/bgImage/cardImg.png");
		display: flex;
		justify-content: center;
		align-items: center;

		.codeView {
			width: 1200px;
			height: 400px;
			background-color: rgba(255, 255, 255, 0.6);
			border-radius: 30px;
			display: flex;
			justify-content: space-around;
			padding: 50px;

			.leftView {
				width: 300px;
				height: 300px;
				background-color: red;
				border: 15px solid rgba(55, 148, 254, 0.6);
				border-radius: 30px;
				background-color: #fff;
				padding: 20px;

				.QRcode {
					width: 100%;
					height: 100%;
				}
			}

			.rightView {
				width: 450px;
				height: 300px;
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				letter-spacing: 1px;

				.QRtitle {
					font-size: 20px;
					font-weight: bold;


				}
			}
		}
	}
</style>