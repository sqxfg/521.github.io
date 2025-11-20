<template>
  <div class="app-container">
    <backTop></backTop>
    <div class="backTitle">
      <UniversalTitle :Title="backTitle"></UniversalTitle>
    </div>
    <div
      style="
        padding-top: 55px;
        height: 620px;
        overflow-y: auto;
        overflow-x: hidden;
      "
    >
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
            v-for="(item, index) of formVal.roleStructureJson"
            :key="index"
          >
            <el-col :span="6">
              <el-form-item
                :label="'分配角色 ：'"
                :prop="'roleStructureJson.' + index + '.RoleId'"
                :rules="rules.roleStructureJson.RoleId"
              >
                <el-select
                  placeholder="请选择分配的角色"
                  v-model="item.RoleId"
                  @change="changeRole($event, index)"
                >
                  <el-option
                    :label="item.roleName"
                    :value="item.roleId"
                    :disabled="item.disabled"
                    v-for="(item, index) of rowsList"
                    :key="index"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <!-- 等同院系年级班级 -->
            <el-col :span="6">
              <el-form-item
                style="align-items: start"
                :label="'分配数据权限 ：'"
                :prop="'roleStructureJson.' + index + '.postIds'"
                :rules="rules.roleStructureJson.postIds"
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
                  :default-checked-keys="item.postIds.split(',')"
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
                style="margin-top: 10px"
                @click.prevent="removeDomain(item, index)"
                v-if="formVal.roleStructureJson.length > 1"
                >删除</el-button
              >
            </el-col>
          </el-row>
        </div>

        <el-form-item
          prop="attendantId"
          label="坐席工号 : "
          v-if="isAttendantId"
        >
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
        <el-button class="_btnadd" @click="addDomain">添加多角色</el-button>
        <el-button type="primary" @click="cancel('formVal')" class="cancel"
          >取消</el-button
        >
        <el-button type="primary" @click="submitForm('formVal')"
          >保存</el-button
        >
      </div>
    </div>
  </div>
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
      backTitle: "",
      props: {
        multiple: true,
      },
      type: "",
      row: {},
      rowsList: [], //角色列表
      isIntroduce: false, //显示咨询师介绍
      isAttendantId: false, //显示坐席工号
      isShow: false, //添加是否弹出
      isShowInterView: true,
      formVal: {
        userName: "",
        phonenumber: "",
        nickName: "",
        roleStructureJson: [
          {
            RoleId: "",
            postIds: "",
            roleName: "",
          },
        ],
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
        roleStructureJson: {
          RoleId: {
            required: true,
            validator: validateRole,
            trigger: "change",
          },
          postIds: {
            required: true,
            validator: validateDataPower,
            trigger: "change",
          },
        },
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

  methods: {
    removeDomain(item, index) {
      this.rowsList.forEach((row) => {
        if (row.roleId == item.RoleId) {
          row.disabled = false;
        }
      });
      this.$refs["tree" + index][0].setCheckedKeys([]);
      this.formVal.roleStructureJson.splice(index, 1);
    },
    addDomain() {
      this.formVal.roleStructureJson.push({
        RoleId: "",
        postIds: "",
      });
    },
    // handleCheckChange(node, isSelect, index) {
    //   this.$nextTick(() => {
    //     let checkedKeys = this.$refs["tree" + index][0].getCheckedKeys();
    //     console.log(checkedKeys)
    //     this.formVal.roleStructureJson[index].postIds = checkedKeys.toString();
        
    //   });
    // },
    handleCheckChange(node, isSelect, index) {
  this.$nextTick(() => {
    const tree = this.$refs["tree" + index][0];
    const checkedNodes = tree.getCheckedNodes(false, false); // 参数：不返回父节点，不返回禁用节点
    const leafIds = checkedNodes
      .filter(node => !node.children || node.children.length === 0)
      .map(node => node.strId);
   console.log(leafIds,'leafIds')
    this.formVal.roleStructureJson[index].postIds = leafIds.join(",");
 
  });
},
    changeRole(value, index) {
      this.rowsList.forEach((item) => {
        if (item.roleId == value) {
          this.formVal.roleStructureJson[index].roleName = item.roleName;
        }
      });
      this.rowsList.forEach((row) => {
        this.formVal.roleStructureJson.forEach((item) => {
          if (item.RoleId == row.roleId) {
            row.disabled = true;
          } else {
            row.disabled = false;
          }
        });
      });
      this.formVal.roleStructureJson.forEach((item) => {
        if (item.RoleId) {
          this.rowsList.forEach((row) => {
            if (row.roleId == item.RoleId) {
              row.disabled = true;
            }
          });
        }
      });
    },
    beforeClose() {
      // 取消树选中
      for (let i = 0; i < this.formVal.roleStructureJson.length; i++) {
        this.$refs["tree" + i][0].setCheckedKeys([]);
      }
      this.rowsList.forEach((item) => {
        item.disabled = false;
      });
      this.$parent.rightDrawer = false;
      this.$refs.formVal.resetFields();
      this.isIntroduce = false;
      this.isAttendantId = false;
    },

    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((val) => {
        this.formVal.tenantName = getTenantName();
        this.formVal.orgId = getStorage("orgId");
        if (val) {
          console.log(this.formVal)
          if (this.type == 1) {
            editRoletUser(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: "编辑成功",
                  type: "success",
                });
                // this.$parent.rightDrawer = false;
                // this.$parent.getList();
                this.$router.go(-1);
              }
            });
          } else {
            RoletUser(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message.success(res.msg);
                // 取消树选中
                for (
                  let i = 0;
                  i < this.formVal.roleStructureJson.length;
                  i++
                ) {
                  this.$refs["tree" + i][0].setCheckedKeys([]);
                }
                // this.$parent.rightDrawer = false;
                this.$refs.formVal.resetFields();
                this.$router.go(-1);
                // this.$parent.getList();
              } else {
                this.$message.error(res.msg);
              }
            });
          }
        }
      });
    },

    cancel(formName) {
      this.$router.go(-1);
      //   this.$nextTick(() => {
      //     this.$refs[formName].resetFields();
      //     this.$parent.rightDrawer = false;
      //   });
    },
    getRow(val) {
      this.$nextTick(() => {
        if (val && this.type == "1") {
          this.formVal = JSON.parse(JSON.stringify(val));

          this.formVal.RoleId = this.formVal.userRoleIds
            .split(",")
            .filter((element) => element !== "");
console.log(  this.formVal.RoleId )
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
          console.log( this.formVal.roleStructureJson,' this.formVal.roleStructureJson')
          this.formVal.roleStructureJson.forEach((item) => {
            if (item.RoleId) {
              this.rowsList.forEach((row) => {
                if (row.roleId == item.RoleId) {
                  row.disabled = true;
                }
              });
            }
          });
          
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
  mounted() {
    let that = this;
    that.type = that.$route.query.type;
    that.row = JSON.parse(that.$route.query.row);
    that.rowsList = JSON.parse(localStorage.getItem('rowsList'));
    console.log(that.type, that.rowsList, "that.type");
    if (!that.type) {
      that.backTitle = "添加用户";
      that.formVal = {
        userName: "",
        phonenumber: "",
        nickName: "",
        roleStructureJson: [
          {
            RoleId: "",
            postIds: "",
            roleName: "",
          },
        ],
        attendantId: "",
        introduce: "",
        remark: "",
      };
      that.isAttendantId = false;
    } else {
      that.backTitle = "编辑用户";
      that.getRow(that.row);
    }
    let data = {
      orgId: getStorage("orgId"),
      status: "0",
    };
    getStructure(data).then((res) => {
      that.tableData = res.data;
      console.log( that.tableData ,' that.tableData ')
      that.change(that.tableData);
    });
  },
};
</script>

<style scoped>
/* --------添加弹出框--------------- */
:deep(.el-input--suffix) {
  height: 100% !important;
}
.app-container {
  padding: 0;
  overflow: hidden;
}
._btns {
  position: relative;
  background-color: #fff;
  display: flex;
  align-items: center;
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 80px;
  box-shadow: 0px -5px 5px 0px rgba(0, 0, 0, 0.1);
  ._btnadd {
    position: absolute;
    left: 100px;
    top: 25px;
  }
}
.backTitle {
  margin-top: 20px;
  padding: 0 10px;
  border-bottom: 1px solid rgba(229, 229, 229, 1);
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
