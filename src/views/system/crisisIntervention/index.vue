<template>
    <div class="app-container" style="position: relative;">
    	<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px" >
            <el-form-item prop="searchValue">
                <el-input v-model="queryParams.searchValue" placeholder="请输入姓名/账号" class="_input" />
            </el-form-item>
			<el-form-item prop="strId">
				<el-cascader :options="treeList" ref="cascader" @change="changeStr"
				:props="{ checkStrictly: true, value: 'strId', label: 'strName' }" clearable placeholder="请选择所属组织"
				v-model="queryParams.strId"></el-cascader>
			</el-form-item>
            <!-- <el-form-item prop="visType">
                <el-select placeholder="请选择人员类型" v-model="queryParams.visType">
                    <el-option :label="item.typeName" :value="item.typeValue" v-for="(item,index) of typeNameList"
                        :key="index" />
                </el-select>
            </el-form-item> -->
            <el-form-item prop="grade">
                <el-select placeholder="请选择危机等级" v-model="queryParams.grade">
                    <el-option label="正常" value="0" />
                    <el-option label="关注" value="1" />
                    <el-option label="风险" value="2" />
                    <el-option label="高危" value="3" />
                    <el-option label="管控" value="4" />
                </el-select>
            </el-form-item>
            <el-form-item prop="labelIds">
                <el-select placeholder="请选择入库来源" v-model="queryParams.labelIds">
                    <el-option label="直接添加" value="0" />
                    <el-option label="测评预警" value="1" />
                    <el-option label="心理访谈" value="2" />
                    <el-option label="咨询记录" value="3" />
                    <el-option label="心理日报" value="4" />
                    <el-option label="心理周报" value="5" />
                    <el-option label="心理月报" value="6" />
                    <el-option label="咨询预约" value="7" />
                    <el-option label="危机事件" value="8" />
                </el-select>
            </el-form-item>
            <!-- <el-form-item prop="taskStatus">
                <el-select placeholder="请选择标签" v-model="queryParams.taskStatus">
                    <el-option label="未开始" value="0" />
                    <el-option label="进行中" value="1" />
                    <el-option label="已完成" value="2" />
                    <el-option label="已停用" value="3" />
                    <el-option label="已结束" value="4" />
                </el-select>
            </el-form-item> -->
            <el-form-item>
                <el-button type="primary" icon="Search" @click="search">搜索</el-button>
                <el-button icon="refresh" @click="reset">重置</el-button>
            </el-form-item>
		</el-form>
        <el-row :gutter="10" class="mb8">
			<el-col :span="1.5" >
				<el-button class="_btn" plain type="primary" @click="addCrisisPeople">添加危机人</el-button>
			</el-col>
            <el-col :span="1.5" >
				<el-button class="_btn" plain type="primary" @click="perReminder()">人员提醒</el-button>
			</el-col>
			<el-col :span="1.5" >
				<el-button class="_btn" plain type="primary">人员转介</el-button>
			</el-col>
            <el-col :span="1.5" >
				<el-button class="_btn" plain type="primary" @click="BatchInter('1')">批量干预</el-button>
			</el-col>

            <el-col :span="1.5" >
				<el-button class="_btn" plain type="primary" @click="exportClick()">导出危机名册</el-button>
			</el-col>
		</el-row>
        <div>
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id" border
				@select="selectVal" @select-all="getSelectAllVal" :row-class-name="tableRowClassName">
				<template #empty>
					<div class="empty-box">
						<img class="noDataImage" src="@/assets/images/noData.png" alt="">
						<p class='noData'>暂无数据~</p>
					</div>
				</template>
				<el-table-column type="selection" width="55" reserve-selection />
				<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip width="100" />
				<el-table-column prop="name" label="姓名" show-overflow-tooltip />
				<el-table-column prop="nickName" label="账号" show-overflow-tooltip />
				<!-- <el-table-column prop="sexStr" label="性别" show-overflow-tooltip /> -->
				<el-table-column prop="sexStr" label="性别" show-overflow-tooltip>
					<template #default="scope">
						<div>
							{{scope.row.sex == 1  ? '男' : scope.row.sex == 0  ? '女' : '--'}}
						</div>
					</template>
				</el-table-column>
				<el-table-column prop="strName" label="所属组织" show-overflow-tooltip width="200" />
				<el-table-column prop="visTypeLabel" label="人员类型" show-overflow-tooltip />
				<el-table-column prop="gradeLevelName" label="危险等级" show-overflow-tooltip />
				<el-table-column prop="sourceName" label="入库来源" show-overflow-tooltip width="200" />
				<el-table-column prop="createTime" label="入库时间" show-overflow-tooltip width="200" />
				<el-table-column prop="labelName" label="标签" show-overflow-tooltip/>
				<el-table-column prop="responsibleName" label="负责人" show-overflow-tooltip width="200" />
				<!-- <el-table-column prop="createBy" label="测评活动起止时间" show-overflow-tooltip width="200">
					<template #default="scope">
						<div>
							{{scope.row.dateStart}}~{{scope.row.dateEnd}}
						</div>
					</template>
				</el-table-column> -->
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="lookDetail(scope.row)">
							查看
						</el-button>
						<el-button size="small" type="primary" link @click="BatchInter('0',scope.row)">干预
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getList" />
		</div>
		<el-drawer
        :title="title"
        v-model="open"
        size="25%"
        modal-class="custom-drawer-modal"
        class="el-drawer-pr"
        >
            <div class="el-drawer-line"></div>
            <div class="contentBox">
                <div class="textCCC numBox">
					你已选择
					<span class="textRed">{{tableCheckedVal.length}}人</span>
					，将给对应负责人发送提醒，请您配置以下信息~
				</div>
                <el-form
                :model="remindForm"
                ref="queryForm"
				label-position="top"
				:rules="remindFormRules"
                >
                    <el-form-item label="提醒内容：" prop="remindContent" >
                        <el-input
                            v-model="remindForm.remindContent"
                            type="textarea"
                            :rows="6"
                            maxlength="70"
                            placeholder="请输入提醒内容"
                            input-style="width:400px;"
                            class="el-drawer-input-width"
                        />
                    </el-form-item>
					<div class="contentTip">提醒内容将通过站内信的方式，通知到负责人</div>
					<el-form-item label="开启短信提醒：" prop="messageFlag" >
                        <el-switch
						v-model="remindForm.messageFlag"
						active-value="1"
            			inactive-value="0"
						active-color="#13ce66"
						inactive-color="#ff4949">
						</el-switch>
                    </el-form-item>
					<el-form-item prop="carbonCopyIds1" label="抄送人员 : ">
						<el-select
						placeholder="请选择抄送人员"
						v-model="carbonCopyIds1"
						filterable
						clearable
						multiple
						class="el-drawer-input-width"
						>
						<el-option
							:label="item.nickName"
							:value="item.userId"
							v-for="(item, index) of personList"
							:key="index"
						/>
						</el-select>
					</el-form-item>
                </el-form>
            </div>
            <div slot="footer" class="el-drawer-btns">
                <el-button @click="cancel">取 消</el-button>
                <el-button type="primary" @click="submitForm">确 定</el-button>
            </div>
        </el-drawer>
    </div>
</template>

<script>
	import {
		getStorage
	} from "@/utils/auth"
	import {
		getPersonneTypeList,
	} from "@/api/system/orgVisitor";
	import { getCrisisList,perRemind,exportCrisis } from '@/api/crisis'
	import {getStructure} from '@/api/system/structure'
	import {getListUser} from '@/api/system/orgUser'
    export default {
        data(){
            return{
				treeList: [],
                loading:false,
                queryParams:{
					searchValue:'',
					pageNum: 1,
					pageSize: 10,
					orgId: getStorage("orgId"),
					strId:'',
					grade:'',
					labelIds:''
                },
                createTime: "",
                typeNameList:[],
                tableData:[],
                total: 0, //列表条数
				remindForm:{
					ids:'',
					remindContent:'',
					messageFlag:0,
					carbonCopy:'',//抄送人
					carbonCopyIds:'',
					crisisStudent:''//危机学生
				},
				carbonCopyIds1:'',
				remindFormRules:{
					remindContent: [
                        {
                            required: true,
                            message: "不能为空",
                            trigger: "blur",
                        },
                    ],
				},
				open:false,
				title:'',
				tableCheckedVal:[],
				personList:[]
            }
        },
        mounted(){
            this.getList()
			this.getTree()
			this.getPerson()
        },
        methods:{
			exportClick(){
				if(this,this.tableCheckedVal.length == 0){
					this.$message.error('请选择需要导出的数据')
					return
				}
				let arr = []
				this.tableCheckedVal.forEach(item => {
					arr.push(item.id)
				})
				this.download('/system/crisisLibrary/export',{ids:arr.join(',')})
			},
			getPerson(){
				let data ={
					pageNum:1,
					pageSize:100000,
					orgId:getStorage('orgId')
				}
				getListUser(data).then(res => {
					this.personList = res.rows
				})
			},
			getTree(){
				let data = {};
				data.orgId = getStorage("orgId");
				if ("02" === getStorage("userType")) {
					data.userId = getStorage("userId");
					data.roleId = getStorage("roleId");
				}
				// 过滤掉已毕业、停用的组织
				data.status = "0";
				getStructure(data).then((res) => {
					this.treeList = res.data;
				});
			},
			changeStr(e) {
				this.$refs.cascader.togglePopperVisible(false);
			},
			lookDetail(row){
				localStorage.setItem("tableCheckedVal", JSON.stringify([row]));
				this.$router.push({
					path:'crisisArchive',
					query:{
						id:row.id
					}
				})
			},
			BatchInter(type,row){
				let handleType = ''
				if(type == '1'){
					handleType='batch'
					if(this.tableCheckedVal.length == 0 ){
						this.$message.error('请选择需要批量干预的数据！')
						return
					}
					localStorage.setItem("tableCheckedVal", JSON.stringify(this.tableCheckedVal));
				}else if (type == '0'){
					handleType='noBatch'
					localStorage.setItem("tableCheckedVal", JSON.stringify([row]));
				}
				this.$router.push({
					path:'addIntervention',
					query:{
						handleType
					}
				})
			},
			//单选操作
			selectVal(rows, row) {
				this.tableCheckedVal = rows
			},
			//全选
			getSelectAllVal(val) {
				if (val.length == 0) {
					this.tableCheckedVal = [];
				} else {
					val.forEach((item) => {
						this.tableCheckedVal.push(item.taskId);
					});
				}
			},
			indexMethod(index) {
				return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
			},
			cancel(){
				this.open = false
			},
			submitForm(){
				this.$refs.queryForm.validate( (val) => {
					if(val){
						let arr1 = []
						let arr2 = []
						this.tableCheckedVal.forEach(item => {
							arr1.push(item.name)
							arr2.push(item.id)
						})
						this.remindForm.crisisStudent = arr1.join(',')
						this.remindForm.ids = arr2.join(',')
						if(this.carbonCopyIds1.length>0){
							let arr2 = []
							this.carbonCopyIds1.forEach(item1 => {
								this.personList.forEach(item2 => {
									if(item1 == item2.userId){
										arr2.push(item2.nickName)
									}
								})
							})
							this.remindForm.carbonCopy = arr2.join(',')
							this.remindForm.carbonCopyIds = this.carbonCopyIds1.join(',')
						}
						perRemind(this.remindForm).then(res => {
							this.open = false
							this.$message.success('操作成功')
							this.remindForm={
								remindContent:'',
								messageFlag:false,
								carbonCopy:'',//抄送人
								carbonCopyIds:'',
								crisisStudent:''//危机学生
							}
							this.carbonCopyIds1 = ''
						})
					}
				})
			},
			perReminder(){
				if(this.tableCheckedVal.length == 0){
					this.$message.error('请勾选需要提醒的人员！')
					return
				}
				this.title = '人员提醒'
				this.open = true
			},
            addCrisisPeople(){
                this.$router.push({
                    path:'addPeople',
                    query:{}
                })
            },
            goNameList(){
                this.$router.push({
                    path:'warningList',
                    query:{}
                })
            },
            goDetail(row){
                // 18代表游客测评
				if (row.visType == '18') {
					this.$router.push({
						path: "teamReport",
						query: {
							taskId: row.taskId,
						}
					});
				} else {
					this.$router.push({
						path: "testtaskCheckDetail",
						query: {
							taskId: row.taskId,
						}
					});
				}
            },
            getList() {
				this.loading = true
				console.log(this.queryParams);
				
				let data = {
					pageNum: this.queryParams.pageNum,
					pageSize: this.queryParams.pageSize,
					searchValue: this.queryParams.searchValue,
					strId: this.queryParams.strId[0],
					grade: this.queryParams.grade,
					labelIds: this.queryParams.labelIds,
					
					// orgId: localStorage.getItem("orgId")
				}
				getCrisisList(data).then(res => {
                    this.tableData = res.rows
					this.total = res.total
                    setTimeout(() => {
						this.loading = false
					}, 800)
				})

			},
            search(){
                this.getList()
            },
            reset(){
                this.queryParams = {
					searchValue:'',
					pageNum: 1,
					pageSize: 10,
					orgId: getStorage("orgId"),
					strId:'',
					grade:'',
					labelIds:''
                }
                this.getList()
            },
			tableRowClassName({row, rowIndex}) {
				if (row.grade === '2') {
					return 'warning-row';
				} else if (row.grade === '3') {
					return 'success-row';
				}  else if (row.grade === '4') {
					return 'error-row';
				}
				return '';
			}

        }
    }
</script>

<style scoped>
.remindTips{
	padding-left: 20px;
	font-size: 12px;
	color: #999;
}

.textRed{
    color: red;
}
.textCCC{
    color: #999;
}
.numBox{
    padding: 20px 0;
}
.contentBox{
    height: 92%;
    overflow-y: auto;
}
.contentTip{
	font-size: 12px;
	color: #999;
	margin-bottom: 20px;
}
 ::v-deep .el-table .warning-row {
   background: rgb(228 223 127) !important;
}
 ::v-deep .el-table .success-row {
   background: rgb(239 194 126) !important;
}
 ::v-deep .el-table .error-row {
   background: rgb(201 128 128) !important;
}

</style>