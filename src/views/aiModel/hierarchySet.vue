<template>
    <div class="app-container">
    
        <el-row :gutter="10" class="mb8 mt18">
        <el-col :span="1.5">
          <el-button
            class="_btn"
            type="primary"
            plain
            v-hasPermi="['system:hierarchySet:add']"
            @click="addHierarchy('')"
          >
            新增
          </el-button>
        </el-col>
        <!-- <right-toolbar
          v-model:showSearch="showSearch"
          @queryTable="getList"
        ></right-toolbar> -->
      </el-row>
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
  
 

        <el-table-column prop="level" label="等级编号" />
        <el-table-column prop="levelName" label="等级名称" />
        <el-table-column prop="startToken" label="星辉令牌" /> 
        <el-table-column prop="requiredLoginDuration" label="要求登录时长(分钟)" />
        <el-table-column prop="requiredLoginDays" label="要求登录天数" />


        <el-table-column prop="requiredArticlesRead" label="要求阅读文章数" />

        <el-table-column prop="requiredMeditationsDone" label="要求冥想完成次数" />
        <el-table-column prop="requiredAssessmentsDone" label="要求测评完成数" />
        
        <el-table-column prop="requireChatWithHappy" label="与happy的对话要求" >
            <template #default="scope">
                <span v-if="scope.row.requireChatWithHappy==1">是</span>
                <span v-else>否</span>
            </template>
        </el-table-column>
        <el-table-column prop="requireFaceRecognition" label="满足面容识别要求" >
            <template #default="scope">
                <span v-if="scope.row.requireFaceRecognition==1">是</span>
                <span v-else>否</span>
            </template>
        </el-table-column>
        <el-table-column prop="requireMeditation" label="第一次冥想完成要求" >
            <template #default="scope">
                <span v-if="scope.row.requireMeditation==1">是</span>
                <span v-else>否</span>
            </template>
        </el-table-column>
        

        <el-table-column prop="declaration"   show-overflow-tooltip label="晋升宣言" />
        <el-table-column prop="appearance"   show-overflow-tooltip label="外观描述" />
        
        <el-table-column prop="identity"   show-overflow-tooltip label="身份描述" />

        <el-table-column prop="moral"   show-overflow-tooltip label="寓意" />
        <el-table-column label="操作" width="100">
          <template #default="scope">

            <el-button
              size="small"
              type="primary"
   
              v-hasPermi="['system:hierarchySet:update']"
              @click="addHierarchy(scope.row,'1')"
            >
              编辑
            </el-button>

            <!-- <el-button
              size="small"
              type="primary"
              v-hasPermi="['system:hierarchySet:delete']"

              @click="delect(scope.row)"
            >
              删除
            </el-button> -->

          </template>
        </el-table-column>
      </el-table>
  

  
      <addHierarchy
        :rightDrawer="rightDrawer"
        :row="row"
        :maxKbList="maxKbList"
        :sexList="sexList"
        :cooperativeUnitList="cooperativeUnitList"
        :type="type"
        ref="addChattone"
      ></addHierarchy>
    </div>
  </template>
  
  <script>
  import addHierarchy from "./components/addHierarchy";
  import { getData } from "@/api/dictionaryTable";
  import { listConsultant} from "@/api/system/consultant";
  import {getCounselorOrg} from '@/api/cooperate/index'

  
  import { getAllLevelRequirements,getMaxKbDtAiList,deleteDtAi} from "@/api/aiModel/index";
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
        queryParams: {
           


              pageNum: 1,
          pageSize: 10,
          aiName: "",
        }, //列表接口数据
        row: "", //编辑回显对象
        loading: true,
        total: 0, //列表条数
      };
    },
    components: {
        addHierarchy,
    //   Dialog,
    },

    methods: {
        getMaxKbApiList(){
            getAudioList().then(res=>{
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

        this.queryParams.aiName = "";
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
        this.$confirm("是否删除该条数据?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
            deleteDtAi(val.id).then((response) => {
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
  
      addHierarchy(row, type) {
        this.rightDrawer = true;
        this.type = type;
        this.row = row;
        console.log(row)
      },
      goDetail(row) {
        this.$router.push({
          path: "consultantDetail",
          query: { userId: row.userId },
        });
      },
  
      getList() {
        this.loading = true;
        getAllLevelRequirements().then((res) => {
          this.tableData = res.data;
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
  