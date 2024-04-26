<template>
	<el-dialog class="custom-dialog-modal" v-model="isShow" :title="'选择样本'+sampleNum" width="60%" @open="beforeOpen"
		@close="beforeClosed">

		<el-form label-width="100px" :model="FormVal" ref="FormVal" :rules="rules" class="_Form">
			<div class="textStyle">此次测评活动共计包含以下组织，请在以下组织中选择出作为样本{{sampleNum}}的数据。</div>

			<el-form-item prop="sampleStrId" label="※数据选择 : ">
				<el-select placeholder="请选择组织" v-model="FormVal.sampleStrId" multiple clearable class="_inputWidth">
					<el-option :label="item.strName" :value="item.strId" v-for="(item,index) of strList" :key="index" />
				</el-select>
			</el-form-item>
			<div class="textStyle">您可以根据你选择的数据进一步附加条件</div>

			<el-form-item prop="sex" label="性别 : ">
				<el-select placeholder="请选择性别" v-model="FormVal.sex" clearable class="_inputWidth">
					<el-option :label="item.label" :value="item.value" v-for="(item,index) of sexList" :key="index" />
				</el-select>
			</el-form-item>
		</el-form>
		<template #footer>
			<span class="dialog-footer">
				<el-button type="primary" @click="beforeClosed">取消</el-button>
				<el-button type="primary" @click="submit" class="_btn">
					确定
				</el-button>
			</span>
		</template>
	</el-dialog>
</template>

<script>
	import {
		validateSelectRegular,
		validateMultipleRegular
	} from "@/utils/reg.js"
	
	import {
		getTaskStrList,
	} from "@/api/system/orgTesttask";
	export default {
		data() {
			return {
				isShow: false,
				FormVal: {
					sampleStrId: "",
					sex: ""
				},
				sexList: [{
					label: "男",
					value: "0"
				}, {
					label: "女",
					value: "1"
				}],
				rules: {
					sampleStrId: [{
						required: true,
						validator: validateMultipleRegular,
						trigger: 'blur',
						regName:"组织"
					}],
					
				},
				strList:""
			}
		},
		props: ["showDialog", 'sampleNum', "sampleIndex","taskIds"],
		methods: {
			beforeClosed() {
				this.$parent.showDialog = false
				this.$refs['FormVal'].resetFields()

			},
			beforeOpen() {
				this.$refs['FormVal'].resetFields()
				this.getStrList()
			},
			getStrList(){
				let data={}
				data.taskIds=this.taskIds
				
				getTaskStrList(data).then(res=>{
					this.strList=res.rows
				})
			},
			submit() {
				this.$refs['FormVal'].validate((valid) => {
					
					if (valid) {
						let strName=[]
						this.FormVal.sampleStrId.forEach(item=>{
							this.strList.forEach(p=>{
								if(item==p.strId){
									strName.push(p.strName)
								}
							})
							
						})
						if (this.sampleNum == 1) {
							this.$parent.everyForms[this.sampleIndex].SampleOneVal.sampleStrId = this.FormVal.sampleStrId.join("#")
							this.$parent.everyForms[this.sampleIndex].SampleOneVal.sampleStrName = strName.join(",")
							this.$parent.everyForms[this.sampleIndex].SampleOneVal.sexName =this.FormVal.sex!=""? this.FormVal.sex=='0'?'男':'女':''
							this.$parent.everyForms[this.sampleIndex].SampleOneVal.sex = this.FormVal.sex
							console.log(this.$parent.everyForms[this.sampleIndex],"？？？");
						} else {
							this.$parent.everyForms[this.sampleIndex].SampleTwoVal.sampleStrId = this.FormVal.sampleStrId.join("#")
							this.$parent.everyForms[this.sampleIndex].SampleTwoVal.sex = this.FormVal.sex
							this.$parent.everyForms[this.sampleIndex].SampleTwoVal.sampleStrName = strName.join(",")
							this.$parent.everyForms[this.sampleIndex].SampleTwoVal.sexName = this.FormVal.sex!=""? this.FormVal.sex=='0'?'男':'女':''
						}
						this.$parent.showDialog = false
					}
				})

			}
		},
		watch: {
			showDialog(val) {
				this.isShow = val
			},
		}
	}
</script>

<style>
	._Form {
		padding: 18px 30px;
	}

	.textStyle {
		font-size: 12px;
		color: red;
		margin-bottom: 10px;
	}
</style>
