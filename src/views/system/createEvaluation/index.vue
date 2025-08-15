<template>
	<div class="backView">
		<backTop backTitle="创建测评"></backTop>
		<div class="app-container backfroundNone">
			<el-form label-width="170px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules"
				style="margin-top: 50px;min-height: 75vh">
				<el-form-item prop=" taskType" label="测评类型 : ">
					<el-radio-group v-model="formVal.taskType" @input="checkEvaluation">
						<el-radio-button label="1">团体测评</el-radio-button>
						<el-radio-button label="0" :disabled="taskGroup2">个体测评</el-radio-button>
					</el-radio-group>
				</el-form-item>
				<el-form-item prop="taskGroup" label="测评群体 : ">
					<el-radio-group v-model="formVal.taskGroup" @change="changeTaskGroup">
						<el-radio-button :label="item.dictValue"
							v-for="item of groupList">{{item.dictLabel}}</el-radio-button>
					</el-radio-group>
				</el-form-item>
				<el-form-item prop="taskName" label="测评名称 : "
					v-if="formVal. taskType==1||(formVal.taskType==0&&formVal.taskGroup!=0)">
					<el-input class="_inputWidth" v-model="formVal.taskName" placeholder="请输入测评名称" maxlength="50" />
				</el-form-item>
				<el-form-item prop="contractPeriod" label="测评时间 : ">
					<div style="width: 250px;">
						<el-date-picker v-model="formVal.contractPeriod" :disabled-date="disabledDate"
							type="datetimerange" range-separator="~" start-placeholder="开始时间" end-placeholder="结束时间"
							value-format="YYYY-MM-DD HH:mm:ss" :default-time="defaultTime" />
					</div>
				</el-form-item>
				<el-form-item label="补充信息 : " required>

					<el-radio-group v-model="formVal.templateType">
						<el-radio-button label="0" @click="checkTemplate('0')">简易信息模板</el-radio-button>
						<el-radio-button label="1" @click="checkTemplate('1')">自定义信息模板</el-radio-button>
					</el-radio-group>
				</el-form-item>

				<el-form-item label="选择量表 : " required>
					<el-tag v-for="tag in tableCheckedVal" :key="tag.name" closable @close="delectScale(tag)">
						{{tag.name}}
					</el-tag>
					<el-button type="primary" link @click="checkScale" v-if="tableCheckedVal.length!=3">自主选择量表
					</el-button>

					<el-button type="primary" link @click="lookScale">系统推荐量表组合</el-button>
				</el-form-item>

				<el-form-item label="量表介绍 : " required>
					<el-radio-group v-model="formVal.scaleIntroduce">
						<el-radio-button label="0">开启</el-radio-button>
						<el-radio-button label="1">关闭</el-radio-button>
					</el-radio-group>

				</el-form-item>
				<el-form-item label="测评报告 : " required>
					<el-radio-group v-model="formVal.reportDisplay">
						<el-radio-button label="0">显示</el-radio-button>
						<el-radio-button label="1">不显示</el-radio-button>
					</el-radio-group>

				</el-form-item>
				<el-form-item prop="contactName" label="负责人 : ">
					<el-select placeholder="请选择负责人" v-model="formVal.contactName">
						<el-option :label="item.nickName" :value="item.nickName" v-for="(item,index) of contactNameList"
							:key="index" />
					</el-select>
				</el-form-item>
<!--				<el-form-item prop="orgNature" label="单位性质 : " v-if="formVal.taskGroup == '1'">-->
<!--					<el-select placeholder="请选择单位性质" v-model="formVal.orgNature" @change="getOrganizational">-->
<!--						<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of NatureList"-->
<!--							:key="index" />-->
<!--					</el-select>-->
<!--				</el-form-item>-->
<!--				<el-form-item prop="stage" label="教育阶段 : " v-if="formVal.orgNature == '0' && formVal.taskGroup == '1'">-->
<!--					<el-select placeholder="请选择教育阶段" v-model="formVal.stage" @change="getOrganizational">-->
<!--						<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of stageList"-->
<!--							:key="index" />-->
<!--					</el-select>-->
<!--				</el-form-item>-->
				<el-form-item prop="OrgIds" label="选择下属单位 : " v-if="formVal.taskGroup=='1'">
					<el-cascader :options="orgTree"
						:props="{  multiple: true, emitPath:false, value:'orgId',label:'orgName'}" clearable
						placeholder="请选择下属单位" v-model="formVal.OrgIds" ref="cascader"></el-cascader>
				</el-form-item>
				<el-form-item prop="VisType" label="关联人员类型 : " v-if="formVal.taskGroup!='2' && formVal.taskType=='1' ">
					<el-select placeholder="请选择人员类型" popper-class="select-popper-scroll"  v-model="formVal.VisType" multiple clearable>
						<el-option :label="item.typeName" :value="item.typeValue" v-for="(item,index) of typeNameList"
							:key="index" />
					</el-select>
				</el-form-item>
				<el-form-item label="测评对象 : " required v-if="formVal.taskGroup=='0'">
					<el-button type="primary" link @click="checkPerson">请选择测评对象</el-button>
					<div class="_personList" v-if="checkboxListPersonStr.length>0">
						<el-tooltip class="item" effect="dark" :content="checkboxListPersonStr.toString()"
							placement="top-start">
							{{checkboxListPersonStr.toString()}}&nbsp;
						</el-tooltip>
					</div>
				</el-form-item>
			</el-form>
<<<<<<< HEAD
      <div style="height: 100px"></div>
=======
      <div style="height: 20px"></div>
>>>>>>> 7f09a2cd59fe3e490c8f0bfaf2f909ae490a5375
			<div class="btnBox">
				<el-button @click="cancel('queryForm')">取消</el-button>
				<el-button :loading="status" type="primary" @click="submitForm('formVal')" class="margin_f_20">保存</el-button>
			</div>
			<checkVisitor :checkVisitor="checkVisitor" ref="checkVisitor" :taskType="formVal.taskType"
				:strIds="formVal.strIds" :visitorIds="formVal.visitorIds"></checkVisitor>
			<customTemplate :showTemplate="showTemplate" :templateType="formVal.templateType"></customTemplate>
		</div>
	</div>
</template>

<script>
	import {
		validateTime,
		validateTaskName,
		validateSelectRegular,
		validateMultipleRegular
	} from "@/utils/reg.js"
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		getTenantName,
		getStorage
	} from '@/utils/auth'
	import {
		getOrganizational,getUnitNature,getStage
	} from "@/api/system/orgAnizational";
	import checkVisitor from "./components/checkVisitor"
	import customTemplate from "./components/customTemplate"
  import {
    createTestTask,
    getContactName
  } from "@/api/system/orgTesttask";
	import {
		getPersonneTypeList,
	} from "@/api/system/orgVisitor";
	import {
		fieldList
	} from "@/api/system/organ"
	export default {
		data() {
			return {
				formVal: {
					pageNum: 1,
					pageSize: 1000,
					taskType: "0",
					taskName: "",
					taskGroup: "0",
					VisType: [],
					visType: "",
					contactName: "", //负责人
					dateStart: "",
					dateEnd: "",
					contractPeriod: "",
					templateIds: "", //模板id
					strIds: [], //测评对象 组织
					visitorIds: [], //测评对象 人员
					scaleIds: "", //量表id
					orgNature: "",
					orgIds: "", //下属企业
					OrgIds: "",
					templateType: "", //模板类型 简单 /自定义
					supplement: 0, //是否开启模板
					scaleIntroduce: "1",
					persionType: '1', //区分是测评完善信息还是档案完善
					reportDisplay: "0",
          stage: ""
				},
				groupList: [],
				contactNameList: [], //负责人列表
				showTemplate: false,
				tableCheckedVal: "", //量表名字展示数组
				checkboxListPersonStr: [], //测评对象展示数组
				orgTree: [],
				checkVisitor: false,
				taskGroup2: false,
				typeNameList: "",
				defaultTime: [new Date(0, 0, 0, 0, 0, 0), new Date(0, 0, 0, 23, 59, 59)],
				rules: {
					contractPeriod: [{
						required: true,
						validator: validateTime,
						trigger: 'change'
					}],
					taskName: [{
						required: true,
						validator: validateTaskName,
						trigger: 'blur'
					}],
					contactName: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "负责人"
					}],
          orgNature: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "单位性质"
					}],
          stage: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "教育阶段"
					}],
					OrgIds: [{
						type: "array",
						required: true,
						validator: validateMultipleRegular,
						trigger: 'blur',
						regName: "下属企业"
					}],
					VisType: [{
						type: "array",
						required: true,
						validator: validateMultipleRegular,
						trigger: 'change',
						regName: "人员类型"
					}],
				},
        NatureList: [],
        stageList: [],
        status:false
			}
		},
		components: {
			checkVisitor,
			customTemplate
		},

		methods: {
      getNature() {
        getUnitNature().then(res => {
          this.NatureList = res.data
        })
      },
      getStage() {
        getStage().then(res => {
          this.stageList = res.data
        })

      },
			changeTaskGroup(e) {
				if (e == '2') {
					this.formVal.taskType = '1'
					this.taskGroup2 = true
				} else {
					this.taskGroup2 = false
				}
				if (e == '1') {
					let arr = []
					this.typeNameList.forEach(item => {
						if (item.increaseType == '0') {
							arr.push(item)
						}
					})
					this.typeNameList = arr
				} else {
					this.getTypeList()
				}
			},
			disabledDate(time) {
				return time.getTime() < Date.now() - 8.64e7;
			},
			delectScale(item) {
				this.tableCheckedVal.forEach((p, i) => {
					if (p.id == item.id) {
						this.tableCheckedVal.splice(i, 1)
					}
				})
			},

			checkTemplate(e) {
				let index = e
				this.showTemplate = true
				this.formVal.templateType = index
			},
			checkEvaluation(e) {
				let arr = []

				if (e.target._value == 0) {
						this.groupList = this.groupList.filter(item => item.dictValue == 0)
				} else {
					this.getTask_group()
				}
				//重置表单
				this.$refs.formVal.resetFields();
				this.checkboxListPersonStr = []
				this.$refs.checkVisitor.closeBtn()
			},

			checkPerson() {
				this.checkVisitor = true
			},
			checkScale() {
				localStorage.setItem("formVal", JSON.stringify(this.formVal))
				localStorage.setItem("checkboxListPersonStr", JSON.stringify(this.checkboxListPersonStr))

				this.$router.push({
					path: "checkScale",
					query: {
						tableCheckedVal: JSON.stringify(this.tableCheckedVal),
						backType: "0"
					}
				});

			},
			// 创建测评
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						if (this.formVal.contractPeriod) {
							this.formVal.dateStart = this.formVal.contractPeriod[0]
							this.formVal.dateEnd = this.formVal.contractPeriod[1]
						}
						if (!this.formVal.templateType) {
							this.$message.error('请选择信息模板!');
							return false
						}
						if (this.tableCheckedVal.length > 0) {
							let arr = []
							this.tableCheckedVal.forEach(item => {
								arr.push(item.id)
							})
							this.formVal.scaleIds = arr.join(",")
						} else {
							// 提示
							this.$message.error('请选择量表!');
							return false
						}

						if (this.formVal.VisType.length > 0) {
							this.formVal.visType = this.formVal.VisType.join(",")
						}
						let OrgIds = []
						if (this.formVal.OrgIds) {
							if (this.formVal.OrgIds.length > 0) {
								let arr = this.$refs['cascader'].getCheckedNodes()
								arr.forEach(ITEM => {
									OrgIds.push(ITEM.value)
								})
								this.formVal.orgIds = OrgIds.join(",")
							}
						}
						if (this.checkboxListPersonStr.length == 0 && this.formVal.taskGroup == 0) {
							this.$message.error('请选择测评对象!');
							return false
						}

						if (this.formVal.taskGroup == 1 || this.formVal.taskGroup == 2) {
							this.formVal.strIds = []
							this.formVal.visitorIds = []
						}


						this.formVal.tenantName = getTenantName()
						this.formVal.taskRange = this.checkboxListPersonStr.toString()
						this.formVal.orgId = localStorage.getItem("orgId")
            if (this.formVal.taskGroup != '1'){
              this.formVal.orgNature = localStorage.getItem("orgNature")
            }
            this.status = true
						createTestTask(this.formVal).then(res => {
              this.status = false
							if (res.code == "200") {
								this.$message({
									message: '创建成功',
									type: 'success'
								});
								// 创建成功后清除 formVal字段缓存
								setTimeout(() => {
									this.cancel()
								})
							}
						})
					}
				})
			},
			lookScale() {
				localStorage.setItem("formVal", JSON.stringify(this.formVal))
				localStorage.setItem("checkboxListPersonStr", JSON.stringify(this.checkboxListPersonStr))
				this.$router.push({
					path: "/testTask/RecommendedScale",

				});
			},


			cancel() {
				const obj = {
					path: "orgTesttask",
				};
				this.$tab.closeOpenPage(obj);
				localStorage.removeItem("formVal");
				localStorage.removeItem("checkboxListPersonStr");
			},
			getList() {
				this.formVal.enter = this.formVal.templateType
				fieldList(this.formVal).then(res => {
					this.tableList = res.rows
				})
			},
			getContactName() {
				let data = {
					pageNum: 1,
					pageSize: 1000,
					orgId: localStorage.getItem("orgId")
				}
				getContactName(data).then(res => {
					this.contactNameList = res.rows
				})
			},
			getTask_group() {
				//测评群体
				getData("task_group").then(res => {
					let groupList = res.data

					let arr = []
					// touristTask 1 关闭游客
					//0 subordinateLimitation允许创建下级单位
					if (getStorage('touristTask') == '1') {
						if (getStorage('subordinateLimitation') ==
							'0') {
							this.groupList = groupList.filter(item => item.dictValue != 2)
						} else {
							this.groupList = groupList.filter(item => item.dictValue == 0)
						}
					} else {
						if (getStorage('subordinateLimitation') ==
							'1') {
							this.groupList = groupList.filter(item => item.dictValue != 1)
						} else {
							this.groupList = groupList
						}
					}
					// 个体没有附属单位
					if (this.formVal.taskType == '0') {
						this.groupList = this.groupList.filter(item => item.dictValue == 0)
					}
				})
			},
			getTypeList() {
				let data = {
					typeKey: "org_members",
					pageNum: 1,
					pageSize: 50,
					orgId: localStorage.getItem("orgId")
				}
				getPersonneTypeList(data).then(res => {
					this.typeNameList = res.rows
					this.typeNameList = this.typeNameList.filter(item => item.typeValue != 18)
				})
			},
      getOrganizational(){
        let Data = {
          ancestors: localStorage.getItem("orgId"),
          orgNature: this.formVal.orgNature,
          stage: this.formVal.stage,
        }
        getOrganizational(Data).then(res => {
          this.orgTree = res.data
          if (this.orgTree.length == 0){
            this.$message.error('施测人员不可为0!');
          }
        })
      }
		},

		mounted() {
			this.formVal.scaleIntroduce = JSON.parse(getStorage("userObj")).scaleIntroduce
			let Data = {
				ancestors: localStorage.getItem("orgId")
			}
			getOrganizational(Data).then(res => {
				this.orgTree = res.data
			})
			this.formVal.taskType = this.$route.query.taskType

			this.getTask_group()
			if (localStorage.getItem("formVal")) {
				this.formVal = JSON.parse(localStorage.getItem("formVal"))
			}
			if (localStorage.getItem("checkboxListPersonStr")) {
				this.checkboxListPersonStr = JSON.parse(localStorage.getItem("checkboxListPersonStr"))
			}
			this.getContactName()
			if (this.$route.query.tableCheckedVal) {
				this.tableCheckedVal = JSON.parse(this.$route.query.tableCheckedVal)
			}
			this.getTypeList()
      this.getNature()
      this.getStage()
		},

	}
</script>

<style scoped>
	.app-container {
		background: #fff;
	}

	._personList {
		width: 300px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		color: #666;
	}

	._btns {

		display: flex;
		position: absolute;
		bottom: 10%;
		left: 50%;
		transform: translate(-50%, -50%);
	}



	._input {
		width: 250px;

	}
  .btnBox{
    position: sticky !important;
    background-color: white;
<<<<<<< HEAD
    bottom: 35px !important;
=======
    bottom: 0px !important;
    z-index: 9;
    height: 100px;
    align-items: start;
    padding-top: 20px;
>>>>>>> 7f09a2cd59fe3e490c8f0bfaf2f909ae490a5375
  }
  .app-main{
    height: calc(100vh - 100px);
  }
</style>