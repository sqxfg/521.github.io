<template>
  <div class="app-container">
    <el-form v-show="showSearch" ref="queryRef" :inline="true" :model="queryParams">
      <el-form-item prop="jobName">
        <el-input
            v-model="queryParams.jobName"
            clearable
            placeholder="请输入单位名称/测评名称"
            style="width: 200px"
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item prop="pickerVal">
        <el-date-picker
            v-model="queryParams.status"
            end-placeholder="结束时间"
            start-placeholder="开始时间"
            type="daterange"
            value-format="YYYY-MM-DD"
            @change="pickerChange"
        />
      </el-form-item>
      <el-form-item prop="status">
        <el-select v-model="queryParams.status" clearable placeholder="请选择测评群体" style="width: 200px">
          <el-option
              v-for="dict in sys_job_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button icon="Search" type="primary" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
      <el-form-item>
        <el-button  type="primary" @click="handleQuery" size="small">生成个体报告</el-button>
        <el-button  type="primary" @click="resetQuery" size="small">生成团体报告</el-button>
      </el-form-item>
    </el-form>
    <el-tabs v-model="activeName" >
      <el-tab-pane label="单位内部测评" name="left" >
        <div>
          <el-table v-loading="loading" :data="jobList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column align="center" label="序号" type="index" width="100"/>
            <el-table-column :show-overflow-tooltip="true" align="center" label="单位名称" prop="jobName"/>
            <el-table-column align="center" label="测评名称" prop="jobGroup">
              <template #default="scope">
                <dict-tag :options="sys_job_group" :value="scope.row.jobGroup"/>
              </template>
            </el-table-column>
            <el-table-column :show-overflow-tooltip="true" align="center" label="人员类型" prop="invokeTarget"/>
            <el-table-column :show-overflow-tooltip="true" align="center" label="量表" prop="cronExpression"/>
            <el-table-column :show-overflow-tooltip="true" align="center" label="测评活动起止时间" prop="cronExpression"/>
            <el-table-column align="center" label="活动状态">
              <template #default="scope">
                <el-switch
                    v-model="scope.row.status"
                    active-value="0"
                    inactive-value="1"
                    @change="handleStatusChange(scope.row)"
                ></el-switch>
              </template>
            </el-table-column>
            <el-table-column :show-overflow-tooltip="true" align="center" label="报告状态" prop="cronExpression"/>
            <el-table-column align="center" class-name="small-padding fixed-width" label="操作" width="300">
              <template #default="scope">
                  <el-button v-hasPermi="['monitor:job:edit']" link type="primary"
                             @click="handleUpdate(scope.row)">查看</el-button>
                  <el-button v-hasPermi="['monitor:job:remove']" link type="primary"
                             @click="handleDelete(scope.row)">生成个体报告</el-button>
                  <el-button v-hasPermi="['monitor:job:changeStatus']"  link type="primary"
                             @click="handleRun(scope.row)">生成团体报告</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
      <el-tab-pane label="附属单位测评" name="right">
        <div>
          <el-table v-loading="loading" :data="jobList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column align="center" label="序号" type="index" width="100"/>
            <el-table-column :show-overflow-tooltip="true" align="center" label="单位名称" prop="jobName"/>
            <el-table-column align="center" label="测评名称" prop="jobGroup">
              <template #default="scope">
                <dict-tag :options="sys_job_group" :value="scope.row.jobGroup"/>
              </template>
            </el-table-column>
            <el-table-column :show-overflow-tooltip="true" align="center" label="人员类型" prop="invokeTarget"/>
            <el-table-column :show-overflow-tooltip="true" align="center" label="量表" prop="cronExpression"/>
            <el-table-column :show-overflow-tooltip="true" align="center" label="测评活动起止时间" prop="cronExpression"/>
            <el-table-column align="center" label="活动状态">
              <template #default="scope">
                <el-switch
                    v-model="scope.row.status"
                    active-value="0"
                    inactive-value="1"
                    @change="handleStatusChange(scope.row)"
                ></el-switch>
              </template>
            </el-table-column>
            <el-table-column :show-overflow-tooltip="true" align="center" label="报告状态" prop="cronExpression"/>
            <el-table-column align="center" class-name="small-padding fixed-width" label="操作" width="300">
              <template #default="scope">
                <el-button v-hasPermi="['monitor:job:edit']" link type="primary"
                           @click="handleUpdate(scope.row)">查看</el-button>
                <el-button v-hasPermi="['monitor:job:remove']" link type="primary"
                           @click="handleDelete(scope.row)">生成个体报告</el-button>
                <el-button v-hasPermi="['monitor:job:changeStatus']"  link type="primary"
                           @click="handleRun(scope.row)">生成团体报告</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
    </el-tabs>
    <!-- 任务日志详细 -->
    <el-dialog v-model="openView" append-to-body title="任务详细" width="700px">
      <el-form :model="form" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="任务编号：">{{ form.jobId }}</el-form-item>
            <el-form-item label="任务名称：">{{ form.jobName }}</el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="任务分组：">{{ jobGroupFormat(form) }}</el-form-item>
            <el-form-item label="创建时间：">{{ form.createTime }}</el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="cron表达式：">{{ form.cronExpression }}</el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="下次执行时间：">{{ parseTime(form.nextValidTime) }}</el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="调用目标方法：">{{ form.invokeTarget }}</el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="任务状态：">
              <div v-if="form.status == 0">正常</div>
              <div v-else-if="form.status == 1">失败</div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否并发：">
              <div v-if="form.concurrent == 0">允许</div>
              <div v-else-if="form.concurrent == 1">禁止</div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="执行策略：">
              <div v-if="form.misfirePolicy == 0">默认策略</div>
              <div v-else-if="form.misfirePolicy == 1">立即执行</div>
              <div v-else-if="form.misfirePolicy == 2">执行一次</div>
              <div v-else-if="form.misfirePolicy == 3">放弃执行</div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="openView = false">关 闭</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script name="Job" setup>
import {listJob, getJob, delJob, addJob, updateJob, runJob, changeJobStatus} from "@/api/monitor/job";
import Crontab from '@/components/Crontab'

const router = useRouter();
const {proxy} = getCurrentInstance();
const {sys_job_group, sys_job_status} = proxy.useDict("sys_job_group", "sys_job_status");

const jobList = ref([]);
const activeName = ref("left");
const cpList = ref([
  {
    name: "测评单位",
    num: "30"
  },
  {
    name: "已测评人数",
    num: "10000"
  },
  {
    name: "待测评人数",
    num: "10000"
  },
  {
    name: "新增单位",
    num: "20"
  },
  {
    name: "新增人员",
    num: "2000"
  },
]);
const open = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const title = ref("");
const openView = ref(false);
const openCron = ref(false);
const expression = ref("");

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    jobName: undefined,
    jobGroup: undefined,
    status: undefined
  },
  rules: {
    jobName: [{required: true, message: "任务名称不能为空", trigger: "blur"}],
    invokeTarget: [{required: true, message: "调用目标字符串不能为空", trigger: "blur"}],
    cronExpression: [{required: true, message: "cron执行表达式不能为空", trigger: "change"}]
  }
});

const {queryParams, form, rules} = toRefs(data);

/** 查询定时任务列表 */
function getList() {
  loading.value = true;
  listJob(queryParams.value).then(response => {
    jobList.value = response.rows;
    total.value = response.total;
    loading.value = false;
  });
}

/** 任务组名字典翻译 */
function jobGroupFormat(row, column) {
  return proxy.selectDictLabel(sys_job_group.value, row.jobGroup);
}

/** 取消按钮 */
function cancel() {
  open.value = false;
  reset();
}

/** 表单重置 */
function reset() {
  form.value = {
    jobId: undefined,
    jobName: undefined,
    jobGroup: undefined,
    invokeTarget: undefined,
    cronExpression: undefined,
    misfirePolicy: 1,
    concurrent: 1,
    status: "0"
  };
  proxy.resetForm("jobRef");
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

// 多选框选中数据
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.jobId);
  single.value = selection.length != 1;
  multiple.value = !selection.length;
}

// 更多操作触发
function handleCommand(command, row) {
  switch (command) {
    case "handleRun":
      handleRun(row);
      break;
    case "handleView":
      handleView(row);
      break;
    case "handleJobLog":
      handleJobLog(row);
      break;
    default:
      break;
  }
}

// 任务状态修改
function handleStatusChange(row) {
  let text = row.status === "0" ? "启用" : "停用";
  proxy.$modal.confirm('确认要"' + text + '""' + row.jobName + '"任务吗?').then(function () {
    return changeJobStatus(row.jobId, row.status);
  }).then(() => {
    proxy.$modal.msgSuccess(text + "成功");
  }).catch(function () {
    row.status = row.status === "0" ? "1" : "0";
  });
}

/* 立即执行一次 */
function handleRun(row) {
  proxy.$modal.confirm('确认要立即执行一次"' + row.jobName + '"任务吗?').then(function () {
    return runJob(row.jobId, row.jobGroup);
  }).then(() => {
    proxy.$modal.msgSuccess("执行成功");
  })
      .catch(() => {
      });
}

/** 任务详细信息 */
function handleView(row) {
  getJob(row.jobId).then(response => {
    form.value = response.data;
    openView.value = true;
  });
}

/** cron表达式按钮操作 */
function handleShowCron() {
  expression.value = form.value.cronExpression;
  openCron.value = true;
}

/** 确定后回传值 */
function crontabFill(value) {
  form.value.cronExpression = value;
}

/** 任务日志列表查询 */
function handleJobLog(row) {
  const jobId = row.jobId || 0;
  router.push('/monitor/job-log/index/' + jobId)
}

/** 新增按钮操作 */
function handleAdd() {
  reset();
  open.value = true;
  title.value = "添加任务";
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset();
  const jobId = row.jobId || ids.value;
  getJob(jobId).then(response => {
    form.value = response.data;
    open.value = true;
    title.value = "修改任务";
  });
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["jobRef"].validate(valid => {
    if (valid) {
      if (form.value.jobId != undefined) {
        updateJob(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addJob(form.value).then(response => {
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
  const jobIds = row.jobId || ids.value;
  proxy.$modal.confirm('是否确认删除定时任务编号为"' + jobIds + '"的数据项?').then(function () {
    return delJob(jobIds);
  }).then(() => {
    getList();
    proxy.$modal.msgSuccess("删除成功");
  }).catch(() => {
  });
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download("schedule/job/export", {
    ...queryParams.value,
  }, `job_${new Date().getTime()}.xlsx`);
}

getList();
</script>
