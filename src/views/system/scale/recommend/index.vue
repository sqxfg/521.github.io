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
          placeholder="请输入组合名称"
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

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          @click="handleAdd"
          v-hasPermi="['system:recommend:add']"
          >添加组合</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          @click="handleDelete"
          v-hasPermi="['system:recommend:remove']"
          >删除</el-button
        >
      </el-col>
    </el-row>
    <el-row>
      <el-table
        v-loading="loading"
        :data="scaleList"
        @selection-change="handleSelectionChange"
        :row-key="getRowKeys"
      >
        <el-table-column
          type="selection"
          width="55"
          align="center"
          :reserve-selection="true"
        />
        <!-- <el-table-column label="" align="center" hidden prop="id" /> -->
        <el-table-column label="组合名称" align="center" prop="name" />
        <el-table-column
          label="同步的客户类型"
          align="center"
          prop="orgnatureLabel"
        >
          <template #default="scope">
            <p v-for="(item, index) in scope.row.orgnatureLabels">{{ item }}</p>
          </template>
        </el-table-column>
        <el-table-column label="场景描述" align="center" prop="detail">
          <template #default="scope">
            <el-popover
              effect="light"
              trigger="hover"
              placement="top"
              width="300"
            >
              <template #default>
                <div>{{ scope.row.detail }}</div>
              </template>
              <template #reference>
                <div class="instructionDiv">{{ scope.row.detail }}</div>
              </template>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column
          label="操作"
          width="250"
          align="center"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <el-button type="primary" link @click="handleBind(scope.row)"
              >绑定量表</el-button
            >
            <el-button type="primary" link @click="handleUpdate(scope.row)"
              >修改</el-button
            >
            <el-button type="primary" link @click="handleDelete(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </el-row>
    <Pagination
      v-if="total > 0"
      :total="total"
      v-model:page.sync="queryParams.pageNum"
      v-model:limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
    <!-- 添加或修改心理量表管理对话框 -->
    <el-drawer
      :title="title"
      v-model="open"
      size="600px"
      modal-class="custom-drawer-modal"
    >
      <el-form
        ref="form"
        class="addRecommendScaleForm"
        :model="form"
        :rules="rules"
        label-width="140px"
      >
        <el-form-item label="组合名称" required prop="name">
          <el-input v-model="form.name" placeholder="请输入组合名称" />
        </el-form-item>
        <el-form-item label="同步的客户类型" prop="orgnature" required>
          <el-select
            multiple
            v-model="form.orgnature"
            class="m-2"
            placeholder="请选择量表标签"
          >
            <el-option
              v-for="item in orgNatureList"
              :key="item.dictValue"
              :label="item.dictLabel"
              :value="item.dictValue"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="场景描述" prop="detail" required>
          <el-input
            v-model="form.detail"
            type="textarea"
            placeholder="请输入内容"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer custom-drawer-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-drawer>
    <bindScale
      v-if="opening"
      v-model:opening="opening"
      v-model:labelId="scaleId"
    >
    </bindScale>
  </div>
</template>

<script>
import {
  getRecommendScaleList,
  getRecommendScale,
  RecommendScaleUpdate,
  addRecommendScale,
  RecommendScaleRemove,
  getLabelList,
} from "@/api/system/scale";
import bindScale from "./bindScale.vue";
import { getDicts } from "@/api/system/dict/data";
export default {
  name: "Scale",
  components: {
    bindScale,
  },
  data() {
    return {
      labelList: [], //量表标签列表
      labelVal: "", //label选择框
      // 遮罩层
      loading: true,
      opening: false,
      scaleId: "",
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
      orgNatureList: [],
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
      rules: {
        name: [
          { required: true, message: "组合名称不能为空", trigger: "blur" },
        ],
        detail: [
          { required: true, message: "场景描述不能为空", trigger: "blur" },
        ],
        orgnature: [
          {
            required: true,
            message: "同步的客户类型不能为空",
            trigger: "blur",
          },
        ],
      },
    };
  },
  created() {
    this.getList();
    this.getLabelList();
    this.getDicts();
  },
  methods: {
    /** 查询心理量表管理列表 */
    getList() {
      this.loading = true;
      getRecommendScaleList(this.queryParams).then((response) => {
        this.scaleList = response.rows;
        this.scaleList.forEach((item, index) => {
          if (item.orgnatureLabel) {
            item.orgnatureLabels = item.orgnatureLabel.split(",");
          }
        });
        this.total = response.total;
        this.loading = false;
      });
    },
    getRowKeys(row) {
      return row.id;
    },
    getDicts() {
      getDicts("org_nature").then((res) => {
        this.orgNatureList = res.data;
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
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        orgnature: null,
        detail: null,
        name: null,
      };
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
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /* 绑定量表 */
    handleBind(row) {
      this.scaleId = row.id;
      this.opening = true;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加量表维护";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id;
      getRecommendScale(id).then((response) => {
        response.data.orgnature = response.data.orgnature.split(",");
        this.form = response.data;
        this.open = true;
        this.title = "修改量表维护";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          this.form.orgnature = this.form.orgnature.toString();
          if (this.form.id != null) {
            console.log(this.form);
            RecommendScaleUpdate(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addRecommendScale(this.form).then((response) => {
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
      if (!ids.length) {
        this.$modal.msgError("请选择要删除的量表");
        return false;
      }
      this.$modal
        .confirm("是否确认删除选中量表？")
        .then(function () {
          return RecommendScaleRemove(ids);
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
.addRecommendScaleForm {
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
