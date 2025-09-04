<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" label-width="68px">
      <el-form-item prop="searchValue">
        <el-input v-model="queryParams.searchValue" placeholder="请输入账号/姓名" style="width: 160px" />
      </el-form-item>
      <!-- strId -->
      <el-form-item prop="commissioner">
        <el-cascader :options="treeList" ref="cascader" @change="changeStr"
          :props="{ checkStrictly: true, value: 'strId', label: 'strName' }" clearable placeholder="请选择所属组织"
          v-model="queryParams.commissioner"></el-cascader>
      </el-form-item>
      <el-form-item prop="status">
        <el-select placeholder="请选择状态" v-model="queryParams.status" style="width: 120px">
          <el-option label="启用" value="0" />
          <el-option label="停用" value="1" />
          <el-option label="已毕业" value="2" />
        </el-select>
      </el-form-item>
      <el-form-item prop="sex">
        <el-select placeholder="请选择性别" v-model="queryParams.sex" style="width: 120px">
          <el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item, index) of sexList" :key="index" />
        </el-select>
      </el-form-item>
      <el-form-item prop="visType" >
        <el-select placeholder="请选择人员类型" v-model="queryParams.visType" style="width: 120px">
          <el-option :label="item.typeName" :value="item.typeValue" v-for="(item, index) of typeNameList" :key="index" />
        </el-select>
      </el-form-item>


      
      
      <el-form-item prop="dateRange">
        <el-date-picker v-model="queryParams.dateRange" type="daterange" format="YYYY/MM/DD" value-format="YYYY-MM-DD"
          range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button class="_btn" type="primary" v-hasPermi="['system:orgVisitor:add']" plain
          @click="addUser('', '0')">添加人员</el-button>
        <el-button class="progress-button" type="primary" v-hasPermi="['system:orgVisitor:add']" plain
          @click="importVal(1)">人员导入  <span v-if="showRedDot" class="red-dot"></span></el-button>
        <el-button class="_btn" type="primary" v-hasPermi="['system:orgVisitor:add']" plain
          @click="importVal(0)">人员导出</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-dropdown size="small">
          <el-button type="warning" plain>
            更多操作<el-icon class="el-icon--right">
              <arrow-down />
            </el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="delect('', true)">批量删除</el-dropdown-item>
              <el-dropdown-item @click="moveUser('', true)">批量人员转移</el-dropdown-item>
              <el-dropdown-item @click="NoUse('', true,1)">批量停用</el-dropdown-item>
              <el-dropdown-item @click="NoUse('', true,0)">批量启用</el-dropdown-item>
              <el-dropdown-item @click="useGraduate('', true,2)">批量毕业</el-dropdown-item>
              <el-dropdown-item @click="changePassWord('', true)">批量重置密码</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-col>
    </el-row>
    <!-- 点击导出 -->
    <Dialog :dialogData="dialogData" :dialogVisible="dialogVisible"></Dialog>
    <!-- 点击ICON -->
    <div>
      <el-table v-loading="loading" :data="tableData" style="width: 100%; margin-bottom: 20px" row-key="visitorId"
        border stripe ref="TABLE" @select="selectVal" @select-all="getSelectAllVal">
        <template #empty>
          <div class="empty-box">
            <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
            <p class="noData">暂无数据~</p>
          </div>
        </template>
        <el-table-column type="selection" width="55" reserve-selection />
        <el-table-column label="序号" type="index" prop="num" :index="indexMethod" show-overflow-tooltip width="100" />
        <el-table-column prop="nickName" label="人员账号" show-overflow-tooltip />
        <el-table-column prop="visitorName" label="姓名" width="200px" show-overflow-tooltip />
        <el-table-column prop="sex" label="性别" width="100px" show-overflow-tooltip>
          <template #default="scope">
            <div v-for="item of sexList">
              <div v-if="scope.row.sex == item.dictValue">
                {{ item.dictLabel }}
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="strName" label="所属组织" show-overflow-tooltip>
          <template #default="scope">
            <div>
              {{ scope.row.strName }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="visType" label="人员类型" width="100px" show-overflow-tooltip>
          <template #default="scope">
            <div v-for="item of typeNameList">
              <div v-if="scope.row.visType === item.typeValue">
                {{ item.typeName }}
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="账号状态" width="100px" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.status == 0">启用</div>
            <div v-if="scope.row.status == 1">停用</div>
            <div v-if="scope.row.status == 2">已毕业</div>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="200px" show-overflow-tooltip />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <!-- v-hasPermi="['system:orgVisitor:edit']" -->
            <el-button size="small" type="primary" link @click="userDetail(scope.row)"
              v-hasPermi="['system:orgVisitor:detail']">查看
            </el-button>
            <el-button size="small" type="primary" link @click="addUser(scope.row, '1')"
              v-hasPermi="['system:orgVisitor:edit']">编辑
            </el-button>

            <el-dropdown size="small">
              <el-button size="small" type="primary" class="ellipsis" link>• • •</el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="moveUser(scope.row)">人员转移</el-dropdown-item>
                  <el-dropdown-item v-if="scope.row.status == '1'" @click="NoUse(scope.row)">启用
                  </el-dropdown-item>
                  <el-dropdown-item v-else @click="NoUse(scope.row)">停用</el-dropdown-item>
                  <el-dropdown-item v-hasPermi="['system:orgVisitor:remove']" v-if="scope.row.status == '1'"
                    @click="delect(scope.row)">删除
                  </el-dropdown-item>
                  <el-dropdown-item @click="changePassWord(scope.row, '')">重置密码</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
      <pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
        @pagination="getList" />
    </div>
    <addUser :rightDrawer="rightDrawer" :type="type" ref="addUser" :sexList="sexList" :treeList="treeList" :row="row">
    </addUser>
    <moveUser :moveUserShow="moveUserShow" ref="moveUser" :treeList="treeList" :visitorIdList="visitorIdList"
      :row="row">
    </moveUser>
  </div>
</template>

<script>
import { getImportProcess} from "@/api/system/structure";
import importDialog from "@/components/importDialog";
import addUser from "./components/add";
import moveUser from "./components/moveUser";
import Dialog from "./components/Dialog";;
import { getToken, getTenantName, getStorage } from "@/utils/auth";
import { getOrgVisitor, getPersonneTypeList } from "@/api/system/orgVisitor";
import { getStructure, getStructureTree } from "@/api/system/structure";
import { getData } from "@/api/dictionaryTable";
import { ElMessageBox } from "element-plus";
export default {
  data() {
    return {
      showRedDot: false, // 是否显示红点
      taskIds: "", // 导入任务ID
      queryParams: {
        dateRange: [],
        searchValue: "",
        pageNum: 1,
        pageSize: 10,
        sex: "",
        status: "",
        visType:'', // 人员类型
        commissioner: "",
        strId: "",
        userId: "",
      }, //列表接口数据
      isNo: false,
      dialogVisible: false,
      specification: "",
      tableData: [],
      structureTreeList: [],
      rightDrawer: false,
      moveUserShow: false,
      dialogData: {}, //对话框内容
      total: 0, //列表条数
      tableCheckedVal: [],
      type: "", //编辑还是添加
      treeList: [],
      strTreeList: "",
      typeNameList: "",
      visitorIdList: "", // 批量转移用
      row: "",
      loading: true,
      sexList: "",
    };
  },
  components: {
    addUser,
    Dialog,
    moveUser,
    importDialog,
  },
  methods: {
    getProgress() {
      getImportProcess(this.taskIds).then(res=>{
        if (res.code === 200) {
          const progress = res.data.percent;
          console.log(`Task progress: ${progress}%`);
          if (   parseInt(progress.replace('%', ''), 10)>= 100) {
            localStorage.setItem('processComplete', 'true'); // 标记任务完成
            this.showRedDot = true; 
            clearInterval(this.timer);
            this.timer = null;
            console.log('Task completed');
          }
        } else {
          localStorage.setItem('processComplete', 'true'); // 标记任务完成
          this.showRedDot = true; 
          clearInterval(this.timer);
          this.timer = null;
          console.error('Failed to get task progress:', res.message);
        }
      }).catch(error => {
        localStorage.setItem('processComplete', 'true'); // 标记任务完成
        this.showRedDot = true; 
        clearInterval(this.timer);
        this.timer = null;
        console.error('Error fetching task progress:', error);
      });
    },
    changeStr(e) {
      this.$refs.cascader.togglePopperVisible(false);
    },
    userDetail(row) {
      this.$router.push({
        path: "visDetail",
        name: "",
        query: {
          detail: JSON.stringify(row),
        },
      });
    },
    importVal(e) {
      if (e == 1) {
        // 未完善首页弹出框 信息
        if (getStorage("perfectInfoFlag") == "0") {
          ElMessageBox.confirm(
            "当前单位有未完善的系统基础设置，请先在单位信息中进行完善!",
            "系统提示",
            {
              confirmButtonText: "前往完善",
              cancelButtonText: "取消",
            }
          )
            .then(() => {
         
              this.$router.push({
                path: "/orginfo/orginfo",
              });
            })
            .catch();
        } else {
          localStorage.removeItem('persontaskIds');
          this.specification = getStorage("specification");
          this.$router.push({
            path: "importView",
          });
        }
      } else {
        let d = new Date();
        let str = "";
        str += d.getFullYear() + "-"; //获取当前年份
        str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
        str += d.getDate() + " ";
        if (this.queryParams.commissioner) {
          this.queryParams.strId = this.queryParams.commissioner.join(",");
        } else {
          this.queryParams.strId = "";
        }
        let data = {
          visitorId: this.tableCheckedVal.join(","),
          orgId: getStorage("orgId"),
        };
        this.download(
          "system/orgVisitor/export",
          {
            ...data,
            ...this.queryParams,
          },
          `人员列表${str}.xlsx`
        ).then((res) => {
          this.$refs.TABLE.clearSelection();
        });
      }
    },
    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();

      this.getList();
    },
    moveUser(row, isBatch) {
      if (isBatch) {
        if (this.tableCheckedVal.length == 0) {
          this.$message.error("请选择数据后再进行批量操作");
          return false;
        }
        this.visitorIdList = this.tableCheckedVal.join(",");
        this.moveUserShow = true;
      } else {
        this.row = row;
        this.moveUserShow = true;
        this.visitorIdList = "";
      }
    },
    //单选操作
    selectVal(rows, row) {
      let selected = rows.length && rows.indexOf(row) !== -1;

      if (selected == true) {
        // 如果没有row的ID就添加
        if (this.tableCheckedVal.indexOf(row.visitorId) < 0) {
          this.tableCheckedVal.push(row.visitorId);
        }
      } else {
        this.tableCheckedVal.forEach((item, index) => {
          if (item == row.visitorId) {
            this.tableCheckedVal.splice(index, 1);
          }
        });
        // 如果有row的ID就删除
      }
    },
    //全选
    getSelectAllVal(val) {
      if (val.length == 0) {
        this.tableCheckedVal = [];
      } else {
        this.tableCheckedVal = [];
        val.forEach((item) => {
          this.tableCheckedVal.push(item.visitorId);
        });
      }
      // console.log(this.tableCheckedVal, "this.tableCheckedVal");
    },
    //序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },

    //列表操作栏
    delect(val, isBatch) {
      if (isBatch) {
        if (this.tableCheckedVal.length == 0) {
          this.$message.error("请选择数据后再进行批量操作");
          return false;
        }
        let isHasStatus = false;
        this.tableCheckedVal.forEach((item) => {
          this.tableData.forEach((p) => {
            if (item == p.visitorId) {
              if (p.status == 0) {
                isHasStatus = true;
              }
            }
          });
        });
        if (isHasStatus) {
          this.$message.error("启用状态的账号不可删除");
        } else {
          this.dialogVisible = true;
          this.dialogData = {
            dialogTitle: "数据删除",
            dialogContent: `你是否要删除选中的${this.tableCheckedVal.length}人，删除后该人员数据及档案数据将清空，不可恢复。
					您是否要进行删除？ `,
            btnContent: "删除",
            isBatch: isBatch,
            visitorId: this.tableCheckedVal,
            isDelect: true,
          };
        }

        return false;
      } else {
        this.dialogVisible = true;
        this.dialogData = {
          dialogTitle: "数据删除",
          dialogContent: `你是否要删除${val.visitorName}的信息，删除后该人员数据及档案数据将清空，不可恢复。
					您是否要进行删除？ `,
          btnContent: "删除",
          visitorId: val.visitorId,
          isDelect: true,
        };
        return false;
      }
    },
    changePassWord(val, isBatch) {
      if (isBatch) {
        if (this.tableCheckedVal.length == 0) {
          this.$message.error("请选择数据后再进行批量操作");
          return false;
        }

        this.dialogVisible = true;
        this.dialogData = {
          dialogTitle: "重置密码",
          dialogContent: `您一共选中${this.tableCheckedVal.length}人，请确定是否要重置这些人员的账号的密码吗?`,
          btnContent: "重置密码",
          isChange: true,
          isBatch: true,
          visitorId: this.tableCheckedVal,
          isPas: true,
        };
      } else {
        this.dialogVisible = true;
        this.dialogData = {
          dialogTitle: "重置密码",
          dialogContent: `你确定要重置${val.visitorName}的密码吗？`,
          btnContent: "重置密码",
          isChange: true,
          visitorId: val.visitorId,
          isPas: true,
        };
      }
    },
    addUser(row, type) {
      if (getStorage("perfectInfoFlag") == "0" && type == "0") {
        ElMessageBox.confirm(
          "当前单位有未完善的系统基础设置，请先在单位信息中进行完善!",
          "系统提示",
          {
            confirmButtonText: "前往完善",
            cancelButtonText: "取消",
          }
        )
          .then(() => {
            this.$router.push({
              path: "/orginfo/orginfo",
            });
          })
          .catch();
      } else {
        this.rightDrawer = true;
        this.type = type;
        this.row = row;
      }
    },
    useGraduate(val, isBatch,status){
      if(isBatch){
        if (this.tableCheckedVal.length == 0) {
          this.$message.error("请选择数据后再进行批量操作");
          return false;
        }
        this.dialogVisible = true;
        this.dialogData = {
          dialogTitle: "批量设置毕业状态",
          dialogContent: `你已选择${this.tableCheckedVal.length}个账号，是否要设置为已毕业状态?毕业后将不可再登录该系统，请您谨慎操作！`,
          btnContent: "确认",
          visitorId: this.tableCheckedVal,
          status: status,
          isBatch: isBatch,
          isNo: true,
        };
      }
    },
    NoUse(val, isBatch,status) {
      // isBatch 是否批量
      if (isBatch) {
        if (this.tableCheckedVal.length == 0) {
          this.$message.error("请选择数据后再进行批量操作");
          return false;
        }
        if(status==1){
          let isHasnum = 0;
          this.tableCheckedVal.forEach((item) => {
          this.tableData.forEach((p) => {
            if (item == p.visitorId) {
              if (p.status == 0) {
                isHasnum++;
              }
            }
          });
        });

        if (isHasnum == 0) {
          this.$message.error(
            "你选择的均为停用状态数据，请选择启用状态的数据操作"
          );
          return false;
        } else {
          this.dialogVisible = true;
          this.dialogData = {
            dialogTitle: "停用账号",
            dialogContent: `你已选择${isHasnum}个启用状态的账号，是否要停用这些人员的账号数据？停用后将不可再登录该系统   `,
            btnContent: "停用",
            visitorId: this.tableCheckedVal,
            status: 1,
            isBatch: isBatch,
            isNo: true,
          };
        }
        }else{
          let isHasnum = 0;
          this.tableCheckedVal.forEach((item) => {
          this.tableData.forEach((p) => {
            if (item == p.visitorId) {
              if (p.status == 1) {
                isHasnum++;
              }
            }
          });
        });

        if (isHasnum == 0) {
          this.$message.error(
            "你选择的均为启用状态数据，请选择停用状态的数据操作"
          );
          return false;
        } else {
          this.dialogVisible = true;
          this.dialogData = {
            dialogTitle: "启用账号",
            dialogContent: `你已选择${isHasnum}个启用状态的账号，是否要启用这些人员的账号数据？启用后将可再次登录该系统   `,
            btnContent: "启用",
            visitorId: this.tableCheckedVal,
            status: 0,
            isBatch: isBatch,
            isNo: true,
          };
        }
        }
    
      } else {
        this.dialogVisible = true;
        if (val.status == 0) {
          this.dialogData = {
            dialogTitle: "停用账号",
            dialogContent: `你确定要停用${val.visitorName}的账号吗？   `,
            btnContent: "停用",
            isNo: true,
            visitorId: val.visitorId,
            status: 1,
          };
          return false;
        }

        this.dialogData = {
          dialogTitle: "启用账号",
          dialogContent: `你确定要启用${val.visitorName}的账号吗？  `,
          btnContent: "启用",
          isNo: true,
          visitorId: val.visitorId,
          status: 0,
        };
      }
    },

    getList() {
      this.loading = true;
      this.queryParams.orgId = getStorage("orgId");
      this.queryParams.userId = getStorage("userId");
      this.queryParams.roleId = getStorage("roleId");
      if (this.queryParams.commissioner) {
        this.queryParams.strId = this.queryParams.commissioner.join(",");
      } else {
        this.queryParams.strId = "";
      }
      getOrgVisitor(
        this.addDateRange(this.queryParams, this.queryParams.dateRange)
      ).then((res) => {
        this.tableData = res.rows;
        this.total = res.total;
        setTimeout(() => {
          this.loading = false;
        }, 800);
        this.$nextTick(() => {
          if (this.tableCheckedVal.length == 0) {
            this.$refs.TABLE.clearSelection();
          }
          this.tableData.forEach((item, index) => {
            this.tableCheckedVal.forEach((p, j) => {
              if (item.visitorId == p) {
                this.$refs.TABLE.toggleRowSelection(item, true); //这步操作是让  页面显示选中的数据
              }
            });
          });
        });
      });
    },
    getTree() {
      let data = {};
      data.orgId = getStorage("orgId");
      if ("02" === getStorage("userType")) {
        data.userId = getStorage("userId");
        data.roleId = getStorage("roleId");
      }
      // 过滤掉已毕业、停用的组织
      data.status = "0";
      getStructure(data).then((res) => {
        this.treeList = res.data;
      });
      getStructureTree(getStorage("orgId")).then((res) => {
        this.strTreeList = res.data;
      });
      //性别
      getData("sys_user_sex").then((res) => {
        this.sexList = res.data;
      });

      // 人员类型
      let data2 = {
        typeKey: "org_members",
        pageNum: 1,
        pageSize: 100,
        orgId: localStorage.getItem("orgId"),
      };
      getPersonneTypeList(data2).then((res) => {
        this.typeNameList = res.rows;
        this.typeNameList = this.typeNameList.filter(
          (item) => item.typeValue != 18
        );
      });
    },
  },
  mounted() {
    this.getList();
    this.getTree();
    const taskIds = localStorage.getItem('persontaskIds');
    if (taskIds) {
      this.taskIds = taskIds;
      this.timer = setInterval(this.getProgress, 3000);
    }
  },
};
</script>
<style></style>
<style scoped>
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
</style>
