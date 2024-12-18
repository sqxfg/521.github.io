<template>
  <div class="app-container">
    <!-- 超级管理员和系统管理员用-->
    <el-form
      :model="adminParams"
      ref="adminQueryForm"
      :inline="true"
      class="_form"
      v-show="adminUserFlag"
      label-width="68px"
    >
      <el-form-item prop="orgId">
        <el-input
          v-model="adminParams.orgId"
          placeholder="请参照客户页面输入单位ID"
          class="_input"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="adminSearch"
          >搜索</el-button
        >
        <el-button icon="refresh" @click="adminReset">重置</el-button>
      </el-form-item>
    </el-form>
    <!-- 超级管理员和系统管理员用-->
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      class="_form"
      v-show="showSearch && !adminUserFlag"
      label-width="68px"
    >
      <el-form-item prop="ancestors">
        <el-cascader
          :options="parentListAll"
          :props="{
            checkStrictly: true,
            value: 'orgId',
            label: 'orgName',
            emitPath: false,
          }"
          filterable
          placeholder="请选择上级单位"
          v-model="queryParams.ancestors"
        ></el-cascader>
      </el-form-item>
      <el-form-item prop="searchValue">
        <el-input
          v-model="queryParams.searchValue"
          placeholder="请输入单位名称/姓名/手机号"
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

      <!--      <el-form-item prop="address">-->
      <!--        <el-cascader-->
      <!--          placeholder="请选择单位地址"-->
      <!--          v-model="queryParams.address"-->
      <!--          :options="options"-->
      <!--          @change="handleChange"-->
      <!--        >-->
      <!--        </el-cascader>-->
      <!--      </el-form-item>-->
      <!--      <el-form-item prop="dateRange">-->
      <!--        <el-date-picker-->
      <!--          v-model="queryParams.dateRange"-->
      <!--          type="daterange"-->
      <!--          format="YYYY/MM/DD"-->
      <!--          value-format="YYYY-MM-DD"-->
      <!--          range-separator="至"-->
      <!--          start-placeholder="开始日期"-->
      <!--          end-placeholder="结束日期"-->
      <!--          align="right"-->
      <!--        >-->
      <!--        </el-date-picker>-->
      <!--      </el-form-item>-->
      <el-form-item prop="status">
        <el-select placeholder="请选择启/停用状态" v-model="queryParams.status">
          <el-option label="启用" value="0" />
          <el-option label="停用" value="1" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <!-- <el-col :span="1.5" v-hasPermi="['operation:organizational:back']">
			<el-button class="" type="primary"  plain @click="cancel()">返回</el-button>
			</el-col> -->
      <el-col :span="1.5">
        <el-button type="primary" plain @click="addUser(' ', '0')"
          >添加单位</el-button
        >
      </el-col>
      <el-col
        :span="1.5"
        v-hasPermi="['operation:organizational:newBuild_transfer']"
      >
        <el-button type="primary" plain @click="moveOrg()">单位转移</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain @click="exportList">导出列表</el-button>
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
        default-expand-all
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        stripe
      >
        <el-table-column
          prop="orgName"
          label="单位名称"
          width="200"
          show-overflow-tooltip
        />
        <el-table-column prop="userName" label="用户名" show-overflow-tooltip />
        <el-table-column
          prop="phonenumber"
          label="手机号"
          show-overflow-tooltip
        />
        <el-table-column prop="nickName" label="姓名" show-overflow-tooltip />
        <el-table-column
          prop="areaRegion"
          label="单位地址"
          show-overflow-tooltip
        />
        <el-table-column
          prop="contractPeriod"
          label="合同期限"
          width="200"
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
        <el-table-column prop="status" label="启用状态" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.status == 0">启用</div>
            <div v-else>停用</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="userNum"
          label="单位人数"
          show-overflow-tooltip
        />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              v-if="
                scope.row.status == 0 &&
                scope.row.orgId != nowOrgId &&
                scope.row.level < subordinateLevel &&
                scope.row.subordinateLimitation == 0
              "
              link
              @click="addUser(scope.row, '2')"
            >
              添加下级
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              @click="goDetail(scope.row)"
              >查看
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              v-if="scope.row.orgId != nowOrgId"
              @click="addUser(scope.row, '1')"
              >编辑
            </el-button>
            <el-dropdown size="small" v-if="scope.row.orgId != nowOrgId">
              <el-button size="small" type="primary" class="ellipsis" link
                >• • •</el-button
              >
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    v-if="scope.row.status == 1"
                    @click="NoUse(scope.row)"
                    >启用
                  </el-dropdown-item>
                  <el-dropdown-item v-else @click="NoUse(scope.row)"
                    >禁用</el-dropdown-item
                  >
                  <!-- v-hasPermi="['system:organizational:remove']" -->
                  <el-dropdown-item
                    v-if="scope.row.status == 1 && scope.row.level !== '0'"
                    @click="delect(scope.row)"
                    >删除
                  </el-dropdown-item>
                  <el-dropdown-item @click="changePassWord(scope.row)"
                    >重置密码</el-dropdown-item
                  >
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <addUser
      :rightDrawer="rightDrawer"
      :type="type"
      :row="row"
      ref="addUser"
      :subordinateLevel="subordinateLevel"
      :parentIdList="parentList"
      :natureList="natureList"
    ></addUser>
    <checkDetail
      :checkDetail="checkDetail"
      ref="checkDetail"
      :natureList="natureList"
      :detailRow="detailRow"
    >
    </checkDetail>
    <!-- 点击导出 -->
    <Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>
    <showMoveOrg :showMove="showMove"></showMoveOrg>
  </div>
</template>

<script>
import city from "@/assets/city/code.json";
import addUser from "./components/add";
import showMoveOrg from "./components/showMoveOrg";
import checkDetail from "./components/checkDetail";
import Dialog from "./components/Dialog";

import { getTenantName, getStorage } from "@/utils/auth";
import { getData } from "@/api/dictionaryTable";
import {
  getOrganizational,
  getOrganizationalParent,
  getRootOrgDetail,
} from "@/api/system/orgAnizational";
export default {
  data() {
    return {
      childrenNum: 0,
      showMove: false,
      adminUserFlag: false,
      options: city,
      showSearch: true,
      // 系统管理员用
      adminParams: {
        orgId: "",
      },
      queryParams: {
        ancestors: "",
        orgNature: "",
        areaCode: [],
        status: "",
        searchValue: "",
        address: "",
        areaRegion: "",
        dateRange: [],
      }, //列表接口数据
      parentQueryParams: {
        ancestors: "",
        subordinateLevel: "",
      }, //列表接口数据
      isNo: false,
      dialogVisible: false,
      drawer: false, //筛选是否弹出
      tableData: [],
      rightDrawer: false,
      isShowCondition: "",
      conditionNum: "",
      dialogData: {}, //对话框内容
      type: "", //右侧弹出框标题
      checkDetail: false,
      loading: true,
      natureList: [],
      row: "",
      detailRow: "",
      parentList: [],
      parentListAll: [],
      tenantName: "",
      // 单位等级
      level: "",
      // 层级权限数量
      subordinateLevel: "",
      // 下属单位数量
      subordinateNum: "",
      nowOrgId: "",
    };
  },
  components: {
    checkDetail,
    addUser,
    Dialog,
    showMoveOrg,
  },
  methods: {
    cancel() {
      this.$router.go(-1);
    },
    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.queryParams.areaRegion = "";
      this.getList();
    },
    adminSearch() {
      this.getList();
    },
    adminReset() {
      this.$refs.adminQueryForm.resetFields();
      this.queryParams.ancestors = "";
      this.queryParams.areaRegion = "";
      this.getList();
    },
    //列表操作栏
    delect(val) {
      this.dialogVisible = true;
      this.dialogData = {
        dialogTitle: "数据删除",
        dialogContent: `你是否要删除${val.orgName}，删除后该单位数据将清空，不可恢复。您是否要进行删除？ `,
        btnContent: "删除",
        isDelect: true,
        orgId: val.orgId,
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
    moveOrg() {
      this.showMove = true;
    },
    addUser(row, type) {
      if (
        this.subordinateNum > 0 &&
        this.childrenNum >= this.subordinateNum &&
        type !== "1"
      ) {
        this.$modal
          .confirm(
            "已达到最大的下属单位数量，如有需要，可以联系管理员进行扩充。"
          )
          .catch(() => {});
        return;
      }
      // 获取根单位信息：层级权限数量、下层单位数量等信息
      if (
        this.subordinateLevel > 0 &&
        this.level >= this.subordinateLevel &&
        type !== "1"
      ) {
        this.$modal
          .confirm(
            "已达到最大的单位层级权限数量，如有需要，可以联系管理员进行扩充。"
          )
          .catch(() => {});
      } else {
        this.rightDrawer = true;
        this.type = type;
        this.row = row;
      }
    },

    goDetail(row) {
      this.checkDetail = true;
      this.detailRow = row;
    },
    NoUse(val) {
      this.dialogVisible = true;
      if (val.status == 0) {
        this.dialogData = {
          dialogTitle: "禁用账号",
          dialogContent: `你确定要禁用${val.orgName}的账号吗？   `,
          btnContent: "禁用",
          isNo: true,
          orgId: val.orgId,
          status: 1,
        };
        return false;
      }
      this.dialogData = {
        dialogTitle: "启用账号",
        dialogContent: `你确定要启用${val.orgName}的账号吗？  `,
        btnContent: "启用",
        isNo: true,
        orgId: val.orgId,
        status: 0,
      };
    },
    //点击导出
    exportList() {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      let data = {
        ancestors: getStorage("orgId"),
      };

      this.download(
        "system/organizational/export",
        {
          ...data,
        },
        `单位列表${str}.xlsx`
      ).then((res) => {
        console.log("成功");
      });
    },
    handleChange(value) {
      let areaRegion = [];
      this.options.forEach((item) => {
        if (value[0] == item.value) {
          areaRegion.push(item.label);
        }
        if (value[1]) {
          item.children.forEach((ITEM) => {
            if (value[1] == ITEM.value) {
              areaRegion.push(ITEM.label);
            }
            if (value[2]) {
              ITEM.children.forEach((P) => {
                if (value[2] == P.value) {
                  areaRegion.push(P.label);
                }
              });
            }
          });
        }
      });
      this.queryParams.areaRegion = areaRegion.join("-");
    },
    getList() {
      this.loading = true;
      // 指定客户的时候
      if (this.adminParams.orgId !== "") {
        this.queryParams.ancestors = this.adminParams.orgId;
        this.nowOrgId = this.adminParams.orgId;
      } else {
        if (this.queryParams.ancestors === "") {
          this.queryParams.ancestors = getStorage("orgId");
        }
        this.nowOrgId = getStorage("orgId");
      }

      getRootOrgDetail(this.nowOrgId).then((res) => {
        this.subordinateLevel = res.data.rootOrg.subordinateLevel;
        this.subordinateNum = res.data.rootOrg.subordinateNum;
        this.childrenNum = res.data.childrenNum;
        this.level = res.data.org.level;
      });

      // 获取页面列表明细
      getOrganizational(
        this.addDateRange(this.queryParams, this.queryParams.dateRange)
      ).then((res) => {
        this.tableData = res.data;
        setTimeout(() => {
          this.loading = false;
        }, 800);
      });

      // 获取上级单位列表
      if (this.subordinateLevel > 0) {
        this.parentQueryParams.subordinateLevel = this.subordinateLevel;
      }
      this.parentQueryParams.ancestors = this.nowOrgId;
      // 不包括禁用的单位
      this.parentQueryParams.status = "0";
      getOrganizationalParent(
        this.addDateRange(this.parentQueryParams, this.queryParams.dateRange)
      ).then((res) => {
        // 全部信息的上级单位树
        this.parentListAll = res.data.parentList;
        // 过滤掉没有附属单位权限的上级单位树（用于添加页面里的上级单位树）
        this.parentList = res.data.limitationList;
        setTimeout(() => {
          this.loading = false;
        }, 800);
      });
    },
    // getSubordinateNum(data) {
    //   let num = 0;
    //   data.forEach((item) => {
    //     if (item.children) {
    //       num += this.getSubordinateNum(item.children);
    //     }
    //     num++;
    //   });
    //   return num;
    // },
  },

  mounted() {
    window.onkeydown = function (e) {
      if (e.keyCode === 13) {
        return false;
      }
    };
    // 超级管理员、系统管理员
    if ("01" === getStorage("userType") || "11" === getStorage("userType")) {
      this.adminUserFlag = true;
    }

    this.getList();

    this.tenantName = getTenantName();
    getData("org_nature").then((res) => {
      // this.natureList = res.data;
      // 新增附属单位时，不允许单位性质是'心理机构'
      res.data.forEach((item) => {
        if (item.dictLabel !== "心理机构") {
          this.natureList.push(item);
        }
      });
    });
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
  /* margin-bottom: 0px !important; */
}

.btn_position {
  position: absolute;
  right: 4%;
  margin-top: 10px;
}

.el-form-item {
  /* margin-bottom: 0px !important; */
  margin-top: 10px;
  align-items: center;
}

:deep(.el-form-item__content) {
  margin-left: 0px !important;
}
</style>
