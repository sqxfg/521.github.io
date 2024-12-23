<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-16 15:47:46
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-03 18:54:49
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\counselor\noSign.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 未签到人员名单 -->
<template>
  <div>
    <div class="topBox">
      <div class="leftbtn">
        <el-input
          v-model="queryData.searchValue"
          placeholder="请输入排班人员/预约用户"
        ></el-input>
        <el-button type="primary" class="left" @click="searchbyname"
          >搜索</el-button
        >
        <el-button type="" @click="reset">重置</el-button>
      </div>
      <el-button type="primary" @click="piliang">批量签到</el-button>
    </div>
    <el-table
      :data="tableData"
      v-loading="loading"
      @selection-change="handleSelectionChange"
      max-height="350"
    >
      <el-table-column type="selection" align="center"></el-table-column>
      <el-table-column
        label="序号"
        type="index"
        width="80"
        align="center"
      ></el-table-column>
      <el-table-column
        label="排班人员"
        prop="counselorName"
        align="center"
      ></el-table-column>
      <el-table-column
        label="排班日期"
        prop="scheduleDate"
        align="center"
      ></el-table-column>
      <el-table-column
        label="咨询时间"
        prop="consultationTime"
        align="center"
      ></el-table-column>
      <el-table-column label="预约群体" prop="appointmentType" align="center">
        <template #default="scope">
          {{ scope.row.appointmentType == 0 ? "单位内部人员" : "社会游客人员" }}
        </template>
      </el-table-column>
      <el-table-column
        label="预约用户"
        prop="userName"
        align="center"
      ></el-table-column>
      <el-table-column label="性别" prop="sex" align="center">
        <template #default="scope">
          {{ scope.row.sex == 1 ? "女" : scope.row.sex == 0 ? "男" : "未知" }}
        </template>
      </el-table-column>
      <el-table-column
        label="手机号"
        prop="phone"
        align="center"
      ></el-table-column>
      <el-table-column label="咨询维度" prop="dimension" align="center">
        <template #default="scope">
          {{ scope.row.dimension.replace("#", ",") }}
        </template>
      </el-table-column>
      <el-table-column
        label="咨询内容"
        prop="counselingContent"
        align="center"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <span class="blue right" @click="qiandao(scope.row)">签到</span>
          <span class="blue" @click="shiyue(scope.row)">失约</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      :total="total"
      v-model:page="queryData.pageNum"
      v-model:limit="queryData.pageSize"
      @pagination="getModel"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, defineProps } from "vue";
import {
  getUnSignList,
  updateStatusBatch,
  getMisses,
} from "@/api/reservation/counselor.js";
const { proxy } = getCurrentInstance();

// 初始数据源
const queryData = ref({
  pageNum: "1",
  pageSize: "10",
  searchValue: "",
  counselorRoleId: "",
  counselorId: "",
});
const props = defineProps({
  msg: Object,
});
const data = ref({
  ids: [],
  status: "",
});
// 数据
const tableData = ref([]);
// loading
const loading = ref(false);
// total
const total = ref(0);
// 已经选中的行数
const selectionRows = ref([]);
onMounted(() => {
  queryData.value.counselorId = props.msg.counselorId;
  queryData.value.counselorRoleId = props.msg.counselorRoleId;
  console.log(props.msg, "msg");
  getData();
});
// 搜索
const searchbyname = () => {
  getData();
};
// 重置
const reset = () => {
  queryData.value = {
    pageNum: "1",
    pageSize: "10",
    searchValue: "",
    counselorRoleId: "",
    counselorId: "",
  };
  getData();
};
// 获取list
const getData = () => {
  loading.value = true;
  getUnSignList(queryData.value).then((res) => {
    tableData.value = res.rows;
    total.value = res.total;
  });
  setTimeout(() => {
    loading.value = false;
  }, 800);
};
// 选中某行
const handleSelectionChange = (val) => {
  selectionRows.value = val;
};
// 签到失约接口
const update = () => {
  updateStatusBatch(data.value).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess("操作成功");
    } else {
      proxy.$modal.msgError("操作失败");
    }
  });
};
// 签到
const qiandao = (e) => {
  data.value.ids = [];
  proxy.$modal.confirm(`是否要对${e.userName}进行预约记录的签到?`).then(() => {
    data.value.ids.push(e.appointmentId);
    data.value.status = 2; //签到
    update();
    getData();
  });
};
// 批量签到
const piliang = () => {
  data.value.ids = [];
  if (selectionRows.value.length == 0) {
    proxy.$modal.msgError("请先选择要签到的数据!");
    return;
  }
  proxy.$modal
    .confirm(`您已勾选${selectionRows.value.length}条数据，是否进行批量签到?`)
    .then(() => {
      selectionRows.value.forEach((item) => {
        data.value.ids.push(item.appointmentId);
      });
      data.value.status = 2; //签到
      update();
      getData();
    });
};
// 失约
const shiyue = (e) => {
  data.value.ids = [];
  if (e.appointmentType != 0) {
    data.value.ids = [];
    data.value.ids.push(e.appointmentId);
    data.value.status = 3; //失约
    update();
    getData();
  } else {
    getMisses(e.counselorId, e.userId).then((res) => {
      let currentMisses = res.data.currentMisses;
      let misses = res.data.misses;

      if (currentMisses == misses - 1) {
        proxy.$modal
          .confirm(
            `此次失约已是该人员第${
              currentMisses + 1
            }次失约，确定失约后此人员后续将无法在该平台再次发起预约。`
          )
          .then(() => {
            data.value.ids = [];
            data.value.ids.push(e.appointmentId);
            data.value.status = 3; //失约
            update();
            getData();
          });
      } else {
        proxy.$modal
          .confirm(
            `本次预约咨询，预约人：${e.userName} 是否失约?当前人员失约次数是${currentMisses}次`
          )
          .then(() => {
            data.value.ids = [];
            data.value.ids.push(e.appointmentId);
            data.value.status = 3; //失约
            update();
            getData();
          });
      }
    });
  }
};
</script>

<style lang="scss" scoped>
.topBox {
  display: flex;
  justify-content: space-between;
  margin-bottom: 3vh;
  .leftbtn {
    display: flex;
  }
  .left {
    margin-left: 1vw;
  }
}
.blue {
  color: #3794fe;
  cursor: pointer;
}
.right {
  margin-right: 1vw;
}
</style>
