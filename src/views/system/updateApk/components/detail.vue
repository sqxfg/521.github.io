<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="apk详情" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent" @open="open">
		<div>
			<el-descriptions class="margin-top" title="信息详情" :column="2" border>
				<el-descriptions-item label="设备名称">
					{{rowData.softwareBrandLabel}}
				</el-descriptions-item>
				<el-descriptions-item label="更新类型">
					{{rowData.updateType}}
				</el-descriptions-item>
				<el-descriptions-item label="更新标签">
					{{rowData.updateVal}}
				</el-descriptions-item>
				<el-descriptions-item label="产品版本号">
					{{rowData.version}}
				</el-descriptions-item>
				<el-descriptions-item label="apk文件">
					<el-button size="small" type="primary" style="margin: 0" link
						@click="downLoad(rowData.apkUrl)">下载</el-button>
				</el-descriptions-item>
				<el-descriptions-item label="apk版本号">
					{{rowData.apkVersion}}
				</el-descriptions-item>
				<el-descriptions-item label="上传时间">
					{{rowData.createTime}}
				</el-descriptions-item>
				<el-descriptions-item label="更新时间">
					{{rowData.releaseTime }}
				</el-descriptions-item>
				<el-descriptions-item label="版本状态">
					{{rowData.current}}
				</el-descriptions-item>
				<el-descriptions-item label="更新人">
					{{rowData.updateUser}}
				</el-descriptions-item>
			</el-descriptions>

			<div class="textContent">
				更新内容
			</div>
			<div style="width: 1000px;">
				<Editor v-model="rowData.content" :min-height="192"></Editor>
			</div>
			<div class="textContent">
				注意事项
			</div>
			<div style="width: 1000px;">
				<Editor v-model="rowData.note" :min-height="192"></Editor>
			</div>
		</div>
	</el-drawer>
</template>

<script>
	import Editor from "@/components/Editor"

	import {
		getStorage,
		getTenantName
	} from "@/utils/auth"

	export default {
		data() {
			return {
				isShow: false,
			}
		},
		components: {
			Editor
		},
		props: ["showApkDetail", "rowData"],
		methods: {
			downLoad(url){
				window.open(url, "_self");
			},
			beforeClose() {
				this.$parent.showApkDetail = false
			},
			open() {
				if (this.rowData.updateLabel == '0') {
					this.rowData.updateVal = "大版本"
				} else if (this.rowData.updateLabel == '1') {
					this.rowData.updateVal = "小版本"
				} else {
					this.rowData.updateVal = "需求优化"
				}
			},
		},
		watch: {
			showApkDetail(val) {

				this.isShow = val
			}
		},

	}
</script>
<style>
	.textContent {
		color: #303133;
		font-weight: 700;
		margin: 16px 0;
	}

	:deep(.el-drawer__header) {
		margin-bottom: 20px !important;
	}
</style>