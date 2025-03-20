<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="68px"
      @submit.native.prevent
      class="_form"
    >
      <el-form-item prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入科普标题"
          clearable
          @keyup.enter="handleQuery"
          @clear="inputClear"
          style="width: 200px"
        />
      </el-form-item>
      <el-form-item prop="type">
        <el-select v-model="queryParams.type" placeholder="请选择科普类别">
          <el-option
            v-for="item in popular_science_type"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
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
      <el-form-item prop="pickerVal">
        <el-date-picker
          @change="pickerChange"
          v-model="pickerVal"
          type="daterange"
          value-format="YYYY-MM-DD"
          start-placeholder="最新移入开始时间"
          end-placeholder="最新移入结束时间"
        />
      </el-form-item>

      <el-form-item prop="top">
        <el-select v-model="queryParams.top" placeholder="请选择置顶状态">
          <el-option
            v-for="item in popular_science_top"
            :key="item.value"
            :label="item.label"
            :value="item.value"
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
    <el-row class="mb8">
      <el-button
        type="primary"
        plain
        @click="handleAddFun"
        v-hasPermi="['popular:handpick:add']"
        >添加精选</el-button
      >
    </el-row>
    <el-table
      :data="tableList"
      v-loading="loading"
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <template #empty>
        <div class="empty-box">
          <img class="noDataImage" src="@/assets/images/noData.png" alt="" />
          <p class="noData">暂无数据~</p>
        </div>
      </template>
      <el-table-column type="selection" width="50" align="center" />
      <el-table-column type="index" width="50" align="center" label="序号" />
      <el-table-column prop="testOrder" align="center" label="内容类别">
        <template #default="scope">
          <template v-for="item in popular_science_type">
            <p v-if="item.value == scope.row.type">{{ item.label }}</p>
          </template>
        </template>
      </el-table-column>
      <el-table-column prop="coverSrc" align="center" label="封面图片">
        <template #default="scope">
          <div
            style="
              display: flex;
              align-items: center;
              height: 100%;
              justify-content: center;
            "
          >
            <img
              :src="scope.row.coverSrc"
              width="90"
              height="50"
              alt="封面图"
            />
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="title" align="center" label="标题" />
      <el-table-column prop="labelId" align="center" label="标签">
        <template #default="scope">
          <div v-for="item in scope.row.labelNameArr">
            {{ item }}
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="source" align="center" label="来源">
      </el-table-column>
      <el-table-column prop="moveTime" align="center" label="移入时间" />
      <el-table-column prop="createTime" align="center" label="创建时间" />
      <el-table-column prop="top" align="center" label="是否置顶">
        <template #default="scope">
          <p v-for="(item, index) in popular_science_top">
            {{ item.value == scope.row.top ? item.label : "" }}
          </p>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        width="200"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            size="small"
            @click="handleLook(scope.row)"
            >查看</el-button
          >
          <el-button
            link
            type="primary"
            size="small"
            v-hasPermi="['popular:handpick:remove']"
            @click="handleDelete(scope.row)"
            >删除</el-button
          >
          <el-button
            type="primary"
            link
            size="small"
            v-hasPermi="['popular:handpick:cancelTop']"
            v-if="scope.row.top == '1'"
            @click="handleCancelTop(scope.row)"
            >取消置顶</el-button
          >
          <el-button
            type="primary"
            link
            size="small"
            v-hasPermi="['popular:handpick:setTop']"
            v-if="scope.row.top == '0'"
            @click="handleSetTop(scope.row)"
            >置顶</el-button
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
  </div>
</template>

<script setup>
import { getLabelList, getLabelListAll } from "@/api/system/scale";
import {
  getHandpickList,
  handpickSetTop,
  handpickCancelTop,
  handpickDelete,
  getHandpickInfo,
} from "@/api/system/popularScience";
import { getStorage, getToken } from "@/utils/auth";
import popularInfo from "../content/popularInfo";
const { proxy } = getCurrentInstance();
const {
  popular_science_type,
  sys_software_brand,
  popular_science_top,
  sys_popular_science_status,
  org_nature,
} = proxy.useDict(
  "popular_science_type",
  "sys_software_brand",
  "org_nature",
  "popular_science_top",
  "sys_popular_science_status"
);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  title: undefined,
  type: undefined, //类型 0 文章、1音频、2视频、3动漫
  status: undefined, //状态(0，未上架,1，上架中2，已下架）
  labelId: undefined,
  top: undefined, //置顶(1,是 0,否）
  mode: undefined, //添加方式0,平台端 1,
  orgId: getStorage("orgId"), //单位ID
  params: {
    beginTime: undefined,
    endTime: undefined,
  }, //{beginTime:发布开始时间，endTime：发布结束时间}
});

const InfoSource = ref("handpick");
const loading = ref(false);
const tableRowId = ref("");
const pickerVal = ref("");
const labelList = ref([]);
const total = ref(0);
const tableList = ref([]);
//方法区域========================================================
//时间选择监听
const pickerChange = (val) => {
  if (val) {
    queryParams.value.params = {
      beginTime: val[0],
      endTime: val[1],
    };
  } else {
    queryParams.value.params = {
      beginTime: "",
      endTime: "",
    };
  }
};

const handleAddFun = () => {
  proxy.$router.push("/popular/addHandpick");
};
const inputClear = () => {
  proxy.resetForm("queryFormRef");
  queryParams.value.pageNum = 1;
  getList();
};
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};
const resetQuery = () => {
  pickerVal.value = "";
  queryParams.value.params.beginTime = undefined;
  queryParams.value.params.endTime = undefined;
  proxy.resetForm("queryFormRef");
  queryParams.value.pageNum = 1;
  getList();
};
const handleSelectionChange = () => {};

const handleLook = (e) => {
  getHandpickInfo(e.id).then((res) => {
    if (res.data.text) {
      if (res.data.text.indexOf("img") > -1) {
        res.data.text = res.data.text.replace(
          /<img/gi,
          '<img style="width:100%"'
        );
        res.data.text = res.data.text.replace(/#image/gi, "data:image");
        if (res.data.text.indexOf("!wm") > -1) {
          res.data.text = res.data.text.replace(/!wm/gi, "");
        }
      }
    }
    proxy.$router.push({
      path: "/popular/popularInfo",
      query: {
        id: e.id,
        source: InfoSource.value,
        type:res.data.type
      },
    });
  });
};

//删除
const handleDelete = (el) => {
  let rowId = el.id;
  proxy.$modal
    .confirm("确认删除该科普？")
    .then(function () {
      return handpickDelete(rowId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("删除成功");
    })
    .catch(() => {
      console.log(proxy.$tab.updatePage());
    });
};
//置顶
const handleSetTop = (el) => {
  let rowId = el.id;
  proxy.$modal
    .confirm("确认置顶此科普？")
    .then(function () {
      return handpickSetTop(rowId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("置顶成功");
    })
    .catch(() => {});
};
//取消置顶
const handleCancelTop = (el) => {
  let rowId = el.id;
  proxy.$modal
    .confirm("确认取消置顶此科普？")
    .then(function () {
      return handpickCancelTop(rowId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("取消置顶成功");
    })
    .catch(() => {});
};

const getList = () => {
  loading.value = true;
  getHandpickList(queryParams.value).then((res) => {
    total.value = res.total;
    tableList.value = res.rows;
    res.rows.forEach((item) => {
      let labelNameStr = item.labelNames;
      if (labelNameStr) {
        item.labelNameArr = labelNameStr.split(",");
      }
    });
    setTimeout(() => {
      loading.value = false;
    }, 800);
  });
};
/* 获取量表标签 */
const getLabelLists = () => {
  let data = {
    orgId: getStorage("orgId"),
    labelType: 1,
  };
  getLabelListAll(data).then((res) => {
    labelList.value = res.rows;
  });
};
getList();
getLabelLists();
</script>

<style></style>
