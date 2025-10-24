<template>
  <div>
    <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form"
             label-width="68px">
      <el-form-item prop="searchValue">
        <el-input v-model="queryParams.searchValue" placeholder="请输入人员名称/账号" class="_input" />
      </el-form-item>
      <el-form-item prop="scaleName">
        <el-input v-model="queryParams.scaleName" placeholder="请输入量表名称" class="_input" />
      </el-form-item>
      <el-form-item prop="warnStatus">
        <el-select placeholder="请选择预警状态" v-model="queryParams.warnStatus">
          <el-option label="轻度" value="1" />
          <el-option label="中度" value="2" />
          <el-option label="重度" value="3" />
        </el-select>
      </el-form-item>

      <el-form-item prop="dateRange">
        <el-date-picker v-model="queryParams.dateRange" type="daterange" format="YYYY/MM/DD"
                        value-format="YYYY-MM-DD" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"
                        align="right">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8" style="">
      <el-col :span="1.5">
        <el-button class="" type="warning" plain @click="exportWarningName()">导出预警名单</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button class="" :disabled="isJoincrisis" type="warning" plain @click="handleClick('1')">批量处理</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button class="" :disabled="isJoincrisis" type="warning" plain @click="handleClick('3')">转入危机库</el-button>
      </el-col>
      <!-- <el-col :span="1.5">
        <el-button class="" type="primary" plain
          @click="AgainReferral('1')">转介</el-button>
      </el-col> -->
    </el-row>
    <div>
      <el-table :data="tableData" v-loading="loading"
                style="width: 100%; margin-bottom: 20px" row-key="orgId"
                border :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
                stripe
                @select="selectVal"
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
        <el-table-column prop="userName" label="人员账号" show-overflow-tooltip>
          <template #default="scope">
            <div>
              {{ scope.row.orgTaskTester[0].nickName }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="orgName" label="测评人员" show-overflow-tooltip>
          <template #default="scope">
            <div>
              {{ scope.row.orgTaskTester[0].visName }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="visType" label="人员类型" show-overflow-tooltip>
          <template #default="scope">
            <div v-for="p of typeNameList">
              <div v-if="scope.row.visType==p.typeValue">{{p.typeName}}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="contactName" label="测评师" show-overflow-tooltip />
        <el-table-column prop="scaleName" label="量表" show-overflow-tooltip />
        <el-table-column prop="createBy" label="测评活动起止时间" show-overflow-tooltip>
          <template #default="scope">
            <div>{{ scope.row.dateStart }}~{{ scope.row.dateEnd }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="提交时间" show-overflow-tooltip />
        <el-table-column prop="warnsName" label="预警状态" show-overflow-tooltip>
          <template #default="scope">
            <!-- 1轻度，2中度，3重度） -->
            <div v-if="scope.row.warnsName == 1">轻度</div>
            <div v-else-if="scope.row.warnsName == 2">中度</div>
            <div v-else-if="scope.row.warnsName == 3">重度</div>
          </template>
        </el-table-column>
        <el-table-column prop="interveneStatus" label="干预状态" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.orgTaskTester[0].interveneStatus == 0">未处理</div>
            <div v-else-if="scope.row.orgTaskTester[0].interveneStatus == 1">已入库</div>
            <div v-else-if="scope.row.orgTaskTester[0].interveneStatus == 2">已解除</div>
            <div v-else-if="scope.row.orgTaskTester[0].interveneStatus == 3">入库中</div>
          </template>
        </el-table-column>
        <!-- 	<el-table-column prop="referStatus" label="转介状态" show-overflow-tooltip>
          <template #default="scope">
            0未转介，1已转介，2已解除）
            <div v-if="scope.row.orgTaskTester[0].referStatus==0">
              未转介
            </div>
            <div v-else-if="scope.row.orgTaskTester[0].referStatus==1">
              已转介
            </div>

          </template>
        </el-table-column> -->
        <el-table-column label="操作" width="250">
          <template #default="scope">
            <el-button size="small" type="primary" v-if="scope.row.orgTaskTester[0].interveneStatus == 0" v-hasPermi="['system:orgWarning:warningProcessing']" link
                       @click="handleClick('2',scope.row)">
              预警处理
            </el-button>
            <!-- <el-button size="small" v-if="scope.row.orgTaskTester[0].interveneStatus == 2" type="primary"
              link @click="goWarningProcessing('1')">
              查看干预记录
            </el-button> -->
            <el-button size="small" type="primary" link @click="lookRecoed(scope.row)"
                       v-if="scope.row.orgTaskTester[0].interveneStatus == 1 || scope.row.orgTaskTester[0].interveneStatus == 2">
              {{ scope.row.orgTaskTester[0].interveneStatus == 1 ? '入库记录' : '解除记录'}}
            </el-button>
            <el-button size="small" type="primary" link @click="lookReport(scope.row, '')">查看报告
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
        @close="close"
        modal-class="custom-drawer-modal"
        class="el-drawer-pr"
    >
      <div class="el-drawer-line"></div>
      <div class="contentBox" v-if="showRecord">
        <div class="textCCC numBox" v-if="isPl">你已选择<span class="textRed">{{this.selecteds.length}}个人</span>，请继续完善一下信息</div>
        <!-- <div class="zhuBox">注:请先在组织结构中完善负责人信息，若未设置负责人发送后将无人接收该消息。请您知晓!</div> -->
        <div style="margin-bottom:10px ;display:flex;align-items: center;padding-top: 10px;">
          <div class="" style="color: #606266;padding-right: 10px;font-size: 16px;">请选择你要处理的方式</div>
          <el-radio-group v-model="form.interveneType" class="ml-4">
            <el-radio-button label="2">解除预警</el-radio-button>
            <el-radio-button label="1">转入危机库</el-radio-button>
          </el-radio-group>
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
      <div slot="footer" class="el-drawer-btns" v-if="showRecord">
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
    <!-- 点击导出 -->
    <Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>
    <Extension :Extension="Extension"></Extension>
  </div>
</template>
<script>
import Dialog from "./Dialog";
import Extension from "./Extension";
import {
  getStorage,
  getTenantName
} from "@/utils/auth";
import {
  getPersonneTypeList,
} from "@/api/system/orgVisitor";
import {
  getData
} from "@/api/dictionaryTable";
import {
  getWarnList
} from "@/api/system/orgWarning";
import { addRecord, getRecordList } from "@/api/system/orgWarning";
export default {
  data() {
    return {
      queryParams: {
        warnStatus: "",
        scaleName: "",
        pageNum: 1,
        pageSize: 10,
        searchValue: "",
        orgId: getStorage("orgId"),
        dateRange: [], //日期筛选
      }, //列表接口数据
      typeNameList: "",
      total: 0, //列表条数
      isNo: false,
      dialogVisible: false,
      tableData: [],
      dialogData: {}, //对话框内容
      loading: true,
      detailRow: "",
      Extension: false,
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
        interveneWay:0,
        orgId:getStorage('orgId')
      },
      addformRules: {
        interveneContent: [
          {
            required: true,
            message: "内容不能为空",
            trigger: "blur",
          },
        ],
      },
      degreeType:'1',
      selectOne:{},
      clicktype:'',
      selecteds:[],
      isJoincrisis:false,
      showRecord:true,
      recordDetail:{},
    };
  },
  components: {
    Dialog,
    Extension,
  },
  methods: {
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
    // 转介
    AgainReferral(type) {
      this.$message('【该功能正在升级中，请耐心等待】')
      return
    },
    exportWarningName() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      let ids = []
      if(this.selecteds.length > 0){
        this.selecteds.forEach(item => {
          ids.push(item.orgTaskTester[0].id)
        })
      }
      let data = {
        // taskId: this.$route.query.taskId,
        testtaskTesterIds: ids.join(','),
        orgId:getStorage('orgId'),
        taskType:0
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
    close(){
      this.form = {
        interveneType:2,
        interveneContent:''
      }
      this.selectOne = {}
    },
    handleClick(type,row){
      this.clicktype = type
      if(type == '1' || type == '3'){
        if(this.selecteds.length == 0){
          this.$message.error('请选择需要处理的人员！')
          return
        }
        if(this.selecteds.some(item => item.orgTaskTester[0].interveneStatus == 1)){
          this.$message.error('有正在干预中的数据！')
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
        if(row.orgTaskTester[0].interveneStatus == 1){
          this.$message.error('有正在干预中的数据！')
          return
        }
        this.isPl = false
        this.title = '预警处理'
        this.selectOne = row
      }
      this.open = true
    },
    selectVal(rows, row) {
      this.selecteds = rows;
      if(this.selecteds.length == 0){
        return this.isJoincrisis = false
      }
      this.isJoincrisis = this.selecteds.some(item => {
        return item.orgTaskTester[0].interveneStatus != 0
      })
    },
    getSelectAllVal(val) {
      this.selecteds = val
      if(this.selecteds.length == 0){
        return this.isJoincrisis = false
      }
      this.isJoincrisis = this.selecteds.some(item => {
        return item.orgTaskTester[0].interveneStatus != 0
      })
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let arr = []
          let arr1 = []
          if(this.clicktype == 1 || this.clicktype == 3 ){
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
          console.log(this.form);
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
      }else if(type == '6'){
        this.form.interveneContent = '线下沟通，该人员确实存在心理问题，需要重点关注'
      } else if(type == '7'){
        this.form.interveneContent = '量表反馈问题有待专业心理咨询师评估，请重点关注'
      } else if(type == '8'){
        this.form.interveneContent = '其他问题需要转入危机库进行'
      }
    },
    // 表格序号
    indexMethod(index) {
      return (
          (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },
    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.createTime = "";
      this.getList();
    },
    changeExtension(val) {
      this.Extension = true;
    },
    goWarningProcessing(type, row) {
      this.$router.push({
        path: "warningProcessing",
        query: {
          type: "0",
          interveneStatus: row.orgTaskTester[0].interveneStatus,
          visId: row.orgTaskTester[0].visId,
          taskId: row.orgTaskTester[0].id,
        },
      });
    },
    lookReport(row) {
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
            visitorId: row.orgTaskTester[0].visId,
            templateId: row.templateId,
          }
        });
      }
      // if (getStorage('reportsLimitation') == '0') {
      // 	this.$router.push({
      // 		path: "individualReport",
      // 		query: {
      // 			taskId: row.taskId,
      // 			visitorId: row.orgTaskTester[0].visId,
      // 			templateId: row.templateId,
      // 		},
      // 	});
      // } else if (getStorage('reportsLimitation') == '1') {
      // 	let url = row.reportUrl
      // 	if (url) {
      // 		window.open(`https://view.officeapps.live.com/op/view.aspx?src=${url}`)
      // 	} else {
      // 		this.$message({
      // 			message: "报告为次日生成，暂时无法查看",
      // 			type: "warning",
      // 		});
      // 	}
      // }


    },
    getList() {
      this.loading = true;
      this.queryParams.taskType = 0;
      this.queryParams.tenantName=getTenantName()
      getWarnList(
          this.addDateRange(this.queryParams, this.queryParams.dateRange)
      ).then((res) => {
        this.tableData = res.rows;
        this.total = res.total;
        setTimeout(() => {
          this.loading = false;
        }, 800);
      });
    },
  },
  mounted() {
    this.getList();
    let data = {
      typeKey: "org_members",
      pageNum: 1,
      pageSize: 100,
      orgId: localStorage.getItem("orgId")
    }
    getPersonneTypeList(data).then(res => {
      this.typeNameList = res.rows
      this.typeNameList =this.typeNameList.filter(item=>item.typeValue!=18)
    })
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
.textRed{
  color: #409EFF;
}
.textCCC{
  color: #999;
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
}
.typeBtnBox{
  display: flex;
  font-size: 14px;
  color: #606266;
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
</style>

