<template>
	<div>
		<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="ttb" :modal="true" class="_drawer"
			size="20%" @closed="beforeClose">
			<el-form label-width="120px" :model="formVal" ref="formVal">
				<div v-if="type=='isOrg'" class="_search">
					<el-form-item prop="orgName">
						<el-input v-model="formVal.orgName" size="large" placeholder="请输入单位名称/姓名/手机号" class="_input" />
					</el-form-item>
					<el-form-item prop="orgNature">
						<el-select placeholder="请选择单位性质" size="large" v-model="formVal.orgNature">
							<el-option :label="item.dictLabel" :value="item.dictValue"
								v-for="(item,index) of natureList" :key="index" />
						</el-select>
					</el-form-item>

					<el-form-item prop="areaCode">
						<el-cascader placeholder="请选择单位地址" size="large" v-model="formVal.areaCode" :options="options">
						</el-cascader>
					</el-form-item>
					<el-form-item prop="registerDate">
						<el-date-picker v-model="formVal.registerDate" type="date" placeholder="请选择注册日期"
							format="YYYY/MM/DD" value-format="YYYY-MM-DD" />
					</el-form-item>
					<el-form-item prop="status">
						<el-select placeholder="请选择启/禁用状态" size="large" v-model="formVal.status">
							<el-option label="启用" value="0" />
							<el-option label="禁用" value="1" />
						</el-select>
					</el-form-item>
				</div>
				<div v-if="type=='isUser'" class="_search _isUser">
					<el-form-item prop="roleName" class="_isUser_item">
						<el-select placeholder="请选择分配角色" size="large" v-model="formVal.roleName">
							<el-option :label="item.roleName" :value="item.roleName" v-for="(item,index) of rowsList"
								:key="index" />
						</el-select>
					</el-form-item>
					<el-form-item prop="createTime">
						<el-date-picker size="large" v-model="formVal.createTime" type="datetimerange"
							format="YYYY/MM/DD" value-format="YYYY-MM-DD" range-separator="至" start-placeholder="开始日期"
							end-placeholder="结束日期" align="right">
						</el-date-picker>
					</el-form-item>
				</div>
			</el-form>
			<div class="_Btns">
				<el-button type="primary" icon="Search" size="large" @click="search">搜索</el-button>
				<el-button type="primary" @click="reset" size="large">重置</el-button>
			</div>
		</el-drawer>
	</div>
</template>

<script>
	import city from "@/assets/city/code.json"
	import {
		getRoletUser
	} from "@/api/system/orgUser";
	export default {

		data() {
			return {
				isShow: false,
				options: city,
				formVal: {
					orgName: "",
					orgNature: "",
					areaCode: "",
					registerDate: "",
					status: "",
					roleName: "", //分配角色
					createTime: "", //创建时间
				},
				beginTime: "", //开始时间
				endTime: "", //结束时间
				conditionNum: "", //筛选条件个数
				isShowCondition: false, //是否显示条件提示
				rowsList: "", //角色列表
			}
		},
		props: ["drawer", "type", "natureList"],
		methods: {
			beforeClose() {
				this.conditionNum = 0
				Object.keys(this.formVal).forEach(key => {
					if (this.formVal[key]) {
						this.conditionNum++
						this.isShowCondition = true
					}
				})
				if (this.conditionNum == 0) {
					this.isShowCondition = false
				}
				let arr = []
				arr.push(this.conditionNum)
				arr.push(this.isShowCondition)
				this.$emit("getCondition", arr)
				this.$parent.drawer = false
			},
			reset() {
				this.$refs.formVal.resetFields()
				this.$parent.drawer = false
				this.$parent.data.roleName = this.formVal.roleName
				this.$parent.data.createTime = this.formVal.createTime
				this.$parent.getList()
			},
			search() {

				if (this.type == 'isOrg') {
					
				} else {
					if (this.formVal.createTime) {
						this.beginTime = this.formVal.createTime[0]
						this.endTime = this.formVal.createTime[1]
						this.$parent.dateRange[0] = this.beginTime
						this.$parent.dateRange[1] = this.endTime
					}

					this.$parent.data.roleName = this.formVal.roleName
				}
				this.$parent.getList()
				this.$parent.drawer = false
			},

		},
		mounted() {
			if (this.type == "isUser") {
				getRoletUser().then(res => {
					this.rowsList = res.data
					this.$parent.rowsList = res.data
				})
			}

		},
		watch: {
			drawer(val) {
				this.isShow = val
			},
		}

	}
</script>

<style scoped>
	:deep(.el-drawer__header) {
		display: none !important;
	}



	._isUser_item {
		margin-right: 20px;
	}

	._isUser {
		justify-content: start !important;
	}

	._search {
		display: flex;
		justify-content: space-between;
		width: 100%;
	}

	._input {
		width: 300px;
		height: 40px;
	}

	._btn {
		width: 110px;
		height: 40px;
	}

	._Btns {
		margin-top: 50px;
	}

	.el-form-item {
		margin-bottom: 0px !important;
	}

	:deep(.el-tooltip__trigger) {
		height: 40px !important;
	}

	:deep(.el-select .el-input .el-tooltip__trigger .el-input__wrapper) {
		height: 40px !important;
	}

	:deep(.el-form-item__content) {
		margin-left: 0px !important;
	}



	:deep(.el-drawer) {

		position: absolute;
		top: 10%;
	}
</style>
