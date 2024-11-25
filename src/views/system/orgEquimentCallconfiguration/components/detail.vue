<template>
  <div class="app-container">
    <backTop backTitle="查看"></backTop>
    <div style="padding: 15px">
      <div class="top">
        <UniversalTitle :Title="'信息详情'"></UniversalTitle>
      </div>
      <el-descriptions class="el-descriptions-style" border column="2">
        <div v-for="item of labelList">
          <el-descriptions-item :label="item.label + '：'" v-if="item.value">
            {{ item.value }}
          </el-descriptions-item>
        </div>
      </el-descriptions>
      <!-- <div class="flex-box">
        <div class="flex-item">
          <span>单位名称：</span>
          <span>{{ formVal.orgName }}</span>
        </div>
        <div class="flex-item">
          <span>单位账号：</span>
          <span>{{ formVal.userName }}</span>
        </div>
        <div class="flex-item">
          <span>联系人姓名：</span>
          <span>{{ formVal.nickName }}</span>
        </div>
        <div class="flex-item">
          <span>设备名称：</span>
          <span>{{ formVal.softwareBrandLabel }}</span>
        </div>
        <div class="flex-item">
          <span>设备数量：</span>
          <span>{{ formVal.equNum }}</span>
        </div>
        <div class="flex-item">
          <span>单位关系：</span>
          <span>{{ formVal.orgType }}</span>
        </div>
        <div class="flex-item">
          <span>总时长：</span>
          <span>{{ formVal.totalTime }}</span>
        </div>
        <div class="flex-item">
          <span>使用分钟数：</span>
          <span>{{ formVal.usedTime }}</span>
        </div>
        <div class="flex-item">
          <span>剩余分钟数：</span>
          <span>{{ formVal.balanceTime }}</span>
        </div>
      </div> -->
      <el-form
        style="margin-top: 40px"
        :model="queryParams"
        ref="queryForm"
        :inline="true"
        v-show="showSearch"
        label-width="68px"
      >
        <el-form-item label="" prop="nickCode">
          <el-input
            v-model="queryParams.nickCode"
            placeholder="请输入设备昵称/机器标识"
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
          <el-button
            type="warning"
            plain
            icon="Download"
            @click="handleExport"
            v-hasPermi="['monitor:job:export']"
            >数据导出</el-button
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
        <el-table-column label="设备昵称" align="center" prop="equipmentName" />
        <el-table-column label="机器标识" align="center" prop="equipmentCode" />
        <el-table-column label="通话开始时间" align="center" prop="startTime" />
        <el-table-column label="通话结束时间" align="center" prop="endTime" />
        <el-table-column label="通话时长" align="center" prop="callDuration" />
        <el-table-column label="接听人" align="center" prop="answerPerson" />
        <el-table-column label="拨打人" align="center" prop="callPerson" />
        <!-- <el-table-column label="通话文件" align="center" prop="fileUrl " /> -->
      </el-table>

      <pagination
        v-show="total > 0"
        :total="total"
        v-model:page.sync="queryParams.pageNum"
        v-model:limit.sync="queryParams.pageSize"
        @pagination="getList"
      />
    </div>
  </div>
</template>

<script>
import { callRecordList } from "@/api/system/callRecord";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "orgEquipmentCallRecord",
  data() {
    return {
      labelList: [],
      formVal: {},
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
        nickCode: "",
        // orgId: getStorage("orgId"),
        params: { beginTime: undefined, endTime: undefined }, //{beginTime:发布开始时间，endTime：发布结束时间}
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  mounted() {
    this.formVal = JSON.parse(this.$route.query.detail);
    console.log(this.formVal, "this.formVal");
    let arr = [
      {
        label: "单位名称",
        value: this.formVal.orgName,
      },
      {
        label: "单位账号",
        value: this.formVal.userName,
      },
      {
        label: "联系人姓名",
        value: this.formVal.nickName,
      },
      {
        label: "设备名称",
        value: this.formVal.softwareBrandLabel,
      },
      {
        label: "设备数量",
        value: this.formVal.equNum,
      },
      {
        label: "单位关系",
        value: this.formVal.orgType,
      },
      {
        label: "总时长",
        value: this.formVal.totalTime,
      },
      {
        label: "使用分钟数",
        value: this.formVal.usedTime,
      },
      {
        label: "剩余分钟数",
        value: this.formVal.balanceTime,
      },
    ];
    this.labelList = arr;
    this.getList();
  },
  methods: {
    /** 导出按钮操作 */
    handleExport() {
      this.queryParams.orgId = this.formVal.orgId;
      this.download(
        "system/orgEquipmentCallRecord/export",
        {
          ...this.queryParams,
        },
        `org_equipment_call_record_${new Date().getTime()}.xlsx`
      ).then((response) => {
        console.log(response, "response");
      });
    },
    getList() {
      let that = this;
      that.loading = true;
      that.queryParams.orgId = that.formVal.orgId;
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
    handleUpdate(row, type) {
      console.log(row, type);
      this.$router.push({
        path: "detailOrgEquimentCallconfiguration",
        query: {
          type: type,
          detail: JSON.stringify(row),
        },
      });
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
        nickCode: "",
        params: { beginTime: undefined, endTime: undefined },
      };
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
<style scoped>
.app-container {
  padding: 0;
}
.top {
  display: flex;
  align-items: center;
  padding: 20px;
  .span {
    width: 10px;
    height: 24px;
    background-color: #00bfbf;
  }
  .title {
    width: 280px;
    margin-left: 10px;
    font-size: 20px;
  }
}
.flex-box {
  display: flex;
  flex-direction: row;
  width: 100%;
  flex-wrap: wrap;
  .flex-item {
    width: 20%;
    padding: 20px;
    margin-bottom: 20px;
  }
}
</style>
