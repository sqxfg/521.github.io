<template>
    <div class="app-container">
    
      <el-row :gutter="10" class="mb8 mt18">
        <el-col :span="1.5">
          <el-button
            class="_btn"
            type="primary"
            plain
            v-hasPermi="['system:aiName:add']"
            @click="addAiName('')"
          >
            添加AI分类
          </el-button>
        </el-col>
        <!-- <right-toolbar
          v-model:showSearch="showSearch"
          @queryTable="getList"
        ></right-toolbar> -->
      </el-row>
      <!-- 点击导出 -->
      <!-- <Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog> -->
  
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
     
        <el-table-column prop="aiName" label="AI名称" />

        <el-table-column prop="maxkbName" label="大模型名称" />
        <el-table-column prop="code" label="code" />
        
        <el-table-column prop="timbreName" label="音色" />

        <el-table-column label="操作" width="300">
          <template #default="scope">

            <el-button
              size="small"
              type="primary"
   
              v-hasPermi="['system:aiName:update']"
              @click="addAiName(scope.row,'1')"
            >
              编辑
            </el-button>

            <el-button
              size="small"
              type="primary"
              v-hasPermi="['system:aiName:delete']"

              @click="delect(scope.row)"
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
  
      <addAiName
        :rightDrawer="rightDrawer"
        :row="row"
        :audioList="audioList"
        :maxKbList="maxKbList"
        :sexList="sexList"
        :cooperativeUnitList="cooperativeUnitList"
        :type="type"
        ref="addAiName"
      ></addAiName>
    </div>
  </template>
  
  <script>
  import addAiName from "./components/addAiName";
  import { getData } from "@/api/dictionaryTable";
  import { listConsultant} from "@/api/system/consultant";
  import {getCounselorOrg} from '@/api/cooperate/index';
  import { getMaxKbApiList,getMaxKbDtAiList,deleteDtAi,getAudioList} from "@/api/aiModel/index";
  export default {
    data() {
      return {
        audioList:[],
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
      addAiName,
    //   Dialog,
    },

    methods: {
      getAudList() {
    getAudioList({
        pageNum: 1,
          pageSize: 9999,
    }).then(res=>{
      this.audioList=res.rows;
    })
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
  
      addAiName(row, type) {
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
        getMaxKbDtAiList(this.queryParams).then((res) => {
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
      this.getAudList()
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
  