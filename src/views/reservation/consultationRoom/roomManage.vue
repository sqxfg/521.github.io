<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-12 08:37:21
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-03 19:40:16
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\consultationRoom\roomManage.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 咨询室管理 -->
<template>
  <div class="app-container">
    <!-- 顶部title -->
    <div class="topTitle">
      <div class="h1tit">以下为本单位所有功能室，您可对其进行管理</div>
      <el-button class="addRoom" type="primary" @click="addRoomShow"
        >添加功能室</el-button
      >
    </div>
    <!-- 信息 -->
    <div class="roomList" v-if="rooms.length > 0">
      <!-- v-for="(obj,index) in rooms" -->
      <el-row class="rowRoom" :key="index">
        <el-col
          :span="5.5"
          class="roomItem"
          v-for="item in rooms"
          :key="item.id"
        >
          <div class="stateTit">
            {{ item.status == 0 ? "启用中" : "已停用"
            }}<span v-if="item.status == 0 && item.isScheduling == 1"
              >-已排班</span
            >
          </div>
          <el-image class="roomImg" :src="item.image" fit="contain"></el-image>
          <!-- <div class="roomImg"></div> -->
          <div class="msgBox">
            <div class="roomName">{{ item.consultingName }}</div>
            <div class="address">
              <el-icon class="icon"><Location /></el-icon
              >{{ item.consultingAddress }}
            </div>
            <div class="headMsg">
              <el-icon class="icon"><User /></el-icon
              >{{ item.contactPerson }}-{{ item.contactPhone }}
            </div>
          </div>
          <div class="edit">
            <span class="blue" @click="editRoomById(item.id)">编辑信息</span>
            <span
              class="blue"
              @click="goRanking(0, item)"
              v-if="item.status == 0 && item.isScheduling == 1"
              >排班信息</span
            >
            <span
              class="blue"
              @click="goRanking(1, item)"
              v-if="item.status == 0 && item.isScheduling == 0"
              >排班</span
            >
            <span class="blue" @click="deleteRoom(item)" v-if="item.status == 1"
              >删除</span
            >
          </div>
        </el-col>
      </el-row>
    </div>
    <el-table v-else :data="rooms">
      <el-table-column label=""></el-table-column>
    </el-table>

    <el-drawer
      v-model="show"
      size="25%"
      modal-class="custom-drawer-modal"
      class="el-drawer-pr"
      :title="id ? '编辑功能室' : '添加功能室'"
      @close="closeRoom"
    >
      <div class="el-drawer-line"></div>
      <el-form
        label-width="155px"
        :rules="rules"
        :model="data"
        ref="formRef"
        class="el-form-height"
      >
        <el-form-item label="功能室名称：" prop="consultingName">
          <el-input
            class="el-drawer-input-width"
            placeholder="请输入功能室名称"
            v-model="data.consultingName"
          ></el-input>
        </el-form-item>
        <el-form-item label="负责人：" prop="contactPerson">
          <el-input
            class="el-drawer-input-width"
            placeholder="请输入负责人名称"
            v-model="data.contactPerson"
          ></el-input>
        </el-form-item>
        <el-form-item label="联系方式：" prop="contactPhone">
          <el-input
            class="el-drawer-input-width"
            placeholder="请输入联系方式"
            v-model="data.contactPhone"
          ></el-input>
        </el-form-item>
        <el-form-item label="地址：" prop="consultingAddress">
          <el-input
            class="el-drawer-input-width"
            placeholder="请输入地址"
            v-model="data.consultingAddress"
          ></el-input>
        </el-form-item>
        <el-form-item label="当前状态：" prop="status">
          <el-radio-group v-model="data.status" class="ml-4">
            <el-radio-button label="0">启用</el-radio-button>
            <el-radio-button label="1">禁用</el-radio-button>
          </el-radio-group>
          <!-- <el-switch
            v-model="open"
            class="ml-2"
            active-text="启用"
            inactive-text="禁用"
            style="
              --el-switch-on-color: #13ce66;
              --el-switch-off-color: #ff4949;
            "
          /> -->
        </el-form-item>
        <el-form-item
          label="功能室图片："
          prop="image"
          style="padding-right: 20px"
        >
          <el-upload
            :action="upload.url"
            accept="image/#"
            :before-upload="handleUploadImgBefore"
            class="avatar-uploader"
            :headers="upload.headers"
            :on-success="handleUploadSuccess"
            :show-file-list="false"
          >
            <el-image
              v-if="data.image"
              :src="data.image"
              class="avatar"
              fit="cover"
            />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>
        <el-form-item label="" class="btns">
          <el-button type="" @click="refreshForm">取消</el-button>
          <el-button type="primary" @click="saveRoom">保存</el-button>
        </el-form-item>
      </el-form>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import {
  roomList,
  addRoom,
  editRoom,
  getRoomById,
  delRoom,
} from "@/api/reservation/roomManage.js";
import { getStorage, getToken } from "@/utils/auth";
import { validateInputRegular } from "@/utils/reg.js";
const { proxy } = getCurrentInstance();
const show = ref(false);
const open = ref("0");

const addRoomShow = () => {
  show.value = true;
};

const id = ref("");
// 咨询室list
const rooms = ref([]);
onMounted(async () => {
  await getRoomList();
});

// 获取咨询室list
const getRoomList = async () => {
  const res = await roomList();
  rooms.value = res.rows;
};

// 新增data
const data = ref({
  consultingName: "",
  contactPerson: "",
  contactPhone: "",
  consultingAddress: "",
  status: "",
  image: "",
});
// 新增form校验
const rules = ref({
  consultingName: [
    {
      required: true,
      validator: validateInputRegular,
      trigger: "blur",
      regName: "功能室名称",
    },
  ],
  contactPerson: [
    {
      required: true,
      validator: validateInputRegular,
      trigger: "blur",
      regName: "负责人名称",
    },
  ],
  contactPhone: [
    {
      required: true,
      validator: validateInputRegular,
      trigger: "blur",
      regName: "联系方式",
    },
  ],
  consultingAddress: [
    {
      required: true,
      validator: validateInputRegular,
      trigger: "blur",
      regName: "地址",
    },
  ],
  status: [
    {
      required: true,
      trigger: "blur",
      regName: "状态",
      message: "请选择状态",
    },
  ],
  image: [
    {
      required: true,
      trigger: ["blur", "change"],
      message: "请上传封面图片",
    },
  ],
});

const upload = ref({
  // 设置上传的请求头部
  headers: { Authorization: "Bearer " + getToken() },
  // 上传的地址
  url: import.meta.env.VITE_APP_BASE_API + "/file/upload",
});

const fileType = ref(["png", "jpg", "jpeg", "JPG"]);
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
  if (res.code === 200) {
    data.value.image = res.data.url;
  }
};
const router = useRouter();
const goRanking = (type, data) => {
  if (type == 0) {
    // 查看
    router.push({
      path: "roomRank",
      query: {
        type: 0,
        id: data.id,
        consultingName: data.consultingName,
        consultingAddress: data.consultingAddress,
        contactPerson: data.contactPerson,
        contactPhone: data.contactPhone,
      },
    });
  } else if (type == 1) {
    // 排班
    router.push({
      path: "roomRank",
      query: {
        type: 1,
        id: data.id,
        consultingName: data.consultingName,
        consultingAddress: data.consultingAddress,
        contactPerson: data.contactPerson,
        contactPhone: data.contactPhone,
      },
    });
  }
};

const formRef = ref(null);
// 新增咨询室
const saveRoom = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      //   if (open.value) {
      //     data.value.status = 0;
      //   } else {
      //     data.value.status = 1;
      //   }
      if (id.value) {
        data.value.id = id.value;
        const res = await editRoom(data.value);
        if (res.code == 200) {
          proxy.$modal.msgSuccess("编辑成功!");
        }
      } else {
        const res = await addRoom(data.value);
        if (res.code == 200) {
          proxy.$modal.msgSuccess("新增成功!");
        }
      }

      refreshForm();
      getRoomList();
    }
  });
};

// 删除咨询室
const deleteRoom = (e) => {
  if (e.isScheduling == 1) {
    proxy.$modal
      .confirm("该功能室已排班，确定将其删除并清除对应排班记录吗?")
      .then(() => {
        delRoom(e.id).then(async (res) => {
          proxy.$modal.msgSuccess("删除成功!");
          refreshForm();
          getRoomList();
        });
      });
  } else {
    proxy.$modal.confirm("确认删除该功能室吗？").then(() => {
      delRoom(e.id).then(async (res) => {
        proxy.$modal.msgSuccess("删除成功!");
        refreshForm();
        getRoomList();
      });
    });
  }
};

// 重置数据和form
const refreshForm = () => {
  data.value = {
    consultingName: "",
    contactPerson: "",
    contactPhone: "",
    consultingAddress: "",
    status: "",
    image: "",
  };
  formRef.value.clearValidate();
  formRef.value.resetFields();

  show.value = false;
};
const closeRoom = () => {
  refreshForm();
};
// 编辑咨询室
const editRoomById = async (roomId) => {
  id.value = roomId;
  const res = await getRoomById(roomId);
  data.value = res.data;
  //   if (res.data.status == 0) {
  //     open.value = true;
  //   } else {
  //     open.value = false;
  //   }
  show.value = true;
};
</script>

<style lang="scss" scoped>
.topTitle {
  padding: 3vh 0;
  display: flex;
  justify-content: space-between;
  .h1tit {
    font-size: 14px;
    color: #666666;
  }
  .addRoom {
    position: absolute;
    right: 3vw;
  }
}
.roomList {
  // width: 100vw;
  // display: flex;
  // justify-content: center;
  // padding: 0 6vw;
  .rowRoom {
    display: flex;
    // justify-content: flex-start;
    gap: 4%;
  }
  .el-form-item__label {
    display: inline-flex;
    justify-content: flex-end;
  }
  .roomItem {
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 1px solid #d7d7d7;
    border-radius: 5px;
    padding: 3vh 2vw;
    box-sizing: border-box;
    margin-bottom: 3vh;
    .stateTit {
      text-align: center;
      margin-bottom: 1vh;
    }
    .roomImg {
      width: 15vw;
      height: 12vh;
      object-fit: fill;
      // background-color: aqua;
      border-radius: 6px;
    }
    .edit {
      width: 100%;
      display: flex;
      justify-content: space-between;
      margin-top: 1vh;
      .blue {
        color: #3794fe;
        font-size: 14px;
        cursor: pointer;
      }
    }
    .msgBox {
      width: 100%;
      display: flex;
      flex-direction: column;
      margin-top: 1vh;
      .roomName,
      .address,
      .headMsg {
        margin-bottom: 1vh;
        display: flex;
        align-items: center;
        font-size: 14px;
        color: #666666;
      }
      .roomName {
        font-size: 16px;
        font-weight: 500;
      }
    }

    .address,
    .headMsg {
      color: #7f7f7f;
    }
  }
}
.btns {
  position: absolute;
  bottom: 3vh;
  width: 100%;
  ::v-deep .el-form-item__content {
    display: flex;
    justify-content: center;
    margin-left: 0 !important;
  }
}
</style>
