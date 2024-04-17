<template>
	<div class="app-container">
		<el-button class="" type="primary" plain @click="back()">返回</el-button>
		<div>以下场景为常用的测评场景，可以一键选择对应量表发起测评</div>
		<div class="_content_flex" v-for="item of recommendList">
			<div class="_content_left">
				<div class="_content_title">
					<div>
						<span class="title_font">{{item.name}}</span>
						<el-button class="orgnature" size="small" type="primary" link
							v-for="(p,index) in item.orgnatureLabel.split(',')">
							{{p}}
						</el-button>
					</div>
					<div class="view_style">
						包含量表 ：
						<el-button size="small" type="primary" link v-for="p of item.scaleList">
							{{p.name}}
						</el-button>
					</div>
				</div>
				<div class="introduce">
					场景简介 ：
					{{item.detail}}
				</div>
			</div>
			<el-button type="primary" size="large" @click="useScene(item)">使用场景</el-button>
		</div>
	</div>
</template>

<script>
	import {
		getRecommendList,
	} from "@/api/system/orgTesttask";
	export default {
		data() {
			return {
				formVal: {
					pageNum: 1,
					pageSize: 100,
				},
				total: 0,
				recommendList: []
			}
		},
		methods: {
			useScene(item) {
				this.$router.push({
					path: "createEvaluation",
					query: {
						tableCheckedVal: JSON.stringify(item.scaleList)
					}
				});

			},
			back() {
				this.$router.go(-1)
			},
			getList() {
				getRecommendList(this.formVal).then(res => {
					this.recommendList = res.rows
					this.total = res.tatal
				})
			}
		},
		mounted() {
			this.getList()
		}
	}
</script>

<style scoped lang="scss">
	._content_flex {
		border: 1px solid rgba(215, 215, 215, 1);
		padding: 20px;
		border-radius: 15px;
		margin-top: 20px;
		display: flex;
		justify-content: space-between;
		align-items: center;

		._content_left {
			font-size: 14px;

			.introduce {
				display: -webkit-box;
				-webkit-line-clamp: 2;
				/* 控制显示的行数 */
				-webkit-box-orient: vertical;
				overflow: hidden;
				text-overflow: ellipsis;
				/* 这行其实在这个场景下不起作用，但可以保留 */
				position: relative;
			}

			.title_font {
				font-size: 20px;
			}

			.orgnature {
				margin-left: 10px;
			}

			.view_style {
				margin: 20px 0;
			}
		}
	}
</style>