<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
         <el-form-item label="反馈标题" prop="feedbackTitle">
            <el-input
               v-model="queryParams.feedbackTitle"
               placeholder="请输入反馈标题"
               clearable
               style="width: 240px"
               @keyup.enter="handleQuery"
            />
         </el-form-item>
         <el-form-item label="反馈状态" prop="status">
            <el-select placeholder="请选择反馈状态" clearable v-model="queryParams.status">
               <el-option label="未回复" value="0" />
               <el-option label="已回复" value="1" />
            </el-select>
         </el-form-item>
         <el-form-item label="反馈用户" prop="userName">
            <el-input
               v-model="queryParams.userName"
               placeholder="请输入反馈用户"
               clearable
               style="width: 240px"
               @keyup.enter="handleQuery"
            />
         </el-form-item>
         <el-form-item label="联系电话" prop="phone">
            <el-input
               v-model="queryParams.phone"
               placeholder="请输入联系电话"
               clearable
               @keyup.enter="handleQuery"
            />
         </el-form-item>
         <el-form-item>
            <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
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
               v-hasPermi="['system:feedback:add']"
            >添加反馈</el-button>
         </el-col>
<!--         <el-col :span="1.5">-->
<!--            <el-button-->
<!--               type="success"-->
<!--               plain-->
<!--               icon="Edit"-->
<!--               :disabled="single"-->
<!--               @click="handleUpdate"-->
<!--               v-hasPermi="['system:feedback:edit']"-->
<!--            >修改</el-button>-->
<!--         </el-col>-->
         <el-col :span="1.5">
            <el-button
               type="danger"
               plain
               icon="Delete"
               :disabled="multiple"
               @click="handleDelete"
               v-hasPermi="['system:feedback:remove']"
            >批量删除</el-button>
         </el-col>
         <el-col :span="1.5">
            <el-button
               type="warning"
               plain
               icon="Download"
               @click="handleExport"
               v-hasPermi="['system:feedback:export']"
            >数据导出</el-button>
         </el-col>
         <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
      </el-row>

      <el-table v-loading="loading" :data="feedbackList" @selection-change="handleSelectionChange">
         <el-table-column type="selection" width="55" align="center" />
         <el-table-column type="index" width="50" align="center" label="序号"/>
         <el-table-column label="反馈标题" align="center" prop="feedbackTitle" />
         <el-table-column label="反馈内容" width="300" align="center" prop="feedbackContent" />
         <el-table-column label="反馈状态" width="100" align="center" prop="status">
            <template #default="scope">
               <div v-if="scope.row.status == '0' ">未回复</div>
               <div v-if="scope.row.status == '1' ">已回复</div>
            </template>
         </el-table-column>
         <el-table-column label="反馈用户" width="100" align="center" prop="userName" />
         <el-table-column label="是否匿名" width="100" align="center" prop="isAnonymous">
            <template #default="scope">
               <div v-if="scope.row.isAnonymous == '0' ">不匿名</div>
               <div v-if="scope.row.isAnonymous == '1' ">匿名</div>
            </template>
         </el-table-column>
         <el-table-column label="联系电话" width="150" align="center" prop="phone" />
         <el-table-column label="反馈时间" align="center" prop="feedbackTime" width="180">
            <template #default="scope">
               <span>{{ parseTime(scope.row.feedbackTime) }}</span>
            </template>
         </el-table-column>
         <el-table-column label="回复内容" width="300" align="center" prop="replyContent" />
         <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
            <template #default="scope">
               <el-button v-if="scope.row.status == '0' " link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['system:feedback:edit']">回复</el-button>
               <el-button v-if="scope.row.status == '1' " link type="primary" icon="Edit" @click="handleUpdate(scope.row)" v-hasPermi="['system:feedback:edit']">修改</el-button>
               <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['system:feedback:remove']">删除</el-button>
            </template>
         </el-table-column>
      </el-table>

      <pagination
         v-show="total > 0"
         :total="total"
         v-model:page="queryParams.pageNum"
         v-model:limit="queryParams.pageSize"
         @pagination="getList"
      />

      <!-- 添加或修改反馈意见对话框 -->
      <el-dialog :title="title" v-model="open" width="500px" append-to-body>
         <el-form ref="feedbackRef" :model="form" :rules="rules" label-width="80px">
            <el-form-item label="反馈标题" prop="feedbackTitle">
               <el-input v-model="form.feedbackTitle" placeholder="请输入反馈标题" />
            </el-form-item>
            <el-form-item label="反馈内容" prop="feedbackContent">
               <el-input type="textarea" :rows="10" maxlength="300" show-word-limit v-model="form.feedbackContent" placeholder="请输入反馈内容"/>
            </el-form-item>
            <el-form-item label="联系电话" prop="phone">
               <el-input v-model="form.phone" placeholder="请输入联系电话" />
            </el-form-item>
            <el-form-item label="是否匿名" prop="isAnonymous">
               <el-radio-group v-model="form.isAnonymous">
                  <el-radio label="0">不匿名</el-radio>
                  <el-radio label="1">匿名</el-radio>
               </el-radio-group>
            </el-form-item>
            <el-form-item label="回复内容">
               <el-input type="textarea" :rows="10" maxlength="300" show-word-limit v-model="form.replyContent" placeholder="请输入回复内容"/>
            </el-form-item>
         </el-form>
         <template #footer>
            <div class="dialog-footer">
               <el-button type="primary" @click="submitForm">确 定</el-button>
               <el-button @click="cancel">取 消</el-button>
            </div>
         </template>
      </el-dialog>
   </div>
</template>

<script setup name="Feedback">
import { listFeedback, getFeedback, delFeedback, addFeedback, updateFeedback } from "@/api/system/feedback";

const { proxy } = getCurrentInstance();

// 反馈意见表格数据
const feedbackList = ref([]);
// 是否显示弹出层
const open = ref(false);
// 遮罩层
const loading = ref(true);
// 显示搜索条件
const showSearch = ref(true);
// 选中数组
const ids = ref([]);
// 非单个禁用
const single = ref(true);
// 非多个禁用
const multiple = ref(true);
// 总条数
const total = ref(0);
// 弹出层标题
const title = ref("");
const dateRange = ref([]);

const data = reactive({
    // 表单参数
  form: {},
   // 查询参数
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    feedbackTitle: null,
    status: null,
    userName: null,
    isAnonymous: null,
    phone: null,
    feedbackTime: null
  },
  // 表单校验
  rules: {
    feedbackTitle: [{ required: true, message: "反馈标题不能为空", trigger: "blur" }],
    feedbackContent: [{ required: true, message: "反馈内容不能为空", trigger: "blur" }]
  },
});

const { queryParams, form, rules } = toRefs(data);

/** 查询反馈意见列表 */
function getList() {
    loading.value = true;
    listFeedback(queryParams.value).then(response => {
    feedbackList.value = response.rows;
    total.value = response.total;
    loading.value = false;
  });
}
/** 取消按钮 */
function cancel() {
  open.value = false;
  reset();
}
/** 表单重置 */
function reset() {
  form.value = {
    id: null,
    feedbackTitle: null,
    feedbackContent: null,
    status: null,
    userName: null,
    isAnonymous: "1",
    phone: null,
    feedbackTime: null,
    replyContent: null,
    createBy: null,
    createTime: null,
    updateBy: null,
    updateTime: null,
    delFlag: null
  };
  proxy.resetForm("feedbackRef");
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList();
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef");
  handleQuery();
}
/** 新增按钮操作 */
function handleAdd() {
  reset();
  open.value = true;
  title.value = "添加反馈意见";
}
/** 多选框选中数据 */
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.id)
  single.value = selection.length !== 1;
  multiple.value = !selection.length;
}
/** 修改按钮操作 */
function handleUpdate(row) {
  reset();
  const id = row.id || ids.value;
    getFeedback(id).then(response => {
        form.value = response.data;
        open.value = true;
        title.value = "修改反馈意见";
    });
}
/** 提交按钮 */
function submitForm() {
  proxy.$refs["feedbackRef"].validate(valid => {
    if (valid) {
      if (form.value.id != undefined) {
         updateFeedback(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addFeedback(form.value).then(response => {
          proxy.$modal.msgSuccess("新增成功");
          open.value = false;
          getList();
        });
      }
    }
  });
}
/** 删除按钮操作 */
function handleDelete(row) {
  const feedbackIds = row.id || ids.value;
  proxy.$modal.confirm('是否确认删除反馈意见编号为"' + feedbackIds + '"的数据项？').then(function() {
    return delFeedback(feedbackIds);
  }).then(() => {
    getList();
    proxy.$modal.msgSuccess("删除成功");
  }).catch(() => {});
}
/** 导出按钮操作 */
function handleExport() {
  proxy.download("system/feedback/export", {
    ...queryParams.value
  }, `feedback_${new Date().getTime()}.xlsx`);
}

getList();
</script>
