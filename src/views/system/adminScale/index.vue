<template>
  <div class="app-container">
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
        <el-button type="primary" plain @click="handleAdd">添加量表</el-button>
      </el-col>
      <!-- <el-col :span="1.5">
				<el-button type="danger" plain @click="handleDelete" v-hasPermi="['system:scale:remove']">删除</el-button>
			</el-col> -->
      <!-- <el-col :span="1.5">
				<el-button type="warning" plain  @click="handleExport"
					v-hasPermi="['system:scale:export']">导出</el-button>
			</el-col> -->
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          @click="handleImport"
          v-hasPermi="['system:scale:export']"
          >导入量表</el-button
        >
      </el-col>
      <!-- <el-col :span="1.5">
				<el-button type="danger" plain @click="handleRefresh"
					v-hasPermi="['system:scale:refresh']">刷新缓存</el-button>
			</el-col> -->
    </el-row>
    <el-row>
      <el-table
        v-loading="loading"
        :data="scaleList"
        @selection-change="handleSelectionChange"
        :row-key="getRowKeys"
      >
        <template #empty>
          <div class="empty-box">
            <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
            <p class="noData">暂无数据~</p>
          </div>
        </template>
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
        <el-table-column label="状态" align="center" prop="status">
          <template #default="scope">
            <p v-show="scope.row.status == '0'">未发布</p>
            <p v-show="scope.row.status == '1'">已发布</p>
            <p v-show="scope.row.status == '2'">已撤回</p>
          </template>
        </el-table-column>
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
            <el-button
              type="primary"
              size="small"
              link
              @click="handleLook(scope.row)"
              >查看</el-button
            >

            <el-button
              type="primary"
              size="small"
              link
              @click="handleUpdate(scope.row)"
              >修改</el-button
            >
            <el-dropdown size="small">
              <el-button size="small" type="primary" class="ellipsis" link
                >• • •</el-button
              >
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item
                    v-if="scope.row.status == '1'"
                    @click="handleStatus(scope.row)"
                    >撤回</el-dropdown-item
                  >
                  <el-dropdown-item v-else @click="handleStatus(scope.row)"
                    >发布
                  </el-dropdown-item>
                  <el-dropdown-item @click="handleDelete(scope.row)"
                    >删除
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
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
    <!-- 添加或修改心理量表管理对话框 -->
    <el-drawer
      :title="title"
      v-model="open"
      class="el-drawer-pr"
      size="25%"
      modal-class="custom-drawer-modal"
    >
      <div class="el-drawer-line"></div>
      <el-form
        ref="form"
        class="el-form-height"
        :model="form"
        :rules="addformRules"
        label-width="155px"
      >
        <el-form-item label="量表名称 :" required prop="name">
          <el-input
            v-model="form.name"
            placeholder="请输入量表名称"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="量表标签 :" prop="labelId" required>
          <el-select
            multiple
            v-model="form.labelId"
            placeholder="请选择量表标签"
            class="m-2 el-drawer-input-width"
          >
            <el-option
              v-for="item in labelList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="量表介绍 :" prop="instruction" required>
          <el-input
            v-model="form.instruction"
            type="textarea"
            placeholder="请输入内容"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="量表指导语 :" prop="introduce" required>
          <el-input
            v-model="form.introduce"
            type="textarea"
            placeholder="请输入内容"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="阅读须知 :" prop="readingnotes" required>
          <el-input
            v-model="form.readingnotes"
            type="textarea"
            placeholder="请输入内容"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="量表说明 :" prop="scaleexplain" required>
          <el-input
            v-model="form.scaleexplain"
            type="textarea"
            placeholder="请输入是否删除"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="量表适合最小年龄 :" prop="minage" required>
          <el-input
            v-model="form.minage"
            type="number"
            placeholder="请输入量表适合最小年龄"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="量表适合最大年龄 :" prop="maxage" required>
          <el-input
            v-model="form.maxage"
            type="number"
            placeholder="请输入量表适合最大年龄"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="量表字典 :" prop="typevalue">
          <el-input
            v-model="form.typevalue"
            placeholder="请输入量表字典"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="量表总分设置 :" prop="scorenum" required>
          <el-input
            v-model="form.scorenum"
            placeholder="请输入量表字典"
            class="el-drawer-input-width"
          />
        </el-form-item>
        <el-form-item label="量表类型 :" prop="scaletype">
          <el-select
            v-model="form.scaletype"
            placeholder="请选择量表类型"
            class="m-2 el-drawer-input-width"
          >
            <el-option label="总分量表" value="0" />
            <el-option label="平均分量表" value="1" />
          </el-select>
        </el-form-item>
        <el-form-item label="是否为预警量表 :" prop="iswarning" required>
          <el-radio-group v-model="form.iswarning" class="ml-4">
            <el-radio-button label="0" size="large">是</el-radio-button>
            <el-radio-button label="1" size="large">否</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否为总分类型量表 :" prop="istotalscore" required>
          <el-radio-group v-model="form.istotalscore" class="ml-4">
            <el-radio-button label="0" size="large">是</el-radio-button>
            <el-radio-button label="1" size="large">否</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否为效度量表 :" prop="isvalid" required>
          <!-- <el-input v-model="form.isvalid" placeholder="请输入0:有效度1：没有效度" /> -->
          <el-radio-group v-model="form.isvalid" class="ml-4">
            <el-radio-button label="0" size="large">是</el-radio-button>
            <el-radio-button label="1" size="large">否</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <div slot="footer" class="el-drawer-btns">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-drawer>
    <importDialog
      v-if="openImportDialog"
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
import {
  listScale,
  getScale,
  delScale,
  addScale,
  updateScale,
  getLabelList,
  getLabelListAll,
  refreshCache,
} from "@/api/system/scale";
import importDialog from "@/components/importDialog";
import { getToken, getTenantName } from "@/utils/auth";
export default {
  name: "Scale",
  components: {
    importDialog,
  },
  data() {
    return {
      labelList: [], //量表标签列表
      labelVal: "", //label选择框
      // 遮罩层
      loading: true,
      openImportDialog: false,
      importTitle: "导入量表",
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
        url: import.meta.env.VITE_APP_BASE_API + "/system/scale/importData",
      },
      actionUrl: import.meta.env.VITE_APP_BASE_API + "/system/scale/importData",
      downLoadUrl: "system/scale/importTemplate", //模板下载地址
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
        labelId: undefined,
      },
      // 表单参数
      form: {},
      // 表单校验
      addformRules: {
        name: [
          {
            required: true,
            message: "量表名称不能为空",
            trigger: "blur",
          },
        ],
        labelId: [
          {
            required: true,
            message: "量表标签不能为空",
            trigger: "blur",
          },
        ],
        instruction: [
          {
            required: true,
            message: "量表介绍不能为空",
            trigger: "blur",
          },
        ],
        introduce: [
          {
            required: true,
            message: "量表指导语不能为空",
            trigger: "blur",
          },
        ],
        readingnotes: [
          {
            required: true,
            message: "阅读须知不能为空",
            trigger: "blur",
          },
        ],
        scaleexplain: [
          {
            required: true,
            message: "量表说明不能为空",
            trigger: "blur",
          },
        ],
        minage: [
          {
            required: true,
            message: "不能为空",
            trigger: "blur",
          },
        ],
        maxage: [
          {
            required: true,
            message: "不能为空",
            trigger: "blur",
          },
        ],
        scorenum: [
          {
            required: true,
            message: "总分设置不能为空",
            trigger: "blur",
          },
        ],

        iswarning: [
          {
            required: true,
            message: "请选择",
            trigger: "blur",
          },
        ],
        istotalscore: [
          {
            required: true,
            message: "请选择",
            trigger: "blur",
          },
        ],
        isvalid: [
          {
            required: true,
            message: "请选择",
            trigger: "blur",
          },
        ],
      },
    };
  },
  created() {
    this.getList();
    this.getLabelList();
  },
  methods: {
    /* handleChangeChild(outerVisible){
				this.getList();
			}, */
    getRowKeys(row) {
      return row.id;
    },
    /** 查询心理量表管理列表 */
    getList() {
      this.$nextTick(() => {
        console.log(this.queryParams);
        this.loading = true;
        listScale(this.queryParams).then((response) => {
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
      getLabelListAll(data).then((res) => {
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
    handleRefresh() {
      refreshCache().then((res) => {
        this.$modal.msgSuccess(res.msg);
      });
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
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /* 查看详情按钮 */
    handleLook(row) {
      const tableId = row.id;
      this.$router.push({
        path: "scaleInfo",
        query: {
          id: tableId,
          addtag: "1",
        },
      });
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加心理量表管理";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getScale(id).then((response) => {
        response.data.labelId = response.data.labelId.split(",");
        this.form = response.data;
        this.open = true;
        this.title = "修改心理量表管理";
      });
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
      if (!ids.length) {
        this.$modal.msgError("请选择要删除的量表");
        return false;
      }
      this.$modal
        .confirm("是否确认删除选中量表？")
        .then(function () {
          return delScale(ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /* 导入按钮操作 */
    handleImport() {
      this.openImportDialog = true;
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
.ellipsis {
  margin: 3px 0 0 12px;
}

.instructionDiv {
  width: 200px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
