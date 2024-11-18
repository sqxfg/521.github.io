<template>
  <div>
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
      @submit.native.prevent
    >
      <el-form-item prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入量表名称"
          clearable
          @keyup.enter="handleQuery"
          style="width: 200px"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>
    <el-row>
      <el-table v-loading="loading" :data="scaleList" :row-key="getRowKeys">
        <el-table-column
          type="selection"
          width="55"
          align="center"
          :reserve-selection="true"
        />
        <!-- <el-table-column label="" align="center" hidden prop="id" /> -->
        <el-table-column label="量表名称" align="center" prop="name" />
        <el-table-column label="量表标签" align="center" prop="labelName" />
        <el-table-column label="量表介绍" align="center" prop="instruction">
          <template #default="scope">
            <el-popover
              effect="light"
              trigger="hover"
              placement="top"
              width="300"
            >
              <template #default>
                <div v-html="scope.row.instruction"></div>
              </template>
              <template #reference>
                <div
                  class="instructionDiv"
                  v-html="scope.row.instruction"
                ></div>
              </template>
            </el-popover>
          </template>
        </el-table-column>

        <el-table-column label="发布单位" align="center" prop="orgName" />
        <el-table-column
          label="量表适合最大年龄"
          align="center"
          prop="maxage"
        />
        <el-table-column
          label="量表适合最小年龄"
          align="center"
          prop="minage"
        />
        <el-table-column label="量表总分" align="center" prop="scorenum" />
        <el-table-column
          label="操作"
          width="250"
          align="center"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <el-button type="primary" link @click="handleLook(scope.row)"
              >查看</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <pagination
      v-show="total > 0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
import {
  orgListScale_left,
  getScale,
  delScale,
  addScale,
  updateScale,
  getLabelList,
  refreshCache,
} from "@/api/system/scale";
import { getToken, getStorage } from "@/utils/auth";
export default {
  name: "Scale",

  data() {
    return {
      labelList: [], //量表标签列表
      // 遮罩层
      loading: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 心理量表管理表格数据
      scaleList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
      },
      // 表单参数
      form: {},
    };
  },
  created() {
    this.getList();
    this.getLabelList();
  },
  methods: {
    getRowKeys(row) {
      return row.id;
    },
    /* 查看详情按钮 */
    handleLook(row) {
      const tableId = row.id;
      this.$router.push({
        path: "scaleInfo",
        query: {
          id: tableId,
          addtag: row.addtag,
        },
      });
    },
    /** 查询心理量表管理列表 */
    getList() {
      this.$nextTick(() => {
        this.queryParams.addtag = "1";
        this.queryParams.orgId = getStorage("orgId");
        this.loading = true;
        orgListScale_left(this.queryParams).then((response) => {
          this.scaleList = response.rows;
          this.total = response.total;
          this.loading = false;
        });
      });
    },
    /* 获取量表标签 */
    getLabelList() {
      let data = {
        labelType: "0",
      };
      getLabelList(data).then((res) => {
        this.labelList = res.rows;
      });
    },
    // 取消按钮
    cancel() {
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        labelId: null,
        createTime: null,
        createBy: null,
        instruction: null,
        introduce: null,
        readingnotes: null,
        delFlag: null,
        islookresult: null,
        updateTime: null,
        name: null,
        remarks: null,
        typevalue: null,
        maxage: null,
        minage: null,
        image: null,
        updateBy: null,
        scorenum: null,
        scaleexplain: null,
        iswarning: null,
        istotalscore: null,
        isvalid: null,
        addtag: null,
        orgId: null,
        status: null,
        scaletype: null,
        isself: null,
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },

    /* 量表的撤回发布 */
    handleStatus(e) {
      this.form.id = e.id;
      if (e.status == "1") {
        this.form.status = "2";
      } else {
        this.form.status = "1";
      }
      updateScale(this.form).then((res) => {
        this.$modal.msgSuccess("修改成功");
        this.getList();
      });
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
  },
};
</script>
<style lang="scss">
.instructionDiv {
  width: 200px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
