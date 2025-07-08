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
          v-model="queryParams.searchValue"
          placeholder="请输入姓名/登录账号/手机号"
          class="_input"
        />
      </el-form-item>
      <el-form-item prop="roleName" class="_isUser_item">
        <el-select placeholder="请选择分配角色" v-model="queryParams.roleName">
          <el-option
            :label="item.roleName"
            :value="item.roleName"
            v-for="(item, index) of rowsList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="dateRange">
        <el-date-picker
          v-model="queryParams.dateRange"
          type="daterange"
          format="YYYY/MM/DD"
          value-format="YYYY-MM-DD"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          align="right"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          class="_btn"
          type="primary"
          plain
          v-hasPermi="['system:orgUser:add']"
          @click="addUserfun('')"
          >添加用户</el-button
        >
      </el-col>
<<<<<<< HEAD

=======
      <el-col :span="1.5">
        <el-button
          class="progress-button"
          type="primary"
          plain
          
          v-hasPermi="['system:orgUser:ImportSubadmin']"
          @click="importSubadmin()"
          >导入
          <span v-if="showRedDot" class="red-dot"></span>
          </el-button
        >
      </el-col>
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>
    <!-- 点击导出 -->
    <Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>

    <el-table
      :data="tableData"
      v-loading="loading"
      style="margin-bottom: 20px"
      border
      stripe
      row-key="userId"
    >
      <el-table-column
        label="序号"
        type="index"
        prop="num"
        :index="indexMethod"
        show-overflow-tooltip
        width="60"
      />
      <el-table-column prop="nickName" label="姓名" show-overflow-tooltip />
      <el-table-column prop="userName" label="登录账号" show-overflow-tooltip />
      <el-table-column
        prop="phonenumber"
        label="手机号"
        show-overflow-tooltip
        width="150"
      />
      <el-table-column
        prop="postNames"
        label="角色名称：数据权限"
        show-overflow-tooltip
        width="400"
      >
        <template #default="scope">
          <div style="white-space: pre-wrap" v-html="scope.row.postNames"></div>
        </template>
      </el-table-column>
      <el-table-column
        prop="status"
        label="账号状态"
        show-overflow-tooltip
        width="100"
      >
        <template #default="scope">
          <div v-if="scope.row.status == 0">启用</div>
          <div v-else>停用</div>
        </template>
      </el-table-column>
      <el-table-column
        prop="createTime"
        label="创建时间"
        show-overflow-tooltip
      />
      <el-table-column label="操作" width="300">
        <template #default="scope">
          <!-- v-hasPermi="['system:orgUser:edit']" -->
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['system:orgUser:edit']"
            link
            @click="addUserfun(scope.row, '1')"
            >编辑
          </el-button>
          <el-button
            size="small"
            type="primary"
            v-if="scope.row.status == 1"
            link
            @click="NoUse(scope.row)"
            >启用</el-button
          >
          <el-button
            size="small"
            type="primary"
            v-else
            link
            @click="NoUse(scope.row)"
            >禁用
          </el-button>
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['system:orgUser:remove']"
            v-if="scope.row.status == 1"
            link
            @click="delect(scope.row)"
            >删除
          </el-button>
          <!-- v-hasPermi="['system:orgUser:remove']" -->
          <el-button
            size="small"
            type="primary"
            link
            @click="changePassWord(scope.row)"
            >重置密码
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
    <!-- <addUser
      :rightDrawer="rightDrawer"
      :rowsList="rowsList"
      :row="row"
      :type="type"
      ref="addUser"
    ></addUser> -->
  </div>
</template>

<script>
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
// import addUser from "./components/add";
import Dialog from "./components/Dialog";
<<<<<<< HEAD
=======
import { getImportProcess} from "@/api/system/structure";
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
import { getListUser, getRoletUser } from "@/api/system/orgUser";
import { getOrgRole } from "@/api/system/orgRole";

export default {
  data() {
    return {
<<<<<<< HEAD
=======
      showRedDot: false, // 是否显示红点
      timer:null,
      taskIds: null,
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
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
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        searchValue: "",
        roleName: "",
        dateRange: [],
      }, //列表接口数据
      rowsList: "", //角色列表
      row: "", //编辑回显对象
      loading: true,
      total: 0, //列表条数
    };
  },
  components: {
    UniversalTitle,
    // addUser,
    Dialog,
  },

  methods: {
<<<<<<< HEAD
=======
    getProgress() {
      getImportProcess(this.taskIds).then(res=>{
        if (res.code === 200) {
          const progress = res.data.percent;
          console.log(`Task progress: ${progress}%`);
          if (   parseInt(progress.replace('%', ''), 10)>= 100) {
            sessionStorage.setItem('processComplete', 'true'); // 标记任务完成
            this.showRedDot = true; 
            clearInterval(this.timer);
            this.timer = null;
            console.log('Task completed');
          }
        } else {
          this.showRedDot = true; 
          clearInterval(this.timer);
          this.timer = null;
          console.error('Failed to get task progress:', res.message);
        }
      }).catch(error => {
        this.showRedDot = true; 
        clearInterval(this.timer);
        this.timer = null;
        console.error('Error fetching task progress:', error);
      });
    },
   
    importSubadmin() { 
      sessionStorage.removeItem('taskIds');
      this.$router.push({
        path: "/orgAuthority/ImportSubadmin",
  
      });
    },
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
    addUserfun(row, type) {
      this.$router.push({
        path: "orgUserAdd",
        query: {
          rowsList: JSON.stringify(this.rowsList),
          row: JSON.stringify(row),
          type: type,
        },
      });
    },
    search() {
      if (this.createTime) {
        this.dateRange[0] = this.createTime[0];
        this.dateRange[1] = this.createTime[1];
      }
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.dateRange = [];
      this.createTime = "";
      this.getList();
    },
    //序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },

    //列表操作栏
    delect(val) {
      this.dialogVisible = true;
      if (true) {
        console.log(val.userId);
        this.dialogData = {
          dialogTitle: "数据删除",
          dialogContent: `你确定要删除${val.userName}的账号吗？`,
          btnContent: "删除",
          isDelect: true,
          userId: val.userId,
        };
        return false;
      }
      this.dialogData = {
        dialogTitle: "数据删除",
        dialogContent: "当前用户已关联对应的角色暂时无法删除 ",
        btnContent: "知道了",
        hiddenCancel: true,
        isDelect: true,
      };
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
      this.queryParams.orgId = localStorage.getItem("orgId");
      getListUser(
        this.addDateRange(this.queryParams, this.queryParams.dateRange)
      ).then((res) => {
        this.tableData = res.rows;
        console.log(this.tableData, "res.rows");
        this.total = res.total;
        let data = {
          pageNum: 1,
          pageSize: 200,
          orgId: localStorage.getItem("orgId"),
        };
        getOrgRole(data).then((res) => {
          this.rowsList = res.rows;
          this.tableData.forEach((item) => {
            let arr = [];
            item.userRoleIds.split(",").forEach((p) => {
              this.rowsList.forEach((pp) => {
                if (pp.roleId == p) {
                  arr.push(pp.roleName);
                }
              });
            });
            item.userRoleIdsArr = arr.join(",");
          });
        });

        setTimeout(() => {
          this.loading = false;
        }, 800);
      });
    },
  },
  mounted() {
    window.onkeydown = function (e) {
      if (e.keyCode === 13) {
        return false;
      }
    };
    this.getList();
<<<<<<< HEAD
=======
    const taskIds = sessionStorage.getItem('taskIds');
    if (taskIds) {
      this.taskIds = taskIds;
      this.timer = setInterval(this.getProgress, 3000);
    }
    

  },
  beforeDestroy() {
    // 组件卸载时清除定时器
    if (this.timer) {
      clearInterval(this.timer);
    }
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
  },
};
</script>

<style scoped>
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

:deep(.el-drawer__body) {
  padding: 10px 20px;
}

:deep(.el-drawer__header) {
  margin-bottom: 0px !important;
}

.btn_position {
  position: absolute;
  right: 4%;
  margin-top: 10px;
}

.el-form-item {
  /* margin-bottom: 0px !important; */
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
<<<<<<< HEAD
=======
.progress-button {
  position: relative;
}

.red-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 8px;
  height: 8px;
  background-color: #ff0000;
  border-radius: 50%;
}
>>>>>>> 1418464eb7f74f7e64f0be5ac084405ca4602221
</style>
