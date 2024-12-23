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
      <el-form-item prop="roleName">
        <el-input v-model="queryParams.roleName" placeholder="请输入角色名称" />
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
          plain
          type="primary"
          @click="addOrg('')"
          v-hasPermi="['system:orgRole:add']"
          >新增角色</el-button
        >
      </el-col>
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>
    <Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>
    <div>
      <el-table
        :data="tableData"
        v-loading="loading"
        style="width: 100%; margin-bottom: 20px"
        row-key="roleId"
        ref="tableData"
        border
        stripe
      >
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          show-overflow-tooltip
          width="100"
        />
        <el-table-column
          prop="roleName"
          label="角色名称"
          show-overflow-tooltip
        />
        <el-table-column
          prop="relationshipNumber"
          label="关联账号"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div @click="showNum(scope.row.userList)" class="_showNum">
              {{
                scope.row.userList.length == "0"
                  ? ""
                  : scope.row.userList.length
              }}
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="menuNames"
          label="分配权限"
          show-overflow-tooltip
        />

        <el-table-column prop="remark" label="备注" show-overflow-tooltip />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="addOrg(scope.row, '2')"
              >查看
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              v-if="scope.row.dataScope == '4'"
              @click="addOrg(scope.row, '1')"
              v-hasPermi="['system:orgRole:edit']"
              >编辑
            </el-button>
            <el-button
              size="small"
              type="primary"
              v-if="scope.row.dataScope == '4'"
              link
              @click="delect(scope.row)"
              v-hasPermi="['system:orgRole:remove']"
              >删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
    <addUser
      :rightDrawer="rightDrawer"
      :treeList="treeList"
      :row="row"
      :type="type"
      ref="addUser"
    ></addUser>
    <!-- 关联账号弹出框 -->
    <el-dialog title="关联账号" v-model="showDialogNum" width="30%">
      <el-table
        :data="userList"
        style="width: 100%; margin-bottom: 20px"
        row-key="id"
        border
        stripe
        height="300px"
      >
        <el-table-column
          prop="nickName"
          label="姓名"
          show-overflow-tooltip
          width="150"
        />
        <el-table-column
          prop="userName"
          label="用户名"
          show-overflow-tooltip
          width="150"
        />
        <el-table-column
          prop="phonenumber"
          label="手机号"
          show-overflow-tooltip
        />
      </el-table>
      <span>共计关联了{{ userList.length }}个账号</span>
      <template #footer>
        <span class="">
          <el-button type="primary" @click="understand"> 知道了 </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import Dialog from "./components/Dialog";
import addUser from "./components/add";
import { getOrgRole, getTrees } from "@/api/system/orgRole";
import { getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      showSearch: true,
      userList: [],
      showDialogNum: false,
      dialogVisible: false,
      tableData: [],
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        searchValue: "",
        createTime: "",
        roleName: "",
      }, //列表接口数据
      dialogData: {}, //对话框内容
      total: 0, //列表条数
      loading: false,
      rightDrawer: false,
      treeList: "",
      row: "",
      type: "",
    };
  },
  components: {
    UniversalTitle,
    Dialog,
    addUser,
  },
  methods: {
    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },
    //关联账号弹出框
    understand() {
      this.showDialogNum = false;
    },
    showNum(userList) {
      this.userList = userList;
      this.showDialogNum = true;
    },
    // 表格序号
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },

    searchVal() {
      this.getList();
    },
    //列表操作栏
    delect(val) {
      this.dialogVisible = true;
      if (true) {
        this.dialogData = {
          dialogTitle: "数据删除",
          dialogContent: `你确定要删除${val.roleName}这个角色吗？ `,
          btnContent: "删除",
          isDelect: true,
          roleId: val.roleId,
        };
        return false;
      }
      this.dialogData = {
        dialogTitle: "数据删除",
        dialogContent: "当前角色已被%账号%引用，暂时无法删除此角色。",
        btnContent: "知道了",
        hiddenCancel: true,
        isDelect: true,
        roleId: val.roleId,
      };
    },

    addOrg(row, type) {
      this.rightDrawer = true;
      this.type = type;
      this.row = row;
    },

    getList() {
      this.loading = true;
      this.queryParams.orgId = localStorage.getItem("orgId");
      getOrgRole(this.addDateRange(this.queryParams, this.dateRange)).then(
        (res) => {
          this.tableData = res.rows;
          this.total = res.total;
          setTimeout(() => {
            this.loading = false;
          }, 800);
        }
      );
    },
    getTree() {
      const data = {
        orgId: getStorage("orgId"),
      };
      getTrees(data).then((res) => {
        this.treeList = res.data;
      });
    },
  },
  mounted() {
    this.getTree();
    this.getList();
  },
};
</script>

<style scoped>
/* ------------------------- */
._showNum {
  color: #00bfbf;
  cursor: pointer;
}

:deep(.is-text) {
  width: 40px !important;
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
}

:deep(.asterisk-left) {
  margin-top: 10px !important;
}

:deep(.el-drawer__body) {
  padding: 10px 20px;
}

:deep(.el-drawer__header) {
  /* margin-bottom: 0px !important; */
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
</style>
