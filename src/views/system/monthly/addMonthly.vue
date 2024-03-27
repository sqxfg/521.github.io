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
				<el-form-item label="※所属组织 :" prop="strId">
					<el-select placeholder="请选择所属组织" v-model="queryParams.strId" filterable>
						<el-option :label="item.orgName" :value="item.orgId" v-for="(item,index) of orgTree" :key="index" />
					</el-select>
				</el-form-item>
				<UniversalTitle :Title="'周报内容'"></UniversalTitle>
				<el-form-item prop="educational" label="特别关注对象 : ">
					<el-button type="primary" :text="true" @click="checkPerson">请选择特别关注对象</el-button>
					<div class="_personList" v-if="queryParams.followStudent.length>0">
						<el-tooltip class="item" effect="dark" :content="queryParams.followStudent.toString()"
							placement="top-start">
							{{queryParams.followStudent.toString()}}&nbsp;
						</el-tooltip>
					</div>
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
			<checkVisitor :showVisitor="showVisitor"></checkVisitor>
		</div>
</template>

<script>
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle"
	import {
		validateInputRegular,
		validateSelectRegular,
	} from "@/utils/reg.js"
	import {
		getOrgTree
	} from "@/api/system/orgAnizational";
	import {
		addSummaryReport
	} from "@/api/system/psychologicalWork";
	import {
		getStorage,
		getTenantName
	} from '@/utils/auth'
	import checkVisitor from "./components/checkVisitor" 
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
					followStudent:"",
					studentTrends:"",
					psychologyAdvice:"",
					perception:"",
					proposal:"",
					evaluation:""
				}, //列表接口数据
				
				monthlyNumber: "",
				showVisitor: false,
				
				rules: {
					code: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName:"编号"
					}],
					strId: [{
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
			checkVisitor
		},
		methods: {
			
			checkPerson() {
				this.showVisitor = true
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
						if(this.queryParams.followStudent.length==0){
							this.$message.error('请选择特别关注对象!');
							return false
						}else{
							this.queryParams.followStudent=this.queryParams.followStudent.join(",")
						}
						this.queryParams.reportCode=this.monthlyNumber+"-"+this.queryParams.code
						console.log(this.queryParams,"this.queryParams");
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
			getOrgTree(localStorage.getItem("orgId")).then(res => {
				this.orgTree = res.data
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
