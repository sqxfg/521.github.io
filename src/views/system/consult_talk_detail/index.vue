<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="查看"  direction="rtl" size="100%" @closed="beforeClose"
		class="_bodyContent">
		<div>
			<UniversalTitle :Title="'咨询记录'"></UniversalTitle>
			<div class="_timeline">
				<el-timeline>
					<el-timeline-item v-for="(activity, index) in activities" :key="index"
						:timestamp="activity.operTime">
						<div>
							<el-form  class="_everyForm" label-position="left">
								<el-form-item label="咨询师 :">
									组织
								</el-form-item>
								<el-form-item label="咨询维度 :">
									学习压力
									学习压力
									学习压力
									学习压力
								</el-form-item>
								<el-form-item label="来源 :">
									服务站
								</el-form-item>
								<el-form-item label="是否上报 :">
									否
								</el-form-item>
							</el-form>
						</div>
						<div>
							咨询记录 :
						</div>
					</el-timeline-item>
				</el-timeline>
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
				isShow: true,
				orgTree:"",
				activities: ""
			}
		},

		components: {
			UniversalTitle,
		},
		props: ["checkDetail", " detailRow", "natureList"],
		methods: {
			beforeClose() {
				this.$parent.checkDetail = false
			},
		},
		
		mounted() {
			
			let data={
				operName:localStorage.getItem("userName"),
				title:"单位管理"
			}
			journalList(data).then(res=>{
				this.activities = res.rows
			})
				
		}
	}
</script>
<style scoped>
	._timeline {
		height: 720px;
		overflow-y: auto;
		padding: 10px;
	}

	:deep(.el-drawer) {
		height: 100% !important;
	}

	

	._everyForm {
		display: flex;
		justify-content: space-between;
		width: 60%;
		flex-wrap: wrap;
	}

	._bodyContent {
		padding: 30px;

	}
</style>
