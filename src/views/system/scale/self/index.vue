<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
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
      <el-form-item prop="labelId">
        <el-select v-model="queryParams.labelId" placeholder="请选择标签">
          <el-option
            v-for="item in labelList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          @click="handleBatchShow"
          v-hasPermi="['system:self:update']"
          >批量显示</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          v-hasPermi="['system:self:update']"
          @click="handleBatchHide"
          >批量隐藏</el-button
        >
      </el-col>
    </el-row>
    <el-table
      v-loading="loading"
      :data="scaleList"
      @selection-change="handleSelectionChange"
    >
      <template #empty>
        <div class="empty-box">
          <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
          <p class="noData">暂无数据~</p>
        </div>
      </template>
      <el-table-column type="selection" width="55" align="center" />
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
              <div>{{ scope.row.instruction }}</div>
            </template>
            <template #reference>
              <div class="instructionDiv">{{ scope.row.instruction }}</div>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="量表适合最大年龄" align="center" prop="maxage" />
      <el-table-column label="量表适合最小年龄" align="center" prop="minage" />
      <el-table-column label="量表总分" align="center" prop="scorenum" />
      <el-table-column
        label="操作"
        width="250"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button type="primary" link @click="handleUpdate(scope.row)">{{
            scope.row.isself == "1" ? "隐藏" : "显示"
          }}</el-button>
        </template>
      </el-table-column>
    </el-table>

    <Pagination
      v-show="total > 0"
      :total="total"
      v-model:page.sync="queryParams.pageNum"
      v-model:limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
import {
  listScale,
  selfScaleUpdate,
  getLabelList,
  getLabelListAll,
} from "@/api/system/scale";
export default {
  name: "Scale",
  data() {
    return {
      labelList: [], //量表标签列表
      labelVal: "", //label选择框
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 心理量表管理表格数据
      scaleList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
    };
  },
  created() {
    this.getList();
    this.getLabelList();
  },
  methods: {
    /* 获取量表标签 */
    getLabelList() {
      let data = {
        labelType: "0",
      };
      getLabelListAll(data).then((res) => {
        this.labelList = res.rows;
      });
    },
    /** 查询心理量表管理列表 */
    getList() {
      this.loading = true;
      listScale(this.queryParams).then((response) => {
        this.scaleList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    //批量显示
    handleBatchShow() {
      let ids = this.ids.toString();
      if (!ids) {
        this.$modal.msgError("请选择要显示的数据");
        return false;
      }
      let data = {
        id: ids,
        isself: "1",
      };
      this.selfScaleUpdate(data);
    },
    //批量隐藏
    handleBatchHide() {
      let ids = this.ids.toString();
      if (!ids) {
        this.$modal.msgError("请选择要显示的数据");
        return false;
      }
      let data = {
        id: ids,
        isself: "0",
      };
      this.selfScaleUpdate(data);
    },
    //隐藏显示方法
    selfScaleUpdate(data) {
      selfScaleUpdate(data).then((res) => {
        this.$modal.msgSuccess("修改成功");
        this.getList();
      });
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      const id = row.id;
      const isself = row.isself == "1" ? "0" : "1";
      const data = {
        id: id,
        isself: isself,
      };
      this.selfScaleUpdate(data);
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        this.form.labelId = this.form.labelId.toString();
        if (valid) {
          if (this.form.id != null) {
            console.log(this.form);
            updateScale(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addScale(this.form).then((response) => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除心理量表名为"' + row.name + '"的数据项？')
        .then(function () {
          return delScale(ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "system/scale/export",
        {
          ...this.queryParams,
        },
        `scale_${new Date().getTime()}.xlsx`
      );
    },
  },
};
</script>
<style lang="scss">
.addScaleForm {
  .el-input,
  .el-textarea {
    width: 350px;
  }
}
.instructionDiv {
  width: 200px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
