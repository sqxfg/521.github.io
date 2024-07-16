<template>
	<div>
		<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true"
			@closed="beforeClose" @open="open" size="30%">
			<template #header>
				<span class="_title">模板</span>
			</template>
			<el-form label-width="120px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
				<el-form-item prop="temName" label="※模板名称 : ">
					<el-input class="_inputWidth" v-model="formVal.temName" placeholder="请输入模板名称" />
				</el-form-item>
				<el-form-item prop="nickName" label="※请选择字段 : ">
					以下所有字段引用字段库中的所有字段及分类。请在以下字段中选择此模板包含的字段信息
				</el-form-item>
				<el-checkbox-group v-model="formVal.FieldIds" class="_checkBox" >
					<el-checkbox :label="item.id" :name="item.name" v-for="item of tableList">{{item.name}}</el-checkbox>
				</el-checkbox-group>
			</el-form>
			<div class="_btns">
				<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
				<el-button type="primary" @click="submitForm('formVal')" class="">保存</el-button>
			</div>
		</el-drawer>
	</div>

</template>

<script>
	import {
		validateInputRegular,
	} from "@/utils/reg.js"
	import {
		editTemplate,
		addTemplate
	} from "@/api/system/orgTesttask"
	import {
		fieldList
	} from "@/api/system/organ"
	import {
		getStorage
	} from "@/utils/auth"
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					pageNum: 1,
					pageSize: 100,
					temName:"",
					orgId: getStorage("orgId"),
					FieldIds:[],
				},
				tableList:[],
				rules: {
					temName: [{
						required: true,
						validator: validateInputRegular,
						trigger: 'blur',
						regName: "模板名称"
					}],
				},
			}
		},
		props: ["showTem", "type","row"],
		methods: {
			open(){
        this.formVal.fieldIds=[];
        this.formVal.FieldIds=[];
        this.formVal.pageNum=1;
        this.formVal.pageSize=100;
				this.formVal.hostId=getStorage("orgId")
				fieldList(this.formVal).then(res => {
					this.tableList = res.rows
				})
				this.$nextTick(() => {
					if (this.row && this.type == "1") {
						this.formVal = JSON.parse(JSON.stringify(this.row))
						let arr=this.formVal.fieldIds.split("#")
						arr=arr.filter(item=>item != "")
						this.formVal.FieldIds=arr
					}else{
						this.formVal.fieldIds=[]
					}
				})
			},
			beforeClose() {
				this.$refs.formVal.resetFields();
				this.$parent.showTem = false
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						if (this.formVal.FieldIds.length < 1) {
							this.$message.error('请选择字段!');
							return false
						}
						this.formVal.fieldIds=this.formVal.FieldIds.join("#")
						if (this.type == 1) {
							editTemplate(this.formVal).then(res => {
								if (res.code == "200") {
									this.$message({
										message: '编辑成功',
										type: 'success'
									});
									this.$parent.showTem = false
									this.$parent.getList()
								}
							})
						} else {
							
							addTemplate(this.formVal).then(res => {
								if (res.code == "200") {
									this.$message({
										message: '添加成功',
										type: 'success'
									});
									this.$refs.formVal.resetFields()
									this.$parent.showTem = false
									this.$parent.getList()
								} else {
                  this.$message.error(res.msg)
                }
							})
						}
					}
				});
			},

			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.showTem = false
			},


		},
		watch: {
			showTem(val) {
				this.isShow = val
			},

		},
		mounted() {

			
		}
	}
</script>

<style scoped>
	._checkBox {
		display: flex;
		flex-direction: column;
	}
</style>