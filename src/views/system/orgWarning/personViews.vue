<template>
	<div>
        <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" 
			label-width="68px">
			<el-form-item prop="searchValue">
				<el-input v-model="queryParams.searchValue" placeholder="请输入人员名称/账号/量表名称" class="_input" />
			</el-form-item>
            <el-form-item prop="sex">
				<el-select placeholder="请选择性别" v-model="queryParams.sex">
					<el-option label="女" value="0" />
					<el-option label="男" value="1" />
				</el-select>
			</el-form-item>
            <el-form-item prop="strId">
				<el-cascader :options="treeList" ref="cascader" @change="changeStr"
				:props="{ checkStrictly: true, value: 'strId', label: 'strName' }" clearable placeholder="请选择所属组织"
				v-model="queryParams.strId"></el-cascader>
			</el-form-item>
			<el-form-item prop="warnStatus">
				<el-select placeholder="请选择预警状态" v-model="queryParams.warnStatus">
					<el-option label="轻度" value="1" />
					<el-option label="中度" value="2" />
					<el-option label="重度" value="3" />
				</el-select>
			</el-form-item>
            <el-form-item prop="interveneStatus">
				<el-select placeholder="请选择处理状态" v-model="queryParams.interveneStatus">
					<el-option label="未处理" value="0" />
					<el-option label="已入库" value="1" />
					<el-option label="已解除" value="2" />
					<el-option label="入库中" value="3" />
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
        <el-row :gutter="10" class="mb8" style="margin-top: 25px">
			<!-- <el-col :span="1.5" v-if="disabledBtn">
				<el-button class="" :disabled="isDisabled" v-hasPermi="['system:orgWarning:againTest']"
					type="primary" plain @click="AgainTest()">再次测评</el-button>
			</el-col> -->
            <el-col :span="1.5">
				<el-button class="" :disabled="isJoincrisis" type="primary" plain @click="handleClick('1')">批量处理</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="" type="primary" plain @click="exportRecord()">导出预警报告</el-button>
			</el-col>
            <el-col :span="1.5">
				<el-button class="" type="primary" plain @click="exportWarningName()">导出预警名单</el-button>
			</el-col>
			<el-col :span="1.5">
				<el-button class="" :disabled="isJoincrisis" type="warning" plain @click="handleClick('3')">转入危机库</el-button>
			</el-col>
			<!-- <el-col :span="1.5">
				<el-button class="" type="primary" v-if="visType!='18'" plain
					@click="AgainReferral('1')">转介</el-button>
			</el-col> -->
		</el-row>
		<div>
			<div>
				<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id"
					border :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" stripe @select="selectVal"
					@select-all="getSelectAllVal" ref="TABLE">
					<template #empty>
						<div class="empty-box">
							<img class="noDataImage" src="@/assets/images/noData.png" alt="">
							<p class='noData'>暂无数据~</p>
						</div>
					</template>
					<el-table-column type="selection" width="55" />
					<el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip
						width="100" />
					<el-table-column prop="nickName" label="人员账号" show-overflow-tooltip >
                        <template #default="scope">
                                <div>
                                    {{ scope.row.orgTaskTester[0].nickName }}
                                </div>
                            </template>
                    </el-table-column>
					<el-table-column prop="visName" label="人员姓名" show-overflow-tooltip >
                        <template #default="scope">
                            <div>
                                {{ scope.row.orgTaskTester[0].visName }}
                            </div>
                        </template>
                    </el-table-column>
					<el-table-column prop="sex" label="性别" show-overflow-tooltip>
						<template #default="scope">
							<div v-for="item of sexList">
								<div v-if="scope.row.sex == item.dictValue">
									{{ item.dictLabel }}
								</div>
							</div>
						</template>
					</el-table-column>
					<el-table-column prop="strName" label="所属组织" show-overflow-tooltip />
					<el-table-column prop="taskName" label="测评活动" show-overflow-tooltip />
					<el-table-column prop="scaleName" label="预警量表" show-overflow-tooltip />
					<el-table-column prop="visName" label="处理状态" show-overflow-tooltip >
                        <template #default="scope">
							<!-- 0未处理，1已入库，2已解除，3入库中） -->
							<div v-if=" scope.row.orgTaskTester[0].interveneStatus == 0">未处理</div>
							<div v-else-if=" scope.row.orgTaskTester[0].interveneStatus == 1">已入库</div>
							<div v-else-if=" scope.row.orgTaskTester[0].interveneStatus == 2">已解除</div>
							<div v-else-if=" scope.row.orgTaskTester[0].interveneStatus == 3">入库中</div>
						</template>
					</el-table-column>
					<el-table-column prop="updateTime" label="预警时间" show-overflow-tooltip />

					<!-- <el-table-column prop="strName" label="是否转介" show-overflow-tooltip>
						<template #default="scope">
							<span v-if="scope.row.referStatus=='0'">否</span>
							<span v-if="scope.row.referStatus=='1'">是</span>
						</template>
					</el-table-column>
					<el-table-column prop="scaleName" label="量表名称" show-overflow-tooltip>
						<template #default="scope">
							<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
								{{ item.scaleName }}
							</div>
						</template>
					</el-table-column>
					<el-table-column prop="warnStatus" label="轻度预警" show-overflow-tooltip>
						<template #default="scope">
							<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
								<div v-if="item.warnLevel == 1">
									<el-icon color="#E6A23C" size="18">
										<WarningFilled />
									</el-icon>
								</div>
								<div v-else></div>
							</div>
							<div class=" spanRowView" v-for="item of scope.row.scaleName.split(',').length -
              scope.row.orgTaskReportList.length"></div>
						</template>
					</el-table-column>
					<el-table-column prop="warnStatus" label="中度预警" show-overflow-tooltip>
						<template #default="scope">
							<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
								<div v-if="item.warnLevel == 2">
									<el-icon color="#eb6100" size="18">
										<WarningFilled />
									</el-icon>
								</div>
								<div v-else></div>
							</div>
							<div class=" spanRowView" 
							v-for="item of scope.row.scaleName.split(',').length - scope.row.orgTaskReportList.length"></div>
						</template>
					</el-table-column>
					<el-table-column prop="warnStatus" label="重度预警" show-overflow-tooltip>
						<template #default="scope">
							<div class=" spanRowView" v-for="item of scope.row.orgTaskReportList">
								<div v-if="item.warnLevel == 3">
									<el-icon color="red" size="18">
										<WarningFilled />
									</el-icon>
								</div>
								<div v-else></div>
							</div>
							<div class=" spanRowView" 
							v-for="item of scope.row.scaleName.split(',').length - scope.row.orgTaskReportList.length"></div>
						</template>
					</el-table-column> -->
					<el-table-column label="操作" width="230">
						<template #default="scope">
							<div style="display: flex">
								<div style="
								display: flex;
								flex-direction: column;
								margin-right: 12px;
								">
									<div class=" spanRowView" v-for="(item, index) of scope.row.orgTaskTester">
										<el-button size="small" type="primary"
											v-hasPermi="['system:report:individualReport']" link
											@click="lookReport(scope.row, index)">
											查看报告
										</el-button>
									</div>
								</div>
								<el-button size="small" type="primary" v-if="scope.row.orgTaskTester[0].interveneStatus==0"
									v-hasPermi="['system:orgWarning:warningProcessing']" link
									@click="handleClick('2',scope.row)">
									预警处理
								</el-button>
								<!-- <el-button size="small" type="primary" link @click="goWarningProcessing('1', scope.row)"
									v-if="scope.row.referStatus == 1">
									查看干预记录
								</el-button> -->
								<el-button size="small" type="primary" link @click="lookRecoed(scope.row)"
									v-if="scope.row.orgTaskTester[0].interveneStatus == 1 || scope.row.orgTaskTester[0].interveneStatus == 2">
									{{ scope.row.orgTaskTester[0].interveneStatus == 1 ? '入库记录' : '解除记录'}}
								</el-button>
							</div>
						</template>
					</el-table-column>
				</el-table>
				<pagination 
                :total="total" 
                v-model:page="queryParams.pageNum" 
                v-model:limit="queryParams.pageSize"
                @pagination="getList" />
			</div>
			<referral :rightDrawer="rightDrawer" :type="AgainReferralType" :id="personId" ref="addUser">
			</referral>
			<!-- <warningRecord :showWarning="showWarning"  ref="addUser" :type="type" :tableCheckedVal="tableCheckedVal">
			</warningRecord> -->
		</div>
		<el-drawer
        :title="title"
        v-model="open"
        size="25%"
		@close="close"
        modal-class="custom-drawer-modal"
        class="el-drawer-pr"
        >
            <div class="el-drawer-line"></div>
            <div class="contentBox" v-if="showRecord">
                <div class="textCCC numBox" v-if="isPl">你已选择<span class="textRed">{{this.selecteds.length}}个人</span>，请继续完善一下信息</div>
				<!-- <div class="zhuBox">注:请先在组织结构中完善负责人信息，若未设置负责人发送后将无人接收该消息。请您知晓!</div> -->
                <div style="margin-bottom:10px ;display:flex;align-items: center;margin-top: 20px;">
				 	<div class="" style="padding-right: 6px;color: #606266;">请选择你要处理的方式：</div>
					<div >
						<el-radio-group v-model="form.interveneType" class="ml-4" @change="interChange">
							<el-radio-button label="2">解除预警</el-radio-button>
							<el-radio-button label="1">转入危机库</el-radio-button>
						</el-radio-group>
					</div>
			    </div>
                <div style="margin: 15px 0;" v-if="form.interveneType == 1">
                    <div class="typeBtnBox">
						<span style="color: red;">*</span>
                        危险等级：
						<div @click="clickBtn('1')" :class="['typeBtn', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
						</div>
						<div @click="clickBtn('2')" :class="['typeBtn', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
						</div>
						<div @click="clickBtn('3')" :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
						</div>
						<div @click="clickBtn('4')" :class="['typeBtn', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
						</div>
                    </div>
                </div>
                <el-form
                :model="form"
                ref="queryForm"
                label-position="top"
                :rules="addformRules"
                >
                    <el-form-item v-if="form.interveneType == 2" label="解除原因：" prop="interveneContent" required label-position="top">
                        <el-input
                            v-model="form.interveneContent"
                            type="textarea"
                            :rows="10"
                            maxlength="2000"
                            placeholder="请输入解除原因"
                            input-style="width:400px;"
                            class="el-drawer-input-width"
                        />
                    </el-form-item>
					<el-form-item v-else label="入库原因：" prop="interveneContent" required label-position="top">
                        <el-input
                            v-model="form.interveneContent"
                            type="textarea"
                            :rows="10"
                            maxlength="2000"
                            placeholder="请输入入库原因"
                            input-style="width:400px;"
                            class="el-drawer-input-width"
                        />
                    </el-form-item>
                </el-form>
                <div class="selectTeBox" v-if="form.interveneType==2">
                    点击以下文字可直接进行选择:
                    <div class="selectTeItem" @click="selectText('1')">根据人员测评时长判定人员作答不合理，建议重新测评</div>
                    <div class="selectTeItem" @click="selectText('2')">测评人的测评数据存在前后矛盾问题，建议重新测评</div>
                    <div class="selectTeItem" @click="selectText('3')">测评人员数据存在严重的虚假/不认真测评，数据无效</div>
                    <div class="selectTeItem" @click="selectText('4')">经线下沟通，该学生各项心理状态正常，解除预警</div>
                    <div class="selectTeItem" @click="selectText('5')">其他问题解除</div>
                </div>
				<div class="selectTeBox" v-if="form.interveneType==1">
                    点击以下文字可直接进行选择:
                    <div class="selectTeItem" @click="selectText('6')">线下沟通，该人员确实存在心理问题，需要重点关注</div>
                    <div class="selectTeItem" @click="selectText('7')">量表反馈问题有待专业心理咨询师评估，请重点关注</div>
                    <div class="selectTeItem" @click="selectText('8')">其他问题需要转入危机库进行</div>
                </div>
            </div>
            <div v-if="showRecord" slot="footer" class="el-drawer-btns">
                <el-button @click="cancel('queryForm')">取 消</el-button>
                <el-button type="primary" @click="submitForm('queryForm')">确 定</el-button>
            </div>
			<div v-else>
				<div class="recordBox">
					<div v-if="title == '解除记录'">
						<div class="recorditem">
							解除原因：{{ recordDetail.interveneContent }}
						</div>
						<div class="recorditem">
							解除时间：{{ recordDetail.interveneDate }}
						</div>
						<div class="recorditem">
							操作人：{{ recordDetail.createBy }}
						</div>
						<div class="recorditem">
							操作账号：{{ recordDetail.userName }}
						</div>
					</div>
					<div v-if="title == '入库记录'">
						<div class="recorditem">
							入库等级：{{ recordDetail.gradeLevelName }}
						</div>
						<div class="recorditem">
							入库原因：{{ recordDetail.interveneContent }}
						</div>
						<div class="recorditem">
							入库时间：{{ recordDetail.interveneDate }}
						</div>
						<div class="recorditem">
							操作人：{{ recordDetail.createBy }}
						</div>
						<div class="recorditem">
							操作账号：{{ recordDetail.userName }}
						</div>
					</div>
				</div>
			</div>
        </el-drawer>
        <importDataView :showDialog="showDialog" @showReportIconFun="changeShowReport" @showListIconFun="changeShowList"
			@showOriginalIconFun="changeShowOriginal" @showOptionIconFun="changeShowOption" :importData="importData">
		</importDataView>
	</div>
</template>

<script>
	import {
		getData
	} from "@/api/dictionaryTable";
	import {
		setStorage,
		getStorage,
		getMenuStatus,
		removeStorage,
		getTenantName
	} from "@/utils/auth";
	import {
		getWarnVisitorList,
		getAgainTestNum,
        getwarnVisitorAllList
	} from "@/api/system/orgWarning";
	import warningRecord from "./components/warningRecord";
	import referral from "./components/referral";
	import { addRecord,getRecordList } from "@/api/system/orgWarning";
	import {getStructure} from '@/api/system/structure'
    import {getPersonReportState} from '@/api/system/orgTesttask'
	export default {
		data() {
			return {
                showDialog: false,
                treeList:[],
				showSearch: true,
				queryParams: {
                    strId:"",
					searchValue: "",
                    sex:'',
                    warnStatus:'',
                    interveneStatus:'',
					pageNum: 1,
					pageSize: 10,
                    orgId:getStorage('orgId')
				}, //列表接口数据
				total: 0, //列表条数
				sexList: "",
				tableData: [],
				loading: true,
				rightDrawer: false,
				showWarning: false,
				warningProcessing: false,
				type: "",
				AgainReferralType: "",
				personId: {},
				selecteds: [],
				tableCheckedVal: [],
				taskStatus: "",
				taskParent: "", //再测id
				isDisabled: false,
				visType: '',
				disabledBtn:false,
				//
				title:'',
				open:false,
				isPl:false,
				form:{
					interveneType:2,
					interveneContent:'',
					warnType:'0',
					dataJson:[],
					userId:JSON.parse(getStorage('userObj')).userId,
					interveneWay:1
				},
				addformRules: {
					interveneContent: [
						{
							required: true,
							message: "不能为空",
							trigger: "blur",
						},
					],
				},
				degreeType:'1',
				selectOne:{},
				clicktype:'',
				showRecord:true,
				recordDetail:{},
                importData:{},
				isJoincrisis:false
			};
		},
		components: {
			referral,
			warningRecord,
		},
		methods: {
			interChange(){
				this.form.interveneContent = ''
			},
            changeShowOption(val) {
				setStorage("showOptionIcon", val)
				this.showOptionIcon = val
			},
			changeShowOriginal(val) {
				setStorage("showOriginalIcon", val)
				this.showOriginalIcon = val
			},
			changeShowList(val) {
				setStorage("showListIcon", val)
				this.showListIcon = val
			},
			changeShowReport(val) {
				setStorage("showReportIcon", val)
				this.showReportIcon = val
			},
            exportWarningName() {
				let d = new Date();
				let str = "";
				str += d.getFullYear() + "-"; //获取当前年份
				str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
				str += d.getDate() + " ";
                let arr = []
                if(this.tableCheckedVal.length > 0){
                    this.tableCheckedVal.forEach(item => {
                        arr.push(item.orgTaskTester[0].id)
                    })
                }
				let data = {
					testtaskTesterIds: arr.join(','),
					orgId:getStorage('orgId'),
					taskType:1
				};
				this.download(
					"/testtask/taskWarning/batchExport", {
						...data,
					}, 
					`预警名单${str}.xlsx` 
				).then((res) => {
					this.$refs.TABLE.clearSelection();
				});
			},
            exportRecord(){
                // 导出前判断
				let data = {}
				// let reportNum = 0
				// this.tableCheckedVal.forEach(item => {
				// 	reportNum += Number(item.reportData.length)
				// })
                let arr1 = []
                if(this.tableCheckedVal.length > 0){
                    this.tableCheckedVal.forEach(item => {
                        arr1.push(item.orgTaskTester[0].id)
                    })
                }
				data = {
					testtaskTesterIds: arr1.join(','),
					orgId: getStorage('orgId')
				}
				this.importData = {
					title: "导出报告",
					// content: `你已选中${this.tableCheckedVal.length}个人，共计${reportNum}份报告。您是否要导出这些人员数据报告?`,
					content: `您是否导出人员数据报告?`,
					data: data,
					url: "testtask/taskWarning/exportAllWarningResource",
					fileName: `个体报告${this.getNowData()}.zip`,
					importType: 0,
					showEnd: this.showReportIcon
				}
				if (this.tableCheckedVal.length == 0) {
					this.importData.content = "您是否要导出所有人员数据报告?"
				}
				if(getStorage('reportsLimitation')=='0'){
					this.showDialog = true
				} else if(getStorage('reportsLimitation')=='1'){
					this.importData.url = "testtask/taskWarning/exportAllWarningResource"
                    let arr = []
                    this.tableCheckedVal.forEach(item => {
                        arr.push(item.orgTaskTester[0].id)
                    })
					let data = {
						orgId:getStorage('orgId'),
						testtaskTesterIds:arr.join(','),
					}
					getPersonReportState(data).then(res => {
						if(res.reportStatus == '1'){
							this.showDialog = true
						} else if(res.reportStatus == '0'){
							this.$alert('当前没有可导出的数据', '提示', {
								confirmButtonText: '确定',
								callback: action => {}
							});
						} 
					})
				}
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
            search(){
                this.getList()
            },
            reset(){
                this.queryParams = {
                    strId:'',
					searchValue: "",
                    sex:'',
                    warnStatus:'',
                    interveneStatus:'',
					pageNum: 1,
					pageSize: 10,
				}
                this.getList()
            },
			lookRecoed(row){
				this.showRecord = false
				if(row.orgTaskTester[0].interveneStatus == 1){
					this.title = '入库记录'
				} else {
					this.title = '解除记录'
				}
				let data= {
					taskId:row.orgTaskTester[0].id
				}
				getRecordList(data).then(res => {
					this.recordDetail = res.data
					this.open = true
				})
			},
			close(){
				this.form = {
					interveneType:1,
					interveneContent:''
				}
				this.selectOne = {}
			},
			handleClick(type,row){
				this.clicktype = type
				this.showRecord = true
				if(type == '1' || type == '3'){
					if(this.selecteds.length == 0){
						this.$message.error('请选择需要处理的人员！')
						return
					}
					this.isPl = true
					if(type == 1){
						this.title = '批量处理'
						this.form.interveneType = 2
					}else {
						this.title = '转入危机库'
						this.form.interveneType = 1
					}
				} else {
					this.isPl = false
					this.title = '预警处理'
					this.form.interveneType = 2
					this.selectOne = row
				}
				this.open = true
			},
			clearSelection() {
				this.$refs.TABLE.clearSelection();
			},
			lookReport(row, index) {
				let scaleId = row.orgTaskTester[index].scaleId;
				if(row.taskType == 0){
					 if(row.visType=='18'){
						this.$router.push({
							path: "teamReport",
							query: {
								taskId: row.taskId,
							}
						});
					}else{
						this.$router.push({
							path: "individualReport",
							query: {
								taskId: row.taskId,
								visitorId: row.visId,
								templateId: row.templateId,
							}
						});
					}
					this.$router.push({
						path: "individualReport",
						query: {
							taskId: row.taskId,
							visitorId: row.visId,
							scaleId: scaleId,
							templateId: row.templateId,
						},
					});
				} else if(row.taskType == 1){
					this.$router.push({
						path: "individualReport",
						query: {
							taskId: row.taskId,
							visitorId: row.visId,
							scaleId: scaleId,
							templateId: row.templateId,
						},
					});
				}
				
				// if (getStorage('reportsLimitation') == '0') {
				// 	let scaleId = row.orgTaskReportList[index].scaleId;
				// 	this.$router.push({
				// 		path: "individualReport",
				// 		query: {
				// 			taskId: row.taskId,
				// 			visitorId: row.visId,
				// 			scaleId: "",
				// 			templateId: this.$route.query.templateId,
				// 		},
				// 	});
				// } else if (getStorage('reportsLimitation') == '1') {
				// 		let url=row.orgTaskReportList[index].reportUrl
				// 	if (url) {
				// 		window.open(`https://view.officeapps.live.com/op/view.aspx?src=${url}`)
				// 	} else {
				// 		this.
				// 		this.$message({
				// 			message: "报告为次日生成，暂时无法查看",
				// 			type: "warning",
				// 		});
				// 	}
				// }
			},
			indexMethod(index) {
				return (
					(this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
				);
			},
			//单选操作
			selectVal(rows, row) {
				this.selecteds = rows;
				this.tableCheckedVal = rows
				if(this.selecteds.length == 0){
					return this.isJoincrisis = true
				}
				this.isJoincrisis = this.selecteds.some(item => {
					return item.orgTaskTester[0].interveneStatus != 0 
				})
			},
			//全选
			getSelectAllVal(val) {
				this.selecteds = val
				this.tableCheckedVal = val
				if(this.selecteds.length == 0){
					return this.isJoincrisis = true
				}
				this.isJoincrisis = this.selecteds.some(item => {
					return item.orgTaskTester[0].interveneStatus != 0 
				})
			},
			goWarningProcessing(type, row) {
				if (type == "isBatch") {
					if (this.tableCheckedVal.length < 1) {
						this.$message.error("请先选中人员,在进行批量操作");
					} else {
						let arr = [];
						this.tableCheckedVal.forEach((item, index) => {
							arr.push(item.split("&")[2]);
						});
						if (!arr.every((val) => val === arr[0])) {
							this.$message.error("请选择相同干预状态的人员,在进行批量操作");
							return false;
						} else if (arr.indexOf("2") > -1) {
							this.$message.error("选中数据不能包含已解除状态的人员");
							return false;
						}
						this.showWarning = true;
					}
				} else if(type == 0) {
					// type 0 预警处理 1查看记录
					this.$router.push({
						path: "warningProcessing",
						query: {
							type: type,
							interveneStatus: row.interveneStatus,
							visId: row.visId,
							taskId: row.id,
							templateId: this.$route.query.templateId,
						},
					});
				} else {
					// type 0 预警处理 1查看记录
					this.$router.push({
						path: "warningProcessing",
						query: {
							type: type,
							interveneStatus: row.interveneStatus,
							visId: row.visId,
							taskId: row.id,
							templateId: this.$route.query.templateId,
						},
					});
				}
			},
			// 再次测评
			AgainTest() {
				this.$router.push({
					path: "againTest",
					query: {
						taskId: this.queryParams.taskId,
						taskStatus: this.taskStatus,
						taskType: this.$route.query.taskType,
						taskParent: this.$route.query.taskParent,
					},
				});
			},
			// 转介
			AgainReferral(type) {
				if (this.selecteds.length) {
					this.AgainReferralType = type;

					let idList = {
						visId: [],
						taskId: [],
					}

					for (let i = 0; i < this.selecteds.length; i++) {
						idList.visId.push(this.selecteds[i].visId)
						idList.taskId.push(this.selecteds[i].id)
						if (this.selecteds[i].referStatus == '1' || this.selecteds[i].interveneStatus == '2') {
							this.$message({
								message: '所选人员中包含已转介人员或已解除人员，请重新选择',
								type: 'error'
							});
							return
						}
					}
					this.rightDrawer = true;
					this.personId = idList


				} else {
					this.$message.error("请先选择用户");

				}


			},
			getList() {
				this.loading = true;
				this.queryParams.taskId = this.$route.query.taskId;
				this.queryParams.tenantName=getTenantName()
				getwarnVisitorAllList(this.queryParams).then((res) => {
					this.tableData = res.rows;
					this.total = res.total;
					setTimeout(() => {
						this.loading = false;
					}, 800);
				});
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						let arr = []
						let arr1 = []
						if(this.clicktype == 1){
							this.selecteds.forEach( item => {
								arr.push(item.orgTaskTester[0].visId)
								arr1.push(item.orgTaskTester[0].id + '-' + item.orgTaskTester[0].visId)
							})
						} else if(this.clicktype == 3) {
							this.selecteds.forEach( item => {
								arr.push(item.orgTaskTester[0].visId)
								arr1.push(item.orgTaskTester[0].id + '-' + item.orgTaskTester[0].visId)
							})
						} else {
							arr.push(this.selectOne.orgTaskTester[0].visId)
							arr1.push(this.selectOne.orgTaskTester[0].id + '-' + this.selectOne.orgTaskTester[0].visId)
						}
						this.form.visList = arr
						this.form.dataJson = arr1
						if(this.form.interveneType == 1){
							this.form.grade = this.degreeType
						} else {
							this.form.grade = 0
						}
						addRecord(this.form).then((res) => {
							if (res.code == "200") {
							this.$message({
								message: "添加成功",
								type: "success",
							});

							this.open = false;
							this.getList();
							}
						});
					}
				});
			},
			cancel(formName) {
				this.open = false;
				this.$refs[formName].resetFields();
			},
			clickBtn(type){
			this.degreeType = type
			},
			selectText(type) {
				if(type == '1'){
					this.form.interveneContent = '根据人员测评时长判定人员作答不合理，建议重新测评'
				} else if(type == '2'){
					this.form.interveneContent = '测评人的测评数据存在前后矛盾问题，建议重新测评'
				} else if(type == '3'){
					this.form.interveneContent = '测评人员数据存在严重的虚假/不认真测评，数据无效'
				} else if(type == '4'){
					this.form.interveneContent = '经线下沟通，该学生各项心理状态正常，解除预警'
				} else if(type == '5'){
					this.form.interveneContent = '其他问题解除'
				} else if(type == '6'){
					this.form.interveneContent = '线下沟通，该人员确实存在心理问题，需要重点关注'
				} else if(type == '7'){
					this.form.interveneContent = '量表反馈问题有待专业心理咨询师评估，请重点关注'
				} else if(type == '8'){
					this.form.interveneContent = '其他问题需要转入危机库进行'
				}
			},
		},
		mounted() {
			let orgId = this.$route.query.orgId
			// 说明这个任务是当前单位发起
			if (orgId == getStorage("orgId")) {
				this.disabledBtn = true
			} else {
				this.disabledBtn = false
			}
			this.visType = this.$route.query.visType
			this.taskParent = this.$route.query.taskParent;
			this.taskStatus = this.$route.query.taskStatus;
			let data = {};
			data.taskParent = this.$route.query.taskId;
			data.taskType = this.$route.query.taskType;

			getAgainTestNum(data).then((res) => {
				if (res.rows.length == 1) {
					this.isDisabled = true;
					return false;
				}
				if (
					(this.taskStatus == "2" || this.taskStatus == "4") &&
					this.taskParent == null
				) {
					this.isDisabled = false;
				} else {
					this.isDisabled = true;
				}
			});

			this.getList();
            this.getTree()
			//性别
			getData("sys_user_sex").then((res) => {
				this.sexList = res.data;
			});
		},
	};
</script>

<style scoped>
	.recorditem{
		padding-bottom: 15px;
	}
	.recordBox{
		padding: 20px 30px;
		color: #666;
		font-size: 14px;
	}
	.spanRowView {
		width: 100%;
		height: 40px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 10px 0;
	}
	.textRed{
    color: red;
	color: #409EFF;
}
.textCCC{
    color: #666;
}
.numBox{
    padding: 20px 0 0;
}
.selectTeBox{
    color: #999;
    font-size: 14px;
}
.selectTeItem{
    margin: 10px 0;
    cursor: pointer;
	color: #409EFF;
}
.contentBox{
    height: 92%;
    overflow-y: auto;
	font-size: 14px;
}
.typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
	align-items: center;
}
.typeBtn{
    padding: 6px 21px;
    border-radius: 5px;
    color: #fff;
    font-size: 14px;
    margin: 0 6px;
	cursor: pointer;
}
.baccGreen{
    background-color: #B9FFD8;
    border: 1px solid #13CE66;
	  color: #13CE66;
}
.SelbaccGreen{
    background-color: #13CE66;
    border: 1px solid #13CE66;
	  color: #fff;
}
.baccyellow{
    background-color: #FFEFC8;
    border: 1px solid #FFC230;
	  color: #FFC230;
}
.Selbaccyellow{
    background-color: #FFC230;
    border: 1px solid #FFC230;
	  color: #FFF;
}
.baccOrgin{
    background-color: #FFCD9E;
    border: 1px solid #EE913A;
	  color: #EE913A;
}
.SelbaccOrgin{
    background-color: #EE913A;
    border: 1px solid #EE913A;
	  color: #FFF;
}
.baccRed{
    background-color: #FFBDBE;
    border: 1px solid #FB4D4F;
	  color: #FB4D4F;
}
.SelbaccRed{
    background-color: #FB4D4F;
    border: 1px solid #FB4D4F;
	  color: #FFF;
}
.normal{
    background-color: #CCE4FF;
    border: 1px solid #3794FE;
    color:#3794FE

}
.Selnormal{
    background-color: #3794FE;  
    border: 1px solid #3794FE;
    color:#fff
}
 .zhuBox{
	width: 88%;
	color: #FB4D4F;
	padding-bottom: 20px;
	font-size: 12px;
	padding-top: 5px;
 }
  ::v-deep .el-radio-button__inner{
	padding: 8px 28px !important;
 }
</style>