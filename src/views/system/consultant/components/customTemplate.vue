<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		@open="openDrawer">
		<template #header>
			<span class="_title">简易信息模板</span>
		</template>
		<el-checkbox-group v-model="checkList" class="_checkBox">
			<el-checkbox :label="item.id" v-for="item of tableList" :checked="item.enter=='0'"
				:disabled="item.enter=='0'">{{item.name}}</el-checkbox>
		</el-checkbox-group>
	</el-drawer>
</template>

<script>
	import {
		fieldList
	} from "@/api/system/organ"
	import {
		getStorage
	} from '@/utils/auth'

	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				tableList: "",
				formVal: {
					pageNum: 1,
					pageSize: 1000,
				},
				checkList: [],
			}
		},
		props: ["showTemplate"],
		components: {},
		methods: {
			openDrawer() {
				this.getList()
			},

			beforeClose() {
				this.$parent.showTemplate = false
			},

			getList() {
        this.formVal.enter = 0
				this.formVal.hostId = getStorage("orgId")
				fieldList(this.formVal).then(res => {
					this.tableList = res.rows
				})
			}
		},
		watch: {
			showTemplate(val) {
				this.isShow = val
			},
		},

	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */
	._checkBox {
		display: flex;
		flex-direction: column;
	}
</style>