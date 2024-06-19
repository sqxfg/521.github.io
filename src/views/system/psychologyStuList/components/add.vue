<template>

	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		size="30%" @open="open">
		<template #header>
			<span class="_title">添加心理委员</span>
		</template>
		<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="userId" label="※选择心理委员 : ">
				<el-select placeholder="请选择心理委员" v-model="formVal.userId" @change="changeUser" filterable clearable>
					<el-option :label="item.visitorName" :value="item.visitorId" v-for="(item,index) of userList" :key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="Members" label="※选择数据范围 : ">
				<el-select placeholder="请选择数据范围" v-model="formVal.Members" multiple filterable clearable>
					<el-option :label="item.visitorName" :value="item.visitorId" v-for="(item,index) of visList" :key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="" label="数据逐级申报节点 : ">

			</el-form-item>
			<div style=" margin: 0 0 25px 30px;">
				<el-breadcrumb separator-icon="ArrowRight">
					<el-breadcrumb-item v-for="item of 15" style="margin: 10px 0;">王刚(心理委员)</el-breadcrumb-item>
					<el-breadcrumb-item style="margin: 10px 0;">完成</el-breadcrumb-item>
				</el-breadcrumb>
			</div>
		</el-form>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')" class="">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateMultipleRegular,
		validateSelectRegular
	} from "@/utils/reg.js"
	import {
		getOrgVisitor,
	} from "@/api/system/orgVisitor";
	import {
		addCommissioner
	} from "@/api/system/commissioner";
	import {
		getToken,
		getTenantName,
		getStorage
	} from "@/utils/auth"
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					Members: [],
					userId: "",
          orgId: "",
          strId: "",
				},
				userList:"",
				visList:"",
				rules: {
					Members: [{
						type: "array",
						required: true,
						validator: validateMultipleRegular,
						trigger: 'change',
						regName:"数据范围"
					}],
					userId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'blur',
						regName:"心理委员"
					}],
				},
			}
		},
		props: ["rightDrawer", ],
		components: {},
		methods: {
			open(){
				this.getVisList()
			},
			changeUser(e){
				let strId=""
				this.userList.map(res =>{
					if(res.visitorId==e){
						strId=res.strId
            this.formVal.strId = res.strId;
            console.log(this.formVal.strId)
					}
				})
				this.getVisList(strId)
			},
			getVisList(strId) {
				let data = {
					pageNum: 1,
					pageSize: 300,
					orgId: getStorage("orgId"),
          userId: getStorage("userId"),
          roleId: getStorage("roleId"),
					commissionerStr:strId
				}
			
				getOrgVisitor(data).then(res => {
					if(strId){
						this.visList=res.rows.filter(item => {
							return item.visitorId!=this.formVal.userId
						})
					}
					this.userList = this.userList?this.userList:res.rows
					console.log(this.userList,"this.userList");
				})
			},
			
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						
						this.formVal.members = this.formVal.Members.join(",")
            this.formVal.orgId = getStorage('orgId');
						addCommissioner(this.formVal).then(res => {
							if (res.code == "200") {
								this.$message({
									message: '添加成功',
									type: 'success'
								});
								this.$refs.formVal.resetFields()
								this.$parent.rightDrawer = false
								this.$parent.getList()
							}
						})
					}
				});
			},
			beforeClose() {
				this.$refs.formVal.resetFields();
				this.$parent.rightDrawer = false
			},
			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.rightDrawer = false
			},
			changeOpen(e) {
				if (e) {
					console.log("去重");
				} else {
					console.log("？不去");
				}
			},

		},
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},

		},
		mounted() {
			
		}
	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */

	.cancel {
		background-color: rgba(242, 242, 242, 1) !important;
		color: #7F7F7F !important;
		border: none;
	}

	._addInputs {
		align-items: center;
	}

	._input {
		width: 250px;
		/* height: 40px; */

	}

	:deep(.el-form-item__label) {
		width: 162px !important;
	}



	._title {
		color: #000;
		font-weight: bolder;
	}

	._btn {
		background-color: rgba(0, 191, 191, 1);
		color: white;
		width: 110px;
		height: 40px;
		border-radius: 8%;
	}

	._btns {
		margin-top: 20px;
		display: flex;
		justify-content: center;
	}


	:deep(.el-tooltip__trigger) {
		width: 250px !important;
	}
</style>