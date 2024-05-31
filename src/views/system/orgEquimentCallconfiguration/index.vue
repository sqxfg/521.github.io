<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="账号" prop="keyWord ">
        <el-input
          v-model="queryParams.keyWord"
          placeholder="请输入单位名称/单位账号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item prop="pickerVal">
        <el-date-picker
          @change="pickerChange"
          v-model="pickerVal"
          type="daterange"
          value-format="YYYY-MM-DD"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >查询</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
      <el-form-item style="float: right">
        <el-button type="primary" icon="Plus" @click="handleQuery"
          >充值</el-button
        >
      </el-form-item>
    </el-form>

    <el-table
      v-loading="loading"
      :data="callRecordList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column type="index" width="50" align="center" label="序号" />
      <el-table-column label="单位名称" align="center" prop="orgName" />
      <el-table-column label="单位账号" align="center" prop="userName" />
      <el-table-column
        label="设备类型"
        align="center"
        prop="softwareBrandLabel"
      />
      <el-table-column label="单位关系" align="center" prop="orgType" />
      <el-table-column label="设备数量" align="center" prop="equNum">
        <template #default="scope">
          <span
            style="color: #00bfbf; cursor: pointer"
            @click="Equipment(scope.row)"
            >{{ scope.row.equNum }}</span
          >
        </template>
      </el-table-column>
      <el-table-column label="剩余分钟数" align="center" prop="balanceTime" />
      <el-table-column label="使用分钟数" align="center" prop="usedTime" />
      <el-table-column label="总时长" align="center" prop="totalTime" />
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            @click="handleUpdate(scope.row, '1')"
            v-hasPermi="['system:consultant:edit']"
          >
            查看</el-button
          >
          <el-button
            link
            type="primary"
            @click="handleUpdate(scope.row, '2')"
            v-hasPermi="['system:consultant:edit']"
          >
            配置</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page.sync="queryParams.pageNum"
      v-model:limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
    <!-- 设备数量弹窗 -->
    <el-dialog
      :title="title"
      v-model="open"
      width="800px"
      style="text-align: center"
      append-to-body
    >
      <!-- 表格 带边框 -->
      <el-table :data="equPopupList" border>
        <el-table-column label="设备昵称" align="center" prop="equipmentName" />
        <el-table-column
          label="设备名称"
          align="center"
          prop="softwareBrandlabels"
        />
        <el-table-column label="机器标识" align="center" prop="equipmentCode" />
        <el-table-column
          label="识别码"
          align="center"
          prop="zFQY7FsaWOw4CZ8L"
        />
        <el-table-column label="绑定时间" align="center" prop="createTime" />
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import {
  callconfigurationList,
  getequPopupList,
} from "@/api/system/callRecord";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "orgEquipmentCallRecord",
  data() {
    return {
      open: false,
      title: "设备分布",
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      equPopupList: [],
      callRecordList: [],
      pickerVal: "",
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        keyWord: "",
        // orgId: getStorage("orgId"),
        params: { beginTime: undefined, endTime: undefined }, //{beginTime:发布开始时间，endTime：发布结束时间}
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
      orgId: "2a51fbe45380419889a7191ba6bc0422",
    };
  },
  created() {
    this.getList();
  },
  methods: {
    Equipment(row) {
      let data = {
        orgId: row.orgId,
      };
      getequPopupList(this.orgId).then((response) => {
        this.equPopupList = response.rows;
      });
      //   打开弹窗
      this.open = true;
    },
    getList() {
      let that = this;
      that.loading = true;
      callconfigurationList(that.queryParams).then((response) => {
        that.callRecordList = response.rows;
        that.total = response.total;
        that.loading = false;
      });
    },
    pickerChange(val) {
      if (val) {
        this.queryParams.params = {
          beginTime: val[0],
          endTime: val[1],
        };
      } else {
        this.queryParams.params = {
          beginTime: undefined,
          endTime: undefined,
        };
      }
    },
    handleUpdate(row, type) {
      if (type == 1) {
        this.$router.push({
          path: "orgEquimentCallconfigurationDetail",
          query: {
            type: type,
            detail: JSON.stringify(row),
          },
        });
      } else {
        this.$router.push({
          path: "orgEquimentCallconfigurationSet",
          query: {
            type: type,
            detail: JSON.stringify(row),
          },
        });
      }
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = {
        keyWord: "",
        params: { beginTime: undefined, endTime: undefined },
      };
      this.pickerVal = "";
      this.queryParams.pageNum = 1;
      this.getList();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      //   this.ids = selection.map((item) => item.id);
      //   this.single = selection.length !== 1;
      //   this.multiple = !selection.length;
    },
  },
};
</script>
