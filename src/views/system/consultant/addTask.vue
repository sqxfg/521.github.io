<template>
	<div class="app-containers">
		<backTop backTitle='创建测评'></backTop>
		<el-form label-width="170px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules"
			style="margin-top: 50px;">
			<el-form-item prop="taskGroup" label="测评群体 : ">
				<el-radio-group v-model="formVal.taskGroup" @input="checkEvaluation">
					<el-radio label="2">游客测评</el-radio>
					<el-radio label="0">转介人员</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item prop="contractPeriod" label="测评时间 : ">
				<div style="width: 250px;">
					<el-date-picker v-model="formVal.contractPeriod" :disabled-date="disabledDate" type="datetimerange"
						range-separator="~" start-placeholder="开始时间" end-placeholder="结束时间"
						value-format="YYYY-MM-DD HH:mm:ss"  :default-time="defaultTime"/>
				</div>
			</el-form-item>
      <el-form-item prop="supplement " label="补充信息 : ">
        <el-button type="primary" link @click="checkTemplate">
          简易信息模板
        </el-button>
      </el-form-item>

			<el-form-item label="选择量表 : ">
				<el-tag v-for="tag in tableCheckedVal" :key="tag.name" closable @close="delectScale(tag)">
					{{tag.name}}
				</el-tag>
				<el-button type="primary" link @click="checkScale" v-if="tableCheckedVal.length!=3">请选择量表
				</el-button>
			</el-form-item>
			<el-form-item prop="contactName" label="负责人 : ">
				<el-select placeholder="请选择负责人" v-model="formVal.contactName">
					<el-option :label="item.nickName" :value="item.nickName" v-for="(item,index) of contactNameList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="checkboxListPersonStr" label="测评对象 : " v-if="formVal.taskGroup=='0'">
				<el-button type="primary" link @click="checkPerson">请选择测评对象</el-button>
				<div class="_personList" v-if="checkboxListPersonStr.length>0">
					<el-tooltip class="item" effect="dark" :content="checkboxListPersonStr.toString()"
						placement="top-start">
						{{checkboxListPersonStr.toString()}}&nbsp;
					</el-tooltip>
				</div>

			</el-form-item>

		</el-form>
		<div class="_btns">
        <el-button type="primary"  @click="cancel() "  class="cancel" >取消</el-button
        >
        <el-button type="primary" @click="submitForm('formVal')"
          >保存</el-button
        >
      </div>

		<selectVisitor :selectVisitor="selectVisitor" ref="selectVisitor" :visitorIds="formVal.visitorIds"></selectVisitor>
		<customTemplate :showTemplate="showTemplate"></customTemplate>
	</div>
</template>

<script>
	import {
		validateTime,
		validateTaskName,
		validateSelectRegular
	} from "@/utils/reg.js"
  import {
    getStorage,
    getTenantName
  } from '@/utils/auth'
  import selectVisitor from "./components/selectVisitor.vue"
	import customTemplate from "./components/customTemplate.vue"
  import {
    getContactName
  } from "@/api/system/orgTesttask";
  import {createConsultantTask} from "@/api/system/consultant";

  export default {
		data() {
			return {
				formVal: {
					pageNum: 1,
					pageSize: 1000,
          taskGroup: "0",
					contactName: "", //负责人
					dateStart: "",
					dateEnd: "",
					contractPeriod: "",  // 测评期限
					visitorIds: [], //测评对象 人员
					scaleIds: "", //量表id
          scaleNames: "", //量表名称
					orgNature: "",
					supplement: 0, //是否开启模板
				},
				contactNameList: [], //负责人列表
				showTemplate: false,
				tableCheckedVal: "", //量表名字展示数组
				checkboxListPersonStr: [], //测评对象展示数组
				selectVisitor: false,
				defaultTime:[new Date(0,0,0,0,0,0), new Date(0,0,0,23,59,59)],
				rules: {
					contractPeriod: [{
						required: true,
						validator: validateTime,
						trigger: 'change'
					}],
					contactName: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "负责人"
					}],
				},
			}
		},
		components: {
			selectVisitor,
			customTemplate
		},
		methods: {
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
				this.showTemplate = true
			},

			checkEvaluation(e) {
				//重置表单
				this.$refs.formVal.resetFields();
				this.checkboxListPersonStr = []
			},

			checkPerson() {
				this.selectVisitor = true
			},

			checkScale() {
				localStorage.setItem("formVal", JSON.stringify(this.formVal))
				localStorage.setItem("checkboxListPersonStr", JSON.stringify(this.checkboxListPersonStr))

				this.$router.push({
					path: "selectScale",
					query: {
						tableCheckedVal: JSON.stringify(this.tableCheckedVal)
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
						if (this.tableCheckedVal.length > 0) {
							let arr = []
              let arrName = []
							this.tableCheckedVal.forEach(item => {
								arr.push(item.id)
                arrName.push(item.name)
							})
							this.formVal.scaleIds = arr.join(",")
              this.formVal.scaleName = arrName.join(",")
						} else {
							// 提示
							this.$message.error('请选择量表!');
							return false
						}

						if (this.formVal.taskGroup == '0' && this.checkboxListPersonStr.length == 0) {
							this.$message.error('请选择测评对象!');
							return false
						}

						this.formVal.tenantName = getTenantName()
						this.formVal.taskRange = this.checkboxListPersonStr.toString()
						this.formVal.orgId = localStorage.getItem("orgId")
						this.formVal.orgNature = localStorage.getItem("orgNature")
            createConsultantTask(this.formVal).then(res => {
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
      getContactName() {
        let data = {
          pageNum: 1,
          pageSize: 1000,
          orgId: localStorage.getItem("orgId"),
          userType: '02',
          tenantName: 'master'
        }
        if ("02" === getStorage("userType")) {
          data.userId = getStorage("userId");
        }
        getContactName(data).then(res => {
          this.contactNameList = res.rows
        })
      },
			cancel() {
        localStorage.removeItem("formVal");
        localStorage.removeItem("checkboxListPersonStr");
				const obj = {
					path: "consultantTask",
				};
				this.$tab.closeOpenPage(obj);
			},
		},

		mounted() {
			if (localStorage.getItem("formVal")) {
				this.formVal = JSON.parse(localStorage.getItem("formVal"))
			}
			if (localStorage.getItem("checkboxListPersonStr")) {
				this.checkboxListPersonStr = JSON.parse(localStorage.getItem("checkboxListPersonStr"))
			}
      this.getContactName();
			if (this.$route.query.tableCheckedVal) {
				this.tableCheckedVal = JSON.parse(this.$route.query.tableCheckedVal)
			}
      if (this.$route.query.source == '0') {
        // 从"创建测评数据"按钮来的时候
        this.formVal.contractPeriod = "";
      }
		},
	}
</script>

<style scoped>
.app-containers {
  width: 100vw;
  height: 91vh;
  overflow-y: auto;

  background-color: #fff;
  }
	._personList {
		width: 300px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	._btns {
  position: relative;
  background-color: #fff;
  display: flex;
  align-items: center;
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 80px;
  box-shadow: 0px -5px 5px 0px rgba(0, 0, 0, 0.1);

}

	._input {
		width: 250px;

	}
</style>