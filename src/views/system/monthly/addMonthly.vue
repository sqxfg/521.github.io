<template>
	
		<div class="app-container">
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="230px" :rules="rules">
				<UniversalTitle :Title="'基本信息'"></UniversalTitle>
				<el-form-item label="※月报编号 :" prop="code">
					<div>
						{{monthlyNumber}}
					</div> 
					<el-select placeholder="请选择月报编号" v-model="queryParams.code" filterable
						style="width: 100px; margin-left: 10px;">
						<el-option :label="item" :value="item" v-for="(item,index) of 12" :key="index" />
					</el-select>
				</el-form-item>
				<el-form-item label="※所属组织 :" prop="StrId">
					<el-cascader :options="treeList" :props="{ checkStrictly: true,  value:'strId',label:'strName'}"
						clearable placeholder="请选择所属组织" @change="changeStr" v-model="queryParams.StrId"></el-cascader>
				</el-form-item>
				<UniversalTitle :Title="'周报内容'"></UniversalTitle>
				<el-form-item prop="followStudent" label="特别关注对象 : ">
					<el-select class="_inputWidth" placeholder="请选择姓名" v-model="queryParams.followStudent" filterable
						multiple>
						<el-option :label="item.label" :value="item.label" v-for="(item,index) of personList"
							:key="index" />
					</el-select>
				</el-form-item>
				<el-form-item prop="studentTrends" label="※本班级学生心理动向 : "> 
					<el-input v-model="queryParams.studentTrends" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
				<el-form-item prop="psychologyAdvice" label="您对本班级学生心理健康的建议 : ">
					<el-input v-model="queryParams.psychologyAdvice" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
				<el-form-item prop="perception" label="您的经历及感悟 : ">
					<el-input v-model="queryParams.perception" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
				<el-form-item prop="proposal" label="其他问题及建议 : ">
					<el-input v-model="queryParams.proposal" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
				<el-form-item prop="evaluation" label="※您对自己的工作评价 : ">
					<el-input v-model="queryParams.evaluation" placeholder="请输入..." class="_textarea" maxlength="200"
						type="textarea" />
				</el-form-item>
			</el-form>
			<div class="_btns">
		
				<el-button type="primary" @click="cancel('queryForm')" class=" cancel">取消</el-button>
				<el-button type="primary" @click="submitForm('queryForm')">保存</el-button>
			</div>
		</div>
</template>

<script>
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import {
		validateInputRegular,
		validateSelectRegular,
	} from "@/utils/reg.js"
	import {
		getStructure,
	} from "@/api/system/structure";
	import {
		addSummaryReport
	} from "@/api/system/psychologicalWork";
	import {
		getStorage,
		getTenantName
	} from '@/utils/auth'
	import {
		getOrgVisitor,
	} from "@/api/system/orgVisitor";
	export default {
		data() {
			return {
				orgTree: "",
				queryParams: {
					reportCode:"",
					code:"",
					reportType:"1",
					orgId:"",
					strId:"",
					StrId:"",
					followStudent:"",
					studentTrends:"",
					psychologyAdvice:"",
					perception:"",
					proposal:"",
					evaluation:"",
					
				}, //列表接口数据
				personList:[],
				treeList:[],
				monthlyNumber: "",
				
				rules: {
					code: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName:"编号"
					}],
					StrId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName:"组织"
					}],
					
					studentTrends: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName:"学生心理动向"
					}],
					evaluation: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName:"工作评价"
						
					}],
					talkContent: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur'
					}],
				}
			}
		},
		props: ["showAdd"],
		components: {
			UniversalTitle,
		},
		methods: {
			changeStr(e) {
				let id = e.slice(-1).join(",")
				this.queryParams.followStudent = ""
				this.getPerson(id)
			},
			getPerson(strId) {
				let visData = {
					strId: strId,
					pageNum: 1,
					pageSize: 10,
					orgId: getStorage("orgId"),
				}
				getOrgVisitor(visData).then(res => {
					this.visitorList = res.rows
					let arr = []
					res.rows.forEach(item => {
						let data = {}
			
						data.value = item.visitorId
						data.label = item.visitorName
			
						arr.push(data)
					})
					this.personList = arr
			
				})
			},
			
			beforeClose() {
				this.cancel()
			},
			cancel() {
				this.$router.go(-1)
			},
			submitForm(queryForm) {
				const now = new Date();
				
				const year = now.getFullYear();
				
				let month = now.getMonth() + 1;
				if(month<10){
					month="0"+month
				}else{
					month=month
				}
				let day = now.getDate();
				if(day<10){
					day="0"+day
				}else{
					day=day
				}
				this.queryParams.tenantName = getTenantName()
				this.queryParams.escalationTime=year+"-"+month+"-"+day
				this.queryParams.orgId = getStorage("orgId")
				this.$refs[queryForm].validate((val) => {
					if (val) {
						if(Array.isArray(this.queryParams.StrId)){
							this.queryParams.strId=this.queryParams.StrId.slice(-1).join(",")
						}else{
							this.queryParams.strId=this.queryParams.StrId
						}
						this.queryParams.reportCode=this.monthlyNumber+"-"+this.queryParams.code
						this.queryParams.followStudent=this.queryParams.followStudent.join(",")
						addSummaryReport(this.queryParams).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '添加成功',
									type: 'success'
								});
								this.cancel()
							}else{
								
							}
						})
					}
				})
			
			},
		},
	
		mounted() {
			let data = {}
			data.orgId = getStorage("orgId")
			getStructure(data).then(res => {
				this.treeList = res.data
			})
			this.monthlyNumber= new Date().getFullYear()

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
