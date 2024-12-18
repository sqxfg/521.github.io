<template>
  <div class="pages testoptionList">
    <el-row class="mb8">
      <el-button
        type="primary"
        plain
        @click="handleAddoptions"
        v-hasPermi="['system:interesttest:add']"
        >添加子题目</el-button
      >
    </el-row>
    <el-table :data="tableList" style="width: 100%">
      <template #empty>
        <div class="empty-box">
          <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
          <p class="noData">暂无数据~</p>
        </div>
      </template>
      <el-table-column
        prop="topicNum"
        width="80"
        align="center"
        label="题目序号"
      />
      <el-table-column prop="testType" align="center" label="题目类型">
        <template #default="scope">
          <p v-for="(item, index) in test_type">
            {{ item.value == testType ? item.label : "" }}
          </p>
        </template>
      </el-table-column>
      <el-table-column prop="topic" align="center" label="题目名称" />
      <el-table-column prop="testOption" align="center" label="选项" />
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
        ref="formAdd"
        :model="addform"
        :rules="addrules"
        class="el-form"
        label-width="90px"
      >
        <el-form-item label="题目序号:" prop="topicNum" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addform.topicNum"
            type="number"
            placeholder="请输入题目序号"
            clearable
          />
        </el-form-item>
        <el-form-item label="题目名称:" prop="topic" required>
          <el-input
            class="el-drawer-input-width"
            v-model="addform.topic"
            placeholder="请输入题目名称"
            clearable
          />
        </el-form-item>
        <template v-if="testType == '0'"
          ><!-- 分值添加 -->
          <template v-for="(item, index) in addOptionsList" :key="index">
            <el-form-item :label="'选项' + item.optionNum + ':'" required>
              <el-row class="elrow" style="width: 80%">
                <el-input
                  v-model="item.option"
                  :disabled="disabled"
                  :placeholder="'选项' + item.optionNum"
                  style="width: calc(100% - 150px)"
                >
                  <template #suffix>
                    <el-upload
                      :on-success="handleUploadSuccess"
                      v-model="item.option"
                      ref="uploadRef"
                      :action="upload.url"
                      :before-upload="handleUploadImgBefore"
                      class="avatar-uploader"
                      :headers="upload.headers"
                      :show-file-list="false"
                    >
                      <el-button
                        link
                        type="primary"
                        @click="uploadImgFun(item, index)"
                      >
                        <el-icon :size="16"><PictureFilled /></el-icon>
                      </el-button>
                    </el-upload>
                  </template>
                </el-input>
                <el-input
                  v-model="item.scoreVal"
                  placeholder="分值"
                  style="width: 140px; margin-left: 10px"
                ></el-input>

                <div class="image-box" v-if="item.option.indexOf('https') >= 0">
                  <el-icon
                    @click.stop="deleteImage(item, index)"
                    class="custom-icon"
                    :size="20"
                    ><Delete
                  /></el-icon>
                  <el-image
                    :src="item.option"
                    fit="cover"
                    style="width: 100px; height: 80px"
                  />
                </div>
              </el-row>
            </el-form-item>
          </template>
          <el-form-item required>
            <el-button type="primary" plain @click="addOptionsFun"
              >添加选项</el-button
            >
            <el-button type="danger" plain @click="deleteOptonFun"
              >删除选项</el-button
            >
          </el-form-item>
        </template>
        <template v-if="testType == '1'"
          ><!-- 跳题添加 -->
          <template v-for="(item, index) in addOptionsList" :key="index">
            <el-form-item :label="'选项' + item.optionNum + ':'" required>
              <el-row class="elrow" style="width: 100%">
                <el-input
                  v-model="item.option"
                  :placeholder="'选项' + item.optionNum"
                  clearable
                  style="width: calc(100% - 150px)"
                />
                <el-radio-group
                  @change="radioChange"
                  v-model="item.resultJumpType"
                  style="width: 140px; margin-left: 10px; height: 30px"
                >
                  <el-radio size="large" label="1">答案</el-radio>
                  <el-radio size="large" label="0">跳题</el-radio>
                </el-radio-group>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-select
                    v-if="item.resultJumpType == 1"
                    v-model="item.resultId"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="(optionItem, index) in selectOptionList0"
                      :value="optionItem.id"
                      :label="optionItem.result"
                    >
                      {{ optionItem.optionName }}.{{ optionItem.result }}
                    </el-option>
                  </el-select>
                  <el-select v-else v-model="item.jumpId" style="width: 100%">
                    <el-option
                      v-for="(optionItem, index) in selectOptionList1"
                      :value="optionItem.id"
                      :label="optionItem.topic"
                    >
                      {{ optionItem.topicNum }}.{{ optionItem.topic }}
                    </el-option>
                  </el-select>
                </el-col>
              </el-row>
            </el-form-item>
          </template>
          <el-form-item required>
            <el-button type="primary" plain @click="addOptionsFun"
              >添加选项</el-button
            >
            <el-button type="danger" plain @click="deleteOptonFun"
              >删除选项</el-button
            >
          </el-form-item>
        </template>
        <!-- 其他   添加 -->
        <template v-if="testType == '2'">
          <template v-for="(item, index) in addOptionsList" :key="index">
            <el-form-item :label="'选项' + item.optionNum + ':'" required>
              <el-input
                v-model="item.option"
                :placeholder="'选项' + item.optionNum"
                clearable
                style="width: calc(100% - 150px)"
              />
            </el-form-item>
          </template>
          <el-form-item>
            <el-button type="primary" plain @click="addOptionsFun"
              >添加选项</el-button
            >
            <el-button type="danger" plain @click="deleteOptonFun"
              >删除选项</el-button
            >
          </el-form-item>
        </template>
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
////0分值 1跳题 2其他
import {
  getTestTopicList,
  getTestAnswerSelectList,
  getTestTopicSelectList,
  addInterestingTopic,
  deleteInterestingTopic,
  getInterestingTopicById,
  editInterestingTopic,
} from "@/api/system/scale";
import { computed, watchEffect } from "vue";
import { getToken } from "@/utils/auth";
const { proxy } = getCurrentInstance();
const { test_type } = proxy.useDict("test_type");
const props = defineProps({
  testId: String,
  testType: String,
});
const { testId, testType } = toRefs(props);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  testId: testId.value,
});
const formParams = ref({
  testId: testId,
  topicNum: undefined,
});
const upload = reactive({
  // 设置上传的请求头部
  headers: { Authorization: "Bearer " + getToken() },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
});
const selectOptionList0 = ref([]);
const selectOptionList1 = ref([]);
const fileType = ref(["png", "jpg", "jpeg", "JPG"]);
const disabled = ref(false);
const emits = defineEmits();
const title = "添加子题目";
const loading = ref(false);
const open = ref(false);
const tableList = ref([]);
const total = ref(0);
const uploadRef = ref();
const radioChangeVal = ref();
const addrules = ref({
  topic: [{ required: true, message: "题目名称不能为空", trigger: "blur" }],
  topicNum: [{ required: true, message: "题目序号不能为空", trigger: "blur" }],
});
const addOptionsList = ref([
  {
    optionNum: "A",
    option: "",
    scoreVal: "",
    resultJumpType: "",
    resultId: "",
    jumpId: "",
  },
  {
    optionNum: "B",
    option: "",
    scoreVal: "",
    resultJumpType: "",
    resultId: "",
    jumpId: "",
  },
]);

const addform = ref({
  testId: testId.value,
  testType: testType.value,
  topic: undefined,
  score: undefined,
  optionList: undefined,
  topicNum: undefined,
  options: undefined,
  optionList: undefined,
  id: undefined,
});
const addNum = ref(1);
const options = ref(null);
const questionNum = computed(() => {
  let arr = [];
  for (var i = 0; i < 26; i++) {
    arr.push(String.fromCharCode(65 + i));
  }
  return arr;
});
const reset = () => {
  addform.value = {
    topic: undefined,
    score: undefined,
    optionList: undefined,
    topicNum: undefined,
    options: undefined,
    optionList: undefined,
    id: undefined,
  };
  proxy.resetForm("formAdd");
};
const handleUpdate = (e) => {
  open.value = true;
  console.log(e, "eee");
  let testOptionArr = [];
  let scoreList = [];
  testOptionArr = e.testOption.split("#");
  console.log(testOptionArr, "testOptionArr");
  addform.value = e;
  if (e.score) {
    scoreList = e.score.split("#");
    scoreList.forEach((item, i) => {
      addOptionsList.value[i].scoreVal = item;
    });
  }
  if (testType.value == "1") {
    TestTopicSelectList();
    TestAnswerSelectList();
    let data = {
      currentTitle: e.id,
    };
    getInterestingTopicById(data).then((res) => {
      console.log(res, "跳题  修改");
      res.data.forEach((item, i) => {
        addOptionsList.value[i].option = item.options;
        addOptionsList.value[i].resultJumpType = item.resultJumpType;
        addOptionsList.value[i].resultId = item.jumpResult;
        addOptionsList.value[i].jumpId = item.jumpId;
      });
    });
  }
  testOptionArr.forEach((item, i) => {
    addOptionsList.value[i].option = item;
  });
};
const handleDelete = (e) => {
  proxy.$modal
    .confirm("是否确认删除数据项？")
    .then(function () {
      return deleteInterestingTopic(e.id);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {});
};
const handleAddoptions = () => {
  open.value = true;
};
const cancel = () => {
  handleClose();
};
let optionItem = ref({});
let optionIndex = ref(null);
const uploadImgFun = (e, i) => {
  optionItem.value = e;
  optionIndex.value = i;
};
const deleteImage = (e, i) => {
  optionItem.value.option = "";
  e.option = "";
};
const handleUploadImgBefore = (file) => {
  const fileName = file.name.split(".");
  const fileExt = fileName[fileName.length - 1];
  const isTypeOk = fileType.value.indexOf(fileExt) >= 0;
  if (!isTypeOk) {
    proxy.$modal.msgError(
      `文件格式不正确, 请上传${fileType.value.join("/")}格式文件!`
    );
    return false;
  }
};
const handleUploadSuccess = (res, file) => {
  console.log(optionItem.value, optionIndex.value, "number");
  if (res.code === 200) {
    disabled.value = true;
    optionItem.value.option = res.data.url;
    //ImageUrl.value=res.data.url;
    //addform.value.testImage=res.data.url;
  }
};
const submitForm = () => {
  let selectOptions = [];
  let selectScoreVal = [];

  addOptionsList.value.forEach((item, index) => {
    if (!item.option) {
      proxy.$modal.msgError("选项为必填项");
      return false;
    } else {
      selectOptions.push(item.option);
    }
    if (testType.value == "0") {
      if (!item.scoreVal) {
        proxy.$modal.msgError("请填写分值");
        return false;
      } else {
        selectScoreVal.push(item.scoreVal);
      }
    }
  });
  addform.value.options = selectOptions.join("#");
  addform.value.score = selectScoreVal.join("#");
  addform.value.testId = testId.value;
  addform.value.testType = testType.value;
  if (testType.value == "1") {
    addform.value.optionList = JSON.stringify(addOptionsList.value);
  }
  console.log(addOptionsList.value, addform.value);
  proxy.$refs["formAdd"].validate((valid) => {
    if (valid) {
      if (addform.value.id) {
        editInterestingTopic(addform.value).then((res) => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addInterestingTopic(addform.value).then((res) => {
          proxy.$modal.msgSuccess("添加成功");
          open.value = false;
          getList();
        });
      }
    }
  });
};
//添加选项
const addOptionsFun = () => {
  addNum.value++;
  console.log(addNum.value);
  questionNum.value.forEach((item, index) => {
    if (index == addNum.value) {
      addOptionsList.value.push({
        optionNum: item,
        option: "",
        scoreVal: "",
        resultJumpType: "",
        resultId: "",
        jumpId: "",
      });
    }
  });
};
const deleteOptonFun = () => {
  if (addOptionsList.value.length <= 2) {
    return false;
  } else {
    addNum.value--;
  }
  addOptionsList.value.splice(addOptionsList.value.length - 1, 1);
};
const handleClose = () => {
  addNum.value = 1;
  open.value = false;
  disabled.value = false;
  addOptionsList.value = [
    {
      optionNum: "A",
      option: "",
      scoreVal: "",
      resultJumpType: "",
      resultId: "",
      jumpId: "",
    },
    {
      optionNum: "B",
      option: "",
      scoreVal: "",
      resultJumpType: "",
      resultId: "",
      jumpId: "",
    },
  ];
  reset();
  queryParams.value.testId = "";
};

//监听radio
const radioChange = (value) => {
  formParams.value.topicNum = addform.value.topicNum;
  radioChangeVal.value = value;
  console.log(value, "val");
  if (value == "0") {
    //跳题
    if (!addform.value.topicNum) {
      proxy.$modal.msgError(`请先填写题号!`);
      return false;
    }
    TestTopicSelectList();
  } else {
    //答案
    TestAnswerSelectList();
  }
};
function topicNumblur() {
  if (radioChangeVal.value == "0") {
    TestTopicSelectList();
  }
}
const TestTopicSelectList = () => {
  let data = {
    testId: testId.value,
  };
  getTestTopicSelectList(data).then((res) => {
    selectOptionList1.value = res.data;
  });
};
const TestAnswerSelectList = () => {
  getTestAnswerSelectList(formParams.value).then((res) => {
    selectOptionList0.value = res.data;
  });
};

const getList = () => {
  queryParams.value.testId = testId.value;
  getTestTopicList(queryParams.value).then((res) => {
    total.value = res.total;
    tableList.value = res.rows;
    selectOptionList1.value = res.rows;
  });
};
watchEffect(() => {
  queryParams.value.testId = testId.value;
  formParams.value.testId = testId.value;
  getList();
  //TestTopicSelectList()
  //TestAnswerSelectList()
});
</script>

<style>
.testoptionList {
  height: 100%;
  .el-radio {
    margin-right: 20px;
  }
  .elrow {
    margin-bottom: 15px;
  }
  .el-row {
    width: 100%;
  }
  .el-form {
    width: 95%;
  }
  .el-input__suffix-inner > div {
    display: flex;
    align-items: center;
  }
  .image-box {
    width: 100px;
    height: 80px;
    position: relative;
    margin-top: 10px;
    box-sizing: border-box;
    .custom-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      margin-top: -10px;
      margin-left: -10px;
      color: #555;
    }
  }
  .image-box:hover .custom-icon {
    z-index: 99;
    cursor: pointer;
  }
}
</style>
