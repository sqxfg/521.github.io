<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="周报" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent">
		<div class="">
			<!-- <UniversalTitle :Title="'基本信息'"></UniversalTitle> -->
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="230px">
				<UniversalTitle :Title="'基本信息'"></UniversalTitle>
				<el-form-item label="周报编号 :">
					{{weekNumber}}
				</el-form-item>
				<el-form-item label="※所属组织 :">
					<el-select placeholder="请选择所属组织" v-model="queryParams.status">
						<el-option :label="item.orgName" :value="item.orgId" v-for="(item,index) of orgTree"
							:key="index" />
					</el-select>
				</el-form-item>
				<UniversalTitle :Title="'周报内容'"></UniversalTitle>
				<el-form-item prop="educational" label="特别关注对象 : ">
					<el-button type="primary" :text="true" @click="checkPerson">请选择特别关注对象</el-button>
				</el-form-item>
				<el-form-item prop="remark" label="※本班级学生心理动向 : ">
					<el-input v-model="queryParams.remark" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
				<el-form-item prop="remark" label="您对本班级学生心理健康的建议 : ">
					<el-input v-model="queryParams.remark" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
				<el-form-item prop="remark" label="您的经历及感悟 : ">
					<el-input v-model="queryParams.remark" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
				<el-form-item prop="remark" label="其他问题及建议 : ">
					<el-input v-model="queryParams.remark" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
				<el-form-item prop="remark" label="※您对自己的工作评价 : ">
					<el-input v-model="queryParams.remark" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
			</el-form>
			<div class="_btns">
				<el-button type="primary" @click="cancel()" class=" cancel">取消</el-button>
				<el-button type="primary" @click="submitForm()" class="">保存</el-button>
			</div>
			<checkVisitor :showVisitor="showVisitor"></checkVisitor>
		</div>
	</el-drawer>
</template>

<script>
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import checkVisitor from "./checkVisitor"
	import {
		getOrgTree
	} from "@/api/system/orgAnizational";
	export default {
		data() {
			return {
				isShow: false,
				orgTree: "",
				activities: "",
				total: 0, //列表条数
				tableData: [],
				queryParams: {
					orgName: "",
					pageNum: 1,
					pageSize: 10,
					orgNature: "",
					contractPeriod: "",
					areaCode: [],
					status: "",
					remark: "",
					searchValue: ""
				}, //列表接口数据
				weekNumber: "",
				showVisitor: false,
			}
		},
		props: ["checkDetail"],
		components: {
			UniversalTitle,
			checkVisitor
		},
		methods: {
			// 表格序号
			indexMethod(index) {
				return (this.data.pageNum - 1) * this.data.pageSize + index + 1;
			},
			checkPerson() {
				this.showVisitor = true
			},
			beforeClose() {
				this.$parent.checkDetail = false
			},
			cancel() {
				this.$parent.checkDetail = false
			},
			getList() {
				this.loading = true

			},
		},
		watch: {
			checkDetail(val) {

				this.isShow = val
			}
		},
		mounted() {
			this.getList()
			//上级组织
			getOrgTree(localStorage.getItem("orgId")).then(res => {
				this.orgTree = res.data
			})
			var d1 = Math.ceil((new Date() - new Date(new Date().getFullYear().toString())) / (24 * 60 * 60 * 1000));
			var week = new Date(new Date().getFullYear().toString() + "/01/01").getDay(); //0是周天
			var total = Math.ceil((d1 + week - 1) / 7);
			this.weekNumber = new Date().getFullYear() + "-" + total
		}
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
