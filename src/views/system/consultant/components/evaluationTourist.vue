<template>
  <div class="app-container">
    <div>
      <el-form
        :model="queryParams"
        ref="queryForm"
        :inline="true"
        class="_form"
        label-width="68px"
      >
        <el-form-item prop="searchValue">
          <el-input
            v-model="queryParams.searchValue"
            placeholder="请输入姓名/手机号"
            class="_input"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="Search" @click="search"
            >搜索</el-button
          >
          <el-button icon="refresh" @click="reset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table
        :data="tableData"
        v-loading="loading"
        style="margin-bottom: 20px"
        border
        stripe
        row-key="userId"
      >
        <el-table-column
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          width="80"
        />
        <el-table-column prop="userName" label="姓名" />
        <el-table-column prop="userName" label="手机号" />
        <el-table-column prop="userName" label="性别" />
        <el-table-column prop="userName" label="出生日期" />
        <el-table-column prop="userName" label="民族" />
        <el-table-column prop="userName" label="测评活动起止时间" />
        <el-table-column prop="userName" label="量表" />
        <el-table-column prop="userName" label="提交时间" />
        <el-table-column prop="userName" label="报告状态" />
        <el-table-column prop="userName" label="预警状态" />
        <el-table-column prop="userName" label="干预状态" />
        <el-table-column label="操作" width="300">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="goDetail(scope.row)"
            >
              预警处理
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              @click="goDetail(scope.row)"
            >
              查看报告
            </el-button>
            <el-button
              size="small"
              type="primary"
              link
              @click="goDetail(scope.row)"
            >
              查看干预记录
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
import { getStorage } from "@/utils/auth";
export default {
  data() {
    return {
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        searchValue: "",
      },
      total: 0, //列表条数
      tableData: [],
      loading: true,
    };
  },

  methods: {
    search() {
      this.getList();
    },

    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },
    tabshandleClick(tab, event) {
      console.log(tab, event);
    },

    // 表格序号
    indexMethod(index) {
      return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
    },

    getList() {
      // this.loading = true
      // getXXXXX(this.queryParams).then(res => {
      //   this.tableData = res.rows
      //   this.total = res.total
      //   setTimeout(() => {
      //     this.loading = false
      //   }, 800)
      // })
    },
  },
  mounted() {
    // this.getList();
    // if (JSON.parse(this.$route.query.tableCheckedVal)) {
    //   this.tableCheckedVal = JSON.parse(this.$route.query.tableCheckedVal);
    // }
  },
};
</script>
<style scoped></style>
