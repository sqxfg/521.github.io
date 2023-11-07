<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="测评信息" direction="rtl" size="100%"
		@closed="beforeClose" class="_bodyContent">
		<div>
			<UniversalTitle :Title="'测评信息'"></UniversalTitle>
			<el-form label-width="130px" class="_everyForm" label-position="left">
				<el-form-item label="测评类型 :">
					{{detailRow.taskType=='0'?'团体测评':'个体测评'}}
				</el-form-item>
				<el-form-item label="测评名称 :" v-if="detailRow.taskType=='0'">
					{{detailRow.taskName}}
				</el-form-item>
				<el-form-item label="测评群体 :">
					<div v-for="(p,index) of visType">
						<span v-if="index==detailRow.visType">{{p}}</span>
					</div>
				</el-form-item>
				<el-form-item label="信息补充模板 :">
					<div v-if="detailRow.templateType==0">
						简易模板
					</div>
					<div v-else>
						自定义模板
					</div>
				</el-form-item>
				<el-form-item label="选择量表 :">
					{{detailRow.scaleName}}
				</el-form-item>
				<el-form-item label="报告自动推送 :">
					是否自动推送
				</el-form-item>
				<el-form-item label="咨询师 :">
					{{detailRow.contactName}}
				</el-form-item>
				<el-form-item label="人员类型 :">
					还没写
				</el-form-item>
				<el-form-item label="下属企业 :">
					<div>
						<div class="_img">图片</div>
						<div>
							<el-button size="small" type="primary" :text="true" @click="goDetail(scope.row)">查看
							</el-button>
							<el-button size="small" type="primary" :text="true" @click="goDetail(scope.row)">下载
							</el-button>
						</div>
					</div>
				</el-form-item>
				<el-form-item label="测评对象 :">
					{{detailRow.taskRange}}
				</el-form-item>
				<el-form-item label="测评二维码 :">
					二维码
				</el-form-item>

			</el-form>
		</div>
		<div>
			<UniversalTitle :Title="'设置信息'"></UniversalTitle>
			<el-form label-width="130px" class="_everyForm" label-position="left">
				<el-form-item label="本次测评客服 :">
					{{serviceTel}}
					<el-button size="small" type="primary" :text="true" @click="setUp">设置
					</el-button>
				</el-form-item>
				<el-form-item label="默认测评客服 :">
					11400-3434-22
				</el-form-item>
				<el-form-item label="在线咨询 :">
					<el-switch v-model="isOpen" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" @change="changeOnLine"/>
				</el-form-item>
				<el-form-item label="量表介绍 :">
					<el-switch v-model="isOpen" style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" @change="changeIntrduce"/>

				</el-form-item>
			</el-form>
			<el-dialog class="custom-dialog-modal" v-model="isSet" width="25%">
				<template #header>
					<span class="_title">设置</span>
				</template>
				<el-input v-model="serviceTel" placeholder="请设置本次服务电话" class="_input" />
				<div class="_btns">
					<el-button type="primary" @click="cancel" class=" cancel">取消</el-button>
					<el-button type="primary" @click="submitForm">确定</el-button>
				</div>
			</el-dialog>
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
				isShow: false,
				orgTree: "",
				activities: "",
				isOpen: true,
				isSet: false,
				serviceTel: "11",
				visType:["单位内部人员","附属单位","社会游客人员"],
			}
		},
		components: {
			UniversalTitle,
		},
		props: ["EvaluationInformation", "detailRow"],
		methods: {
			//是否开启在线咨询
			changeOnLine(e){
				console.log(e,"？？true false");
			},
			//是否开启介绍
			changeIntrduce(){
				
			},
			cancel(){
				this.isSet = false
			},
			submitForm(){
				console.log(this.detailRow,"确定修改");
			},
			setUp() {
				console.log(this.detailRow,"确定修改");
				this.isSet = true
			},
			beforeClose() {
				this.$parent.EvaluationInformation = false
			},
		},
		watch: {
			EvaluationInformation(val) {
				this.isShow = val
			}
		},
		mounted() {
			getOrgTree(localStorage.getItem("orgId")).then(res => {
				this.orgTree = res.data
			})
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
	._btns {
		margin-top: 20px;
	}

	._img {
		width: 105px;
		height: 100px;
		background-color: red;
	}

	._timeline {
		height: 500px;
		overflow-y: auto;
		padding: 10px;
	}




	._everyForm {
		margin-left: 50px;
	}

	._bodyContent {
		padding: 30px;

	}
</style>
