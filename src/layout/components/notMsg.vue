<template>
	<div v-show="showMsg">
		<div class="msgContent" v-if="showDetail">
			<div class="top">
				<el-tabs v-model="activeName" type="card" @tab-change="changeTab">
					<el-tab-pane label="未读" name="0">
						<div class="msgItemContent" v-for="p of msgList">
							<div class="msgLeft">
								<div class="msgLeftView" style="display: flex;">
									<div class="redIcon"></div>
									<div class="msgLeftViewTitle">{{p.noticeTitle}}</div>
									<div class="leftTime">{{p.createTime}}</div>
								</div>
								<div class="msgLeftView" v-html="p.noticeContent">
								</div>
							</div>
							<div>
								<el-button link type="primary" @click="detail(p)">查看</el-button>
							</div>
						</div>
						<div v-if="msgList.length==0">
							<div class="noDataImg">
								<img src="@/assets/images/msgBG.png" alt="">
							</div>
						</div>
					</el-tab-pane>
					<el-tab-pane label="已读" name="1">
						<div class="msgItemContent" v-for="p of msgList">
							<div class="msgLeft">
								<div class="msgLeftView" style="display: flex;">
									<div class="msgLeftViewTitle">{{p.noticeTitle}}</div>
									<div class="leftTime">{{p.createTime}}</div>
								</div>
								<div class="msgLeftView" v-html="p.noticeContent">
								</div>
							</div>
							<div class="msgRight">
								<el-button link type="danger" @click="delect(p)">删除</el-button>
								<el-button link type="primary" @click="detail(p)">查看</el-button>
							</div>
						</div>
						<div class="noDataImg" v-if="msgList.length==0">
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
				<div class="detailTop">
					<div class="detailTitle">{{detailVal.noticeTitle}}</div>
					<el-button link type="primary" @click="back()">返回</el-button>
				</div>
				<div class="detailText">
					<div class="studentBox" v-if="detailVal.noticeType == 8">
						危机学生：{{ detailVal.crisisStudent }}
					</div>
					<div>{{detailVal.noticeContent}}</div>
					<div style="padding-top: 50px;" v-if="detailVal.noticeType == 8">
						抄送人员：{{ detailVal.carbonCopy }}
					</div>
				</div>

				<div class="footView">
					<div class="footTitle">心理生态云平台</div>
					<div class="footTime">{{detailVal.createTime}}</div>
				</div>

			</div>
		</div>
	</div>
</template>

<script setup>
	import {
		getListNoPage,
		setRead,
		setReadAll,
		deleteNotice,
		deleteAll
	} from "@/api/system/user";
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
		},

	});
	const msgList = ref([])
	const activeName = ref('0');
	const BtnText = ref('全部已读');
	const emit = defineEmits(['msg:show']);
	const showMsg = toRef(props, 'showMsg');
	const isShow = ref(false);
	const showDetail = ref(true);
	const detailVal = ref('');


	function delect(e) {
		console.log("删除", e);
		proxy.$modal
			.confirm('是否确认删除该通知？')
			.then(function() {
				return deleteNotice(e.noticeId);
			})
			.then(() => {
				getList(activeName.value)
				proxy.$modal.msgSuccess("删除成功");
			})
			.catch(() => {});
	}

	function detail(e) {
		console.log("查看", e);
		setRead(e.noticeId).then(res => {
			detailVal.value = e
			showDetail.value = false
			getList(activeName.value)
		})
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
		getList(e)
	}

	function btnClick() {
		if (activeName.value == '0') {
			setReadAll().then(res => {
				getList(activeName.value)
			})
		} else {
			console.log("全部清空");
			proxy.$modal
				.confirm('是否确认全部清空通知？')
				.then(function() {
					return deleteAll();
				})
				.then(() => {
					getList(activeName.value)
					proxy.$modal.msgSuccess("清空成功");
				})
				.catch(() => {});
		}
	}

	


	function getList(index) {
		msgList.value = []
		getListNoPage(index).then(res => {
			msgList.value = res.rows
			if(index==0){
				emit('msg:show', msgList.value)
			}
		})
	}
	watch(showMsg, (newValue, oldValue) => {
		isShow.value = newValue
		showDetail.value = true
	});
	getList(activeName.value)
</script>

<style scoped lang="scss">
	.studentBox{
		color: red;
		padding-bottom: 20px;
	}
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

			.detailTop {
				display: flex;
				justify-content: space-between;
				border-bottom: 1px solid rgba(229, 230, 235, 1);
				margin-bottom: 10px;
				padding: 3px 20px;
			}

			.footView {
				display: flex;
				flex-direction: column;
				align-items: end;
				margin-right: 35px;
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
				font-size: 15px;
				color: #999;
				line-height: 25px;
				height: 340px;
				overflow-y: auto;
				text-indent: 30px;
				padding: 10px 20px;
			}

			.detailTitle {
				font-weight: bold;
				color: #333;
				font-size: 18px;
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