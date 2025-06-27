<template>
  <el-drawer
    size="25%"
    modal-class="custom-drawer-modal"
    class="el-drawer-pr"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    @open="openDrawer"
    :title="headerTitle"
  >
    <div class="el-drawer-line" style="margin-top: 20px"></div>
    <el-form
      label-position="left"
      style="margin-top: 20px"
      v-if="type == '3'"
      label-width="100px"
      class="el-form-height"
      :model="formVal"
      ref="formVal"
    >
      <el-form-item label="字段名称：">组织类型</el-form-item>
      <el-form-item label="字段类型：">选项</el-form-item>
      <el-form-item label="字段选项："> </el-form-item>
      <div
        v-for="(item, index) in formVal.EidtVal"
        :key="index"
        class="_everyFormItem"
      >
        <el-form-item :prop="item.typeName">
          <el-input
            v-model="item.typeName"
            :readonly="item.increaseType == 0"
            placeholder="请输入字段选项"
            class="el-drawer-input-width"
            @blur="editType(item)"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            v-if="item.increaseType != 0"
            icon="Delete"
            @click="delecElement(item.typeId)"
            class="cancel"
            >删除
          </el-button>
        </el-form-item>
      </div>
    </el-form>

    <el-form
      v-else
      label-width="155px"
      class="el-form-height"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-form-item
        prop="SuperiorsId"
        label="上级组织 : "
        style="margin-left: -60px"
        v-if="formVal.superiorsId != '0'"
      >
        <el-cascader
          :options="treeList"
          :props="{ checkStrictly: true, value: 'strId', label: 'strName' }"
          clearable
          :disabled="isDisabled"
          @change="changeStr"
          class="m-2 el-drawer-input-width"
          placeholder="请选择上级组织"
          v-model="formVal.SuperiorsId"
          style="width: 344px !important"
          ref="cascader"
        ></el-cascader>
      </el-form-item>
      <div class="text-right" style="margin-right: 30px">
        目前仅支持单个组织批量添加；若在多组织下批量添加可尝试多次添加或者导入添加
      </div>
      <el-form-item
        v-if="type != 4"
        style="margin-left: -60px"
        prop="strName"
        label="组织名称 : "
      >
        <el-input
          v-model="formVal.strName"
          placeholder="请输入组织名称"
          class="el-drawer-input-width"
          style="width: 344px !important"
          :disabled="type === '1' && this.formVal.upgrade"
        />
      </el-form-item>

      <el-form-item
        style="margin-left: -60px"
        prop="strType"
        label="组织类型 : "
      >
        <el-select
          placeholder="请选择组织类型"
          v-model="formVal.strType"
          class="m-2 el-drawer-input-width"
          style="width: 344px !important"
        >
          <el-option
            :label="item.typeName"
            :value="item.typeValue"
            v-for="(item, index) of formVal.EidtVal"
            :key="index"
          />
        </el-select>
      </el-form-item>

      <el-form-item
        prop="grade"
        style="margin-left: -60px"
        label="年级信息 : "
        v-if="orgNature==0&&formVal.strType==0"
      >
      <el-select
          placeholder="请选择年级信息"
          v-model="formVal.grade"
          :disabled="isDisabled"
          class="m-2 el-drawer-input-width"
          style="width: 344px !important"
        >
          <el-option
            :label="item"
            :value="item"
            v-for="(item, index) of gradeList"
            :key="index"
          />
        </el-select>



      </el-form-item>

      <el-form-item
        v-if="type != 4"
        style="margin-left: -60px"
        prop="headUser"
        label="组织负责人 : "
      >
        <el-select
          placeholder="请选择组织负责人"
          v-model="formVal.headUser"
          @change="changeHeadUser($event)"
          class="m-2 el-drawer-input-width"
          style="width: 344px !important"
        >
          <el-option
            :label="item.nickName"
            :value="item.userId"
            v-for="(item, index) of userList"
            :key="index"
          />
        </el-select>
        <!-- <div>当前负责人未关联管理员角色，请及时关联对应账号角色</div> -->
      </el-form-item>
      <div
        v-if="type != 4"
        style="color: #d88208; text-align: center; margin-bottom: 10px"
      >
        负责人不存在的话，请在子管理员页面添加。
      </div>
      <div class="lable-title" v-if="type == 4">输入您要添加的组织 :</div>
      <el-form-item v-if="type == 4" prop="strName">
        <el-input
          type="textarea"
          :rows="6"
          style="margin: 0"
          @keyup.enter="handleEnter"
          v-model="formVal.strName"
          placeholder="输入您要添加的组织,用【Enter】键换行隔开"
          clearable
        />
      </el-form-item>
      <div class="text-right" v-if="type == 4">
        批量添加组织时请用【Enter】键换行隔开，否则无法正确添加！
      </div>
      <el-form-item
        prop="headUserRoleId"
        label="该负责人关联的角色 : "
        v-if="this.roleList !== '' && this.roleList.length > 1"
      >
        <el-select
          placeholder="请选择该负责人关联的角色"
          v-model="formVal.headUserRoleId"
          class="m-2 el-drawer-input-width"
        >
          <el-option
            :label="item.roleName"
            :value="item.RoleId"
            v-for="(item, index) of roleList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <!-- 1不升级 0升级-->
      <!--			<el-form-item prop="upgrade" label="是否跟随平台进行升级 : " v-if="orgNature=='0'">-->
      <!--				<el-switch v-model="formVal.upgrade"-->
      <!--					style="&#45;&#45;el-switch-on-color: #13ce66; &#45;&#45;el-switch-off-color: #ff4949" />-->
      <!--			</el-form-item>-->
    </el-form>

    <div slot="footer" class="el-drawer-btns">
      <el-button icon="Plus" v-if="isAdd" @click="addElement" class=" "
        >添加</el-button
      >
      <el-button
        type="primary"
        v-if="isAdd"
        @click="cancel('formVal')"
        class=" "
        >完成</el-button
      >
      <!-- <el-button type="primary" @click="cancel('formVal')" class="cancel"
        >取消</el-button
      > -->
      <el-button
        v-if="type != '3'"
        @click="submitForm('formVal', '0')"
        type="primary"
        class=""
      >
        保存</el-button
      >
    </div>
  </el-drawer>
</template>

<script>
import { getStorage } from "@/utils/auth";

import {
  structure,
  editStructure,
  structureType,
  addStructureType,
  editStructureType,
  delectStructureType,
  getStructure,
  addStructureBatch,
} from "@/api/system/structure";

import {
  validateOrgName,
  validateOrgType,
  validateOrgPeople,
  validateOrganization,
} from "@/utils/reg.js";
import { getListUser } from "@/api/system/orgUser";
// import { el } from "element-plus/lib/locale/index.js";
export default {
  data() {
    return {
      selectName:'',//目前
      isShow: false, //添加是否弹出
      isAdd: true, //是否添加
      isSchool: false, //是否显示升级按钮
      treeList: [],
      orgNature: "",
      isDisabled: false,
      userList: "",
      roleList: "",
      headerTitle: "",
      gradeList:[],
      formVal: {
        superiorsId: "",
        SuperiorsId: "",
        strName: "",
        strType: "",
        grade: "",
        headUser: "",
        headUserRoleId: "",
        upgrade: false,
        EidtVal: [],
        level: "",
      },
      rules: {
        SuperiorsId: [
          {
            required: true,
            validator: validateOrganization,
            trigger: "blur",
          },
        ],
        grade: [
          {
            required: true,
            message: "请选择年级信息",
            trigger: "blur",
          },
        ],
        headUserRoleId: [
          {
            required: true,
            message: "请选择负责人的角色",
            trigger: "blur",
          },
        ],
        strName: [
          {
            required: true,
            message: "请输入组织名称",
            trigger: "blur",
          },
        ],
        strType: [
          {
            required: true,
            validator: validateOrgType,
            trigger: "blur",
          },
        ],
        // strNames: [
        //   {
        //     required: true,
        //     message: "请输入您要添加的组织",
        //     trigger: "blur",
        //   },
        // ],
      },
    };
  },
  props: ["rightDrawer", "type", "row"],
  methods: {
    handleEnter() {
      console.log("回车键被按下");
    },
    changeStr(e) {
  this.selectName=this.findSelectedData(this.treeList, e).strName
      // 获取选中的对象数据
      this.formVal.level = this.findSelectedData(this.treeList, e).level;
      this.$refs.cascader.togglePopperVisible(false);
    },
    findSelectedData(options, value) {
      // 递归查找选中的数据
      for (let option of options) {
        if (option.strId === value[0]) {
          if (option.children && value.length > 1) {
            return this.findSelectedData(option.children, value.slice(1));
          } else {
            return option;
          }
        }
      }
      return null;
    },
    addElement() {

      setTimeout(() => {
        let data = {
          typeName: "",
          orgId: getStorage("orgId"),
        };
        addStructureType(data).then((res) => {
          if (res.code == "200") this.getArchitecture();
        });
      }, 500);
    },
    editType(val) {
      setTimeout(() => {
        let data = {
          typeId: val.typeId,
          orgId: getStorage("orgId"),
          typeName: val.typeName,
        };
        editStructureType(data).then((res) => {
          if (res.code == "200") this.getArchitecture();
        });
      }, 500);
    },
    delecElement(typeId) {
      delectStructureType(typeId).then((res) => {
        if (res.code == "200") this.getArchitecture();
        setTimeout(() => {
          if (this.formVal.EidtVal.length <= 20) {
            this.isAdd = true;
          }
        }, 100);
      });
    },
    openDrawer() {
      if (this.type == "4") {
        this.headerTitle = "批量添加组织";
      } else if (this.type == 0 || this.type == "2") {
        this.headerTitle = "添加组织";
      } else {
        this.headerTitle = "编辑组织";
      }
      let data = {
        status: "0",
        orgId: getStorage("orgId"),
      };
      getStructure(data).then((res) => {
        this.treeList = res.data;
        setTimeout(() => {}, 800);
      });

      let data2 = {};
      data2.orgId = getStorage("orgId");
      // 过滤掉禁用的子管理员
      data2.status = "0";
      data2.pageNum = 1;
      data2.pageSize = 1000;
      getListUser(data2).then((res) => {
        this.userList = res.rows;

        this.getArchitecture();
        this.getRow(this.row);
      });
    },
    beforeClose() {
      if (this.type == "3") {
        this.formVal.EidtVal.forEach((item) => {
          if (item.typeName == null || item.typeName.trim().length == 0) {
            this.delecElement(item.typeId);
          }
        });
        setTimeout(() => {
          this.$parent.getArchitecture();
        }, 300);
      }
      this.$parent.rightDrawer = false;
      this.$refs.formVal.resetFields();
      this.isDisabled = false;
    },
    // 添加/编辑框
    submitForm(formName) {
      console.log(this.formVal.strName, this.selectName, "this.formVal.strName");
      if(this.formVal.strName==this.selectName){
        this.$message({
          message: "不能与上级组织同名",
          type: "warning",
        });
        return;
      }
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.formVal.upgrade) {
            this.formVal.upgrade = "0";
          } else {
            this.formVal.upgrade = "1";
          }
          if (Array.isArray(this.formVal.SuperiorsId)) {
            this.formVal.superiorsId =
              this.formVal.SuperiorsId.slice(-1).join(",");
          } else {
            this.formVal.superiorsId = this.formVal.SuperiorsId;
          }
          console.log(this.formVal, this.type, "type");
          if (this.type == 0 || this.type == 2) {
            this.formVal.level = parseInt(parseInt(this.formVal.level) + 1);
            structure(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: "添加成功",
                  type: "success",
                });
                this.$parent.rightDrawer = false;
                this.$parent.getList();
              }
            });
          } else if (this.type == "4") {
            // let strNames = this.formVal.strName.split("\n");
            this.formVal.level = parseInt(parseInt(this.formVal.level) + 1);
            addStructureBatch(this.formVal)
              .then((res) => {
                if (res.code == "200") {
                  this.$message({
                    message: "批量添加成功",
                    type: "success",
                  });
                  this.$parent.rightDrawer = false;
                  this.$parent.getList();
                }
              })
              .catch((err) => {});
          } else if (this.type == "1") {
            editStructure(this.formVal).then((res) => {
              if (res.code == "200") {
                this.$message({
                  message: "编辑成功",
                  type: "success",
                });
                this.$parent.rightDrawer = false;
                this.$parent.getList();
              }
            });
          } else {
            this.$parent.rightDrawer = false;
            this.$parent.getList();
          }
        }
        setTimeout(() => {
          this.$parent.getTree();
        }, 500);
      });
    },
    setgradeList(){
      // 获取当前年份
const currentYear = new Date().getFullYear();



// 从当前年份往前推10年，并将年份依次push到数组中
for (let i = 0; i < 10; i++) {
    this.gradeList.push(`${currentYear - i}级`);
}
    },
    cancel(formName) {
      this.$refs[formName].resetFields();
      this.$parent.rightDrawer = false;
      this.$parent.getList();
    },
    getRow(val) {
      this.$nextTick(() => {
        this.formVal.headUserRoleId = "";
        this.roleList = "";
        if (this.type == "3") {
          if (
            this.formVal.EidtVal.length == 20 ||
            this.formVal.EidtVal.length > 20
          ) {
            this.isAdd = false;
          } else {
            this.isAdd = true;
          }
        } else {
          this.formVal.orgId = getStorage("orgId");
          // 0 添加 1编辑 2下级
          if (val && this.type == "1") {
            this.isDisabled = true;
            this.formVal = JSON.parse(JSON.stringify(val));
            if (this.formVal.upgrade && this.formVal.upgrade == "0") {
              this.formVal.upgrade = true;
            } else {
              this.formVal.upgrade = false;
            }

            this.formVal.SuperiorsId = val.superiorsId;

            if (val.headUser !== "") {
              this.userList.forEach((item) => {
                if (val.headUser === item.userId) {
                  this.roleList = item.roleStructureJson;
                  if (this.roleList.length === 1) {
                    this.formVal.headUserRoleId =
                      item.roleStructureJson[0].RoleId;
                  }
                }
              });
            }
          } else if (val && this.type == "2") {
            //添加下级
            this.formVal.SuperiorsId = val.strId;
            this.formVal.level = val.level;
            this.isDisabled = true;
          }
          this.isAdd = false;
        }
      });
    },
    getArchitecture() {
      //组织类型
      let data = {
        orgId: getStorage("orgId"),
      };
      structureType(data).then((res) => {
        this.$nextTick(() => {
          this.formVal.EidtVal = res.data;

          if (this.formVal.EidtVal.length == 20) {
            this.isAdd = false;
            return false;
          }
        });
      });
    },

    changeHeadUser(val) {
      this.userList.forEach((item) => {
        if (val === item.userId) {
          this.roleList = item.roleStructureJson;
          if (this.roleList.length === 1) {
            this.formVal.headUserRoleId = item.roleStructureJson[0].RoleId;
          } else {
            this.formVal.headUserRoleId = "";
          }
        }
      });
    },
  },

  watch: {
    rightDrawer(val) {
      this.isShow = val;
    },
  },
  mounted() {
    this.setgradeList()
    this.orgNature = getStorage("orgNature");
  },
};
</script>

<style scoped>
/* --------添加弹出框--------------- */
._everyFormItem {
  display: flex;
}

.cancel {
  background-color: rgba(242, 242, 242, 1) !important;
  color: #7f7f7f !important;
  border: none;
}

._addInputs {
  align-items: center;
}

.m-l-input {
  margin-left: 55px;
}

/* ._input {
  width: 250px;
} */
.text-right {
  font-size: 12px;
  color: #7a7b80;
  margin-bottom: 20px;
}

.lable-title {
  color: #606266;
  font-size: 14px;
}

.lable-title::before {
  content: "*";
  color: #f56d6d;
  display: inline-block;
  width: 4px;
  height: 10px;
  line-height: 14px;
  margin-right: 5px;
}

:deep(.asterisk-left) {
  margin-top: 10px !important;
  margin-right: 35px !important;
}

._title {
  color: #000;
  font-weight: bolder;
}

._btn {
  background-color: rgba(0, 191, 191, 1);
  color: white;
  width: 110px;
  height: 40px;
  border-radius: 8%;
}

._btns {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

/* :deep(.el-tooltip__trigger) {
  width: 250px !important;
}

:deep(.el-input__wrapper) {
  width: 250px;
} */
</style>
