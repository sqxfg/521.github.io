<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="危机事件查看" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent" @open="open">
		<div class="">
			<el-descriptions title="基本信息">
				<el-descriptions-item label="所属组织 :">{{detailRow.strName}}</el-descriptions-item>
				<el-descriptions-item label="姓名 :">
					{{detailRow.visName}}
				</el-descriptions-item>
				<el-descriptions-item label="性别 :">
					<span v-for="item of sexList">
						<span v-if="detailRow.sex==item.dictValue">{{item.dictLabel}}</span>
					</span>
				</el-descriptions-item>
				<el-descriptions-item label="人员籍贯 :">
					{{detailRow.nativePlace}}
				</el-descriptions-item>
				<el-descriptions-item label="家庭住址 :">{{detailRow.address}}</el-descriptions-item>
				<el-descriptions-item label="相关人员 :">{{detailRow.relevantUser}}</el-descriptions-item>
				<el-descriptions-item label="联系方式 :">
					{{detailRow.phone}}
				</el-descriptions-item>
			</el-descriptions>
			<el-descriptions title="事件内容">
				<el-descriptions-item label="处理时间 :">{{detailRow.conversationDate}}</el-descriptions-item>
				<el-descriptions-item label="事件概述 :">
					{{detailRow.summary}}
				</el-descriptions-item>
				<el-descriptions-item label="处理方案 :">
					{{detailRow.programme}}
				</el-descriptions-item>
				<el-descriptions-item label="处理结果 :">
					{{detailRow.result}}
				</el-descriptions-item>
				<el-descriptions-item label="发生时间 :">{{detailRow.happenDate}}</el-descriptions-item>
				<el-descriptions-item label="备注 :">{{detailRow.remark}}</el-descriptions-item>
				<el-descriptions-item label="附件 :">
					<div v-if="detailRow.enclosureName&&detailRow.enclosureName.split(',').length>0"
						style="display: flex;flex-direction: column;align-items: self-start; ">
						<el-button size="small" type="primary" style="margin: 0;"
							v-for="(item,index) of detailRow.enclosureName.split(',')" :key="index" link
							@click="downLoad(detailRow.enclosure.split(',')[index])">{{item}}</el-button>
					</div>
				</el-descriptions-item>
			</el-descriptions>
		</div>
	</el-drawer>
</template>

<script>
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getOrgTree
	} from "@/api/system/orgAnizational";
	export default {
		data() {
			return {
				isShow: false,
				sexList: []
			}
		},
		props: ["lookDetail", "detailRow"],

		methods: {
			downLoad(item) {
				window.open(item, '_self')

			},

			beforeClose() {
				this.$parent.lookDetail = false
			},
			open() {
				//性别
				getData("sys_user_sex").then(res => {
					this.sexList = res.data
				})
			},
		},
		watch: {
			lookDetail(val) {
				console.log(this.detailRow, "？？");
				this.isShow = val
			}
		},
	}
</script>
<style scoped>
	._textarea {
		width: 500px;
	}

	._form {
		display: flex;
		flex-direction: column;
		align-items: baseline;
	}

	._bodyContent {
		padding: 30px;

	}
</style>