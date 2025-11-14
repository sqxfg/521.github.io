<template>
    <div class="app-container">
      <el-form   v-if="isadmin"
        :model="queryParams"
        ref="queryForm"
        :inline="true"
        class="_form"
        v-show="showSearch"
        label-width="68px"
      >
        <el-form-item prop="searchValue">
          <el-input
            v-model="queryParams.orgNameOrUsername"
            placeholder="请输入姓名"
            class="_input"
          />
        </el-form-item>
        <el-form-item prop="searchValue">
            <el-select v-model="queryParams.client" placeholder="请选择所属客户">
        <el-option label="道图心理" value="0" />
        <el-option label="心悦灵" value="1" />
      </el-select>

        </el-form-item>
        <el-form-item prop="searchValue">
          <el-date-picker
      v-model="time"
      value-format="YYYY-MM-DD" 
      type="daterange"
      @change="changeDate"
      range-separator="至"
      start-placeholder="开始日期"
      end-placeholder="结束日期">
    </el-date-picker>

        </el-form-item>
        <el-form-item prop="searchValue">
            <el-select v-model="queryParams.sourceType" placeholder="请选择数据来源">
      <el-option label="小程序" value="0" />
        <el-option label="心理智慧服务站" value="2" />
           <el-option label="快乐星球" value="3" />
          <el-option label="自助仪" value="4" />
      </el-select>

        </el-form-item>
        <el-form-item prop="searchValue">

            <el-select v-model="queryParams.newWaring" placeholder="请选择最新预警状态">

      
        <el-option label="轻度" value="0" />
        <el-option label="中度" value="1" />
        <el-option label="重度" value="2" />
        <el-option label="正常" value="3" />

      </el-select>
        </el-form-item>



        <el-form-item>
          <el-button type="primary" icon="Search" @click="search">搜索</el-button>
          <el-button icon="refresh" @click="reset">重置</el-button>
        </el-form-item>

      </el-form>
      <el-form   v-else
        :model="queryParams"
        ref="queryForm"
        :inline="true"
        class="_form"
        v-show="showSearch"
        label-width="68px"
      >
        <el-form-item prop="searchValue">
          <el-input
            v-model="queryParams.orgNameOrUsername"
            placeholder="请输入所属组织/姓名/账号"
            class="_input"
          />
        </el-form-item>
        <el-form-item prop="searchValue">
            <el-select v-model="queryParams.sex" placeholder="请选择性别">
        <el-option label="男" value="0" />
        <el-option label="女" value="1" />
      </el-select>

        </el-form-item>
        <el-form-item prop="searchValue">
          <el-date-picker
      v-model="time"
      value-format="YYYY-MM-DD" 
      type="daterange"
      @change="changeDate"
      range-separator="至"
      start-placeholder="开始日期"
      end-placeholder="结束日期">
    </el-date-picker>

        </el-form-item>
    

        <el-form-item prop="searchValue">

<el-select v-model="queryParams.newWaring" placeholder="请选择预警状态">


<el-option label="轻度" value="0" />
<el-option label="中度" value="1" />
<el-option label="重度" value="2" />
<el-option label="正常" value="3" />

</el-select>
</el-form-item>

<el-form-item>
            <el-select v-model="queryParams.type" placeholder="请选择类别">
                <el-option
            :label="item.dictLabel"
                :value="item.dictCode"
                v-for="(item, index) of keywordTypeList"
                :key="index"
               
            />
      </el-select>
</el-form-item>

        <el-form-item>
          <el-button type="primary" icon="Search" @click="search">搜索</el-button>
          <el-button icon="refresh" @click="reset">重置</el-button>
        </el-form-item>

      </el-form>
      <el-row :gutter="10" class="mb8 mt18">
 
        <el-col :span="1.5">
          <el-button
            class="_btn"
            type="primary"
            plain
            v-if="!isadmin"
            v-hasPermi="['system:ordUsers:lift']"
            @click="handleDelete('')"
          >
            批量解除
          </el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
            class="_btn"
            type="primary"
            plain
            v-hasPermi="['system:ordUsers:export']"
            @click="handleExport('')"
          >
            导出数据
          </el-button>
        </el-col>
        <el-col :span="1.5">
					<el-button class="" :disabled="isJoincrisis" type="warning"  plain @click="handleClick('1')">批量处理</el-button>
				</el-col>
      </el-row>
      <!-- 点击导出 -->

  
      <el-table
      @selection-change="handleSelectionChange"
      ref="myTable"
        :data="tableData"
        v-loading="loading"
        style="margin-bottom: 20px"
        border
        stripe
        row-key="userId"
	@select="selectVal" @select-all="getSelectAllVal">
      <template #empty>
        <div  class="empty-box">
          <img  class="noDataImage" src="@/assets/images/noData.png" alt="">
                  <p class='noData'>暂无数据~</p>
        </div>   
      </template>
      <el-table-column type="selection" width="55" />
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          width="80"
        />
        <el-table-column prop="client" label="所属客户"   v-if="isadmin">
          <template #default="{row}">
            <span>{{row.client==0?'道图心理':'心悦灵'}}</span>
          </template>

        </el-table-column>
        <el-table-column prop="orgName" label="所属组织"  width="200"  v-if="!isadmin"/>
        <el-table-column prop="orgName" label="单位名称"  v-if="isadmin"/>
        <el-table-column prop="username" label="用户姓名" />
        <el-table-column prop="title" label="标题" v-if="!isadmin"/>
        <el-table-column prop="loginName" label="用户账号" />
        <el-table-column prop="sex" label="性别" >
          <template #default="{row}">
            <span>{{row.sex==0?'男':'女'}}</span>
          </template>

        </el-table-column>
        <!-- <el-table-column prop="newWaring" label="预警状态" v-if="!isadmin">
          <template #default="{row}">
            <span>{{row.newWaring==0?'轻度':row.newWaring==1?'中度':row.newWaring==2?'重度':row.newWaring==3?'正常':'未干预'}}</span>
          </template>
        </el-table-column> -->
        <el-table-column prop="type" label="预警类型"  show-overflow-tooltip width="200" v-if="!isadmin" >

          <template #default="{row}">
            <span v-if="row.type">{{row.type}}</span>
                      <span v-else>--</span>
          </template>

        </el-table-column>
        <el-table-column prop="keyWords" label="预警关键词"  show-overflow-tooltip width="200" v-if="!isadmin" />

        <el-table-column prop="warning" label="原始预警状态" >
          <template #default="{row}">
            <span>{{row.warning==0?'轻度':row.warning==1?'中度':'重度'}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="newWaring" label="最新预警状态" >
          <template #default="{row}">
            <span>{{row.newWaring==0?'轻度':row.newWaring==1?'中度':row.newWaring==2?'重度':row.newWaring==3?'正常':'未干预'}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="最新时间" width="200" />
        <!--  v-if="isadmin" -->
        <el-table-column prop="sourceType" label="数据来源">
          <template #default="{row}">
   
            <span>{{row.sourceType==0?'小程序':row.sourceType==2?'心理智慧服务站':row.sourceType==3?'快乐星球':'自助仪'}}</span>
          </template>

        </el-table-column>
        
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="setUserDeatil(scope.row,2)"
            >
              查看
            </el-button>
            <!-- <el-button
              size="small"
              type="primary"
              link
              v-if="!isadmin"
              :disabled="scope.row.newWaring==3"
              v-hasPermi="['system:ordUsers:lift']"
              @click="handleDelete(scope.row)"
            >
            解除
            </el-button> -->
            <el-button
              size="small"
              type="primary"
              link
          v-if="scope.row.newWaring != 3" 
              @click="handleClick('2',scope.row)"
            >
              处理
            </el-button>


          </template>
        </el-table-column>
      </el-table>
  
      <pagination
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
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
                <div class="textCCC numBox" v-if="isPl">你已选择<span class="textRed">{{this.listSelected.length}}个人</span>，请继续完善一下信息</div>
                <!-- <div class="zhuBox">注:请先在组织结构中完善负责人信息，若未设置负责人发送后将无人接收该消息。请您知晓!</div> -->
                <div style="margin-bottom:10px ;display:flex;align-items: center;margin-top: 20px;">
                	<div class="" style="margin-right: 10px;color: #606266;">请选择你要处理的方式：</div>
                    <el-radio-group v-model="form.interveneType" class="ml-4" @change="interChange">
                        <el-radio-button label="2">解除预警</el-radio-button>
                        <el-radio-button label="1">转入危机库</el-radio-button>
                    </el-radio-group>
                </div>
                <div style="margin: 15px 0;" v-if="form.interveneType == 1">
                    <div class="typeBtnBox">
						<span style="color: red;">*</span>
                        <div style="margin-right: 3px;">危险等级：</div>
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
							解除时间：{{ recordDetail.interveneDate.slice(0,10	) }}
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
							入库时间：{{ recordDetail.interveneDate.slice(0,10) }}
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
      <addUser
        :rightDrawer="rightDrawer"
        :row="row"
        :maxKbList="maxKbList"
        :sexList="sexList"
        :cooperativeUnitList="cooperativeUnitList"
        :type="type"
        ref="addUser"
      ></addUser>
    </div>
  </template>
  
  <script>
  import addUser from "./components/add";
  import {
		setStorage,
		getStorage,
		getMenuStatus,
		removeStorage,
		getTenantName
	} from "@/utils/auth";
  import { addRecord,getRecordList,sourceAddBatch} from "@/api/system/orgWarning";
  import { getData } from "@/api/dictionaryTable";
  import {getCounselorOrg} from '@/api/cooperate/index'
  import { getMaxKbApiList,getMaxKbWarningUserList,getWarningDeptUserList,updateUserWarning} from "@/api/aiModel/index";
  export default {
    data() {
      return {
        				isJoincrisis:false,
        degreeType:'1',
        listSelected:[],
        open: false,
        showRecord:false,
        keywordTypeList:[],
        isadmin:0,
        maxKbList:[],
        showSearch: true,
        isShowMore: false,
        educatioNName: "",
        dialogVisible: false,
        drawer: false, //筛选是否弹出
        inputVal: "",
        tableData: [],
        rightDrawer: false,
        isShowCondition: "",
        conditionNum: "",
        dialogData: {}, //对话框内容
        type: "",
        sexList: "",
        tableCheckedVal:[],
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
            message: "原因不能为空",
            trigger: "blur",
          },
        ],
           },
        multipleSelection:[],
        cooperativeUnitList: "", // 合格单位
        time:[],
        queryParams: {
          newWarning:'',
          sourceType:'',
          orgNameOrUsername:'',
          startTime:'',
          endTime:'',
              pageNum: 1,
          pageSize: 10,
type:'',
client: "",
        }, //列表接口数据
        row: "", //编辑回显对象
        loading: true,
        total: 0, //列表条数
      };
    },
    components: {
      addUser,
    //   Dialog,
    },

    methods: {
      interChange(){
				this.form.interveneContent = ''
			},
      handleClick(type,row){
        this.open = true
				this.clicktype = type
				this.showRecord = true
				if(type == '1' || type == '3'){
          this.listSelected =row?[row]:this.tableCheckedVal

					if(this.listSelected.length == 0){
						this.$message.error('请选择需要处理的人员！')
						return
					}
					this.isPl = true
					if(type == 1){
						this.title = '批量处理'
					}else {
						this.title = '转入危机库'
						this.form.interveneType = 1
					}
				} else {
					this.isPl = false
					this.title = '预警处理'
					this.selectOne = row
				}
	
			},
            /** 导出按钮操作 */
handleExport(){
    this.download("maxkb/keyword/export", 
        this.queryParams
    , `聊天预警记录_${new Date().getTime()}.xlsx`);
},
      changeDate(e){

        this.queryParams.startTime=e[0]
        this.queryParams.endTime=e[1]
      },
        getMaxKbApiList(){
            getMaxKbApiList().then(res=>{
         this.maxKbList=res.data
            })
        },
      setCounselorOrgList(){
        getCounselorOrg().then(res=>{
  this.cooperativeUnitList=res.data
        })
      },
      submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						let arr = []
						let arr1 = []
            					let arr2 = []
						if(this.clicktype == 1 || this.clicktype == 3){
							this.tableCheckedVal.forEach( item => {
                console.log(item)
                			arr2.push(item.id)
								arr.push(item.visId)
								arr1.push(item.id + '-' + item.visId)
							})
						} else {
              			arr2.push(this.selectOne.id)
							arr.push(this.selectOne.visId)
							arr1.push(this.selectOne.id + '-' + this.selectOne.visId)
						}
						this.form.visList = arr
						this.form.dataJson = arr1
						if(this.form.interveneType == 1){
							this.form.grade = this.degreeType
              let dataList={
  userIds:this.form.visList.join(','),
  orgId:getStorage('orgId'),
  content:this.form.interveneContent,
   grade:	this.degreeType,
   source:10,
   LabelIds:10,
   privacyStatus:0,
 sourceIds:arr2.join(','),
}
						sourceAddBatch(dataList).then((res) => {
							if (res.code == "200") {
							this.$message({
								message: "添加成功",
								type: "success",
							});
              this.form
							this.open = false;
							this.getList();
							}
						});
						} else {
				
  updateUserWarning(arr2).then(res => {
          if(res.data){
            
  		this.open = false;
							this.getList();
          this.$notify({
            title: '操作成功',
            type: 'success',
            duration: 2500
          })
          }else{
            this.$notify({
              title: '操作失败',
              type: 'error',
              duration: 2500
            })
          }

        }).catch(err => {
          this.loading = false
          console.log(err.response)
        })

       
						}



					}
				});
			},
			cancel(formName) {
				this.open = false;
				this.$refs[formName].resetFields();
			},
      	//单选操作
		selectVal(rows, row) {
			this.tableCheckedVal = rows

      			if(this.tableCheckedVal.length == 0){
					return this.isJoincrisis = false
				}
    return  this.isJoincrisis = this.tableCheckedVal.some(item => item.newWaring == 3);

	
		},
		//全选
		getSelectAllVal(val) {
			this.tableCheckedVal = val
      			if(this.tableCheckedVal.length == 0){
					return this.isJoincrisis = false
				} 
 return  this.isJoincrisis = this.tableCheckedVal.some(item => item.newWaring == 3);

		},
      handleDelete (row) {
       let list =row?[row]:this.multipleSelection
       if(list.length==0){
          this.$notify({
            title: '请选择数据',
            type: 'info',
            duration: 2500
          })
          return
       }
      this.$confirm('此操作将解除预警用户, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        let ids = []
        list.forEach(res => {
          ids.push(res.id)
        })
    
        updateUserWarning(ids).then(res => {
          if(res.data){
            this.loading = false
          this.getList()
          this.$notify({
            title: '操作成功',
            type: 'success',
            duration: 2500
          })
          }else{
            this.$notify({
              title: '操作失败',
              type: 'error',
              duration: 2500
            })
          }

        }).catch(err => {
          this.loading = false
          console.log(err.response)
        })
      }).catch(() => {
        this.$notify({
          type: 'info',
          message: '已取消解除',
          duration: 2500
        })
      })
  
  },
  clickBtn(type){
			this.degreeType = type
			},

      search() {
        this.getList();
      },
        /** 多选框选中数据 */
  handleSelectionChange(selection) {
this.multipleSelection = selection;
  },

  
      reset() {
        this.time=[]
        this.queryParams={
               newWarning:'',
          sourceType:'',
          orgNameOrUsername:'',
          startTime:'',
          endTime:'',
          type:'',  
              pageNum: 1,
          pageSize: 10,
client: "",
        }
        this.getList();
      },
  
      //序号Index 翻页递增  pageNum 当前页, pageSize 当前页显示条数
      indexMethod(index) {
        return (
          (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
        );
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
  
      addUser(row, type) {
        this.rightDrawer = true;
        this.type = type;
        this.row = row;
        console.log(row)
      },
      setUserDeatil(row,type){
        this.$router.push({
          path: "/aiMonitoringCenter/aiwarningDeatil",
          query: { id: row.id,type:type,maxkbId:row.maxkbId,chatId:row.chatId },
        });
      },

  
      getList() {
        this.loading = true;
        let url=getWarningDeptUserList
        if(this.isadmin){
          url=getMaxKbWarningUserList
        }
        url(this.queryParams).then((res) => {
          this.tableData = res.rows;
          this.total = res.total;
  
          setTimeout(() => {
            this.loading = false;
          }, 800);
        });
      },
    },
    mounted() {
      this.isadmin=localStorage.getItem('userName')=='admin'?1:0
      //性别
      getData("sys_user_sex").then((res) => {
        this.sexList = res.data;
      });
      getData("keyword_type").then((res) => {
          
          this.keywordTypeList = res.data;
        });
      this.getMaxKbApiList()
     this.setCounselorOrgList()
      // 获取合作单位
  
      this.getList();
    },
  };
  </script>
  
  <style lang="scss" scoped>
  ._input {
    width: 200px;
  }
  
  /* ------------------------- */
  :deep(.is-text) {
    width: 40px !important;
  }
  
  :deep(.asterisk-left) {
    margin-top: 10px !important;
  }
  
  .closeBtn {
    width: 15px;
    height: 15px;
    line-height: 15px;
    border: 1px solid #aaa;
    border-radius: 50%;
    margin-left: 8px;
    cursor: pointer;
    text-align: center;
    font-size: 12px;
  }
  
  .numColor {
    color: #eb6100;
  }
  
  .conditions {
    width: 170px;
    color: #aaaaaa;
    margin-left: 20px;
    height: 40px;
    line-height: 40px;
    display: flex;
    align-items: center;
    margin-top: 10px;
  }
  
  
  
  
  .btn_position {
    position: absolute;
    right: 4%;
    margin-top: 10px;
  }
  
  .el-form-item {
    margin-bottom: 0px !important;
    margin-top: 20px;
    align-items: center;
  }
  
  :deep(.el-form-item__content) {
    margin-left: 0px !important;
  }
  
  :deep(.el-popper.is-light) {
    background-color: rgba(242, 242, 242, 1) !important;
  }
  
  :deep(.el-popover.el-popper) {
    min-width: 80px !important;
  }
  
  ._more {
    color: #00bfbf;
  }
  
  ._pointer {
    cursor: pointer;
  }
  .mt18{
    margin-top: 18px;
  }
  
  .el-scrollbar__view{
    width: 100%;
  }
  .contentBox{
    height: 92%;
    overflow-y: auto;
	font-size: 14px;
}
.textCCC{
    color: #666;
}
.numBox{
    padding: 20px 0 0 ;
}
	.textRed{
    color: #409EFF;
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
/* .selectDegreeBtn{
    border-color: rgb(45, 80, 183);
    color: rgb(45, 80, 183);
} */
 ::v-deep .el-radio-button__inner{
	padding: 8px 28px !important;
 }
 .zhuBox{
	width: 88%;
	color: #FB4D4F;
	padding-bottom: 20px;
	font-size: 12px;
	padding-top: 5px;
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
  </style>
  