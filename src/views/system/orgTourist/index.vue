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
      <el-form-item prop="visitorName">
        <el-input v-model="queryParams.visitorName" placeholder="请输入姓名" />
      </el-form-item>
      <el-form-item prop="phonenumber">
        <el-input
          v-model="queryParams.phonenumber"
          placeholder="请输入手机号"
        />
      </el-form-item>
      <el-form-item prop="sex">
        <el-select placeholder="请选择性别" v-model="queryParams.sex">
          <el-option
            :label="item.dictLabel"
            :value="item.dictValue"
            v-for="(item, index) of sexList"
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
        <el-button class="_btn" type="warning" plain @click="importVal"
          >导出人员数据</el-button
        >
      </el-col>
      <right-toolbar
        v-model:showSearch="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>
    <div>
      <el-table
        v-loading="loading"
        :data="tableData"
        style="width: 100%; margin-bottom: 20px"
        row-key="visitorId"
        border
        stripe
        ref="TABLE"
        @select="selectVal"
        @select-all="getSelectAllVal"
      >
        <el-table-column type="selection" width="55" reserve-selection />
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          show-overflow-tooltip
          width="100"
        />
        <el-table-column
          prop="visitorName"
          label="姓名"
          show-overflow-tooltip
        />
        <el-table-column
          prop="phonenumber"
          label="手机号"
          show-overflow-tooltip
        />
        <el-table-column prop="sex" label="性别" show-overflow-tooltip>
          <template #default="scope">
            <div v-for="item of sexList">
              <div v-if="scope.row.sex == item.dictValue">
                {{ item.dictLabel }}
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          prop="birthday"
          label="出生日期"
          show-overflow-tooltip
        />
        <el-table-column
          prop="createTime"
          label="创建时间"
          show-overflow-tooltip
        />
      </el-table>
      <pagination
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
    </div>
    <div v-if="showShadow" class="shadow">
      <el-button type="primary" link
        >游客功能已关闭，如需使用请在 “人员名册 - 设置 - 游客模块设置”
        中打开~</el-button
      >
    </div>
  </div>
</template>

<script>
import { getToken, getTenantName, getStorage } from "@/utils/auth";
import { getOrgTourist } from "@/api/system/orgVisitor";

import { getData } from "@/api/dictionaryTable";

export default {
  data() {
    return {
      showSearch: true,
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        visitorName: "",
        phonenumber: "",
        sex: "",
        dateRange: "",
      }, //列表接口数据
      total: 0, //列表条数
      tableCheckedVal: [],
      loading: true,
      sexList: [],
      tableData: [],
      showShadow: false,
    };
  },

  methods: {
    userDetail(row) {
      this.$router.push({
        path: "individualReport",
        query: {
          taskId: row.taskId,
          visitorId: row.orgTaskTester[0].visId,
          templateId: row.templateId,
          scaleIds: row.scaleId,
        },
      });
    },
    importVal(e) {
      let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";
      let data = {
        visitorId: this.tableCheckedVal.join(","),
        orgId: getStorage("orgId"),
      };
      this.download(
        "system/orgTourist/export",
        {
          ...data,
        },
        `游客人员列表${str}.xlsx`
      ).then((res) => {
        this.$refs.TABLE.clearSelection();
      });
    },
    search() {
      if (this.queryParams.strId) {
        this.queryParams.strId = this.queryParams.strId.slice(-1).join(",");
      }
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.createTime = "";
      this.getList();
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
        val.forEach((item) => {
          this.tableCheckedVal.push(item.visitorId);
        });
      }
      console.log(this.tableCheckedVal, "this.tableCheckedVal");
    },
    //序号Index 翻页递增  currentPage 当前页, pagesize 当前页显示条数
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },

    getList() {
      this.loading = true;
      this.queryParams.orgId = getStorage("orgId");
      console.log(this.queryParams.dateRange, "this.queryParams.dateRange");
      getOrgTourist(
        this.addDateRange(this.queryParams, this.queryParams.dateRange)
      ).then((res) => {
        this.tableData = res.rows;
        this.total = res.total;
        setTimeout(() => {
          this.loading = false;
        }, 800);
        this.$nextTick(() => {
          console.log(
            this.tableCheckedVal,
            "this.tableCheckedValthis.tableCheckedVal"
          );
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
  },
  mounted() {
    if (getStorage("touristTask") == "1") {
      this.loading = false;
      this.showShadow = true;
    } else {
      this.getList();
    }
    //性别
    getData("sys_user_sex").then((res) => {
      this.sexList = res.data;
    });
  },
};
</script>

<style scoped>
.shadow {
  width: calc(100% - 180px);
  height: 100%;
  background-color: #000;
  opacity: 0.5;
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  right: 0%;
  z-index: 999;
  font-size: 25px;
}

.ellipsis {
  margin: 3px 0 0 12px;
}

/* ------------------------- */
:deep(.is-text) {
  width: 40px !important;
}

:deep(.asterisk-left) {
  margin-top: 10px !important;
}

/* 	:deep(.el-dialog:not(.is-fullscreen)) {
		margin-top: 30vh !important;
	}
 */
.closeBtn {
  width: 15px;
  height: 15px;
  line-height: 11px;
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

.btn_position {
  position: absolute;
  right: 4%;
  margin-top: 10px;
}

.el-form-item {
  margin-bottom: 0px !important;
  margin-top: 20px;
  align-items: center;
}

:deep(.el-form-item__content) {
  margin-left: 0px !important;
}

._more {
  color: #00bfbf;
}

._pointer {
  cursor: pointer;
}
</style>
