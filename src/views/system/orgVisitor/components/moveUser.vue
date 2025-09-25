<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		@open="openDrawer" size="25%"
class="el-drawer-pr">
		<template #header>
			<span class="_title">人员转移</span>
		</template>
		<div class="el-drawer-line"></div>
		<el-form label-width="120px" class="el-form-height" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="oldStrId" label="所属组织 : " v-if=" visitorIdList === '' ">
				<el-cascader :options="treeList" :props="{ value:'strId',label:'strName',checkStrictly:'true'}"
					clearable disabled placeholder="请选择所属组织" class="el-drawer-input-width" v-model="formVal.oldStrId" ></el-cascader>
			</el-form-item>
			<el-form-item prop="StrId" label="转移后组织 : ">
				<el-cascader :options="treeList" :props="{ checkStrictly: true,  value:'strId',label:'strName'}"
					clearable placeholder="请选择所属组织" class="el-drawer-input-width" v-model="formVal.StrId" @change="changeStr" ></el-cascader>
			</el-form-item>
			<!-- 存在测评时展示 -->
			<el-form-item prop="joinTask" v-if="showJoin">
				<div class="_radios">
					<div class="_text _margin_0_auto">当前组织内有测评任务，新添加人员是否加入此次测评任务？</div>
					<el-radio-group v-model="formVal.joinTask" class="_margin_0_auto">
						<el-radio-button label="0">加入</el-radio-button>
						<el-radio-button  label="1">不加入</el-radio-button>
					</el-radio-group>
				</div>
			</el-form-item>
		</el-form>
		<div slot="footer" class="el-drawer-btns" v-if="type != 2">
			<el-button @click="cancel('formVal')">取 消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		validateSelectRegular
	} from "@/utils/reg.js"
	import {
		getStorage,
		getTenantName
	} from "@/utils/auth";
  import {
    editorgVisitor,
    getTaskTesterList,
    addTaskTesterList, moveStructure,addTaskTesterBatch
  } from "@/api/system/orgVisitor";
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				showJoin: false,
				formVal: {
					oldStrId: "",
					strId: "",
					StrId: ""
				},
				rules: {
					StrId: [{
						required: true,
						validator: validateSelectRegular,
						trigger: 'change',
						regName: "组织"
					}],
				}
			}
		},
		props: ["moveUserShow", "treeList", "visitorIdList", "row"],
		methods: {
			changeStr(e) {
				let data = {}
				data.strId = e.join(",")
				data.orgId = getStorage("orgId")
				data.taskStatus = 1
				data.taskType = 1
				getTaskTesterList(data).then(res => {
					if (res.rows.length == 0) {
						this.showJoin = false
					} else {
						this.showJoin = true
					}
				})
			},
			openDrawer() {
        if (this.visitorIdList === "") {
          let oldStrId = this.row.strId.split(",")
          this.formVal.oldStrId = oldStrId[oldStrId.length - 1]
        }
			},
			beforeClose() {
				this.$parent.moveUserShow = false
				this.$refs.formVal.resetFields()
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						this.formVal.strId = this.formVal.StrId.join(",")
            // 指定人员转移
            if (this.visitorIdList === "") {
              this.formVal.visitorId = this.row.visitorId
              editorgVisitor(this.formVal).then(res => {
                if (res.code == "200") {
                  if (this.formVal.joinTask && this.formVal.joinTask == '0') {
                    // 走加入测评
                    let data = {}
                    data.strId = this.formVal.StrId.join(",")
                    data.orgId = getStorage("orgId")
                    data.taskStatus = 1
                    data.taskType = 1
                    data.tenantName = getTenantName();
                    data.visId = this.formVal.visitorId
                    addTaskTesterList(data).then(res => {

                    })
                  }
                  this.$message({
                    message: '转移成功',
                    type: 'success'
                  });
                  this.$refs.formVal.resetFields()
                  this.$parent.moveUserShow = false
                  this.$parent.getList()
                }
              })
            } else {
              // 批量人员转移
              this.formVal.visitorId = this.visitorIdList
              moveStructure(this.formVal).then(res => {
                if (res.code == "200") {
                  this.$message({
                    message: '批量转移成功',
                    type: 'success'
                  });
				  let data = []
				let visitorIdList= this.visitorIdList.split(",")
				visitorIdList.forEach(el => {
					data.push({
						strId: this.formVal.StrId.join(","),
						orgId: getStorage("orgId"),
						taskStatus: 1,
						taskType: 1,
						tenantName: getTenantName(),
						visId: el
					})
				});
				if (this.formVal.joinTask && this.formVal.joinTask == '0') {
        
					addTaskTesterBatch(
					data

					).then(res=>{
				
			})

				}
                    // data.strId = this.formVal.StrId.join(",")
                    // data.orgId = getStorage("orgId")
                    // data.taskStatus = 1
                    // data.taskType = 1
                    // data.tenantName = getTenantName();
         

                  this.$refs.formVal.resetFields()
                  this.$parent.moveUserShow = false
                  this.$parent.getList()
                }
              })
            }
					}
				});
			},
			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.moveUserShow = false
			},
		},

		watch: {
			moveUserShow(val) {
				this.isShow = val
			},

		},

	}
</script>

<style scoped>
	._radios {
		width: 100%;
		display: flex;
		justify-content: center;
		flex-direction: column;
	}

	/* --------添加弹出框--------------- */
	:deep(.el-input--suffix) {
		height: 100% !important;
	}

	.cancel {
		background-color: rgba(242, 242, 242, 1) !important;
		color: #7F7F7F !important;
		border: none;
	}



	._input {
		width: 250px;

	}





	._title {
		color: #000;
		font-weight: bolder;
	}
</style>