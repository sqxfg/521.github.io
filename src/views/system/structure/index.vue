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
      <el-form-item prop="strName">
        <el-input v-model="queryParams.strName" placeholder="请输入组织名称" />
      </el-form-item>
      <el-form-item prop="typeName">
        <el-select placeholder="请选择组织类型" v-model="queryParams.typeName">
          <el-option
            :label="item.typeName"
            v-show="item.typeName"
            :value="item.typeName"
            v-for="(item, index) of architectureList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="status">
        <el-select
          placeholder="请选择状态"
          v-model="queryParams.status"
          style="width: 120px"
        >
          <el-option label="正常" value="0" />
          <el-option label="已毕业" value="2" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          class=""
          type="primary"
          plain
          @click="add('', '0')"
          v-hasPermi="['system:structure:add']"
          >添加组织</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          :class="visActive == '3' ? 'tagbtn' : ''"
          type="primary"
          plain
          class="progress-button"
          @click="importVal"
          >导入组织
          <span v-if="showRedDot" class="red-dot"></span>
          </el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button class=" " type="warning" plain @click="add('', '3')"
          >编辑组织类型</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          class=" "
          v-hasPermi="['system:structure:batchAdd']"
          type="warning"
          plain
          @click="add('', '4')"
          >批量添加组织</el-button
        >
      </el-col>
      <el-col      v-if="stage==3||stage==4||stage==5"  :span="1.5">
        <el-button
          class=" "
     
          v-hasPermi="['system:structure:graduate']"
          type="primary"
          plain
          @click="upgrade(0)"
          >毕业</el-button
        >
      </el-col>
      <el-col            v-if="stage==0||stage==1||stage==2||stage==6||stage==7||stage==8"  :span="1.5">
        <el-button
          class=" "

          v-hasPermi="['system:structure:upgrade']"
          type="primary"
          plain
          @click="upgrade(1)"
          >年度升级</el-button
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
        row-key="strId"
        style="width: 100%; margin-bottom: 20px"
        border
        stripe
        ref="table"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        :expand-row-keys="expandRowKeys"
      >
        <el-table-column
          prop="strName"
          label="组织名称"
          show-overflow-tooltip
        />
        <el-table-column prop="strType" label="组织类型" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.superiorsId === '0'">
              {{ scope.row.strType }}
            </div>
            <div
              v-if="scope.row.superiorsId !== '0'"
              v-for="(item, index) in architectureList"  
            >
              <div v-if="item.typeValue == scope.row.strType">
                {{ item.typeName }}
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.status == 0">正常</div>
            <div v-if="scope.row.status == 2">已毕业</div>
          </template>
        </el-table-column>
        <el-table-column
          prop="grade"
          label="年级信息"
          v-if="this.orgNature === '0'"
          show-overflow-tooltip
        />
        <!-- <el-table-column
          prop="visitorNum"
          label="人员数量"
          show-overflow-tooltip
        /> -->
        <el-table-column prop="headUser" label="负责人" show-overflow-tooltip>
          <template #default="scope">
            <div v-if="scope.row.headUser != null">
              {{ scope.row.headUserName }}
            </div>
            <div
              v-if="
                scope.row.level != '0' &&
                scope.row.status === '0' &&
                scope.row.headUser == null
              "
            >
              <el-button
                size="small"
                type="warning"
                link
                @click="add(scope.row, '1')"
                v-hasPermi="['system:structure:add']"
                >请设置负责人</el-button
              >
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="300">
          <template #default="scope">
            <div
              v-if="scope.row.superiorsId !== '0' && scope.row.status === '0'"
            >
              <!-- v-hasPermi="['system:structure:add']" -->
              <el-button
                size="small"
                type="primary"
                link
                @click="add(scope.row, '2')"
                v-hasPermi="['system:structure:add']"
                >添加下级
              </el-button>
              <!-- v-hasPermi="['system:structure:edit']" -->
              <el-button
                size="small"
                type="primary"
                link
                @click="add(scope.row, '1')"
                v-hasPermi="['system:structure:edit']"
                >编辑
              </el-button>
              <!-- v-hasPermi="['system:structure:remove']" -->
              <el-button
                size="small"
                type="primary"
                link
                @click="delect(scope.row)"
                v-if="scope.row.upgrade === '1'"
                v-hasPermi="['system:structure:remove']"
                >删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <addOrg :rightDrawer="rightDrawer" ref="addOrg" :type="type" :row="row">
    </addOrg>
    <importDialog
      v-model:outerVisible="openImportDialog"
      ref="ImportDialogRef"
      :action="actionUrl"
      :downLoadUrl="downLoadUrl"
      @childEvent="getList"
      :upload="uploadData"
      :BtnText="importTitle"
    >
    </importDialog>
  </div>
</template>

<script>
import { selectUpgradeStructureList, upgrade } from "@/api/system/structure";

import { getStorage, getTenantName, getToken } from "@/utils/auth";
import { getStructure, structureType,getImportProcess } from "@/api/system/structure";
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import addOrg from "./components/add";
import Dialog from "./components/Dialog";
import { ElMessageBox } from "element-plus";
import importDialog from "@/components/importDialog.vue";
export default {
  data() {
    return {
      showRedDot: false, // 是否显示红点
      timer:null,
      taskIds: null,
      stage:'',
      expandRowKeys: [],
      showSearch: true,
      dialogVisible: false,
      tableData: [],
      rightDrawer: false,
      dialogData: {}, //对话框内容
      type: "",
      row: "",
      loading: true,
      // 单位性质
      orgNature: "",

      // 导入
      openImportDialog: false,
      importTitle: "导入组织",
      uploadData: {
        // 是否显示弹出层（用户导入）
        open: false,
        // 弹出层标题（用户导入）
        title: "",
        // 是否禁用上传
        isUploading: false,
        // 是否更新已经存在的用户数据
        updateSupport: 0,
        // 设置上传的请求头部
        headers: {
          Authorization: "Bearer " + getToken(),
          Tenantname: getTenantName(),
        },
        // 上传的地址
        url:
          import.meta.env.VITE_APP_BASE_API +
          "/system/structure/importData/" +
          getStorage("orgId"),
      },
      actionUrl:
        import.meta.env.VITE_APP_BASE_API +
        "/system/structure/importData/" +
        getStorage("orgId"),
      downLoadUrl: "system/structure/importTemplate", //模板下载地址
      architectureList: [],
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        typeName: "",
        strName: "",
        visActive: "",
      }, //列表接口数据
    };
  },
  components: {
    importDialog,
    UniversalTitle,
    addOrg,
    Dialog,
  },

  methods: {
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
    getFirstNodeKeys(data) {
      let keys = [];
      if (!data || data.length == 0) {
        return keys;
      }
      keys.push(data[0].strId);
      return keys;
    },

    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();

      this.getList();
    },

    upgrade(type){
  
      

            const today = new Date();
      const month = today.getMonth() + 1; // 获取当前月份，+1 是因为 getMonth() 返回的月份是从 0 开始的
      if (month >= 8 && month <= 12) {
        selectUpgradeStructureList().then(res=>{
        if (res.code === 200) {
          if(type==1){

this.$router.push({
        path: "/orgAuthority/updataGrade",
      });

}else{
this.$router.push({
        path: "/orgAuthority/graduate",
      });

}
        }else{
          this.$message({
            type: "error",
            message: res.message,
          });
        }
      }).catch(error => {
        console.error('Error fetching upgrade structure list:', error);
      })

    
      }else{
        const typeGrade=type==1?'年度升级':'毕业';

        this.$alert('当前不在年度升级时间范围内，请于8月01号至12月31号期间进行'+typeGrade+'操作', '提示', {
          confirmButtonText: '确定',
          callback: action => {
            return
          }
        });
      }
   
    },
    // 导入
    importVal() {
      //   this.openImportDialog = true;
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
       sessionStorage.removeItem('taskIds');
        this.$router.push({
          path: "ImportOrg",
        });
      }
    },
    //列表操作栏
    delect(val) {
      this.dialogVisible = true;
      if (true) {
        this.dialogData = {
          dialogTitle: "数据删除",
          dialogContent: `你是否要删除${val.strName}，删除后该单位数据将清空，不可恢复。您是否要进行删除？ `,
          btnContent: "删除",
          strId: val.strId,
        };
        return false;
      }
      this.dialogData = {
        dialogTitle: "数据删除",
        dialogContent:
          "该组织下存在人员信息无法删除，请先清除该组织下的人员信息",
        btnContent: "知道了",
        hiddenCancel: true,
      };
    },
    add(row, type) {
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

    getList() {
      this.loading = true;
      this.orgNature = getStorage("orgNature");
      this.queryParams.orgId = getStorage("orgId");
      if ("02" === getStorage("userType")) {
        this.queryParams.userId = getStorage("userId");
        this.queryParams.roleId = getStorage("roleId");
      }
      getStructure(this.queryParams).then((res) => {
        this.tableData = res.data?res.data:[];
        setTimeout(() => {
          this.loading = false;
        }, 800);
        this.expandRowKeys = this.getFirstNodeKeys(this.tableData);

      });
    },
    getArchitecture() {
      //组织类型
      let data = {
        orgId: getStorage("orgId"),
      };
      structureType(data).then((res) => {
        this.$nextTick(() => {
          this.architectureList = res.data;
        });
      });
    },
  },

  mounted() {
   this.stage = getStorage("stage")!='' ? getStorage("stage") : "-1";
   console.log(this.stage==0)
    this.visActive = getStorage("visActive") || "";
    this.getArchitecture();
    this.getList();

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
  },
};
</script>

<style scoped>
/* ------------------------- */
/* :deep(.is-text) {
		width: 40px !important;
	} */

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
  margin-bottom: 0px !important;
}

._icon {
  width: 60px;
  height: 40px;
  margin-left: 20px;
  z-index: 2031;
  text-align: center;
  line-height: 40px;
  border: 1px solid #000;
  cursor: pointer;
  margin-top: 10px;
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
.tagbtn::after {
  /* 红色小圆点 */
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  background-color: #ff0000;
  border-radius: 50%;
  vertical-align: middle;
  margin-left: 10px;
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
