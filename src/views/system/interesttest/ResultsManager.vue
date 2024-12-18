<template>
  <div class="topicPage">
    <el-row class="mb8" v-if="testType == '1'">
      <el-button
        type="primary"
        plain
        @click="handleAddFun"
        v-hasPermi="['system:interesttest:add']"
        >添加结果</el-button
      >
    </el-row>
    <el-row class="mb8" v-else>
      <el-button
        type="primary"
        plain
        @click="handleAddFun"
        v-hasPermi="['system:interesttest:add']"
        >添加分值统计</el-button
      >
    </el-row>
    <el-table :data="tableList" style="width: 100%">
      <template #empty>
        <div class="empty-box">
          <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
          <p class="noData">暂无数据~</p>
        </div>
      </template>
      <!--		<el-table-column type="index" width="80" align="center" label="题目序号" />-->
      <el-table-column prop="resultOrder" align="center" label="答案顺序" />
      <el-table-column align="center" label="对应分数" v-if="testType == '0'">
        <template #default="scope">
          <div>{{ scope.row.minStore }}-{{ scope.row.maxStore }}</div>
        </template>
      </el-table-column>
      <el-table-column
        prop="optionName"
        align="center"
        label="对应选项"
        v-if="testType == '1' || testType == '2'"
      ></el-table-column>
      <el-table-column prop="result" align="center" label="对应答案" />
      <el-table-column prop="analyse" align="center" label="答案描述">
        <template #default="scope">
          <el-popover
            effect="light"
            trigger="hover"
            placement="top"
            width="300"
          >
            <template #default>
              <div>{{ scope.row.analyse }}</div>
            </template>
            <template #reference>
              <div class="instructionDiv">{{ scope.row.analyse }}</div>
            </template>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            v-hasPermi="['system:interesttest:edit']"
            @click="handleUpdate(scope.row)"
            >编辑</el-button
          >
          <el-button
            link
            type="primary"
            v-hasPermi="['system:interesttest:remove']"
            @click="handleDelete(scope.row)"
            >删除</el-button
          >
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
    <!-- 添加子题目-->
    <el-drawer
      :title="title"
      v-model="open"
      @close="handleClose"
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
    >
      <div class="el-drawer-line"></div>
      <el-form
        style="margin-top: 20px"
        ref="addformRef"
        :model="addform"
        :rules="addrules"
        class="el-form"
        label-width="100px"
      >
        <el-form-item label="答案顺序:" prop="resultOrder" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addform.resultOrder"
            placeholder="请输入答案顺序"
            clearable
          />
        </el-form-item>
        <template v-if="testType == '0'">
          <el-row style="display: flex; align-items: center">
            <el-form-item label="分值区间:" prop="minStore" required>
              <el-input
                v-model="addform.minStore"
                placeholder="最小分值"
                clearable
                style="width: 130px"
              />
              <span
                style="
                  display: flex;
                  width: 25px;
                  height: 1px;
                  border: 1px solid #999;
                "
              ></span>
            </el-form-item>
            <el-form-item prop="maxStore" label-width="0" required>
              <el-input
                v-model="addform.maxStore"
                placeholder="最大分值"
                clearable
                style="width: 130px"
              />
            </el-form-item>
          </el-row>
        </template>
        <template v-else>
          <el-form-item label="选项最大值:" prop="optionName" required>
            <el-radio-group v-model="addform.optionName">
              <el-radio
                v-for="(item, index) in questionNum"
                size="large"
                :label="item"
                >{{ item }}</el-radio
              >
            </el-radio-group>
          </el-form-item>
        </template>

        <el-form-item label="对应答案:" prop="result" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addform.result"
            placeholder="请输入对应答案"
            clearable
          />
        </el-form-item>
        <el-form-item label="答案描述:" prop="analyse">
          <el-input
            class="el-drawer-input-width"
            v-model="addform.analyse"
            type="textarea"
            placeholder="请输入描述内容"
            clearable
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button :loading="loading" type="primary" @click="submitForm">
            <span v-if="!loading">提交</span>
            <span v-else>提交中...</span>
          </el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-drawer>
  </div>
</template>

<script setup>
//0分值 1跳题 2其他
import {
  addTestScore,
  getTestScoreList,
  deleteTestScore,
  editTestScore,
} from "@/api/system/scale";
const { proxy } = getCurrentInstance();
const props = defineProps({
  testId: String,
  testType: String,
});
const { testId, testType } = toRefs(props);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  testId: "",
});
const addform = ref({
  testId: testId.value,
  testType: testType.value,
  id: undefined,
  resultOrder: undefined,
  optionName: undefined,
  result: undefined,
  analyse: undefined,
  minStore: undefined,
  maxStore: undefined,
});
const addrules = ref({
  resultOrder: [{ required: true, message: "请输入答案顺序", trigger: "blur" }],
  result: [{ required: true, message: "请输入对应答案", trigger: "blur" }],
  optionName: [{ required: true, message: "请选项最大值", trigger: "blur" }],
  minStore: [{ required: true, message: "请填写最小值", trigger: "blur" }],
  maxStore: [{ required: true, message: "请填写最大值", trigger: "blur" }],
});
const tableList = ref([]);
const total = ref(0);
const rowId = ref("");
const title = ref("添加结果");
const open = ref(false);
const loading = ref(false);
const questionNum = computed(() => {
  let arr = [];
  for (var i = 0; i < 11; i++) {
    arr.push(String.fromCharCode(65 + i));
  }
  return arr;
});
console.log(questionNum);
const handleAddFun = () => {
  open.value = true;
};
const handleUpdate = (e) => {
  reset();
  addform.value = e;
  open.value = true;
};
const handleDelete = (e) => {
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      return deleteTestScore(e.id);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {});
};
const handleClose = () => {
  open.value = false;
  reset();
  queryParams.value.testId = "";
};
const reset = () => {
  addform.value = {
    resultOrder: undefined,
    optionName: undefined,
    result: undefined,
    analyse: undefined,
    id: undefined,
  };
  proxy.resetForm("addformRef");
};
const submitForm = () => {
  proxy.$refs["addformRef"].validate((valid) => {
    if (valid) {
      if (!addform.value.id) {
        addform.value.testId = testId.value;
        addTestScore(addform.value).then((res) => {
          proxy.$modal.msgSuccess("添加成功");
          open.value = false;
          getList();
        });
      } else {
        editTestScore(addform.value).then((res) => {
          proxy.$modal.msgSuccess("编辑成功");
          open.value = false;
          getList();
        });
      }
    }
  });
};
const cancel = () => {
  handleClose();
};
const getList = () => {
  getTestScoreList(queryParams.value).then((res) => {
    tableList.value = res.rows;
    total.value = res.total;
  });
};
//getList()
watchEffect(() => {
  queryParams.value.testId = testId.value;
  getList();
});
</script>

<style>
.instructionDiv {
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.topicPage {
  .el-form {
    width: 95%;
  }
}
</style>
