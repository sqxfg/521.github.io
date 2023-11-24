<template>

	<el-drawer class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		size="25%" @open="beforeOpen">
		<template #header>
			<span class="_title">{{type==0?'再次测评':'转介'}}</span>
		</template>
		<div v-if="type==0">
			<el-form label-width="130px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
				<el-form-item prop="phonenumber" label="请选择预警范围 : ">
					<el-checkbox-group v-model="checkList">
						<el-checkbox label="轻度"></el-checkbox>
						<el-checkbox label="中度"></el-checkbox>
						<el-checkbox label="重度"></el-checkbox>
					</el-checkbox-group>
				</el-form-item>
				<el-form-item prop="nickName" label="※测评有效期 : ">
					<div style="width: 250px;">
						<el-date-picker v-model="formVal.ContracrDate" type="daterange" range-separator="~"
							format="YYYY/MM/DD" value-format="YYYY-MM-DD" start-placeholder="开始时间"
							end-placeholder="结束时间" style="width: 100%;" />
					</div>
				</el-form-item>

				<el-form-item prop="RoleIds" label="是否更换量表 : ">
					<el-switch v-model="formVal.isOpen"
						style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" @change="changesWitch" />
				</el-form-item>
				<el-form-item prop="subordinateLimitation" v-if="showChangeBtn">
					<el-button type="primary" :text="true" @click="checkScale">请选择量表</el-button>
				</el-form-item>
			</el-form>
		</div>
		<div v-if="type==1">
			<div style="font-size: 13px;">
				<div class="personNum" v-if="isBatch">
					<div>您已选择{{tableCheckedVal.length}}人进行转介</div>
					<el-button size="small" type="primary" :text="true" @click="openPersonList">
						{{showPerson?'折叠':'展开'}}
					</el-button>
				</div>
				<div v-if="showPerson" class="_personList">
					<el-tooltip class="item" effect="dark" :content="arrName.toString()" placement="top-start">
						{{arrName.toString()}}
					</el-tooltip>
				</div>
			</div>
			<div>
				请选择转介机构 :
			</div>

			<el-radio-group v-model="formVal.radioVal" class="_radio_group">
				<div v-for="p of 5">
					<el-radio :label="p">
						机构名称
					</el-radio>
					<div class="orgImg">

					</div>
				</div>
			</el-radio-group>

		</div>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		getStorage,
		setStorage
	} from '@/utils/auth'
	import {
		validateUserName,
		validateTelNum,
		validateRole,
		validateJobNumber,
		validateCounselorIntroduce,
		validateDataPower
	} from "@/utils/reg.js"

	import {
		getStructure,
	} from "@/api/system/structure";
	import {

		RoletUser,
		editRoletUser
	} from "@/api/system/orgUser";
	export default {
		data() {

			return {
				props: {
					multiple: true
				},
				isShow: false, //添加是否弹出
				formVal: {
					phonenumber: "",
					nickName: "",
					RoleIds: [],
					roleIds: [],
					postIds: "",
					attendantId: "",
					introduce: "",
					remark: "",
					radioVal: ""
				},
				showChangeBtn: false,
				rules: {
					nickName: [{
						required: true,
						validator: validateUserName,
						trigger: 'blur'
					}],
					phonenumber: [{
						required: true,
						validator: validateTelNum,
						trigger: 'blur'
					}],
					RoleIds: [{
						type: "array",
						required: true,
						validator: validateRole,
						trigger: 'change'
					}],
				},
				tableData: [],
				arrName: [],
				showPerson: false
			}
		},
		props: ["rightDrawer", "type", "rowsList", "row", "isBatch", "tableCheckedVal"],
		methods: {
			openPersonList() {
				this.showPerson = !this.showPerson

			},
			changesWitch(e) {
				if (e) {
					this.showChangeBtn = true
				} else {
					this.showChangeBtn = false
				}
			},
			beforeClose() {
				this.$parent.rightDrawer = false
				if(this.type==0){
					this.$refs.formVal.resetFields();
				}
			},

			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((val) => {
					if (val) {
						this.formVal.orgId = getStorage("orgId")
						this.formVal.userName = this.formVal.phonenumber
						if (this.formVal.roleIds.length == 0) {
							this.formVal.roleIds = this.formVal.RoleIds
						}
						if (this.type == 1) {
							let arr = []
							this.formVal.postIds.forEach(item => {
								if (typeof(item) != 'string') {
									item.forEach(p => {
										arr.push(p)
									})
								}
							})
							arr = Array.from(new Set(arr))
							if (arr.length > 0) {
								this.formVal.postIds = arr
							}

							editRoletUser(this.formVal).then(res => {
								if (res.code == "200") {
									this.$message({
										message: '编辑成功',
										type: 'success'
									});
									this.$parent.rightDrawer = false
									this.$parent.getList()
								}
							})
						} else {

							RoletUser(this.formVal).then(res => {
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

					}
				});
			},
			beforeOpen() {
				this.tableCheckedVal.forEach(item => {
					this.arrName.push(item.name)
				})
			},

			cancel(formName) {
				this.$nextTick(() => {
					if(this.type==0){
						this.$refs.formVal.resetFields();
					}
					this.$parent.rightDrawer = false
				})

			},



		},
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},

		},
		mounted() {
			getStructure(this.data).then(res => {
				this.tableData = res.data

			})
		}

	}
</script>

<style scoped>
	/* --------添加弹出框--------------- */
	._personList {
		width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		margin: 20px auto;
	}

	.personNum {
		display: flex;
		justify-content: space-around;
	}

	._btns {
		margin-top: 20px;
	}

	._radio_group {
		height: 700px;
		overflow-y: auto;
		padding: 10px 10px;
	}

	.orgImg {
		width: 300px;
		height: 200px;
		background-color: red;
	}

	._textarea {
		width: 250px;
	}

	._title {
		color: #000;
		font-weight: bolder;
	}
</style>
