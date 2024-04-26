<template>
	<div class="app-container">
		<div class="btn_style">
			<el-button size="small" type="primary" link @click="goHistory()">
				查看历史检验报告
			</el-button>
		</div>
		<div class="btnGroup">
			<div class="btn" @click="goTAnalysis">
				<el-button type="primary" text size="large">
					T检验分析
				</el-button>
				<div class="icon">
					<img src="../../../assets/icons/Ticon.png" alt="" />
				</div>
			</div>
			<div class="btn" @click="goDetail">
				<el-button type="primary" text size="large">
					方差分析
				</el-button>
				<div class="icon">
					<img src="../../../assets/icons/Ticon.png" alt="" />
				</div>
			</div>
		</div>

		<history :isShow='isShow'></history>
	</div>
</template>

<script>
	import history from "./components/history"
	export default {
		data() {
			return {
				isShow: false,
			}
		},
		components: {
			history
		},
		methods: {

			goTAnalysis() {
				this.$router.push({
					path: "TCheckAnalysis",
				});
			},
			goHistory() {
				this.isShow = true
			},
			goDetail() {
				this.$message.warning('该功能暂未上线，上线时间请留意官网上线公告!');
			}
		}
	}
</script>

<style scoped>
	.btn_style {
		display: flex;
		justify-content: right;
	}

	.btn {
		width: 400px;
		height: 200px;
		display: flex;
		justify-content: space-around;
		align-items: center;
		border: 1px solid rgba(55, 148, 254, 1);
		border-radius: 10px;
		background: linear-gradient(180deg, #E1EFFF 0%, #FFFFFF 100%);
		cursor: pointer;
	}

	.icon {
		width: 150px;
		height: 120px;
	}

	img {
		width: 100%;
		height: 100%;
	}

	.btnGroup {
		display: flex;
		justify-content: space-around;
		align-items: center;
		height: 90%;
	}
</style>