<template>
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    @open="openDrawer"
    size="95%"
  >
    <template #header>
      <span class="_title">{{ !type ? "添加用户" : "编辑用户" }}</span>
    </template>
    <el-form
      label-width="180px"
      class="_addInputs"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-row :gutter="24">
        <el-col :span="6">
          <el-form-item prop="phonenumber" label="手机号 : ">
            <el-input
              v-model="formVal.phonenumber"
              oninput="value=value.replace(/[^\d]/g,'')"
              placeholder="请输入手机号"
              class="_input"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="6">
          <el-form-item prop="userName" label="登录账号 : ">
            <el-input
              class="_input"
              :disabled="type ? true : false"
              v-model="formVal.userName"
              placeholder="请输入登录账号"
              onkeyup="value=value.replace(/[^\x00-\xff]/g, '')"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="6">
          <el-form-item prop="nickName" label="姓名 : ">
            <el-input
              v-model="formVal.nickName"
              placeholder="请输入姓名"
              class="_input"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="6">
          <el-form-item prop="remark" label="备注 : ">
            <el-input
              v-model="formVal.remark"
              placeholder="请输入..."
              class="_textarea"
              maxlength="200"
              type="textarea"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <div v-if="isShowInterView">
        <el-row
          :gutter="24"
          style="align-items: center"
          v-for="(item, index) of formVal.xfxdyxInterviewPersonVos"
          :key="index"
        >
          <el-col :span="6">
            <el-form-item
              :label="'分配角色 ：'"
              :prop="'xfxdyxInterviewPersonVos.' + index + '.RoleIds'"
              :rules="rules.xfxdyxInterviewPersonVos.RoleIds"
            >
              <el-select
                placeholder="请选择分配的角色"
                v-model="item.RoleIds"
                @change="changeRole($event, index)"
              >
                <el-option
                  :label="item.roleName"
                  :value="item.roleId"
                  v-for="(item, index) of rowsList"
                  :key="index"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- 等同院系年级班级 -->
          <el-col :span="6">
            <el-form-item
              :label="'分配数据权限 ：'"
              :prop="'xfxdyxInterviewPersonVos.' + index + '.postIds'"
              :rules="rules.xfxdyxInterviewPersonVos.RoleIds"
            >
              <el-tree
                :data="tableData"
                show-checkbox
                node-key="strId"
                :ref="'tree' + index"
                @check-change="
                  (node, isSelect, isChildSelect) =>
                    handleCheckChange(node, isSelect, index)
                "
                :props="{ label: 'label', children: 'children' }"
                :default-checked-keys="roleMenuId"
              >
              </el-tree>
            </el-form-item>
          </el-col>
          <!--          <el-col :span="6">-->
          <!--            <el-form-item-->
          <!--              :label="'是否设置负责人 ：'"-->
          <!--              :prop="'xfxdyxInterviewPersonVos.' + index + '.isperson'"-->
          <!--            >-->
          <!--              <el-switch v-model="item.isperson" class="drawer-switch" />-->
          <!--            </el-form-item>-->
          <!--          </el-col>-->
          <!--          <el-col :span="6">-->
          <!--            <el-form-item-->
          <!--              :label="'请勾选您要负责的组织 ：'"-->
          <!--              :prop="'xfxdyxInterviewPersonVos.' + index + '.xxxx'"-->
          <!--              :rules="rules.xfxdyxInterviewPersonVos.xxxx"-->
          <!--            >-->
          <!--              <el-select-->
          <!--                placeholder="请设置负责的组织"-->
          <!--                v-model="item.xxxx"-->
          <!--                @change="changeRole"-->
          <!--              >-->
          <!--                <el-option-->
          <!--                  :label="item.roleName"-->
          <!--                  :value="item.roleId"-->
          <!--                  v-for="(item, index) of rowsList"-->
          <!--                  :key="index"-->
          <!--                />-->
          <!--              </el-select>-->
          <!--            </el-form-item>-->
          <!--          </el-col>-->
          <el-col :span="6">
            <el-button
              size="small"
              type="danger"
              style=""
              @click.prevent="removeDomain(item, index)"
              v-if="formVal.xfxdyxInterviewPersonVos.length > 1"
              >删除</el-button
            >
          </el-col>
        </el-row>
      </div>
      <el-form-item style="float: left; margin-left: 100px">
        <el-button @click="addDomain">添加多角色</el-button>
      </el-form-item>
      <el-form-item prop="attendantId" label="坐席工号 : " v-if="isAttendantId">
        <el-input
          v-model="formVal.attendantId"
          placeholder="请输入坐席工号"
          class="_input"
        />
      </el-form-item>

      <el-form-item prop="introduce" label="咨询师介绍 : " v-if="isIntroduce">
        <el-input
          v-model="formVal.introduce"
          placeholder="请输入咨询师介绍"
          class="_textarea"
          type="textarea"
        />
      </el-form-item>
    </el-form>
    <div class="_btns">
      <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      >
      <el-button type="primary" @click="submitForm('formVal')">保存</el-button>
    </div>
  </el-drawer>
</template>

<script>
import { getStorage, setStorage, getTenantName } from "@/utils/auth";
import {
  validateUserName,
  validateTelNum,
  validateRole,
  validateJobNumber,
  validateCounselorIntroduce,
  validateDataPower,
  validateNickName,
} from "@/utils/reg.js";

import { getStructure } from "@/api/system/structure";
import { RoletUser, editRoletUser } from "@/api/system/orgUser";
export default {
  data() {
    return {
      props: {
        multiple: true,
      },
      isIntroduce: false, //显示咨询师介绍
      isAttendantId: false, //显示坐席工号
      isShow: false, //添加是否弹出
      roleMenuId: [],
      isShowInterView: true,
      formVal: {
        userName: "",
        phonenumber: "",
        nickName: "",
        xfxdyxInterviewPersonVos: [
          {
            RoleIds: "",
            postIds: [],
          },
        ],
        // RoleIds: [],
        roleIds: [],
        postIds: "",
        attendantId: "",
        introduce: "",
        remark: "",
      },
      rules: {
        nickName: [
          {
            required: true,
            validator: validateUserName,
            trigger: "blur",
            name: "名字",
          },
        ],
        userName: [
          {
            required: true,
            validator: validateNickName,
            trigger: "blur",
          },
        ],
        phonenumber: [
          {
            required: true,
            validator: validateTelNum,
            trigger: "blur",
          },
        ],
        xfxdyxInterviewPersonVos: {
          RoleIds: {
            type: "array",
            required: true,
            validator: validateRole,
            trigger: "change",
          },
          postIds: {
            type: "array",
            required: true,
            validator: validateDataPower,
            trigger: "change",
          },
        },
        // RoleIds: [
        //   {
        //     type: "array",
        //     required: true,
        //     validator: validateRole,
        //     trigger: "change",
        //   },
        // ],
        // postIds: [{
        // 	type: 'array',
        // 	required: true,
        // 	validator: validateDataPower,
        // 	trigger: 'change'
        // }],
        attendantId: [
          {
            required: true,
            validator: validateJobNumber,
            trigger: "blur",
          },
        ],
        // introduce: [{
        // 	required: true,
        // 	validator: validateCounselorIntroduce,
        // 	trigger: 'blur'
        // }],
      },
      tableData: "",
    };
  },
  props: ["rightDrawer", "type", "rowsList", "row"],
  methods: {
    removeDomain(item, index) {
      this.formVal.xfxdyxInterviewPersonVos.splice(index, 1);
    },
    addDomain() {
      this.formVal.xfxdyxInterviewPersonVos.push({
        RoleIds: "",
        //   isperson: false,
        postIds: [],
        // xxxx: [],
      });
    },
    handleCheckChange(node, isSelect, index) {
      //   console.log(node, isSelect, index, "node, isSelect, index");
      this.$nextTick(() => {
        let checkedKeys = this.$refs["tree" + index][0].getCheckedKeys();
        this.formVal.xfxdyxInterviewPersonVos[index].postIds = checkedKeys;
        console.log(
          this.formVal.xfxdyxInterviewPersonVos,
          "this.formVal.xfxdyxInterviewPersonVos"
        );
      });
    },
    handleChange(value) {
      let arr = [];
      value.forEach((item) => {
        item.forEach((p) => {
          arr.push(p);
        });
      });
      arr = Array.from(new Set(arr));
      this.formVal.postIds = arr;
      console.log(arr, "arr");
      if (arr.length == 0) {
        this.formVal.postIds = "";
      }
    },
    changeRole(value, index) {
      console.log(value, index, "e");
      this.rowsList.forEach((item) => {
        if (item.roleId == value) {
          this.formVal.xfxdyxInterviewPersonVos[index].roleName = item.roleName;
        }
      });
      //   var obj = [];
      //   this.rowsList.forEach((item) => {
      //     e.forEach((p) => {
      //       if (item.roleId == p) {
      //         obj.push(item);
      //       }
      //     });
      //   });
      //   if (e.indexOf("128") > -1) {
      //     this.isIntroduce = true;
      //   } else {
      //     this.isIntroduce = false;
      //   }
      //   obj.forEach((item) => {
      //     if (item.paging == 0) {
      //       this.isAttendantId = true;
      //     } else {
      //       this.isAttendantId = false;
      //     }
      //   });
    },
    beforeClose() {
      this.isIntroduce = false;
      this.isAttendantId = false;
      this.$parent.rightDrawer = false;
      this.$refs.formVal.resetFields();
      this.$refs.tree.setCheckedKeys([]);
    },
    openDrawer() {
      if (!this.type) {
        this.$refs.formVal.resetFields();
        this.formVal.attendantId = "";
        this.isAttendantId = false;
        this.formVal.roleIds = "";
      }
      this.getRow(this.row);
    },
    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((val) => {
        this.formVal.tenantName = getTenantName();
        this.formVal.orgId = getStorage("orgId");
        if (val) {
          console.log(this.formVal, "this.formVal");
          console.log(this.type, "this.type");
          if (!this.type) {
            RoletUser(this.formVal).then((res) => {
              if (res.code == 200) {
                this.$message.success("添加成功");
                this.$parent.rightDrawer = false;
                this.$refs.formVal.resetFields();
                this.$parent.getList();
              } else {
                this.$message.error(res.msg);
              }
            });
          }
        }
      });
    },

    cancel(formName) {
      this.$nextTick(() => {
        this.$refs[formName].resetFields();
        this.$parent.rightDrawer = false;
      });
    },
    getRow(val) {
      this.$nextTick(() => {
        if (val && this.type == "1") {
          this.formVal = JSON.parse(JSON.stringify(val));

          this.formVal.RoleIds = this.formVal.userRoleIds
            .split(",")
            .filter((element) => element !== "");

          if (this.formVal.attendantId) {
            this.isAttendantId = true;
          } else {
            this.isAttendantId = false;
          }
          if (this.formVal.introduce) {
            this.isIntroduce = true;
          } else {
            this.isIntroduce = false;
          }

          this.formVal.roleIds = [];
          let arr = this.formVal.structureIds.split(",");
          let newArr = [];
          arr.forEach((item) => {
            newArr.push(this.changeCascader(item, this.tableData));
          });
          this.roleMenuId = arr;
          this.formVal.postIds = arr;
        }
      });
    },
    change(data) {
      data.forEach((item) => {
        item.label = item.strName;
        item.value = item.strId;
        if (item.children.length > 0) {
          this.change(item.children);
        }
      });
    },
    // key：对比的id ， arrData：原始数组
    changeCascader(key, arrData) {
      let arr = [];
      let returnArr = []; // 存放结果的数组
      let depth = 0; // 定义全局层级
      // 定义递归函数
      function childrenEach(childrenData, depthN) {
        for (var j = 0; j < childrenData.length; j++) {
          depth = depthN; // 将执行的层级赋值 到 全局层级
          arr[depthN] = childrenData[j].strId;
          if (childrenData[j].strId == key) {
            returnArr = arr.slice(0, depthN + 1); //将目前匹配的数组，截断并保存到结果数组，
            break;
          } else {
            if (childrenData[j].children) {
              depth++;
              childrenEach(childrenData[j].children, depth);
            }
          }
        }
        return returnArr;
      }
      return childrenEach(arrData, depth);
    },
  },
  watch: {
    rightDrawer(val) {
      this.isShow = val;
    },
  },
  mounted() {
    let data = {
      orgId: getStorage("orgId"),
      status: "0",
    };
    getStructure(data).then((res) => {
      this.tableData = res.data;
      this.change(this.tableData);
      console.log(this.tableData, "tableData");
    });
  },
};
</script>

<style scoped>
/* --------添加弹出框--------------- */
:deep(.el-input--suffix) {
  height: 100% !important;
}

.cancel {
  background-color: rgba(242, 242, 242, 1) !important;
  color: #7f7f7f !important;
  border: none;
}

._addInputs {
  align-items: center;
}

._input {
  width: 250px;
}
.el-form-item {
  display: flex;
  align-items: center;
}
._textarea {
  width: 250px;
}
::v-deep .el-tree__empty-text {
  width: 100px;
  margin-left: 50px;
  text-align: center;
  display: inline-block;
}
:deep(.el-form-item__label) {
  /* width: 162px !important; */
}

._title {
  color: #000;
  font-weight: bolder;
}

:deep(.el-tooltip__trigger) {
  width: 250px !important;
}
</style>
