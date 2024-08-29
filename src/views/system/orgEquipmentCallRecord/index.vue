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
      <el-form-item label="机器标识" prop="equipmentCode ">
        <el-input
          v-model="queryParams.equipmentCode"
          placeholder="请输入机器标识"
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
      <el-table-column label="机器标识" align="center" prop="equipmentCode" />
      <el-table-column label="设备昵称" align="center" prop="equipmentName" />
      <el-table-column
        label="接听方式"
        align="center"
        prop="answeringModeLabel"
      />
      <el-table-column label="通话开始时间" align="center" prop="startTime" />
      <el-table-column label="通话结束时间" align="center" prop="endTime" />
      <el-table-column label="通话时长" align="center" prop="callDuration" />
      <el-table-column label="总时长" align="center" prop="callDuration" />
      <el-table-column label="接听人" align="center" prop="answerPerson" />
      <el-table-column label="拨打人" align="center" prop="callPerson" />
      <!-- <el-table-column label="通话文件" align="center" prop="fileUrl" /> -->
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page.sync="queryParams.pageNum"
      v-model:limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
import { callRecordList } from "@/api/system/callRecord";
import useUserStore from "@/store/modules/user";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "orgEquipmentCallRecord",
  data() {
    return {
      adminStatus: "",
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      callRecordList: [],
      pickerVal: "",
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        keyWord: "",
        equipmentCode: "",
        params: { beginTime: undefined, endTime: undefined }, //{beginTime:发布开始时间，endTime：发布结束时间}
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  created() {
    this.adminStatus = computed(() => useUserStore().adminStatus).value;
    if (!this.adminStatus) {
      this.queryParams.orgId = getStorage("orgId");
    }
    this.getList();
  },
  methods: {
    getList() {
      let that = this;
      that.loading = true;
      callRecordList(that.queryParams).then((response) => {
        console.log(response, "response");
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
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = {
        keyWord: "",
        equipmentCode: "",
        params: { beginTime: undefined, endTime: undefined },
      };
      if (!this.adminStatus) {
        this.queryParams.orgId = getStorage("orgId");
      }
      this.pickerVal = "";
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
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
