<template>
  <div class="app-container">
    <div style="padding: 20px 0; position: relative">
      <el-table
        :data="callRecordList"
        :header-cell-style="{ background: '#E3F0FF !important' }"
      >
        <el-table-column
          type="index"
          label="序号"
          align="center"
          width="80"
          :index="indexMethod"
        />
        <el-table-column
          label="联系人姓名"
          width="500"
          align="center"
          prop="name"
        />
        <el-table-column label="热线电话" prop="phone" />
        <el-table-column label="操作" align="center" width="200">
          <template #default="scope">
            <!-- <el-button
              size="small"
              type="primary"
              link
              @click="showcaller('1', scope.row)"
              v-hasPermi="['system:orgRole:edit']"
              >编辑
            </el-button> -->
            <el-button
              size="small"
              type="danger"
              link
              @click="deletecaller(scope.row)"
              v-hasPermi="['system:orgRole:remove']"
              >删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="add-box" v-if="!adminStatus && callerList.length < 3">
        <el-button type="primary" plain @click="showcaller('0')"
          >添加号码</el-button
        >
      </div>
    </div>

    <!-- 添加/编辑 弹窗  -->
    <el-dialog
      :title="callertitle"
      v-model="showdiv"
      width="500px"
      style="text-align: center"
      append-to-body
    >
      <el-form
        label-width="130px"
        class="_addInputs"
        :model="formCaller"
        ref="formCaller"
        :rules="rulescaller"
      >
        <el-form-item
          v-if="answeringMode == 1"
          prop="name"
          label="联系人姓名 : "
        >
          <el-select
            v-model="formCaller.name"
            placeholder="请选择管理员"
            style="width: 100%"
            @change="changeStage"
          >
            <el-option
              v-for="item in virtualCallerList"
              :key="item.userId"
              :label="item.nickName"
              :value="item.nickName"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="answeringMode == 0"
          prop="name"
          label="联系人姓名 : "
        >
          <el-input
            v-model="formCaller.name"
            placeholder="请输入联系人姓名"
            class="_input"
          />
        </el-form-item>
        <el-form-item prop="phone" label="热线电话 : ">
          <el-input
            v-model="formCaller.phone"
            placeholder="请输入热线电话"
            :disabled="answeringMode == 1 ? true : false"
            class="_input"
          />
        </el-form-item>
      </el-form>
      <div
        slot="footer"
        class="dialog-footer"
        style="text-align: center; margin-top: 50px"
      >
        <el-button @click="cancelFun">取 消</el-button>
        <el-button type="primary" @click="submitcaller">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getMentalHotlineList,
  addCall,
  getOrgAnsweringMode,
  deleteCall,
  getMentalHotlineContactList,
} from "@/api/system/callRecord";
import useUserStore from "@/store/modules/user";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  data() {
    /* 手机号码格式校验 */
    const chekcPhone = (rule, value, callback) => {
      if (!value) {
        return callback(new Error("手机号不能为空"));
      } else {
        let reg = /^(400|400\d{3}|400\d{3}\d{4})$/;
        // let regs = /^1[3|4|5|6|7|8|9][0-9]\d{8}$/;
        let regs = /^(1[3-9]\d{9}|0\d{2,3}-?[1-9]\d{6,7})$/;
        if (reg.test(value) || regs.test(value)) {
          callback();
        } else {
          callback(new Error("请输入正确的手机号或者400热线或者固定电话号码"));
        }
      }
    };
    return {
      adminStatus: "",
      answeringMode: "",
      rechargeList: [],
      rulescaller: {
        name: [
          { required: true, message: "联系人姓名不能为空", trigger: "blur" },
        ],
        phone: [
          { required: true, message: "热线电话不能为空", trigger: "blur" },
          {
            validator: chekcPhone,
            message: "请输入正确的联系方式",
            trigger: "blur",
          },
        ],
      },

      callertitle: "",
      callertype: "",
      formCaller: {},
      showdiv: false,
      addform: {},
      title1: "通话充值",
      open1: false,
      formVal: {},
      callerList: [],
      BoundList: [],
      virtualCallerList: [],
      BalanceInfo: {},
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      callRecordList: [],
      pickerVal: "",
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        params: { beginTime: undefined, endTime: undefined }, //{beginTime:发布开始时间，endTime：发布结束时间}
      },
      orgId: "2a51fbe45380419889a7191ba6bc0422",
    };
  },
  mounted() {
    this.adminStatus = computed(() => useUserStore().adminStatus).value;
    // this.formVal = JSON.parse(this.$route.query.detail);
    this.addform.userName = this.formVal.userName || "";
    this.addform.orgName = this.formVal.orgName || "";
    this.getList();
    this.getOrgAnsweringMode();
    this.getcallerList();
  },
  methods: {
    changeStage(e) {
      this.virtualCallerList.forEach((item) => {
        if (item.nickName == e) {
          this.formCaller.phone = item.phonenumber;
        }
      });
    },
    getcallerList() {
      const orgId = getStorage("orgId");
      let data = { orgId: orgId };
      getMentalHotlineContactList(data).then((response) => {
        this.virtualCallerList = response.data;
      });
    },
    submitForm() {
      let query = {
        orgId: this.formVal.orgId,
        rechargeType: this.addform.rechargeType,
        rechargeMinutes: this.addform.rechargeMinutes,
        rechargePersonal: this.addform.rechargePersonal,
        rechargeAmount: this.addform.rechargeAmount,
        evidentiaryMaterial: this.addform.evidentiaryMaterial,
        note: this.addform.note,
      };
      console.log(query, "query");
      this.$refs.addformRef.validate((valid) => {
        if (valid) {
          PostCallRecharge(query).then((response) => {
            this.$message({
              message: response.msg || "保存成功",
              type: "success",
            });
            this.addform = {};
            this.open1 = false;
            this.getList();
          });
        } else {
          return false;
        }
      });
    },
    cancel() {
      this.addform = {};
      this.open1 = false;
    },
    cancelFun() {
      this.$refs.formCaller.clearValidate();
      this.showdiv = false;
    },
    submitcaller() {
      console.log(this.callertype, this.formCaller, "this.callertype");
      //   完成校验后执行
      this.$refs.formCaller.validate((valid) => {
        if (valid) {
          if (this.callertype == 1) {
            sysEquipmentCall(this.formCaller).then((response) => {
              this.$message({
                message: "修改成功",
                type: "success",
              });
              this.showdiv = false;
              this.getList();
            });
          } else {
            let data = {
              userId: getStorage("userId"),
              orgId: getStorage("orgId"),
              answeringMode: this.answeringMode,
              phone: this.formCaller.phone,
              name: this.formCaller.name,
            };
            addCall(data).then((response) => {
              this.$message({
                message: "添加成功",
                type: "success",
              });
              this.showdiv = false;
              this.getList();
            });
          }
        }
      });
    },
    deletecaller(item) {
      this.$confirm("确认删除该条数据吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
      })
        .then(() => {
          let id = item.id;
          deleteCall(id).then((response) => {
            this.$message({
              message: "删除成功",
              type: "success",
            });
            this.getList();
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    showcaller(type, item) {
      this.callertype = type;
      this.showdiv = true;
      if (type == 0) {
        this.callertitle = "新增";
        this.formCaller = {};
      } else {
        this.callertitle = "编辑";
        // let data = {
        //   id: item.id,
        //   answeringMode: this.answeringMode,
        // };
        let id = item.id;
        let answeringMode = this.answeringMode;
        getcallerDtail(id, answeringMode).then((response) => {
          this.formCaller = response.data.sysEquipmentCall;
        });
      }
    },
    openRecharge() {
      this.open1 = true;
    },
    changeDis(item) {
      item.disabled = !item.disabled;
    },
    editName(item) {
      let data = {
        id: item.id,
        equipmentName: item.equipmentName,
      };
      orgEquipmentPut(data).then((response) => {
        this.$message({
          message: "修改成功",
          type: "success",
        });
        item.disabled = true;
      });
    },
    getOrgAnsweringMode() {
      const orgId = getStorage("orgId");
      getOrgAnsweringMode(orgId).then((response) => {
        this.answeringMode = response.data.answeringMode;
        if (this.answeringMode == 0) {
          console.log("心理专线");
        } else {
          console.log("虚拟通话");
        }
      });
    },
    getBalanceInfo() {
      const orgId = this.formVal.orgId;
      getBalanceInfo(orgId).then((response) => {
        this.BalanceInfo = response.data;
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.queryParams.orgId = getStorage("orgId");
      this.download(
        "system/orgEquipmentCallRecord/export",
        {
          ...this.queryParams,
        },
        `org_equipment_call_record_${new Date().getTime()}.xlsx`
      ).then((response) => {
        console.log(response, "response");
      });
    },
    getList() {
      //   getData("recharge_type").then((res) => {
      //     this.rechargeList = res.data;
      //   });
      let that = this;
      that.loading = true;
      //   that.queryParams.orgId = that.formVal.orgId;
      let query = {
        pageNum: that.queryParams.pageNum,
        pageSize: that.queryParams.pageSize,
        orgId: getStorage("orgId"),
      };
      getMentalHotlineList(query).then((response) => {
        that.callRecordList = response.rows;
        that.total = response.total;
        that.loading = false;
      });
    },
    pickerChange(val) {
      if (val) {
        this.queryParams.params = {
          beginTime: val[0],
          endTime: val[1],
        };
      } else {
        this.queryParams.params = {
          beginTime: undefined,
          endTime: undefined,
        };
      }
    },
    handleUpdate(row, type) {
      console.log(row, type);
      this.$router.push({
        path: "detailOrgEquimentCallconfiguration",
        query: {
          type: type,
          detail: JSON.stringify(row),
        },
      });
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = {
        params: { beginTime: undefined, endTime: undefined },
      };
      this.pickerVal = "";
      this.queryParams.pageNum = 1;
      this.queryParams.pageSize = 10;
      this.getList();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      //   this.ids = selection.map((item) => item.id);
      //   this.single = selection.length !== 1;
      //   this.multiple = !selection.length;
    },
  },
};
</script>
<style scoped>
.top {
  display: flex;
  align-items: center;
  padding: 20px;
  .span {
    width: 4px;
    height: 18px;
    border-radius: 5px;
    background-color: #3794fe;
  }
  .title {
    width: 280px;
    margin-left: 10px;
    font-size: 20px;
  }
}
.flex-box {
  display: flex;
  flex-direction: row;
  width: 100%;
  flex-wrap: wrap;
  .flex-item {
    width: 20%;
    position: relative;
    padding: 20px;
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    .caozuo {
      position: absolute;
      bottom: 0;
      right: 0;
      color: #00bfbf;
      cursor: pointer;
    }
    .time {
      font-size: 14px;
      color: #ccc;
    }
    .equipmentCode {
      font-size: 14px;
      color: #9f9c9c;
      margin: 6px 0;
    }
    .text {
      width: 100%;
      display: flex;

      .t-title {
        width: 50%;
        margin-bottom: 20px;
        text-align: right;
      }
    }
    .equipmentName {
      display: flex;
      align-items: center;
    }
    ::v-deep .el-input__inner {
      text-align: center;
    }
  }
  .background-box {
    padding: 40px 0;
    border: 1px solid #3794fe;
    width: 22%;
    border-radius: 10px;
    margin-right: 30px;
    display: flex;
    flex-direction: column !important;
    background: linear-gradient(to bottom, #e3f0ff, #fcfdff);
    .color-span {
      font-size: 30px;
      color: #3794fe;
    }
  }
  .border-box {
    width: 22%;
    border-radius: 10px;
    margin-right: 30px;
    border: 1px solid #3794fe;
  }
}

.add-box {
  width: 100%;
  text-align: right;
  margin-top: 20px;
}
</style>
