<template>
	<div class="backView">
		<backTop backTitle="量表详情"></backTop>
		<div class="app-container scaleModal backfroundNone">

			<el-tabs v-model="activeName" class="mT25">
				<el-tab-pane label="量表介绍" name="scaleInfo">
					<scale-info-tab :info="scaleInfo" />
				</el-tab-pane>
				<el-tab-pane label="量表题目管理" name="scaleSubject" v-if="addtag=='1'">
					<scaleSubject :rowId="tableId" :isCreateTask="isCreateTask" :addtag="addtag"></scaleSubject>
				</el-tab-pane>
				<el-tab-pane label="量表因子管理" name="scaleFactor" v-if="addtag=='1'">
					<scaleFactor :rowId="tableId" :isCreateTask="isCreateTask"></scaleFactor>
				</el-tab-pane>
				<el-tab-pane label="量表表达式管理" name="scaleExpression" v-if="addtag=='1'">
					<scaleExpression :rowId="tableId" :isCreateTask="isCreateTask"></scaleExpression>
				</el-tab-pane>
				<el-tab-pane label="量表常模管理" name="scaleNorm" v-if="addtag=='1'">
					<scaleNorm :rowId="tableId" :isCreateTask="isCreateTask"></scaleNorm>
				</el-tab-pane>
				<el-tab-pane label="量表预警分值管理" name="scaleWarning" v-if="addtag=='1'">
					<scaleWarning :rowId="tableId" :isCreateTask="isCreateTask"></scaleWarning>
				</el-tab-pane>
				<el-tab-pane label="无效测评处理建议" name="invalidScale" v-if="addtag=='1'">
					<invalidScale :rowId="tableId" :isCreateTask="isCreateTask"
						v-model:invalidSuggestion="invalidSuggestion"></invalidScale>
				</el-tab-pane>
				<el-tab-pane label="学生建议" name="studentAdvice" v-if="addtag=='1'">
					<studentAdvice :rowId="tableId" :isCreateTask="isCreateTask"></studentAdvice>
				</el-tab-pane>
			</el-tabs>

			<!-- <el-form label-width="100px">
      <div style="text-align: center;margin-left:-100px;margin-top:10px;">
        <el-button @click="close()">返回</el-button>
      </div>
    </el-form> -->
		</div>
	</div>
</template>

<script setup>
	import {
		listScale,
		getScale,
		getSubjectList
	} from "@/api/system/scale";
	import scaleInfoTab from "./scaleInfoTab.vue"
	import scaleSubject from "./scaleSubject.vue"
	import scaleFactor from "./scaleFactor.vue"
	import scaleExpression from "./scaleExpression.vue"
	import scaleNorm from "./scaleNorm.vue"
	import scaleWarning from "./scaleWarning.vue"
	import invalidScale from "./invalidScale.vue"
	import studentAdvice from "./studentAdvice.vue"
	import {
		onMounted
	} from "vue";
	const route = useRoute();
	const router = useRouter();
	const {
		proxy
	} = getCurrentInstance();
	const tableId = proxy.$route.query.id //route.query && route.query.id;
	const addtag = proxy.$route.query.addtag //是否是平台量表 1机构 0平台
	import useUserStore from '@/store/modules/user'
	const userStore = useUserStore()
	const adminStatus = computed(() => userStore.adminStatus)
	const activeName = ref("scaleInfo");
	const tableHeight = ref(document.documentElement.scrollHeight - 245 + "px");
	const tables = ref([]);
	const columns = ref([]);
	const dictOptions = ref([]);
	const scaleInfo = ref({});
	const isCreateTask = route.query.isCreateTask;
	const invalidSuggestion = ref(null)
	/** 返回按钮操作 */
	function handleClose() {
		let obj = {}
		if (adminStatus.value) {
			obj = {
				path: "/scale/adminScale"
			};
		} else {
			obj = {
				path: "/scale/scale"
			};
		}
		proxy.$tab.closeOpenPage(obj);
	}
	/* function close() {
		if(isCreateTask=='1'){
			router.go(-1)
		}else{
			const obj = { path: "scale", query: { t: Date.now(), pageNum: route.query.pageNum } };
			proxy.$tab.closeOpenPage(obj);
		}
	 
	} */
	onMounted(() => {
		if (tableId) {
			getScale(tableId).then(response => {
				console.log(response, "1212")
				response.data.labelId = response.data.labelId.split(",")
				scaleInfo.value = response.data;
				invalidSuggestion.value = response.data.invalidSuggestion

			})

		}
	});
</script>
<style>
	.mT25 {
		margin-top: 25px;
	}

	.scaleModal .el-overlay {
		top: 50px !important;
	}

	.scaleModal .el-tab-pane {
		height: calc(100vh - 200px);
		overflow-y: scroll;
	}

	.scaleModal .pagination-container {
		position: relative;
	}
</style>