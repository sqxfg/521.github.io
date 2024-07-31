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
          style="width: 260px"
          v-model="queryParams.searchValue"
          placeholder="请输入账号/设备名称"
          class="_input"
        />
      </el-form-item>
      <el-form-item prop="searchType">
        <el-select
          v-model="queryParams.searchType"
          placeholder="请选择回复状态"
        >
          <el-option label="已回复" value="1"></el-option>
          <el-option label="未回复" value="2"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item prop="searchTypes">
        <el-select
          v-model="queryParams.searchTypes"
          placeholder="请选择公开状态"
        >
          <el-option label="已公开" value="1"></el-option>
          <el-option label="未公开" value="2"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="warning" plain @click="exportList">数据导出</el-button>
      </el-col>
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>
    <div style="margin-top: 20px">
      <el-table
        :data="tableData"
        v-loading="loading"
        style="width: 100%; margin-bottom: 20px"
        row-key="orgId"
        border
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        stripe
      >
        <el-table-column
          prop="orgId"
          label="写信人姓名"
          width="300"
          show-overflow-tooltip
        />
        <el-table-column
          prop="orgName"
          label="账号"
          width="200"
          show-overflow-tooltip
        />
        <el-table-column prop="userName" label="内容" show-overflow-tooltip />
        <el-table-column
          prop="nickName"
          label="写信时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="phonenumber"
          label="是否回复"
          show-overflow-tooltip
        />
        <el-table-column
          prop="contractPeriod"
          label="是否登录"
          show-overflow-tooltip
        />
        <el-table-column prop="status" label="是否公开" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.status == 0">启用</div>
            <div v-else>停用</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="信件来源"
          show-overflow-tooltip
        />
        <el-table-column label="操作" width="300">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="goDetail(scope.row)"
              >查看
            </el-button>
            <!-- v-hasPermi="['system:organizational:edit']" -->
            <el-button
              size="small"
              type="primary"
              link
              @click="editClient(scope.row, '1')"
              >编辑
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
    </div>
  </div>
</template>

<script>
import { getStorage, getTenantName, setStorage } from "@/utils/auth";
import { getData, getDatabase } from "@/api/dictionaryTable";
import {
  getCustomer,
  changeStatus,
  resetPwd,
} from "@/api/system/operation_customer";

export default {
  data() {
    return {
      showSearch: true,
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        searchValue: "",
        searchType: "",
        searchTypes: "",
      }, //列表接口数据
      tableData: [],
      loading: true,
      total: 0,
    };
  },

  methods: {
    changeStatus(title, item, index) {
      if (index == 1 || index == 0) {
        this.$modal
          .confirm(`是否确认${title}选中单位？`)
          .then(() => {
            let data = {
              status: index,
              orgId: item.orgId,
              userId: item.userId,
              tenantName: getStorage("tenantName"),
            };
            changeStatus(data).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: `${title}成功`,
                  type: "success",
                });
                this.getList();
              }
            });
          })
          .catch(() => {});
      } else {
        this.$modal
          .confirm(`你确定要重置密码吗？重置后密码将修改为XLjk@2024!`)
          .then(() => {
            let data = {
              password: item.phonenumber.substring(item.phonenumber.length - 6),
              userId: item.userId,
            };
            resetPwd(data).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: `${title}成功`,
                  type: "success",
                });
                this.getList();
              }
            });
          })
          .catch(() => {});
      }
    },
    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },

    addClient(row, type) {
      //   this.$router.push({
      //     path: "addOrganizational",
      //   });
    },
    editClient(row) {
      this.$router.push({
        path: "editOrganizational",
        query: {
          detail: JSON.stringify(row),
        },
      });
    },
    moveClient() {
      this.$router.push({
        path: "newBuild_transfer",
      });
    },
    goDetail(row) {
      this.$router.push({
        path: "organizationalDetail",
        query: {
          detail: JSON.stringify(row),
        },
      });
    },

    //点击导出
    exportList() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      let data = {
        orgId: getStorage("orgId"),
      };

      this.download(
        "system/organizational/export",
        {},
        `客户列表${str}.xlsx`
      ).then((res) => {
        console.log("成功");
      });
    },

    getList() {
      this.loading = true;
      this.queryParams.level = "0";
      getCustomer(this.queryParams).then((res) => {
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
  },
};
</script>
<style></style>
<style scoped>
.ellipsis {
  margin: 3px 0 0 12px;
}

._input {
  width: 200px;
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

:deep(.el-drawer__header) {
  margin-bottom: 0px !important;
}

.btn_position {
  position: absolute;
  right: 4%;
  margin-top: 10px;
}

.el-form-item {
  margin-bottom: 0px !important;
  margin-top: 10px;
  align-items: center;
}

:deep(.el-form-item__content) {
  margin-left: 0px !important;
}
</style>
