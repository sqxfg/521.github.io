<template>
	<div>
		<el-drawer modal-class="custom-drawer-modal el_tab_search" v-model="isShow" direction="ttb" :modal="true" class="_drawer"
			size="20%" @closed="beforeClose">
			<el-form label-width="120px" :model="formVal" ref="formVal">
				<div v-if="type=='isRegister'" class="_search">
					<el-form-item prop="sex">
						<el-select placeholder="请选择性别" v-model="formVal.sex" size="large">
							<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item,index) of sexList"
								:key="index" />
						</el-select>
					</el-form-item>
					<el-form-item prop="strId">
						<el-select placeholder="请选择所属组织" size="large" v-model="formVal.strId">
							<el-option :label="item.label" :value="item.id" v-for="(item,index) of treeList"
								:key="index" />
						</el-select>
					</el-form-item>


					<el-form-item prop="createTime">
						<el-date-picker size="large" v-model="formVal.createTime" type="datetimerange"
							format="YYYY/MM/DD" value-format="YYYY-MM-DD" range-separator="至" start-placeholder="开始日期"
							end-placeholder="结束日期" align="right">
						</el-date-picker>
					</el-form-item>
					<el-form-item prop="status">
						<el-select placeholder="请选择启/禁用状态" size="large" v-model="formVal.status">
							<el-option label="启用" value="0" />
							<el-option label="禁用" value="1" />
						</el-select>
					</el-form-item>
				</div>

			</el-form>
			<div class="_Btns">
				<el-button type="primary" size="large" @click="search" icon="Search">查询</el-button>
				<el-button type="primary" size="large" @click="reset">重置</el-button>
			</div>
		</el-drawer>
	</div>
</template>

<script>
	import {
		getRoletUser
	} from "@/api/system/orgUser";
	export default {

		data() {
			return {
				isShow: false,
				formVal: {
					searchValue: "",
					strId: "",
					createTime: "",
					status: "",
					sex: "", //分配角色
				},
				beginTime: "", //开始时间
				endTime: "", //结束时间
				conditionNum: "", //筛选条件个数
				isShowCondition: false, //是否显示条件提示
				rowsList: "", //角色列表
			}
		},
		props: ["drawer", "type", "treeList", "sexList"],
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
				this.$parent.dateRange = []
				Object.assign(this.$parent.data, this.formVal)
				this.$parent.getList()
			},
			search() {
				if (this.formVal.createTime) {
					console.log(this.formVal.createTime[0]);
					this.beginTime = this.formVal.createTime[0]
					this.endTime = this.formVal.createTime[1]
					this.$parent.dateRange[0] = this.beginTime
					this.$parent.dateRange[1] = this.endTime
				}
				this.$parent.data.sex = this.formVal.sex 
				this.$parent.data.strId = this.formVal.strId
				this.$parent.data.status = this.formVal.status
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

	:deep(.el-drawer__body) {
		padding: 20px 10px;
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
		background-color: rgba(0, 191, 191, 1);
		color: white;
		width: 110px;
		height: 40px;
		border-radius: 8%;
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



	._drawer {

		position: absolute;
		top: 10%;
	}
</style>
