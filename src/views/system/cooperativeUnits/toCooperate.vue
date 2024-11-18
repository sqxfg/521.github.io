<template>
  <div class="app-container">
    <backTop :backTitle="backTitle"></backTop>
    <div style="padding: 15px">
      <el-form
        :model="queryParams"
        ref="queryRef"
        v-show="showSearch"
        :inline="true"
        label-width="80px"
      >
        <el-form-item label="单位名称" prop="mindOrgName">
          <el-input
            v-model="queryParams.mindOrgName"
            placeholder="请输入单位名称"
            clearable
            style="width: 240px"
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" icon="Search" @click="handleQuery"
            >搜索</el-button
          >
          <el-button icon="Refresh" @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 表格数据 -->
      <el-table v-loading="loading" :data="roleList">
        <el-table-column type="index" width="100" align="center" label="序号" />
        <!-- <el-table-column label="角色编号" prop="roleId" width="120" /> -->
        <el-table-column
          label="心理机构"
          prop="mindOrgName"
          :show-overflow-tooltip="true"
        />
        <el-table-column
          label="地址"
          prop="areaRegion"
          :show-overflow-tooltip="true"
        />
        <el-table-column
          label="联系人"
          prop="mindPerson"
          :show-overflow-tooltip="true"
        >
          <template #default="scope">
            <span>{{ scope.row.mindPerson }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="联系方式"
          prop="mindPhone"
          :show-overflow-tooltip="true"
        >
          <template #default="scope">
            <span>{{ scope.row.mindPhone }}</span>
          </template>
        </el-table-column>

        <el-table-column
          label="操作"
          align="center"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <el-button type="primary" text @click="handleLookUnit(scope.row)"
              >查看</el-button
            >
            <el-button type="primary" text @click="handleUpdate(scope.row)"
              >合作</el-button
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
<cooperateForm
@setOpen="(msg) =>openVs= msg"
:title="title"
:mindOrgId="data.mindOrgId"
:openVs="openVs"
:getList="getList"

></cooperateForm>
  </div>
</template>

<script setup name="toCooperate">
import { getMindOrgList, saveBindingMind } from "@/api/cooperate";
import backTop from "@/components/backTop/index.vue";
import { ref } from "vue";
import cooperateForm from './components/cooperateForm';
const router = useRouter();
const { proxy } = getCurrentInstance();
const roleList = ref([]);
const open = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref([]);
const total = ref(0);
const title = ref("");
const backTitle = ref("全部单位");
const handMovement = ref(false);
const openVs = ref(false);
import { validateTelNum } from "@/utils/reg.js";
/** 数据范围选项*/

const data = reactive({
  mindOrgId:'',
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    mindOrgName: undefined,
  },


});

const { queryParams, form, rules } = toRefs(data);

/** 查询角色列表 */
function getList() {
  loading.value = true;

  getMindOrgList(queryParams.value)
    .then((response) => {
      roleList.value = response.rows;
      total.value = response.total;
      loading.value = false;
    })
    .catch((err) => {
      loading.value = false;
    });
}

const back = () => {
  proxy.$router.push({
    path: "/orginfo/ativeUnits",
  });
};
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList();
}
/** 重置按钮操作 */
function resetQuery() {
  queryParams.value.mindOrgName = "";
  queryParams.value.pageNum = 1;
  handleQuery();
}

const handleLookUnit = (row) => {
  proxy.$router.push("/orginfo/orginfo?orgId=" + row.mindOrgId + "&hide=1");
};
/** 更多操作 */
function handleCommand(command, row) {
  switch (command) {
    case "handleDataScope":
      handleDataScope(row);
      break;
    case "handleAuthUser":
      handleAuthUser(row);
      break;
    default:
      break;
  }
}
/** 分配用户 */
function handleAuthUser(row) {
  router.push("/system/role-auth/user/" + row.roleId);
}


function handleUpdate(row) {
  data.mindOrgId = row.mindOrgId;
  openVs.value = true;
  title.value = "提交合作需求";
}



getList();
</script>

<style lang="scss" scoped>

	._btns {
		position: absolute;
		right: 5%;
		bottom: 2%;
		text-align: right;
		.cancel{
			background: #fff !important;
			border: 1px solid #C0C5CB !important;
		}
button{
	width: 80px;
	height: 38px;

}
	}
.tipOne {
  font-size: 16px;
}
.tips {
  color: #aaaaaa;
  font-size: 12px;
  margin: 10px 0;
}
.selects {
  position: relative;
}
.titles::before {
  position: absolute;
  left: -5px;
  color: #ee0a24;
  font-size: 21px;
  content: "*";
  top: 4px;
}
.dialog-footer {
  width: 100%;
  text-align: right;
}
.app-container {
  padding: 0;
}
</style>
