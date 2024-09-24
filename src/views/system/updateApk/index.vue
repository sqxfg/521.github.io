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
      <el-form-item prop="softwareBrandLabel">
        <el-input
          v-model="queryParams.softwareBrandLabel"
          placeholder="请输入设备名称"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="search">搜索</el-button>
        <el-button icon="refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row :gutter="10" class="mb8" style="margin-top: 10px">
      <el-col :span="1.5">
        <el-button plain type="primary" @click="addApk">更新发版</el-button>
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
          label="序号"
          type="index"
          prop="num"
          :index="indexMethod"
          show-overflow-tooltip
          width="100"
        />
        <el-table-column
          prop="softwareBrandLabel"
          label="设备名称"
          show-overflow-tooltip
        />
        <el-table-column
          prop="updateType"
          label="更新类型"
          show-overflow-tooltip
        />
        <el-table-column
          prop="version"
          label="产品版本号"
          show-overflow-tooltip
        />
        <el-table-column
          prop="apkVersion"
          label="apk版本号"
          show-overflow-tooltip
        />
        <el-table-column
          prop="updateUser"
          label="更新人"
          show-overflow-tooltip
        />
        <el-table-column
          prop="releaseTime"
          label="更新时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="createTime"
          label="上传时间"
          show-overflow-tooltip
        />
        <el-table-column
          prop="current"
          label="版本状态"
          show-overflow-tooltip
        />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="lookDetail(scope.row)"
            >
              查看
            </el-button>
            <!-- <el-button size="small" type="primary" link @click="delectRecord(scope.row.id)">
							删除
						</el-button> -->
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
    <add :showAddApk="showAddApk"></add>
    <detail :showApkDetail="showApkDetail" :rowData="rowData"></detail>
  </div>
</template>

<script>
import { getApkList, deleteApkList } from "@/api/system/apk";
import add from "./components/add.vue";
import detail from "./components/detail.vue";
export default {
  data() {
    return {
      showSearch: true,
      queryParams: {
        softwareBrandLabel: "",
        pageNum: 1,
        pageSize: 10,
      }, //列表接口数据
      total: 0, //列表条数
      tableData: [],
      loading: true,
      showAddApk: false,
      showApkDetail: false,
      rowData: "",
    };
  },
  components: {
    add,
    detail,
  },
  methods: {
    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },
    lookDetail(row) {
      this.showApkDetail = true;
      this.rowData = row;
    },
    addApk() {
      this.showAddApk = true;
    },
    delectRecord(id) {
      this.$modal
        .confirm("是否删除此APK？")
        .then(function () {
          return deleteApkList(id);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    // 表格序号
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },
    getList() {
      this.loading = true;
      getApkList(this.queryParams).then((res) => {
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
