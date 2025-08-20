<template>
  <div class="organpopular">
    <el-form
      :model="queryParams"
      ref="queryFormRef"
      :inline="true"
      label-width="68px"
      class="_form"
      @submit.native.prevent
    >
      <el-form-item prop="title">
        <el-input
          v-model="queryParams.title"
          placeholder="请输入科普标题"
          clearable
          @keyup.enter="handleQuery"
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
          start-placeholder="发布开始时间"
          end-placeholder="发布结束时间"
        />
      </el-form-item>
      <!-- <el-form-item prop="status" >
					<el-select v-model="queryParams.status"  placeholder="请选择上架状态">
						<el-option v-for="item in sys_popular_science_status" :key="item.value" :label="item.label"
							:value="item.value" />
					</el-select>
				</el-form-item> -->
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
      <el-button type="warning" plain @click="handleBachEnable('0')"
        >批量启用</el-button
      >
      <el-button type="warning" plain @click="handleBachEnable('1')"
        >批量禁用</el-button
      >
      <el-button type="primary" plain @click="clickSyn('1')" v-if="userName == 'admin'">批量添加精选</el-button>
      <el-button type="primary" plain @click="clickSyn('0')" v-if="userName == 'admin'">批量取消精选</el-button>

    </el-row>
    <el-table
      :data="tableList"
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
      <el-table-column prop="orgName" align="center" label="发布单位" />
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
      <el-table-column prop="labelNames" align="center" label="标签">
        <template #default="scope">
          <div v-for="item in scope.row.labelNameArr">
            {{ item }}
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="source" align="center" label="来源">
      </el-table-column>
      <el-table-column prop="author" align="center" label="上传人/作者" />
      <el-table-column prop="createTime" align="center" label="最新发布时间" />
      <el-table-column prop="createTime" align="center" label="创建时间" />
      <el-table-column prop="topLabel" align="center" label="是否置顶" />
      <el-table-column
        label="操作"
        align="center"
        width="150"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            link
            size="small"
            type="primary"
            @click="handleLook(scope.row)"
            >查看</el-button
          >
          <el-button
            type="primary"
            size="small"
            link
            v-hasPermi="['popular:content:cancelTop']"
            v-if="scope.row.top == '1'"
            @click="handleCancelTop(scope.row)"
            >取消置顶</el-button
          >
          <el-button
            type="primary"
            size="small"
            link
            v-hasPermi="['popular:content:setTop']"
            v-else
            @click="handleSetTop(scope.row)"
            >置顶</el-button
          >
          <el-button
            type="primary"
            size="small"
            link
            v-hasPermi="['popular:content:setShelf']"
            v-if="scope.row.enable == '0'"
            @click="handleDisabled(scope.row)"
            >禁用</el-button
          >
          <el-button
            type="primary"
            size="small"
            link
            v-hasPermi="['popular:content:cancelShelf']"
            v-else
            @click="handleEnable(scope.row)"
            >启用</el-button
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
    <!-- 科普详情 -->
    <el-drawer
      destroy-on-close
      title="科普详情"
      v-model="openInfo"
      @close="handleCloseInfo"
      :size="drawerOverWidth"
      modal-class="custom-drawer-modal custom-drawer-modal1"
    >
      <popularInfo
        :info="dataInfo"
        v-model:opened="openInfoStatus"
        v-model:source="InfoSource"
      ></popularInfo>
    </el-drawer>
  </div>
</template>

<script setup>
import { getLabelList, getLabelListAll } from "@/api/system/scale";
import {
  getPopularList,
  addPopularContent,
  popularDelete,
  popularGrounding,
  getPopularInfo,
  editPopular,
  popularSelectLabelList,
  popularOffShelf,
  popularCancelTop,
  popularSetTop,
  popularEnable,
  popularDisabled,
  bachUnEnable,
  bachEnable,
} from "@/api/system/popularScience";
import popularInfo from "./popularInfo.vue";
import { getToken, getStorage } from "@/utils/auth";
import Editor from "@/components/Editor";
import uploadALY from "@/components/uploadALY";
import variables from "@/assets/styles/variables.module.scss";
import useSettingsStore from "@/store/modules/settings";
import { batchAddHandpick } from "@/api/system/psyCourse";
import { ElMessageBox } from 'element-plus'
const settingsStore = useSettingsStore();
const drawerOverWidth = computed(() => settingsStore.drawerOverspreadWidth);
const barWidth = computed(() => {
  return variables.leaderbarWidth;
});

const { proxy } = getCurrentInstance();
const {
  popular_science_type,
  sys_software_brand,
  org_nature,
  sys_popular_science_status,
  popular_science_top,
} = proxy.useDict(
  "sys_popular_science_status",
  "popular_science_type",
  "sys_software_brand",
  "org_nature",
  "popular_science_top"
);
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  title: undefined,
  selectType: "1", //筛选类型 0本单位科普、1上级科普、2平台科普
  type: undefined, //类型 0 文章、1音频、2视频、3动漫
  status: undefined, //状态(0，未上架,1，上架中2，已下架）
  labelId: undefined,
  top: undefined, //置顶(1,是 0,否）
  mode: undefined, //添加方式0,平台端 1,
  orgId: undefined, //单位ID
  params: {
    beginTime: undefined,
    endTime: undefined,
  }, //{beginTime:发布开始时间，endTime：发布结束时间}
});
const dataInfo = ref({});
const pickerVal = ref("");
const InfoSource = ref("content");
const openInfo = ref(false);
const openInfoStatus = ref(true);
const uploadALYRef = ref();
const btnTitle = ref("");
const radioVal = ref("");
const tableList = ref([]);
const total = ref(0);
const title = ref("添加科普内容");
const open = ref(false);
const loading = ref(false);
const labelList = ref([]);
const tableCheckVal=ref([])
const userName = getStorage('userName')
const upload = reactive({
  // 设置上传的请求头部
  headers: {
    Authorization: "Bearer " + getToken(),
  },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
});
const checkedList = ref([]);
const videoId = ref();
const switchChange = (val) => {};
const clickSyn = (type) => {
	let title = ref('')
	if(tableCheckVal.value.length == 0){
		proxy.$modal.msgError("请选择选择数据");
    		return
	} else{
		  if(type == '1'){
        title = '确认将选择的数据添加到精选？'
      } else {
        title = '确认将选择的数据取消精选？'
      }
	}
	ElMessageBox.confirm( title, { confirmButtonText: '确认', cancelButtonText: '取消', type: 'warning', }
	).then(() => {
		const idArr = ref([])
		if(tableCheckVal.value.length > 0 ){
			tableCheckVal.value.forEach(item => {
				idArr.value.push(item.id)
			})
		}
		const ids = idArr.value.join(',')
		console.log(ids);
		batchAddHandpick({ids:ids,handpick:type}).then(res => {
			proxy.$modal.msgSuccess("添加精选成功");
		})
	}).catch(() => {
		title = ''
	})
}
const handleLook = (e) => {
  getPopularInfo(e.id).then((res) => {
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
        info: JSON.stringify(res.data),
        source: InfoSource.value,
      },
    });
  });
};
//时间选择监听
const pickerChange = (val) => {
  if (val) {
    queryParams.value.params = {
      beginTime: val[0],
      endTime: val[1],
    };
  } else {
    queryParams.value.params = {
      beginTime: undefined,
      endTime: undefined,
    };
  }
};
const handleCloseInfo = () => {
  openInfo.value = false;
  openInfoStatus.value = false;
};
//批量启停
const handleBachEnable = (e) => {
  let arr = [];
  for (let i = 0; i < checkedList.value.length; i++) {
    arr.push(checkedList.value[i].id);
  }
  if (arr.length > 0) {
    if (e == "0") {
      proxy.$modal
        .confirm("确认启用所选中科普")
        .then(function () {
          return bachUnEnable(arr.join(","));
        })
        .then(() => {
          getList();
          proxy.$modal.msgSuccess("操作成功");
        })
        .catch(() => {});
    } else {
      proxy.$modal
        .confirm("确认禁用所选中科普")
        .then(function () {
          return bachEnable(arr.join(","));
        })
        .then(() => {
          getList();
          proxy.$modal.msgSuccess("操作成功");
        })
        .catch(() => {});
    }
  } else {
    proxy.$modal.msgError("请先选中数据！");
  }
};
//禁用
const handleDisabled = (e) => {
  let rowId = e.id;
  let orgId = getStorage("orgId");
  proxy.$modal
    .confirm("确认禁用此科普？")
    .then(function () {
      return popularDisabled(rowId, orgId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("操作成功");
    })
    .catch(() => {});
};
//启用
const handleEnable = (e) => {
  let rowId = e.id;
  let orgId = getStorage("orgId");
  proxy.$modal
    .confirm("确认启用此科普？")
    .then(function () {
      return popularEnable(rowId, orgId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("操作成功");
    })
    .catch(() => {});
};
//取消-置顶
const handleCancelTop = (e) => {
  let rowId = e.id;
  proxy.$modal
    .confirm("确认取消置顶该科普？")
    .then(function () {
      return popularCancelTop(rowId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("操作成功");
    })
    .catch(() => {});
  /* popularTop(e.id).then(res=>{
			proxy.$modal.msgSuccess("操作成功");
		}) */
};
//置顶
const handleSetTop = (e) => {
  let rowId = e.id;
  proxy.$modal
    .confirm("确认置顶该科普？")
    .then(function () {
      return popularSetTop(rowId);
    })
    .then(() => {
      getList();
      proxy.$modal.msgSuccess("操作成功");
    })
    .catch(() => {});
  /* popularTop(e.id).then(res=>{
			proxy.$modal.msgSuccess("操作成功");
		}) */
};

const orgNatureChange = (val) => {};
const handleQuery = () => {
  queryParams.value.pageNum = 1;
  console.log(queryParams.value);
  getList();
};
const resetQuery = () => {
  queryParams.value.params = {
    beginTime: undefined,
    endTime: undefined,
  };
  pickerVal.value = "";
  proxy.resetForm("queryFormRef");
  queryParams.value.pageNum = 1;
  getList();
};
const handleAddFun = () => {
  open.value = true;
};

const handleSelectionChange = (arr) => {
  checkedList.value = arr;
};
const handleClose = () => {
  open.value = false;
};
const getList = () => {
  queryParams.value.orgNature = getStorage("orgNature");
  queryParams.value.stage = getStorage("stage");
  getPopularList(queryParams.value).then((res) => {
    tableList.value = res.rows;
    total.value = res.total;
    res.rows.forEach((item) => {
      let labelNameStr = item.labelNames;
      item.labelNameArr = labelNameStr.split(",");
    });
  });
};
/* 获取量表标签 */
const getLabelLists = () => {
  let data = {
    orgId: getStorage("orgId"),
    labelType: "1",
  };
  getLabelListAll(data).then((res) => {
    labelList.value = res.rows;
  });
  // popularSelectLabelList(orgId).then(res => {
  // 	labelList.value = res.data;
  // })
};
getLabelLists();
getList();
</script>

<style lang="scss">
.organpopular {
  padding: 0 0 20px;

  .el-form-item {
    align-items: center;
  }
}
</style>
<style scoped>
.avatar-uploader .avatar {
  width: 120px;
  height: 120px;
  display: block;
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 120px;
  text-align: center;
}
</style>
