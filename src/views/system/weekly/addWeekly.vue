<template>
  <div class="backView">
    <backTop backTitle="添加周报"></backTop>
    <div class="app-container backfroundNone">
      <el-form
        :model="queryParams"
        ref="queryForm"
        :inline="true"
        class="_form el-form-height1"
        label-width="230px"
        :rules="rules"
      >
        <UniversalTitle :Title="'基本信息'"></UniversalTitle>
        <el-form-item label="周报编号 :" prop="code">
          <div>
            {{ weekNumber }}
          </div>
          <el-select
            placeholder="请选择周报编号"
            v-model="queryParams.code"
            filterable
            style="width: 100px; margin-left: 10px"
          >
            <el-option
              :label="item"
              :value="item"
              v-for="(item, index) of 5"
              :key="index"
            />
          </el-select>
        </el-form-item>

        <UniversalTitle :Title="'周报内容'"></UniversalTitle>
        <el-form-item prop="followStudent" label="特别关注对象 : ">
          <el-button type="primary" @click="handClick(1)">手动添加关注对象</el-button>
          <el-button type="primary" @click="autoClick">自动获取关注对象</el-button>
        </el-form-item>
        <div class="listItembox" >
          <div class="listItem" v-for="(item,index) in warnVisList" :key="index">
            <span style="padding-right: 5px;">{{ item.name }}</span>
            <el-icon @click="delItemClick(index,item)"><Close /></el-icon>
          </div>
        </div>
        <el-form-item prop="crisisUserIds" label="危机人员 : ">
          <el-button type="primary" @click="handClick(2)">选择危机人员</el-button>
        </el-form-item>
        <div class="listItembox" v-if="crisisCheckList.length > 0">
          <div class="listItem" v-for="(item,index) in crisisCheckList" :key="index">
            <span style="padding-right: 5px;">{{ item.name }}</span>
            <el-icon @click="delItemClick1(item,index)"><Close /></el-icon>
          </div>
        </div>
         <el-form-item prop="crisisGrade" label="危机等级 : ">
          <div class="typeBtnBox">
                  <div @click="clickBtn('0')" :class="['typeBtn', 'baccGreen',degreeType == 0 && 'SelbaccGreen' ]">正常  
                  </div>
                  <div @click="clickBtn('1')" :class="['typeBtn', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
                  </div>
                  <div @click="clickBtn('2')" :class="['typeBtn', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
                  </div>
                  <div @click="clickBtn('3')" :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
                  </div>
                  <div @click="clickBtn('4')" :class="['typeBtn', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
                  </div>
          </div>
        </el-form-item>
        <el-form-item prop="studentTrends" label="本部门人员心理动向 : ">
          <el-input
            v-model="queryParams.studentTrends"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
        <el-form-item
          prop="psychologyAdvice"
          label="您对本部门人员心理健康的建议 : "
        >
          <el-input
            v-model="queryParams.psychologyAdvice"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
        <el-form-item prop="perception" label="您的经历及感悟 : ">
          <el-input
            v-model="queryParams.perception"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
        <el-form-item prop="proposal" label="其他问题及建议 : ">
          <el-input
            v-model="queryParams.proposal"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
        <el-form-item prop="evaluation" label="您对自己的工作评价 : ">
          <el-input
            v-model="queryParams.evaluation"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
      </el-form>
      <div class="btnBox">
        <el-button @click="cancel('queryForm')">取消</el-button>
        <el-button
          type="primary"
          @click="submitForm('queryForm')"
          class="margin_f_20"
          >保存</el-button
        >
      </div>
      <el-dialog
        title="选择人员"
        v-model="dialogVisible"
        width="30%"
        @close="handleClose">
       <div class="checkboxGroup">
         <el-checkbox-group v-if="selectType == 1" v-model="selectList1" @change="clickChange" size="large">
            <div class="checkBox" v-for="(item ,index) in personList" :key="index">
              <el-checkbox :label="item" :value="item" >
                {{ item.name }}
              </el-checkbox>
            </div>
          </el-checkbox-group>
          <el-checkbox-group v-if="selectType == 2" v-model="selectList2" size="large">
            <div class="checkBox" v-for="(item ,index) in warnVisList" :key="index">
              <el-checkbox :label="item" :value="item" >
                {{ item.name }}
              </el-checkbox>
            </div>
          </el-checkbox-group>
       </div>
       <template #footer>
          <div class="dialog-footer">
            <el-button @click="dialogVisible = false">取 消</el-button>
            <el-button type="primary" @click="confirmSelect">
              确 定
            </el-button>
          </div>
       </template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import { validateInputRegular, validateSelectRegular } from "@/utils/reg.js";
import { getOrgVisitor, getWarnVisitorList } from "@/api/system/orgVisitor";

import { addSummaryReport } from "@/api/system/psychologicalWork";
import { getStorage, getTenantName } from "@/utils/auth";
import { getCrisisList } from '@/api/crisis'

export default {
  data() {
    return {
      queryParams: {
        reportCode: "",
        code: "",
        reportType: "0",
        orgId: "",
        strId: "",
        StrId: "",
        followStudent: "",
        studentTrends: "",
        psychologyAdvice: "",
        perception: "",
        proposal: "",
        evaluation: "",
      }, //列表接口数据
      weekNumber: "",
      personList: [],
      warnVisList: [],
      rules: {
        code: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "编号",
          },
        ],
        StrId: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "组织",
          },
        ],
        studentTrends: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "学生心理动向",
          },
        ],
        evaluation: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "工作评价",
          },
        ],
        talkContent: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
          },
        ],
        crisisGrade: [
          {
            required: true,
          },
        ],
      },
      dialogVisible:false,
      selectList1:[],
      selectList2:[],
      autoList:[],
      degreeType:'0',
      crisisCheckList:[]
    };
  },
  components: {
    UniversalTitle,
  },
  methods: {
    clickChange(e){
      },
    confirmSelect(){
      if(this.selectType == 1){
        this.warnVisList = [...this.selectList1]
        this.warnVisList.forEach(item => {
          this.autoList.forEach((e,index) => {
            if(e.id == item.id){
              this.autoList.splice(index,1)
            }
          })
        })
        this.warnVisList = [...this.warnVisList,...this.autoList]
      } else if(this.selectType == 2){
        this.crisisCheckList = this.selectList2
      }
      this.dialogVisible = false
    },
    clickBtn(type){
      this.degreeType = type
      this.queryParams.crisisGrade = type
    },
    delItemClick(index,item){
      this.warnVisList.splice(index,1)
      this.selectList1.forEach( (e,i) => {
        if(e.id == item.id){
          this.selectList1.splice(i,1)
        }
      })
      this.autoList.forEach( (e,i) => {
        if(e.id == item.id){
          this.autoList.splice(i,1)
        }
      })
    },
    delItemClick1(item,index){
      this.crisisCheckList.splice(index,1)
    },
    handClick(type){
      this.selectType = type
      if(this.selectType == 2 && this.warnVisList.length == 0){
        this.$message.error('请先选择特别关注对象')
        return
      }
      this.dialogVisible = true
    },
    autoClick(){
      this.getwarnVisList()
    },
    getwarnVisList(){
      let data = {
        pageNum:1,
        pageSize:100000
      };
      getCrisisList(data).then((res) => {
        this.selectList1 = []
        this.autoList = []
        res.rows.forEach( i => {
          this.autoList.push({name:i.name,id:i.userId})
        })
        this.warnVisList = [...this.selectList1,...this.autoList]
      });
    },
    handleClose(){
      this.dialogVisible = false
    },
    getPerson(strId) {
      let visData = {
        pageNum: 1,
        pageSize: 100000,
        orgId: getStorage("orgId"),
        userId: getStorage("userId"),
        roleId: getStorage("roleId"),
      };
      getOrgVisitor(visData).then((res) => {
        this.visitorList = res.rows;
        let arr = [];
        res.rows.forEach((item) => {
          let data = {};
          data.id = item.visitorId;
          data.name = item.visitorName;
          arr.push(data);
        });
        this.personList = arr;
      });
    },
    cancel() {
      this.$router.go(-1);
    },
    submitForm(queryForm) {
      const now = new Date();

      const year = now.getFullYear();

      let month = now.getMonth() + 1;
      if (month < 10) {
        month = "0" + month;
      } else {
        month = month;
      }
      let day = now.getDate();
      if (day < 10) {
        day = "0" + day;
      } else {
        day = day;
      }

      this.queryParams.tenantName = getTenantName();
      this.queryParams.escalationTime = year + "-" + month + "-" + day;
      this.queryParams.orgId = getStorage("orgId");
      this.queryParams.personnelType = "0";
      this.queryParams.commissioner = getStorage("userId");
      this.queryParams.strId = getStorage("strId");
      if(this.crisisCheckList.length == 0){
        this.$message.error('请选择危机人员')
        return
      }
      this.$refs[queryForm].validate((val) => {
        if (val) {
          this.queryParams.reportCode =
          this.weekNumber + "-" + this.queryParams.code;
          let arr1= []
          let arr2 = []
          this.warnVisList.forEach( item => {
            arr1.push(item.name)
            arr2.push(item.id)
          })
          let arr3 = []
          this.crisisCheckList.forEach( item => {
            arr3.push(item.id)
          })
          // crisisUserIds危机人ids,followStudentIds:关注对象ids
          this.queryParams.followStudent = arr1.join(",");
          this.queryParams.followStudentIds = arr2.join(",");
          this.queryParams.crisisUserIds = arr3.join(",");
          console.log(this.queryParams);
          addSummaryReport(this.queryParams).then((res) => {
            if (res.code == "200") {
              this.$message({
                message: "添加成功",
                type: "success",
              });
              this.cancel();
            }
          });
        }
      });
    },
  },

  mounted() {
      this.weekNumber = new Date().getFullYear() + "-" + parseInt(new Date().getMonth() + 1);
      this.getPerson()
  },
};
</script>
<style scoped>
._textarea {
  width: 500px;
}

._personList {
  width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

._form {
  display: flex;
  flex-direction: column;
  align-items: baseline;
}

._bodyContent {
  padding: 30px;
}

 .listItembox{
  display: flex;
  padding: 0 0 10px 230px;
  width: 49%;
  flex-wrap: wrap;
}

.listItem{
  padding: 4px 8px 4px 10px;
  background-color: #CCE4FF;
  border-radius: 3px;
  margin-right: 10px;
  color: #4fa0fd;
  display: flex;
  align-items: center;
  cursor: pointer;
  margin-bottom: 5px;
  font-size: 14px;
}

.checkBox{}

.checkboxGroup{
  max-height: 500px;
  padding-bottom: 10px;
  overflow-y: auto;
}
.typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
}
.typeBtn{
    padding: 0 21px;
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
.el-form-height1 {
		height: 86%;
		overflow-y: auto;
		margin-top: 20px;
	}
</style>
