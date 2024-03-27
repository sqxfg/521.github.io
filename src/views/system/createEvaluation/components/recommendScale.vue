<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="推荐量表" direction="rtl" size="85%"
		@closed="beforeClose" class="_bodyContent">
		<div v-for="item of 3" class="_everyOne">
			<UniversalTitle :Title="'开学测评场景'"></UniversalTitle>
			<div class="_content_flex">
				<div class="_content_left">
					<div class="_content_title">
						<div>
							<span>学校</span> <span>中小学</span>
						</div>
						<div>
							<el-button size="small" type="primary" :text="true">
								青少年心理测评量表
							</el-button>
							<el-button size="small" type="primary" :text="true">
								青少年心理测评量表
							</el-button>
							<el-button size="small" type="primary" :text="true">
								青少年心理测评量表
							</el-button>
						</div>
					</div>
					<div class="introduce">
						Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam at culpa saepe nam. Velit
						consequatur rem aliquid quisquam tenetur mollitia minus beatae, fuga porro, maiores illum dolore
						non, nisi atque.
					</div>
				</div>
				<el-button type="primary" size="large">使用场景</el-button>
			</div>
		</div>
	</el-drawer>
</template>

<script>
	import {
		getOrgTree,
		journalList
	} from "@/api/system/orgAnizational";
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	export default {
		data() {
			return {
				data: {
					pageNum: 1,
					pageSize: 10,
				}, //列表接口数据
				total: 0, //列表条数
				isShow: false,
				activities: "",
			}
		},

		components: {
			UniversalTitle
		},
		props: ["recommendScale", ],
		methods: {
			cancel() {
				this.$parent.recommendScale = false
			},


			searchVal() {
				this.getList()
			},
			// 表格序号

			beforeClose() {
				this.$parent.recommendScale = false
			},
		},
		watch: {
			recommendScale(val) {
				this.isShow = val
			}
		},
		mounted() {
			let data = {
				operName: localStorage.getItem("userName"),
				title: "单位管理"
			}
			journalList(data).then(res => {
				this.activities = res.rows
			})

		}
	}
</script>
<style scoped>
	._everyOne {
		margin-top: 50px;
	}

	.introduce {
		margin-top: 15px;
		letter-spacing: 1px;
	}

	._content_flex {
		display: flex;
		justify-content: space-around;
		align-items: center;
		margin-top: 15px;
	}

	._content_left {
		width: 80%;
	}

	._content_title {
		display: flex;
		justify-content: space-between;
	}
</style>
