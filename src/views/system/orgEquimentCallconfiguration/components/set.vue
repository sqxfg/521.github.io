<template>
  <div class="app-container">
    <div class="top">
      <div class="span"></div>
      <div class="title">通话配置</div>
    </div>
    <div class="flex-box">
      <div
        class="flex-item border-box"
        v-for="(item, index) in BoundList"
        :key="index"
      >
        <!-- <el-icon size="100px"><Platform /></el-icon> -->
        <img
          style="width: 145px; height: 82px"
          src="../../../../assets/images/image44.png"
        />
        <div class="time">{{ item.createTime }}</div>
        <div class="equipmentCode">{{ item.equipmentCode }}</div>
        <div class="equipmentName">
          <el-input
            style="width: 230px"
            v-model="item.equipmentName"
            :disabled="item.disabled"
          ></el-input>
          <el-icon
            v-show="item.disabled"
            style="margin-left: 10px; cursor: pointer"
            @click="changeDis(item)"
            ><Edit
          /></el-icon>
          <!-- 保存图标 -->
          <el-icon
            v-show="!item.disabled"
            style="margin-left: 10px; cursor: pointer"
            @click="editName(item)"
          >
            <Select />
          </el-icon>
        </div>
      </div>
    </div>
    <div class="top">
      <div class="span"></div>
      <div class="title">以下为单位绑定的接听老师</div>
    </div>
    <div style="padding: 20px 0; position: relative">
      <el-table
        :data="callerList"
        :header-cell-style="{ background: '#E3F0FF !important' }"
      >
        <el-table-column
          v-if="answeringMode == 1"
          label="用户名"
          align="center"
          prop="userName"
        />
        <!-- <el-table-column
          v-if="answeringMode == 1"
          label="用户名"
          align="center"
          prop="userName"
        /> -->
        <el-table-column
          v-if="answeringMode == 0"
          label="通话终端号码"
          align="center"
          prop="phone"
        />
        <el-table-column label="姓" align="center" prop="lastName" />
        <el-table-column
          v-if="answeringMode == 0"
          label="名"
          align="center"
          prop="firstName"
        />
        <el-table-column label="操作" align="center" width="200">
          <template #default="scope">
            <el-button
              size="small"
              type="primary"
              link
              @click="showcaller('1', scope.row)"
              v-hasPermi="['system:orgRole:edit']"
              >编辑
            </el-button>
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
    <!-- <div class="flex-box">
      <div
        class="flex-item"
        style="width: 25%"
        v-for="(item, index) in callerList"
        :key="index"
      >
        <div class="text">
          <div class="t-title">通话终端号码 {{ index + 1 }}：</div>
          <div style="margin-left: 20px">{{ item.phone }}</div>
        </div>

        <div class="text">
          <div class="t-title">姓氏：</div>
          <div style="margin-left: 20px">{{ item.lastName }}</div>
        </div>
        <div class="text">
          <div class="t-title">名字：</div>
          <div style="margin-left: 20px">{{ item.firstName }}</div>
        </div>
        <div class="caozuo">
          <span style="margin-right: 20px" @click="showcaller('1', item)"
            >编辑</span
          >
          <span @click="deletecaller(item)">删除</span>
        </div>
      </div>
      <div
        class="add-box"
        v-if="!adminStatus && callerList.length < 3"
        @click="showcaller('0')"
      >
        添加号码
      </div>
    </div> -->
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
          prop="userId"
          label="虚拟终端号码 : "
        >
          <el-select
            v-model="formCaller.userId"
            placeholder="请选择虚拟终端号码"
            style="width: 100%"
          >
            <el-option
              v-for="item in virtualCallerList"
              :key="item.userId"
              :label="item.userName"
              :value="item.userId"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="answeringMode == 0"
          prop="phone"
          label="通话终端号码 : "
        >
          <el-input
            v-model="formCaller.phone"
            placeholder="请输入通话终端号码"
            class="_input"
          />
        </el-form-item>
        <el-form-item prop="lastName" label="姓氏 : ">
          <el-input
            v-model="formCaller.lastName"
            placeholder="请输入姓氏"
            class="_input"
          />
        </el-form-item>
        <el-form-item
          v-if="answeringMode == 0"
          prop="firstName"
          label="名字 : "
        >
          <el-input
            v-model="formCaller.firstName"
            placeholder="请输入名字"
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
    <div class="top" v-if="adminStatus">
      <div class="span"></div>
      <div class="title">余额配置</div>
    </div>
    <div class="flex-box" v-if="adminStatus">
      <div
        class="flex-item background-box"
        style="flex-direction: row; justify-content: space-around"
      >
        <div style="margin-bottom: 10px">使用分钟数</div>
        <div>
          <span class="color-span">{{ BalanceInfo.usedTime }}</span> 分钟
        </div>
      </div>
      <div
        class="flex-item background-box"
        style="flex-direction: row; justify-content: space-around"
      >
        <div style="margin-bottom: 10px">剩余分钟数</div>
        <div>
          <span class="color-span">{{ BalanceInfo.timeBalance }}</span> 分钟
        </div>
      </div>
      <div
        class="flex-item background-box"
        style="flex-direction: row; justify-content: space-around"
      >
        <div style="margin-bottom: 10px">总时长</div>
        <div>
          <span class="color-span">{{ BalanceInfo.totalTime }}</span> 分钟
        </div>
      </div>
      <div
        class="flex-item background-box"
        style="flex-direction: row; justify-content: space-around"
      >
        <div style="margin-bottom: 10px">充值总金额</div>
        <div>
          <span class="color-span">{{ BalanceInfo.totalRecharge }}</span> 元
        </div>
      </div>
    </div>
    <el-form
      v-if="adminStatus"
      style="margin-top: 40px"
      :model="queryParams"
      ref="queryForm"
      :inline="true"
      v-show="showSearch"
      label-width="68px"
    >
      <el-form-item prop="pickerVal">
        <el-date-picker
          @change="pickerChange"
          v-model="pickerVal"
          type="daterange"
          value-format="YYYY-MM-DD"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >查询</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
      <el-form-item style="float: right">
        <el-button type="primary" plain @click="openRecharge">充值</el-button>
      </el-form-item>
    </el-form>
    <el-table
      v-if="adminStatus"
      v-loading="loading"
      :data="callRecordList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column type="index" width="50" align="center" label="序号" />
      <el-table-column label="充值时间" align="center" prop="createTime" />
      <el-table-column
        label="充值分钟数"
        align="center"
        prop="rechargeMinutes"
      />
      <el-table-column label="操作帐号" align="center" prop="userName" />
      <el-table-column label="充值类型" align="center" prop="rechargeType">
        <template #default="scope">
          <div v-if="scope.row.rechargeType == 0">赠送</div>
          <div v-else-if="scope.row.rechargeType == 1">续费</div>
          <div v-else>解绑退回</div>
        </template>
      </el-table-column>
      <el-table-column
        label="充值金额（元）"
        align="center"
        prop="rechargeAmount"
      />
      <el-table-column label="充值人" align="center" prop="rechargePersonal" />
      <el-table-column label="备注" align="center" prop="note" />
    </el-table>

    <pagination
      v-if="adminStatus"
      v-show="total > 0"
      :total="total"
      v-model:page.sync="queryParams.pageNum"
      v-model:limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
    <!-- 充值弹窗 -->
    <el-drawer
      :title="title1"
      v-model="open1"
      @close="handleClose"
      size="550"
      modal-class="custom-drawer-modal custom-drawer-modal1"
    >
      <el-form
        ref="addformRef"
        :inline="true"
        :rules="rules"
        :model="addform"
        class="el-form"
        label-width="120px"
        @submit.native.prevent
      >
        <el-form-item label="充值账号：" prop="userName">
          <el-input
            v-model="addform.userName"
            @blur="showvalue"
            disabled
            placeholder="请输入充值账号"
            clearable
            style="width: 380px"
          />
        </el-form-item>
        <el-form-item label="充值单位：" prop="orgName">
          <el-input
            v-model="addform.orgName"
            placeholder="请输入充值单位"
            clearable
            disabled
            style="width: 380px"
          />
        </el-form-item>
        <el-form-item label="充值类型：" prop="rechargeType">
          <el-select
            v-model="addform.rechargeType"
            placeholder="请选择充值类型"
            style="width: 380px"
            clearable
          >
            <el-option
              v-for="dict in rechargeList"
              :key="dict.dictValue"
              :label="dict.dictLabel"
              :value="dict.dictValue"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="充值分钟数：" prop="rechargeMinutes">
          <el-input
            v-model="addform.rechargeMinutes"
            placeholder="请输入充值分钟数"
            clearable
            style="width: 380px"
          />
        </el-form-item>
        <el-form-item label="充值人：" prop="rechargePersonal">
          <el-input
            v-model="addform.rechargePersonal"
            placeholder="请输入充值人"
            clearable
            style="width: 380px"
          />
        </el-form-item>
        <el-form-item label="充值金额：" prop="rechargeAmount">
          <el-input
            v-model="addform.rechargeAmount"
            placeholder="请输入充值金额"
            clearable
            style="width: 380px"
          />
        </el-form-item>
        <el-form-item label="证明资料：" prop="evidentiaryMaterial">
          <image-upload v-model="addform.evidentiaryMaterial" />
        </el-form-item>
        <el-form-item label="备注：" prop="note">
          <el-input
            style="width: 380px"
            type="textarea"
            :rows="5"
            maxlength="250"
            show-word-limit
            v-model="addform.note"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>
      <div
        slot="footer"
        class="dialog-footer"
        style="text-align: center; margin-top: 50px"
      >
        <el-button @click="cancel">取 消</el-button>
        <el-button type="primary" @click="submitForm">保 存</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import {
  orgEquipmentPut,
  getCallRechargeList,
  getBoundList,
  getcallerList,
  getBalanceInfo,
  PostCallRecharge,
  getOrgAnsweringMode,
  sysEquipmentCall,
  addCall,
  deleteCall,
  getSysEquipmentCallList,
  getcallerDtail,
} from "@/api/system/callRecord";
import useUserStore from "@/store/modules/user";
import { getData } from "@/api/dictionaryTable";
import { setStorage, getStorage } from "@/utils/auth";
export default {
  name: "orgEquipmentCallRecord",
  data() {
    return {
      adminStatus: "",
      answeringMode: "",
      rechargeList: [],
      rules: {
        userName: [
          { required: true, message: "充值账号不能为空", trigger: "blur" },
        ],
        orgName: [
          { required: true, message: "充值单位不能为空", trigger: "blur" },
        ],
        rechargeType: [
          { required: true, message: "充值类型不能为空", trigger: "blur" },
        ],
        rechargeMinutes: [
          { required: true, message: "充值分钟数不能为空", trigger: "blur" },
        ],
        rechargePersonal: [
          { required: true, message: "充值人不能为空", trigger: "blur" },
        ],
        rechargeAmount: [
          { required: true, message: "充值金额不能为空", trigger: "blur" },
        ],
        evidentiaryMaterial: [
          { required: true, message: "证明资料不能为空", trigger: "blur" },
        ],
      },
      rulescaller: {
        userId: [
          { required: true, message: "请选择虚拟终端号码", trigger: "blur" },
        ],
        phone: [
          { required: true, message: "请输入手机号", trigger: "blur" },
          {
            pattern: /^1[34578]\d{9}$/,
            message: "请输入正确的手机号",
            trigger: "blur",
          },
        ],
        lastName: [
          { required: true, message: "姓氏不能为空", trigger: "blur" },
        ],
        firstName: [
          { required: true, message: "名字不能为空", trigger: "blur" },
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
    this.formVal = JSON.parse(this.$route.query.detail);
    console.log(this.formVal, "this.formVal");
    this.addform.userName = this.formVal.userName || "";
    this.addform.orgName = this.formVal.orgName || "";
    this.getList();
    this.getBoundList();
    this.getcallerList();
    this.getBalanceInfo();
    this.getOrgAnsweringMode();
    this.getSysEquipmentCallList();
  },
  methods: {
    getSysEquipmentCallList() {
      const orgId = this.formVal.orgId;
      getSysEquipmentCallList(orgId).then((response) => {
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
              this.getcallerList();
            });
          } else {
            let data = {
              userId: this.formCaller.userId,
              orgId: this.formVal.orgId,
              answeringMode: this.answeringMode,
              phone: this.formCaller.phone,
              lastName: this.formCaller.lastName,
              firstName: this.formCaller.firstName,
            };
            addCall(data).then((response) => {
              this.$message({
                message: "添加成功",
                type: "success",
              });
              this.showdiv = false;
              this.getcallerList();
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
          let ids = item.id;
          deleteCall(ids).then((response) => {
            this.$message({
              message: "删除成功",
              type: "success",
            });
            this.getcallerList();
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
      const orgId = this.formVal.orgId;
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
    getcallerList() {
      //   let data = {
      //     orgId: this.formVal.orgId,
      //   };
      let orgId = this.formVal.orgId;
      getcallerList(orgId).then((response) => {
        this.callerList = response.rows;
      });
    },
    getBoundList() {
      let data = {
        orgId: this.formVal.orgId,
      };
      getBoundList(data).then((response) => {
        this.BoundList = response.rows;
        this.BoundList.forEach((item) => {
          item.disabled = true;
        });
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
      getData("recharge_type").then((res) => {
        this.rechargeList = res.data;
      });
      let that = this;
      that.loading = true;
      that.queryParams.orgId = that.formVal.orgId;
      getCallRechargeList(that.queryParams).then((response) => {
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
