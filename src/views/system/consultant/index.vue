<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item label="账号" prop="account">
        <el-input
          v-model="queryParams.account"
          placeholder="请输入账号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="姓名" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入姓名"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="岗位" prop="post">
        <el-select
          v-model="queryParams.post"
          placeholder="请选择岗位"
          clearable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in postList"
            :key="item.dictValue"
            :label="item.dictLabel"
            :value="item.dictValue"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="资质职称" prop="professionalTitle">
        <el-select
          v-model="queryParams.professionalTitle"
          placeholder="请选择资质职称"
          clearable
          @keyup.enter.native="handleQuery"
        >
          <el-option
            v-for="item in titleList"
            :key="item.dictValue"
            :label="item.dictLabel"
            :value="item.dictValue"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="Plus"
          @click="handleAdd"
          v-hasPermi="['system:consultant:add']"
          >添加心理咨询师</el-button
        >
      </el-col>
      <!--      <el-col :span="1.5">-->
      <!--        <el-button-->
      <!--          type="success"-->
      <!--          plain-->
      <!--          icon="Edit"-->
      <!--          :disabled="single"-->
      <!--          @click="handleUpdate"-->
      <!--          v-hasPermi="['system:consultant:edit']"-->
      <!--        >修改</el-button>-->
      <!--      </el-col>-->
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['system:consultant:remove']"
          >批量删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="Download"
          @click="handleExport"
          v-hasPermi="['system:consultant:export']"
          >数据导出</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      :data="consultantList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column type="index" width="50" align="center" label="序号" />
      <el-table-column label="账号" align="center" prop="account" />
      <el-table-column label="姓名" align="center" prop="name" />
      <el-table-column label="性别" align="center" prop="sex">
        <template #default="scope">
          <span>{{ scope.row.sex == 0 ? "男" : "女" }}</span>
        </template>
      </el-table-column>
      <el-table-column label="岗位" align="center" prop="post">
        <template #default="scope">
          <span v-for="item of postList">
            <span v-if="scope.row.post === item.dictValue">{{
              item.dictLabel
            }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="资质职称" align="center" prop="professionalTitle">
        <template #default="scope">
          <span v-for="item of titleList">
            <span v-if="scope.row.professionalTitle === item.dictValue">{{
              item.dictLabel
            }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="擅长领域" align="center" prop="field">
        <!-- <template #default="scope">
          <span v-for="item of fieldList">
            <span v-if="scope.row.field===item.dictValue">{{item.dictLabel}}</span>
          </span>
        </template> -->
      </el-table-column>
      <el-table-column label="联系方式" align="center" prop="phone" />
      <el-table-column label="个人简介" align="center" prop="personalProfile" />
      <el-table-column
        label="申请时间"
        align="center"
        prop="applyTime"
        width="180"
      >
        <template #default="scope">
          <span>{{ parseTime(scope.row.applyTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="申请状态" align="center" prop="status">
        <template #default="scope">
          <div v-if="scope.row.status === '0'">待审核</div>
          <div v-if="scope.row.status === '1'">审核成功</div>
          <div v-if="scope.row.status === '2'">审核失败</div>
          <div v-if="scope.row.status === '3'">已取消</div>
          <div v-if="scope.row.status === '4'">已禁用</div>
        </template>
      </el-table-column>
      <el-table-column label="失败原因" align="center" prop="failureReason">
        <template #default="scope">
          <div v-if="scope.row.status === '2'">
            {{ scope.row.failureReason }}
          </div>
          <div v-if="scope.row.status !== '2'"></div>
        </template>
      </el-table-column>
      <el-table-column
        label="身份证人面图像路径"
        align="center"
        prop="imageFace"
        width="100"
      >
        <template #default="scope">
          <image-preview
            :src="scope.row.imageFace"
            :width="50"
            :height="50"
            :preview-teleported="true"
          />
        </template>
      </el-table-column>
      <el-table-column
        label="身份证国徽图像路径"
        align="center"
        prop="imageEmblem"
        width="100"
      >
        <template #default="scope">
          <image-preview
            :src="scope.row.imageEmblem"
            :width="50"
            :height="50"
            :preview-teleported="true"
          />
        </template>
      </el-table-column>
      <el-table-column
        label="资质职称图像路径"
        align="center"
        prop="imageTitle"
        width="100"
      >
        <template #default="scope">
          <image-preview
            :src="scope.row.imageTitle"
            :width="50"
            :height="50"
            :preview-teleported="true"
          />
        </template>
      </el-table-column>
      <el-table-column
        label="申请终端"
        align="center"
        prop="source"
        width="100"
      >
        <template #default="scope">
          {{ scope.row.source == 0 ? '小程序' : '网站' }}
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            v-if="scope.row.status == 0"
            link
            type="primary"
            @click="handleUpdate(scope.row, '1')"
            v-hasPermi="['system:consultant:edit']"
          >
            审核</el-button
          >
          <el-button
            v-if="scope.row.status == 2"
            link
            type="primary"
            @click="handleUpdate(scope.row, '1')"
            v-hasPermi="['system:consultant:edit']"
          >
            重新审核</el-button
          >
          <el-button
            v-if="scope.row.status == 0 || scope.row.status == 1"
            link
            type="primary"
            @click="handleUpdate(scope.row, '2')"
            v-hasPermi="['system:consultant:edit']"
            >编辑</el-button
          >
          <el-button
            v-if="scope.row.status != 0"
            link
            type="primary"
            @click="handleUpdate(scope.row, '3')"
            v-hasPermi="['system:consultant:edit']"
            >查看</el-button
          >
          <el-dropdown size="small" v-if="scope.row.status == 1">
            <el-button size="small" type="primary" class="ellipsis" link
              >• • •</el-button
            >
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleDelete(scope.row)">
                  移除
                </el-dropdown-item>
                <el-dropdown-item @click="disabledfun(scope.row)">
                  禁用
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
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

    <!-- 添加或修改心理咨询师对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="账号" prop="account">
          <el-input v-model="form.account" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-radio-group v-model="form.sex">
            <el-radio label="0">男</el-radio>
            <el-radio label="1">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="岗位" prop="post">
          <el-select v-model="form.post" placeholder="请选择岗位">
            <el-option
              v-for="item in postList"
              :key="item.dictValue"
              :label="item.dictLabel"
              :value="item.dictValue"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="资质职称" prop="professionalTitle">
          <el-select
            v-model="form.professionalTitle"
            placeholder="请选择资质职称"
          >
            <el-option
              v-for="item in titleList"
              :key="item.dictValue"
              :label="item.dictLabel"
              :value="item.dictValue"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="擅长领域" prop="field">
          <el-select
            v-model="form.field"
            placeholder="请选择擅长领域"
            multiple
            :multiple-limit="10"
          >
            <el-option
              v-for="item in fieldList"
              :key="item.dictValue"
              :label="item.dictLabel"
              :value="item.dictValue"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="联系方式" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入联系方式" />
        </el-form-item>
        <el-form-item label="个人简介" prop="personalProfile">
          <el-input
            type="textarea"
            :rows="10"
            maxlength="250"
            show-word-limit
            v-model="form.personalProfile"
            placeholder="请输入个人简介"
          />
        </el-form-item>
        <el-form-item label="身份证人面图像路径" prop="imageFace">
          <image-upload v-model="form.imageFace" />
        </el-form-item>
        <el-form-item label="身份证国徽图像路径" prop="imageEmblem">
          <image-upload v-model="form.imageEmblem" />
        </el-form-item>
        <el-form-item label="资质职称图像路径" prop="imageTitle">
          <image-upload v-model="form.imageTitle" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  listConsultant,
  getConsultant,
  delConsultant,
  addConsultant,
  updateConsultant,
} from "@/api/system/consultant";
import { getData } from "@/api/dictionaryTable";

export default {
  name: "Consultant",
  data() {
    return {
      // 岗位
      postList: "",
      // 资质职称
      titleList: "",
      // 擅长领域
      fieldList: "",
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
      // 心理咨询师表格数据
      consultantList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        account: null,
        name: null,
        professionalTitle: null,
        status: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        account: [{ required: true, message: "账号不能为空", trigger: "blur" }],
        name: [{ required: true, message: "姓名不能为空", trigger: "blur" }],
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询心理咨询师列表 */
    getList() {
      let that = this;
      that.loading = true;

      //岗位列表
      getData("consultant_post").then((res) => {
        that.postList = res.data;
      });

      //资质职称列表
      getData("consultant_title").then((res) => {
        that.titleList = res.data;
      });

      //擅长领域列表
      getData("consultant_field").then((res) => {
        that.fieldList = res.data;

        listConsultant(that.queryParams).then((response) => {
        that.consultantList = response.rows;
        that.consultantList.forEach((item) => {
          let arr = [];
          if (item.field) {
            item.field = item.field.split(",");
            item.field.forEach((Item) => {
              console.log(that.fieldList,474)
              that.fieldList.forEach((p) => {
                if (Item == p.dictValue) {
                  arr.push(p.dictLabel);
                }
              });
            });
            item.field = arr.join(",");
          }
        });
        that.total = response.total;
        that.loading = false;
      });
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
        account: null,
        name: null,
        sex: null,
        professionalTitle: null,
        field: null,
        phone: null,
        personalProfile: null,
        applyTime: null,
        status: null,
        failureReason: null,
        imageFace: null,
        imageEmblem: null,
        imageTitle: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        delFlag: null,
      };
      this.resetForm("form");
    },
    //禁用
    disabledfun(e) {
      let query = {};
      query.id = e.id;
      query.status = 4;
      updateConsultant(query).then((response) => {
        if (response.code === 200) {
          this.$modal.msgSuccess("操作成功");
          this.getList();
        } else {
          this.$modal.msgError(response.msg);
        }
      });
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
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加心理咨询师";
    },
    /** 修改按钮操作 */
    handleUpdate(row, type) {
      this.reset();
      const id = row.id || this.ids;
      getConsultant(id).then((response) => {
        this.form = response.data;
        // this.open = true;
        this.title = "修改心理咨询师";
      });
      this.$router.push({
        path: "consultantDetail",
        query: {
          type: type,
          detail: JSON.stringify(row),
        },
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          this.form.field = this.form.field.join(",");
          if (this.form.id != null) {
            updateConsultant(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addConsultant(this.form).then((response) => {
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
        .confirm('是否确认删除心理咨询师编号为"' + ids + '"的数据项？')
        .then(function () {
          return delConsultant(ids);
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
        "system/consultant/export",
        {
          ...this.queryParams,
        },
        `consultant_${new Date().getTime()}.xlsx`
      );
    },
  },
};
</script>
