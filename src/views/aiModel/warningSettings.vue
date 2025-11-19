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
            v-model="queryParams.keyword"
            placeholder="请输入关键词"
            class="_input"
          />
        </el-form-item>
        <el-form-item prop="searchValue">
            <el-select v-model="queryParams.type" placeholder="请选择类别">
                <el-option
            :label="item.dictLabel"
                :value="item.dictCode"
                v-for="(item, index) of keywordTypeList"
                :key="index"
               
            />
      </el-select>

        </el-form-item>
        <el-form-item prop="searchValue">
            <el-select placeholder="请选择单位性质"  v-model="queryParams.orgNature">
            <el-option
                :label="item.dictLabel"
                :value="item.dictCode"
                v-for="(item, index) of orgNatureList"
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
            v-hasPermi="['system:warningSetting:add']"
            @click="addUser('')"
          >
            添加关键词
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
        <el-table-column prop="keyword" label="关键词" />
        <el-table-column prop="type" label="类别" >
          <template #default="scope">
            <span>{{getLabelById(scope.row.type,1)}}</span>
            </template>
        </el-table-column>
        <el-table-column prop="warning" label="对应预警程度" >
            <template #default="scope">
            <span>{{scope.row.warning==0?'轻度':scope.row.warning==1?'中度':'重度'}}</span>
            </template>

        </el-table-column>
        <el-table-column prop="orgNature" label="单位性质" >
          <template #default="scope">
            <span>{{getLabelById(scope.row.orgNature,2)}}</span>
            </template>
        </el-table-column>

        <el-table-column prop="createTime" label="添加时间" >


          <template #default="scope">
            <span>{{getTime(scope.row.createTime)}}</span>
            </template>
        </el-table-column>
        <!-- <el-table-column prop="类别" label="是否推送通知" /> -->

        


        <el-table-column label="操作" width="300">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
v-if="scope.row.source=='1'"
              link
              @click="addUser(scope.row, '1')"
            >
              编辑
            </el-button>

            <el-button
              size="small"
v-if="scope.row.source=='1'"
              type="primary"
              link
              v-hasPermi="['system:warningSetting:delete']"
              @click="deleteKeyWord(scope.row,2)"
            >
              删除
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
  
      <addKeyword
        :rightDrawer="rightDrawer"
        :row="row"
        :maxKbList="maxKbList"
        :sexList="sexList"
        :orgNatureList="orgNatureList"
        :keywordTypeList="keywordTypeList"
        :type="type"
        ref="addKeyword"
      ></addKeyword>
    </div>
  </template>
  
  <script>
  import {
  getToken,
  getStorage,
  setStorage,
  removeStorage,
  removeMenuRoute,
  removeMenuStatus,
} from "@/utils/auth.js";
  import addKeyword from "./components/addKeyword";
  import { getData } from "@/api/dictionaryTable";
  import {getCounselorOrg} from '@/api/cooperate/index'
  import { getMaxKbApiList,batchDelKeyword,getKeywordPage,getKeywordByOrgIdPage} from "@/api/aiModel/index";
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
        keywordTypeList:[],
        orgNatureList:[],
        cooperativeUnitList: "", // 合格单位
        queryParams: {
           


            orgNature:'',
type:'',
keyword:"",
          pageSize: 10,
pageNum: 1,
        }, //列表接口数据
        row: "", //编辑回显对象
        loading: true,
        total: 0, //列表条数
      };
    },
    components: {
        addKeyword,
    //   Dialog,
    },

    methods: {
       

 
        getKeyList(){
            getData("sys_user_sex").then((res) => {
        this.sexList = res.data;
      });
  
            getData("keyword_type").then((res) => {
          
        this.keywordTypeList = res.data;
      });
      getData("org_nature").then((res) => {
        this.orgNatureList = res.data;
      });
      

        },
        getTime(time){
          const date = new Date(time);
      const year = date.getFullYear();
      const month = ('0' + (date.getMonth() + 1)).slice(-2); // 月份是从0开始的
      const day = ('0' + date.getDate()).slice(-2);
      return `${year}-${month}-${day}`; // 输出格式为 YYYY-MM-DD
 
        },
        getLabelById(id,type){
          if(type=='1'){
            const item = this.keywordTypeList.find(item => item.dictCode === id);
  return item ? item.dictLabel : null; // 如果找到，返回label；否则返回null
          }else{
            const item = this.orgNatureList .find(item => item.dictCode === id);
  return item ? item.dictLabel : null; // 如果找到，返回label；否则返回null    
          }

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
this.queryParams={
      keyword:"",
      type:"",
      orgNature:"",
      pageNum: 1,
      pageSize: 10,
    }
        this.getList();
      },
      deleteKeyWord(row){
        this.$confirm("是否删除该条数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          batchDelKeyword([row.id]).then((response) => {
            this.$message({
              message: response.msg || "删除成功",
              type: "success",
            });
            this.getList();
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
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
          query: { userId: row,type:type },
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
      checkStringContainsElement(str, arr) {
    console.log(arr.some(element => str.includes(element)))
    },
      getList() {
        this.loading = true
     
      //   if(getStorage('userName')=='admin'){
      // url=getKeywordPage
      //   }
        getKeywordByOrgIdPage(this.queryParams).then((res) => {
          this.tableData = res.rows;
          this.total = res.total;
  
          setTimeout(() => {
            this.loading = false;
          }, 800);
        });
      },
    },
    mounted() {

        this.checkStringContainsElement("这是一个很长的字符串",["很长的", "何怒","够够够"]),

        this.getKeyList()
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
  
  </style>
  