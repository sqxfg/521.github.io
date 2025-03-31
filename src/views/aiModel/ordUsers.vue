<template>
    <div class="app-container">
      <el-form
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
        <el-option label="男" value="0" />
        <el-option label="女" value="1" />
      </el-select>

        </el-form-item>
        <el-form-item prop="searchValue">
            <el-select v-model="queryParams.newWarning" placeholder="请选择是否预警">
        <el-option label="是" value="0" />
        <el-option label="否" value="3" />

      </el-select>
        </el-form-item>



        <el-form-item>
          <el-button type="primary" icon="Search" @click="search">搜索</el-button>
          <el-button icon="refresh" @click="reset">重置</el-button>
        </el-form-item>

      </el-form>
      <el-row :gutter="10" class="mb8 mt18">
        <!-- <el-col :span="1.5">
          <el-button
            class="_btn"
            type="primary"
            plain
            v-hasPermi="['system:consultant:add']"
            @click="addUser('')"
          >
            批量删除
          </el-button>
        </el-col> -->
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
      </el-row>
      <!-- 点击导出 -->

  
      <el-table
        :data="tableData"
        v-loading="loading"
        style="margin-bottom: 20px"
        border
        stripe
        row-key="userId"
      >
      <template #empty>
        <div  class="empty-box">
          <img  class="noDataImage" src="@/assets/images/noData.png" alt="">
                  <p class='noData'>暂无数据~</p>
        </div>   
      </template>
  
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          width="80"
        />
        <el-table-column prop="client" label="所属客户" >
          <template #default="{row}">
            <span>{{row.client==0?'道图心理':'心悦灵'}}</span>
          </template>

        </el-table-column>
        <el-table-column prop="orgName" label="单位名称" />
        <el-table-column prop="username" label="用户姓名" />
        <el-table-column prop="loginName" label="用户账号" />
        <el-table-column prop="sex" label="性别" >
          <template #default="{row}">
            <span>{{row.sex==0?'男':'女'}}</span>
          </template>

        </el-table-column>
        <el-table-column prop="warning" label="原始预警状态" >
          <template #default="{row}">
            <span>{{row.warning==0?'轻度':row.warning==1?'中度':'重度'}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="newWaring" label="最新预警状态" >
          <template #default="{row}">
            <span>{{row.newWaring==0?'轻度':row.warning==1?'中度':row.warning==2?'重度':row.warning==3?'正常':'暂无'}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="updateTime" label="最新时间" width="200" />
        <el-table-column prop="sourceType" label="数据来源" />
        
        <el-table-column label="操作" width="300">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="setUserDeatil(scope.row,2)"
            >
              查看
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
  import { getData } from "@/api/dictionaryTable";
  import { listConsultant} from "@/api/system/consultant";
  import {getCounselorOrg} from '@/api/cooperate/index'
  import { getMaxKbApiList,getMaxKbWarningUserList} from "@/api/aiModel/index";
  export default {
    data() {
      return {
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
      
      search() {
        this.getList();
      },
  
      reset() {
        this.time=[]
        this.queryParams={
               newWarning:'',
          sourceType:'',
          orgNameOrUsername:'',
          startTime:'',
          endTime:'',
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
  
      //列表操作栏
      delect(val) {
        this.dialogVisible = true;
        this.dialogData = {
          dialogTitle: "数据删除",
          dialogContent: `你确定要删除${val.userName}的账号吗？`,
          btnContent: "删除",
          isDelect: true,
          userId: val.userId,
        };
        return false;
      },
  
      changePassWord(val) {
        this.dialogVisible = true;
        this.dialogData = {
          dialogTitle: "重置密码",
          dialogContent: `你确定要重置${val.nickName}的密码吗？`,
          btnContent: "重置密码",
          isChange: true,
          userId: val.userId,
          isPas: true,
        };
      },
  
      addUser(row, type) {
        this.rightDrawer = true;
        this.type = type;
        this.row = row;
        console.log(row)
      },
      setUserDeatil(row,type){
        this.$router.push({
          path: "/aiModel/ordUsersDetail",
          query: { id: row.id,type:type,maxkbId:row.maxkbId,chatId:row.chatId },
        });
      },
      goDetail(row) {
        this.$router.push({
          path: "consultantDetail",
          query: { userId: row.userId },
        });
      },
      NoUse(val) {
        this.dialogVisible = true;
        if (val.status == 0) {
          this.dialogData = {
            dialogTitle: "禁用账号",
            dialogContent: `你确定要禁用${val.userName}的账号吗？`,
            btnContent: "禁用",
            isNo: true,
            userId: val.userId,
            status: 1,
          };
          return false;
        }
        this.dialogData = {
          dialogTitle: "启用账号",
          dialogContent: `你确定要启用${val.userName}的账号吗？`,
          btnContent: "启用",
          isNo: true,
          userId: val.userId,
          status: 0,
        };
      },
  
      getList() {
        this.loading = true;
        getMaxKbWarningUserList(this.queryParams).then((res) => {
          this.tableData = res.rows;
          this.total = res.total;
  
          setTimeout(() => {
            this.loading = false;
          }, 800);
        });
      },
    },
    mounted() {
      //性别
      getData("sys_user_sex").then((res) => {
        this.sexList = res.data;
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
  </style>
  