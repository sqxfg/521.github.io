<template>
	<div v-if="showMsg">
		<div class="msgContent" v-if="showDetail">
			<div class="top">
				<el-tabs v-model="activeName" type="card" @tab-change="changeTab">
					<el-tab-pane label="未读" name="0">
						<div class="msgItemContent" v-for="p of 6">
							<div class="msgLeft">
								<div class="msgLeftView" style="display: flex;">
									<div class="redIcon"></div>
									<div class="msgLeftViewTitle">续费通知</div>
									<div class="leftTime">2022.1.1</div>
								</div>
								<div class="msgLeftView">
									续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知</div>
							</div>
							<div>
								<el-button link type="primary" @click="detail()">查看</el-button>
							</div>
						</div>

					</el-tab-pane>
					<el-tab-pane label="已读" name="1">
						<!-- <div class="msgItemContent" v-for="p of 6">
							<div class="msgLeft">
								<div class="msgLeftView" style="display: flex;">
									<div class="msgLeftViewTitle">续费通知</div>
									<div class="leftTime">2022.1.1</div>
								</div>
								<div class="msgLeftView">
									续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知续费通知</div>
							</div>
							<div class="msgRight">
								<el-button link type="danger" @click="delect()">删除</el-button>
								<el-button link type="primary" @click="detail()">查看</el-button>
							</div>
						</div> -->
						<div class="noDataImg">
							<img src="@/assets/images/msgBG.png" alt="">
						</div>
					</el-tab-pane>

				</el-tabs>

			</div>
			<div class="foot">
				<el-button link type="primary" @click="btnClick()">{{BtnText}}</el-button>
			</div>
		</div>
		<div class="msgContent" v-else>
			<div class="detailView">
				<el-button link type="primary" @click="back()">返回</el-button>
				<div class="detailTitle">系统通知</div>
				<div class="detailText">
					内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容
					内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容
				</div>

				<div class="footView">
					<div class="footTitle">心理生态云平台</div>
					<div class="footTime">2020-02-34 08.23</div>
				</div>

			</div>
		</div>
	</div>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	const {
		proxy
	} = getCurrentInstance();
	const props = defineProps({
		showMsg: {
			type: Boolean,
			required: true
		}
	});

	const activeName = ref('0');
	const BtnText = ref('全部已读');
	const emit = defineEmits(['msg:show']);
	const showMsg = toRef(props, 'showMsg');
	const isShow = ref(false);
	const showDetail = ref(true);


	function delect(e) {
		console.log("删除");
	}

	function detail(e) {
		console.log("查看");
		showDetail.value = false
	}

	function back(e) {
		showDetail.value = true
	}

	function changeTab(e) {
		if (e == '0') {
			BtnText.value = "全部已读"
		} else {
			BtnText.value = "全部清空"
		}
	}

	function btnClick() {
		if (activeName.value == '0') {
			console.log("全部已读");
		} else {
			console.log("全部清空");
		}
	}

	function close() {
		emit('msg:show', !isShow);
	}
	watch(showMsg, (newValue, oldValue) => {
		isShow.value = newValue
	});
</script>

<style scoped lang="scss">
	.msgContent {
		width: 500px;
		height: 500px;
		background-color: #fff;
		border: 1px solid rgba(229, 230, 235, 1);
		position: fixed;
		top: 6%;
		right: 1%;
		z-index: 999;
		box-shadow: 0px 4px 10px 0px rgba(0, 0, 0, 0.1);

		.noDataImg {
			display: flex;
			justify-content: center;
			align-items: center;
			height: 380px;
		}

		.detailView {
			padding: 10px 20px;

			.footView {
				display: flex;
				flex-direction: column;
				align-items: end;
				margin-right: 42px;
				margin-top: 20px;

				.footTitle {
					font-size: 14px;
					/* font-weight: bold; */
					color: #333;
					line-height: 25px;
				}

				.footTime {
					font-size: 12px;
					/* font-weight: bold; */
					color: #999;
					line-height: 25px;
				}
			}


			.detailText {
				padding: 0 30px;
				font-size: 14px;
				color: #999;
				line-height: 25px;
				height: 300px;
				overflow-y: auto;
			}

			.detailTitle {
				font-weight: bold;
				color: #333;
			}
		}

		.foot {
			display: flex;
			justify-content: center;
			align-items: center;
			height: 50px;
			border-top: 1px solid #E5E6EB;
		}

		.msgItemContent {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 10px 20px;
			border-bottom: 1px solid #E5E6EB;
			color: #666;

			.msgLeft {
				.msgLeftView {
					width: 350px;
					height: 35px;
					line-height: 35px;
					white-space: nowrap;
					/* 防止文本换行 */
					overflow: hidden;
					/* 隐藏溢出的内容 */
					text-overflow: ellipsis;

					/* 使用省略号表示被隐藏的文本 */
					.leftTime {
						font-size: 12px;
						color: #999;
						margin-left: 10px;
					}

					.redIcon {
						width: 8px;
						height: 8px;
						background-color: red;
						border-radius: 50%;
					}

					.msgLeftViewTitle {
						font-weight: bold;
						color: #333;
					}
				}
			}

			.msgRight {
				width: 80px;
				display: flex;
				justify-content: space-between;
			}
		}

		:deep(.el-tabs__content) {
			height: 388px;
			overflow-y: auto;
		}

		:deep(.el-tabs__header) {
			height: 100%;
			border: none !important;
			border: 1px solid #E5E6EB !important;
			padding: 0 20px;
			margin: 0 0 8px;
		}

		:deep(.el-tabs__nav) {
			border: none !important;
		}

		:deep(.is-active) {
			background-color: #F2F3F5;
		}

		:deep(.el-tabs__item) {
			border-radius: 30px;
			/* margin-right: 20px; */
			height: 30px;
			line-height: 30px;
			width: 80px;
			text-align: center;
			margin-right: 20px;
			height: 100%;
			border: none !important;
		}
	}
</style>