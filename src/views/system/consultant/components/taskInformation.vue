<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="测评信息" direction="rtl" size="100%" @open="open"
		@closed="beforeClose" class="_bodyContent">
		<div>
			<UniversalTitle :Title="'测评信息'"></UniversalTitle>
			<el-form label-width="130px" class="_everyForm" label-position="left">
				<el-form-item label="测评类型 :">
					{{detailRow.taskType=='1'?'团体测评':'个体测评'}}
				</el-form-item>
				<el-form-item label="测评名称 :" v-if="detailRow.taskType=='1'">
					{{detailRow.taskName}}
				</el-form-item>
				<el-form-item label="测评群体 :" v-if="detailRow.taskGroup==0&&detailRow.taskType=='1'">
					<div v-for="(p,index) of groupList">
						<span v-if="p.dictValue==detailRow.taskGroup">{{p.dictLabel}}</span>
					</div>
				</el-form-item>
				<el-form-item label="信息补充模板 :" v-if="detailRow.supplement==0">
					<div v-if="detailRow.templateType==0">
						简易模板
					</div>
					<div v-else>
						自定义模板
					</div>
				</el-form-item>
				<el-form-item label="测评活动时间 :">
					<div>
						{{detailRow.dateStart}}-{{detailRow.dateEnd}}
					</div>

				</el-form-item>
				<el-form-item label="选择量表 :">
					{{detailRow.scaleName}}
				</el-form-item>

				<el-form-item label="咨询师 :">
					{{detailRow.contactName}}
				</el-form-item>
				<el-form-item label="人员类型 :" v-if="detailRow.taskGroup!=2">
					{{visTypeName}}
				</el-form-item>
				<el-form-item label="下属企业 :" v-if="detailRow.taskGroup==1">
					<div>
						<div class="_img">图片</div>
						<div>
							<el-button size="small" type="primary" link @click="goDetail(scope.row)">查看
							</el-button>
							<el-button size="small" type="primary" link @click="goDetail(scope.row)">下载
							</el-button>
						</div>
					</div>
				</el-form-item>
				<el-form-item label="测评对象 :" v-if="detailRow.taskGroup!=2">
					<div class="_personList">
						<el-tooltip class="item" effect="dark" :content="detailRow.taskRange" placement="top-start">
							{{detailRow.taskRange}}&nbsp;
						</el-tooltip>
					</div>
				</el-form-item>
				<el-form-item label="测评二维码 :" v-if="detailRow.taskGroup==2">
					<div class="imgStyle">
						<img :src="imgUrl" alt=""  style="width: 100%;height: 100%;"/>
					</div>
					
				</el-form-item>
			</el-form>
		</div>
		<div v-if="false">
			<UniversalTitle :Title="'设置信息'"></UniversalTitle>
			<el-form label-width="130px" class="_everyForm" label-position="left">
				<el-form-item label="本次测评客服 :">
					{{Service}}
					<el-button size="small" type="primary" link @click="setUp">设置
					</el-button>
				</el-form-item>

				<el-form-item label="在线咨询 :">
					<el-switch v-model="consultation"
						style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" @change="changeOnLine" />
				</el-form-item>
			</el-form>
			<el-dialog class="custom-dialog-modal" v-model="isSet" width="25%">
				<template #header>
					<span class="_title">设置</span>
				</template>
				<el-input v-model="customerService" type="number" placeholder="请设置本次服务电话" class="_input" />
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
		getData,
	} from "@/api/dictionaryTable";
	import {
		changeStatus,
		getQrCode
	} from "@/api/system/orgTesttask";
	import {
		getTenantName
	} from "@/utils/auth"
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle.vue"
	export default {
		data() {
			return {
				isShow: false,
				orgTree: "",
				activities: "",
				scaleIntroduce: true,
				consultation: true,
				isSet: false,
				customerService: "",
				Service: "",
				groupList: "",
				imgUrl: "",
				visTypeName:[]
			}
		},
		components: {
			UniversalTitle,
		},
		props: ["taskInformation.vue", "detailRow","typeNameList"],
		methods: {
			open() {
				this.scaleIntroduce = this.detailRow.scaleIntroduce == '0' ? true : false
				this.consultation = this.detailRow.consultation == '0' ? true : false
				if(this.detailRow.taskGroup=="2"){
					this.getQrCode()
				}
				this.getVisType()
			},
			getQrCode() {
				let tenantName=getTenantName()
				let data={
					taskId:this.detailRow.taskId,
					tenantName:getTenantName()
				}
				getQrCode(data).then(res => {
					let objectUrl = URL.createObjectURL(res) //生成一个url
					this.imgUrl = objectUrl; //image是图片的路径
				})

			},
			getVisType(){
				
				this.detailRow.visType.split(",").forEach(p => {
					this.typeNameList.forEach(pp => {
						if (p == pp.typeValue) {
							this.visTypeName.push(pp.typeName)
						}
					})
				})
				this.visTypeName=this.visTypeName.join(",")
			},
			//是否开启在线咨询
			changeOnLine(e) {
				let data = {
					consultation: e ? '0' : '1',
					taskId: this.detailRow.taskId
				}
				this.change(data)
			},
			//是否开启介绍
			changeIntrduce(e) {
				let data = {
					scaleIntroduce: e ? '0' : '1',
					taskId: this.detailRow.taskId
				}
				this.change(data)
			},
			change(data, isSet) {
				changeStatus(data).then(res => {
					if (res.code == "200") {
						this.$message({
							message: `设置成功`,
							type: 'success'
						});
						this.Service = this.customerService
						if (isSet) {
							this.isSet = false
						}
					}
				})
			},
			cancel() {
				this.isSet = false
			},
			submitForm() {
				let data = {
					customerService: this.customerService,
					taskId: this.detailRow.taskId
				}
				this.change(data, true)
			},
			setUp() {
				this.isSet = true
			},
			beforeClose() {
				this.$parent.EvaluationInformation = false
				this.$parent.getList()
			},
		},
		watch: {
			EvaluationInformation(val) {
				this.isShow = val
			}
		},
		mounted() {

			//测评群体
			getData("task_group").then(res => {
				this.groupList = res.data
			})


		}
	}
</script>
<style scoped>
	.imgStyle{
		width: 120px;
		height: 120px;
	}
	._personList {
		width: 300px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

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