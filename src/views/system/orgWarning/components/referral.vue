<template>

	<el-drawer class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		size="25%" @open="beforeOpen">
		<template #header>
			<span class="_title">{{'转介'}}</span>
		</template>
	
		<div >
			<div style="font-size: 13px;">
				<div class="personNum" v-if="isBatch">
					<div>您已选择{{checkedVal.length}}人进行转介</div>
					<el-button size="small" type="primary" link @click="openPersonList">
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
				<div v-for="(item,index) in refeList"  class="everyGroup" :key="item.mindOrgId">
				
					<el-radio :label="item.mindOrgId" >
					{{ item.mindOrgName }}
					</el-radio>
				</div>
			</el-radio-group>

		</div>
		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class=" cancel">取消</el-button>
			<el-button type="primary" @click="submitForm()">保存</el-button>
		</div>
	</el-drawer>
</template>

<script>

	import{getReferralOrgList,saveReferralUser} from '@/api/cooperate'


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
				rules: {},
				tableData: [],
				arrName: [],
				showPerson: false,
				refeList:[],
				tableCheckedVal: []
			}
		},
		props: ["rightDrawer",   "isBatch", "checkedVal","id"],
		methods: {
			setReferralList(){
				getReferralOrgList().then(res=>{
					if(res.data){
						this.refeList=res.data
						console.log(this.refeList)
					}
				})
			},
			openPersonList() {
				this.showPerson = !this.showPerson

			},
			
			beforeClose() {
				this.$parent.rightDrawer = false
				
			},

			// 添加/编辑框
			submitForm() {
				console.log(this.$parent.personId)
				// type0再测 1转介
		if(this.formVal.radioVal){
				let list={
					mindOrgId:this.formVal.radioVal,
					orgReferralUserList:[],
			
				}
				
			
				this.$parent.personId={
					visId:[...new Set(this.$parent.personId.visId)],
					taskId:this.$parent.personId.taskId
				}	
				for(let i=0;i<this.$parent.personId.visId.length;i++){
			
					list.orgReferralUserList.push({
						
						visId:this.$parent.personId.visId[i],
						taskId:this.$parent.personId.taskId[i]
					})
						
					
						

				}

				saveReferralUser(list).then(res=>{
					if(res.data){
						this.$message({
										message: '操作成功',
										type: 'success'
									});	
									this.$parent.personId=[]
									this.formVal.radioVal=''
									this.cancel()
					}
					this.$parent.getList()
				})
			
		}else{
			this.$message({
										message: '请选择机构',
										type: 'error'
									});
		}	},
			beforeOpen() {
				if (this.checkedVal && this.checkedVal.length > 0) {
					this.checkedVal.forEach(item => {
						this.arrName.push(item.name)
					})
				}

			},

			cancel(formName) {
				this.$nextTick(() => {
					if (this.type == 0) {
						this.$refs.formVal.resetFields();
					}
					this.$parent.selecteds=[]
					this.$parent.clearSelection()
					this.$parent.rightDrawer = false
		
				})

			},



		},
		watch: {
			rightDrawer(val) {
				this.isShow = val
			},

		},
		created() {
			this.setReferralList()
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
	:deep(.el-radio-group){
		display: block;
	}
	.everyGroup{
		margin: 10px 0;
	}
</style>