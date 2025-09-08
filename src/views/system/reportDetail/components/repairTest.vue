<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" size="25%" :modal="true" @closed="beforeClose"
		@open="open" title="人员补测" class="el-drawer-pr">
		<div class="el-drawer-line"></div>
		<el-form label-width="140px" :model="formVal" ref="formVal" :rules="rules" class="el-form-height">
			<el-form-item prop="checkList" label="补测类型 : ">
        <div class="checkbox-container" v-loading="isLoading" element-loading-text="加载中...">
          <el-checkbox-group v-model="formVal.checkList">
            <el-checkbox label="1" :disabled="validNum==0">测评无效人员</el-checkbox>
            <el-checkbox label="0" :disabled="unfinishedNum==0">测评未完成人员</el-checkbox>
          </el-checkbox-group>
        </div>
			</el-form-item>
<!--			<div class="fontStyle">当前测评无效人员有{{validNum}}人； 未完成测评人员有{{unfinishedNum}}人</div>-->
			<el-form-item prop="repairDate" label="补测结束时间 : ">
				<el-date-picker v-model="formVal.repairDate" value-format="YYYY-MM-DD HH:mm:ss"
					:disabled-date="disabledDate" type="datetime" align="right" placeholder="请选择补测结束时间">
				</el-date-picker>
			</el-form-item>
      <div class="fontStyle" style="color: #999999">注：1/单次测评只能补测一次</div>
      <p  style="font-size: 13px;width: 90%;color: #999999;margin-left: 28px;">2/若补测类型包含测评无效人员，发起补测后系统将自动删除无效的测评报告，若需保留请在补测前导出</p>
		</el-form>
		<div slot="footer" class="el-drawer-btns">
			<el-button @click="cancel('formVal')">取 消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
		</div>
		
	</el-drawer>
</template>

<script>
	import {
		validateSelectRegular,
	} from "@/utils/reg.js"
	import {
		getStorage,
	} from "@/utils/auth"
	import {
		repairTask,
		supplementTaskList
	} from "@/api/system/orgTesttask";
  import {
    ElMessageBox,
  } from 'element-plus'
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					repairDate: "",
					checkList: [],
					repairState: ""
				},
				validNum: "",
				unfinishedNum: "",
				rules: {
					repairDate: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "补测结束时间"
					}],
				},
        isLoading:true

			}
		},
		props: ["showRepairTest", "taskId"],

		methods: {
			disabledDate(time) {
				return time.getTime() < Date.now() - 8.64e7;
			},
			beforeClose() {
				this.$parent.showRepairTest = false
				this.$refs.formVal.resetFields();
			},

			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						if (this.formVal.checkList.length == 0) {
							this.$message.error('请选择补测类型!');
							return false
						}
						if (this.formVal.checkList.length == 2) {
							this.formVal.repairState = "3"
						} else {
							this.formVal.repairState = this.formVal.checkList.join(",")
						}
						this.formVal.taskId = this.taskId
            ElMessageBox.confirm('提交补测将删除已有报告，是否确定提交补测？', '系统提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              repairTask(this.formVal).then(res => {
                this.$message.success('操作成功!');
                this.beforeClose()
                this.$parent.isDisabled = true
              })
            }).catch(() => {
            });
					}
				});
			},

			cancel(formName) {
				this.$parent.showRepairTest = false
				this.$refs[formName].resetFields();
			},
			open() {
				let data = {}
        let that = this
				data.orgId = getStorage('orgId')
				data.taskId = this.taskId
			
				supplementTaskList(data).then(res => {
					console.log(res,"res");
					let taskTesterListData = []
					taskTesterListData=res.list
					
					//无效人员数量
					let validNum = 0;
					let unfinishedNum = 0;
					
					taskTesterListData.forEach(item => {
						if (item.status == '0') {
              that.isLoading = false
							unfinishedNum++
						}
						if (item.orgTaskReportList.length > 0) {
							for (let i = 0; i <= item.orgTaskReportList.length; i++) {
								// if (item.orgTaskReportList[i]) {
								// 	item.orgTaskReportList[i].factorName = item.orgTaskReportList[i]
								// 		.factorName.split(",").filter((p) => p != "")
								// }
								// 0 有效 1无效
								if (item.orgTaskReportList[i] && item.orgTaskReportList[i].valid == "0") {
                  that.isLoading = false
									validNum++
									break
								}
							}
						}
            if (unfinishedNum ==  0 && validNum == 0){
              that.isLoading = false
            }
					})

					this.validNum = validNum
					this.unfinishedNum = unfinishedNum
				})

			}

		},
		watch: {
			showRepairTest(val) {
				this.isShow = val
			},
		},


	}
</script>

<style scoped>
	.fontStyle {
		color: red;
		font-size: 14px;
		margin-bottom: 5px;
	}
  ::v-deep .el-loading-spinner .circular{
    width: 25px !important;
    height: 25px !important;
  }
  ::v-deep .el-loading-spinner{
    padding-top: 3px;
    display: flex;
  }
</style>