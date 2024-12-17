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
          placeholder="请输入单位名称/超管账号/联系方式"
          class="_input"
        />
      </el-form-item>
      <el-form-item prop="orgNature">
        <el-select placeholder="请选择单位性质" v-model="queryParams.orgNature">
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of natureList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="customerAttribution">
        <el-select
          placeholder="请选择客户归属"
          v-model="queryParams.customerAttribution"
        >
          <el-option label="道图心理" value="0" />
          <el-option label="心悦灵" value="1" />
        </el-select>
      </el-form-item>
      <el-form-item
        prop="rootFlag"
        label="结果是否包含附属单位 : "
        label-width="200px"
      >
        <el-switch
          v-model="queryParams.rootFlag"
          @change="changeSwitch"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8" style="margin-top: 10px">
      <el-col :span="1.5">
        <el-button type="primary" plain @click="addClient(' ', '0')"
          >添加客户</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain @click="exportList">数据导出</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain @click="moveClient">客户迁移</el-button>
      </el-col>
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>
    <div>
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
          label="单位ID"
          width="300"
          show-overflow-tooltip
        />
        <el-table-column
          prop="orgName"
          label="单位名称"
          width="200"
          show-overflow-tooltip
        />
        <el-table-column
          prop="userName"
          label="超管账号"
          show-overflow-tooltip
        />
        <el-table-column
          prop="orgNature"
          label="单位性质"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div v-for="(item, index) in natureList">
              <div v-if="item.dictValue == scope.row.orgNature">
                {{ item.dictLabel }}
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="nickName" label="联系人" show-overflow-tooltip />
        <el-table-column
          prop="phonenumber"
          label="联系方式"
          show-overflow-tooltip
        />
        <el-table-column
          prop="contractPeriod"
          label="合同期限"
          show-overflow-tooltip
        />
        <el-table-column prop="status" label="启用状态" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.status == 0">启用</div>
            <div v-else>停用</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="customerAttribution"
          label="客户归属"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div v-if="scope.row.customerAttribution == 0">道图心理</div>
            <div v-if="scope.row.customerAttribution == 1">心悦灵</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          label="创建时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="answeringMode"
          label="接听方式"
          show-overflow-tooltip
        >
          <template #default="scope">
            <div v-if="scope.row.answeringMode == 0">心理专线</div>
            <div v-if="scope.row.answeringMode == 1">虚拟通话</div>
          </template>
        </el-table-column>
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
              v-if="scope.row.level == '0'"
              >编辑
            </el-button>
            <el-dropdown size="small" v-if="scope.row.level == '0'">
              <el-button size="small" type="primary" class="ellipsis" link
                >• • •</el-button
              >
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    v-if="scope.row.status == 1"
                    @click="changeStatus('启用', scope.row, '0')"
                    >启用
                  </el-dropdown-item>
                  <el-dropdown-item
                    v-else
                    @click="changeStatus('禁用', scope.row, '1')"
                    >禁用</el-dropdown-item
                  >

                  <el-dropdown-item
                    @click="changeStatus('重置密码', scope.row, '3')"
                    >重置密码</el-dropdown-item
                  >
                </el-dropdown-menu>
              </template>
            </el-dropdown>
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
        level: "0",
      }, //列表接口数据
      tableData: [],
      loading: true,
      total: 0,
      natureList: "",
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
      this.queryParams.level = "0";
      this.getList();
    },

    addClient(row, type) {
      this.$router.push({
        path: "addOrganizational",
      });
    },
    editClient(row) {
      console.log(row, "row");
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
      getCustomer(this.queryParams).then((res) => {
        this.tableData = res.rows;
        this.total = res.total;
        setTimeout(() => {
          this.loading = false;
        }, 800);
      });

      getData("org_nature").then((res) => {
        this.natureList = res.data;
      });
    },

    changeSwitch(e) {
      if (e) {
        this.queryParams.level = "";
      } else {
        this.queryParams.level = "0";
      }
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
