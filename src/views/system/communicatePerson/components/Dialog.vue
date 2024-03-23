<template>
	<el-dialog class="custom-dialog-modal" v-model="isShow" :title="dialogData.dialogTitle" width="30%"
		@closed="beforeClose">
		<div v-if="dialogData.type==0">
			<div>干预后此数据将在心理预警-综合预警中进行展示；您可以对其进行干预处理；</div>
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" :rules="rules">
				<el-form-item prop="orgName" label="※请选择预警程度">
					<el-select placeholder="请选择预警程度" v-model="queryParams.orgName">
						<el-option label="轻度" value="1"/>
						<el-option label="中度" value="2" />
						<el-option label="重度" value="3" />
					</el-select>
				</el-form-item>
			</el-form>
		</div>
		<div v-else-if="dialogData.type==1">
			你是否要上报此次心理工作记录?
		</div>
		<div v-else>
			<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" >
				<el-form-item prop="group" label="※请标记学生的心理状态">
					<el-radio-group v-model="queryParams.group" @change="changeStatus">
						<el-radio label="0">正常</el-radio>
						<el-radio label="1">异常</el-radio>
						<!-- <el-radio label="2">异常上报</el-radio> -->
					</el-radio-group>
				</el-form-item>
				<el-form-item  v-if="queryParams.group=='1'">
					<el-radio-group
							v-model="queryParams.groupStatus">
							<el-radio-button label="轻度" value="0" />
							<el-radio-button label="中度" value="1" />
							<el-radio-button label="重度" value="2" />
						</el-radio-group>
				</el-form-item>
				
			</el-form>
			<div style="font-size: 12px;color: #AAA;">
				<div>正常状态下此数据只做记录展示需求，不进行任何处理</div>
				<div>异常状态下此数据可进行向上申报</div>
				<!-- <div>异常上报状态可直接标记状态并进行上报。</div> -->
			</div>
		</div>
		<template #footer>
			<span class="dialog-footer">
				<el-button @click="beforeClose">取消</el-button>
				<el-button type="primary" @click="submit">
					{{dialogData.btnContent}}
				</el-button>
			</span>
		</template>
	</el-dialog>
</template>

<script>
	import {
		delectOrganizational,
		changeStatus,
		resetPwd
	} from "@/api/system/orgAnizational";
	import {
		validateWarning,
	} from "@/utils/reg.js"
	export default {
		data() {
			return {
				isShow: false,
				queryParams: {
					group: "0",
					joinTask:0
				},
				rules: {
					orgName: [{
						required: true,
						validator: validateWarning,
						trigger: 'change'
					}],
				},
			}
		},
		props: ["dialogData", "dialogVisible"],
		methods: {
			changeStatus(e) {
				if (e == '1') {
					this.queryParams.group1 = "0"
					this.isDisabled = true
					// 禁止隐私 显示状态
				} else {
					this.queryParams.groupStatus = ""
					this.isDisabled = false
				}
			},
			beforeClose() {
				this.$parent.dialogVisible = false
			},
			//头部操作栏
			submit() {
				if (this.dialogData.type == 0) {
					this.$refs['queryForm'].validate((valid) => {
						if (valid) {

						}
					})
				}else{
					
				}

			},
		},
		watch: {
			dialogVisible(val) {
				this.isShow = val
			},
		}
	}
</script>

<style scoped>
	._btn {
		background-color: rgba(0, 191, 191, 1);
		color: white;
		width: 110px;
		height: 40px;
		border-radius: 8%;
	}

	._btns {
		margin-top: 50px;
		display: flex;
		justify-content: center;
	}
</style>
