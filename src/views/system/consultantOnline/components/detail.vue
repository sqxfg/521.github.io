<template>
  <div class="app-container">
    <div class="div-title">入驻流程</div>
    <div class="box" style="margin-left: 100px">
      <el-timeline :reverse="true">
        <el-timeline-item v-for="(activity, index) in listtimeline" :key="index" color="#2991FF" size="large" type="primary">
          <div class="left">
            <div class="list-title">{{ activity.status }}</div>
          </div>
          <div class="ml10">
            <div class="list-title">{{ activity.updateTime }}</div>
            <div class="list-company">{{ activity.remarks }}</div>
          </div>
        </el-timeline-item>
      </el-timeline>
    </div>
    <div class="div-title">基本信息</div>
    <div class="box">
      <el-descriptions title="" :column="5">
        <el-descriptions-item label="姓名：">
          <el-input disabled v-model="queryParams.name" placeholder="请输入姓名" clearable style="width: 210px" />
        </el-descriptions-item>
        <el-descriptions-item label="性别：">
          <el-input disabled v-model="queryParams.sex" placeholder="请输入性别" clearable style="width: 180px" />
        </el-descriptions-item>
        <el-descriptions-item label="手机号：">
          <el-input :disabled="disabled" v-model="queryParams.phone" placeholder="请输入手机号" clearable style="width: 180px" />
        </el-descriptions-item>
        <el-descriptions-item label="您从事的岗位：">
          <el-select :disabled="disabled" v-model="queryParams.post" style="width: 180px" placeholder="请选择岗位" clearable>
            <el-option v-for="item in postList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue" />
          </el-select>
        </el-descriptions-item>
        <el-descriptions-item label="资质职称：">
          <el-select :disabled="disabled" v-model="queryParams.professionalTitle" style="width: 180px" placeholder="请选择资质职称" clearable>
            <el-option v-for="item in titleList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue" />
          </el-select>
        </el-descriptions-item>
        <el-descriptions-item label="擅长领域：">
          <el-select :disabled="disabled" v-model="queryParams.field" clearable placeholder="请选择擅长领域" multiple :multiple-limit="10" style="width: 180px">
            <el-option v-for="item in fieldList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
          </el-select>
        </el-descriptions-item>
        <el-descriptions-item label="个人简介：">
          <el-input :disabled="disabled" v-model="queryParams.personalProfile" placeholder="请输入个人简介" clearable style="width: 460px" />
        </el-descriptions-item>
      </el-descriptions>
      <el-descriptions title="" :column="2">
        <el-descriptions-item label="申请时间：" width="327px">
          <el-input disabled v-model="queryParams.applyTime" placeholder="请输入申请时间" clearable style="width: 180px" />
        </el-descriptions-item>
        <el-descriptions-item label="当前状态：">
          <el-input disabled v-model="queryParams.status" placeholder="请输入当前状态" clearable style="width: 460px" />
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <div class="div-title">附件信息</div>
    <div class="box">
      <div class="id-card">
        <div class="card-item" v-for="i of idCardList" :key="i.id">
          <div class="card-title">
            {{ i.title }}
          </div>
          <div class="card-img">
            <!-- <image-upload v-model="i.url" /> -->
            <uploadImg v-model="i.url" :limit="i.id == 3 ? 9 : 1" :disabled="disabled"></uploadImg>
          </div>
          <div class="card-item-icon">
            <el-icon>
              <search />
            </el-icon>
          </div>
        </div>
      </div>
    </div>
    <div class="_btns">
      <el-button @click="cancel('formVal')">取消</el-button>
      <el-button v-if="typedetail == 3" type="primary" @click="cancel('formVal')">确定</el-button>
      <el-button v-if="typedetail == 2" type="primary" @click="savefun()">保存</el-button>
      <el-button v-if="typedetail == 1" type="primary" @click="success()">审核通过</el-button>
      <el-button v-if="typedetail == 1" type="danger" @click="fail()">审核失败</el-button>
    </div>
    <!-- 审核失败对话框 -->
    <el-dialog :title="failtitle" v-model="open" width="500px" append-to-body>
      <div>请输入失败原因：</div>
      <el-input v-model="failText" placeholder="" clearable type="textarea" :rows="2" />
      <div slot="footer" class="dialog-footer" style="margin-top: 20px">
        <el-button type="primary" @click="failfun(failText)">确 定</el-button>
        <el-button @click="failcancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import uploadImg from "@/components/ImageUpload";
import { getData } from "@/api/dictionaryTable";
import {getConsultantOnlineFlow, getConsultantOnline, updateConsultantOnline} from "@/api/system/consultantOnline";
export default {
  components: {
    uploadImg,
  },
  data() {
    return {
      disabled: true,
      failtitle: "失败原因",
      failText: "",
      open: false,
      // 岗位
      postList: "",
      // 资质职称
      titleList: "",
      // 擅长领域
      fieldList: "",
      typedetail: "",
      listtimeline: [],
      queryParams: {},
      idCardList: [
        {
          id: "1",
          title: "身份证人像面",
          url: "",
        },
        {
          id: "2",
          title: "身份证国徽面",
          url: "",
        },
        {
          id: "3",
          title: "资质职称",
          url: "",
        },
      ],
    };
  },
  methods: {
    //保存
    savefun() {
      let query = this.queryParams;
      if (query.field) {
        query.field = query.field.join(",");
      }
      if (query.sex && query.sex == "男") {
        query.sex = "0";
      } else if (query.sex && query.sex == "女") {
        query.sex = "1";
      }
      if (query.status == "待审核") {
        query.status = "0";
      } else if (query.status == "审核成功") {
        query.status = "1";
      } else if (query.status == "审核失败") {
        query.status = "2";
      }
      query.imageFace = this.idCardList[0].url;
      query.imageEmblem = this.idCardList[1].url;
      query.imageTitle = this.idCardList[2].url;
      updateConsultantOnline(query).then((response) => {
        this.$modal.msgSuccess("保存成功");
        this.$router.go(-1);
      });
    },
    //审核失败
    fail() {
      this.open = true;
    },
    failcancel() {
      this.open = false;
      this.failText = "";
    },
    failfun(failText) {
      this.open = false;
      let query = {};
      if (failText == "") {
        this.$modal.msgError("请输入失败原因");
        return;
      }
      query.status = 2;
      query.failureReason = failText;
      query.id = this.querydetail.id;
      updateConsultantOnline(query).then((response) => {
        if (response.code === 200) {
          this.$modal.msgSuccess("操作成功");
          this.$router.go(-1);
        } else {
          this.$modal.msgError(response.msg);
        }
      });
    },
    success() {
      let query = {};
      query.status = 1;
      query.id = this.querydetail.id;
      updateConsultantOnline(query).then((response) => {
        if (response.code === 200) {
          this.$modal.msgSuccess("操作成功");
          this.$router.go(-1);
        } else {
          this.$modal.msgError(response.msg);
        }
      });
    },
    cancel() {
      this.$router.go(-1);
    },
    //获取入驻流程信息
    getConsultantOnlineFlow() {
      const id = this.querydetail.id;
      getConsultantOnlineFlow(id).then((response) => {
        this.listtimeline = response.data;
      });
    },
    getList() {
      //岗位列表
      getData("consultant_post").then((res) => {
        this.postList = res.data;
      });

      //资质职称列表
      getData("consultant_title").then((res) => {
        this.titleList = res.data;
      });

      //擅长领域列表
      getData("consultant_field").then((res) => {
        this.fieldList = res.data;
      });
    },
    getinfo() {
      const id = this.querydetail.id;
      getConsultantOnline(id).then((response) => {
        this.queryParams = response.data;
        if (this.queryParams.sex && this.queryParams.sex == 0) {
          this.queryParams.sex = "男";
        } else {
          this.queryParams.sex = "女";
        }
        if (this.queryParams.status && this.queryParams.status == 0) {
          this.queryParams.status = "待审核";
        } else if (this.queryParams.status && this.queryParams.status == 1) {
          this.queryParams.status = "审核成功";
        } else if (this.queryParams.status && this.queryParams.status == 2) {
          this.queryParams.status = "审核失败";
        }
        this.idCardList[0].url = this.queryParams.imageFace;
        this.idCardList[1].url = this.queryParams.imageEmblem;
        this.idCardList[2].url = this.queryParams.imageTitle;
        if (this.queryParams.field) {
          let field = this.queryParams.field;
          let arr = [];
          field = field.split(",");
          field.forEach((Item) => {
            this.fieldList.forEach((p) => {
              if (Item == p.dictValue) {
                arr.push(p.dictValue);
              }
            });
          });
          this.queryParams.field = arr;
        }
      });
    },
  },
  mounted() {
    this.getList();
    this.$nextTick(() => {
      this.getConsultantOnlineFlow();
      this.getinfo();
    });
    this.typedetail = this.$route.query.type;
    if (this.typedetail == 2) {
      this.disabled = false;
    }
    this.querydetail = JSON.parse(this.$route.query.detail);
  },
};
</script>

<style scoped lang="scss">
.app-container {
  .div-title {
    width: 100%;
    height: 30px;
    display: flex;
    align-items: center;
    padding-left: 50px;
    margin-bottom: 25px;
  }
  .div-title::before {
    content: "";
    display: inline-block;
    width: 5px;
    height: 25px;
    margin-right: 10px;
    background-color: #3794fe;
  }
  .box {
    padding-left: 60px;
    margin-bottom: 10px;
  }

  .list-title {
    font-size: 16px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #181b1e;
  }
  .list-company {
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #2991ff;
  }
  .list-desc {
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #596878;
  }
  //左侧
  .left {
    position: absolute;
    left: -94px;
    top: 0;
  }
  .id-card {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    .card-item {
      width: 400px;
      height: 250px;
      position: relative;
      .card-title {
        height: 40px;
      }
      .card-img {
        padding-left: 20px;
        padding-top: 10px;
        max-height: calc(100% - 40px);
        overflow-y: auto;
        border: 8px solid #ccc;
      }
      .card-item-icon {
        position: absolute;
        bottom: 0;
        color: #aaaaaa;
        font-size: 22px;
        cursor: pointer;
        right: -35px;
      }
    }
  }
  ._btns {
    margin-top: 50px;
    margin-bottom: 10px;
    .el-button {
      width: 100px;
    }
  }
}
</style>
