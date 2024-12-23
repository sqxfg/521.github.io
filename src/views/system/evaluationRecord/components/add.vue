<template>
<<<<<<< HEAD
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		size="25%" class="el-drawer-pr" title="添加评价" @open="open">
		<div class="el-drawer-line"></div>
		<el-form label-width="120px" class="el-form-height" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="visId" label="选择人员 : " v-if="type == 0">
				<el-select placeholder="请选择人员" v-model="formVal.visId" filterable class="el-drawer-input-width">
					<el-option :label="item.visitorName" :value="item.visitorId" v-for="(item, index) of visitorList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="commentsType" label="评价维度 : ">
				<el-select placeholder="请选择评价维度" v-model="formVal.commentsType" multiple class="el-drawer-input-width">
					<el-option :label="item.name" :value="item.id" v-for="(item, index) of labelList" :key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="commentsText" label="评价描述 : ">
				<el-input v-model="formVal.commentsText" placeholder="请输入..." class="el-drawer-input-width"
					maxlength="20000" type="textarea" size="large" />
			</el-form-item>
		</el-form>
		<div slot="footer" class="el-drawer-btns">
			<el-button @click="cancel('formVal')">取 消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
		</div>
	</el-drawer>
</template>

<script>
	import {
		getTenantName,
		getStorage
	} from "@/utils/auth";
	import {
		validateDescribe,
		validatePersonnel,
		validateDimension,
		validateMultipleRegular,
	} from "@/utils/reg.js";
	import {
		getOrgVisitor
	} from "@/api/system/orgVisitor";
	import {
		addComments
	} from "@/api/system/psychologicalWork";

	import {
		getLabelList,
		getLabelListAll
	} from "@/api/system/scale";
	export default {
		data() {
			return {
				isShow: false, //添加是否弹出
				formVal: {
					visId: [],
					commentsText: "",
					commentsType: "",
				},
				labelList: "",
				visitorList: "",
				orgTree: "",
				rules: {
					visId: [{
						type: "array",
						required: true,
						validator: validateMultipleRegular,
						trigger: "blur",
						regName: "人员",
					}, ],
					commentsType: [{
						type: "array",
						required: true,
						validator: validateDimension,
						trigger: "blur",
					}, ],

					commentsText: [{
						required: true,
						validator: validateDescribe,
						trigger: "change",
					}, ],
				},
			};
		},
		props: ["rightDrawer", "type", "rowId"],
		methods: {
			open() {
				this.getList();
			},
			beforeClose() {
				this.$refs.formVal.resetFields();
				this.$parent.rightDrawer = false;
			},
			// 添加/编辑框
			submitForm(formName) {
				this.$refs[formName].validate((valid) => {
					if (valid) {
						if (this.type == 1) {
							this.formVal.visId = this.rowId;
						}
						if (this.formVal.disclosureStatus) {
							this.formVal.disclosureStatus = 0;
						} else {
							this.formVal.disclosureStatus = 1;
						}
						if (this.formVal.anonymityStatus) {
							this.formVal.anonymityStatus = 0;
						} else {
							this.formVal.anonymityStatus = 1;
						}
						this.formVal.isAdmin = getStorage("isAdmin") == "2" ? "0" : "1";
						this.formVal.tenantName = getTenantName();
						this.formVal.commentsType = this.formVal.commentsType.join(",");
						addComments(this.formVal).then((res) => {
							if (res.code == "200") {
								this.$message({
									message: "添加成功",
									type: "success",
								});
								this.$refs.formVal.resetFields();
								this.$parent.rightDrawer = false;
								this.$parent.getList();
							}
						});
					}
				});
			},


			cancel(formName) {
				this.$refs[formName].resetFields();
				this.$parent.rightDrawer = false;
			},
			getList() {
				let data = {
					pageNum: 1,
					pageSize: 100000,
					orgId: getStorage("orgId"),
					userId: getStorage("userId"),
					roleId: getStorage("roleId"),
				};
				getOrgVisitor(data).then((res) => {
					this.visitorList = res.rows;
					this.visitorList.forEach((item) => {
						item.label = item.visitorName;
						item.value = item.visitorId;
					});
				});
				let data2 = {
					labelType: "2",
					orgId: getStorage("orgId"),
				};
				getLabelListAll(data2).then((res) => {
					this.labelList = res.rows;
					console.log(this.labelList, "labelList");
				});
			},
		},
		watch: {
			rightDrawer(val) {
				this.isShow = val;
			},
		},
	}; 

</script>

<style scoped></style>
=======
  <el-drawer
    modal-class="custom-drawer-modal"
    v-model="isShow"
    direction="rtl"
    :modal="true"
    @closed="beforeClose"
    size="25%"
    class="el-drawer-pr"
    title="添加评价"
    @open="open"
  >
    <div class="el-drawer-line"></div>
    <el-form
      label-width="120px"
      class="el-form-height"
      :model="formVal"
      ref="formVal"
      :rules="rules"
    >
      <el-form-item prop="visId" label="选择人员 : " v-if="type == 0">
        <el-select
          placeholder="请选择人员"
          v-model="formVal.visId"
          filterable
          class="el-drawer-input-width"
        >
          <el-option
            :label="item.visitorName"
            :value="item.visitorId"
            v-for="(item, index) of visitorList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="commentsType" label="评价维度 : ">
        <el-select
          placeholder="请选择评价维度"
          v-model="formVal.commentsType"
          multiple
          class="el-drawer-input-width"
        >
          <el-option
            :label="item.name"
            :value="item.id"
            v-for="(item, index) of labelList"
            :key="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="commentsText" label="评价描述 : ">
        <el-input
          v-model="formVal.commentsText"
          placeholder="请输入..."
          class="el-drawer-input-width"
          maxlength="20000"
          type="textarea"
          size="large"
        />
      </el-form-item>
    </el-form>
    <div slot="footer" class="el-drawer-btns">
      <el-button @click="cancel('formVal')">取 消</el-button>
      <el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
    </div>
  </el-drawer>
</template>

<script>
import { getTenantName, getStorage } from "@/utils/auth";
import {
  validateDescribe,
  validatePersonnel,
  validateDimension,
  validateMultipleRegular,
} from "@/utils/reg.js";
import { getOrgVisitor } from "@/api/system/orgVisitor";
import { addComments } from "@/api/system/psychologicalWork";

import { getLabelList, getLabelListAll } from "@/api/system/scale";
export default {
  data() {
    return {
      isShow: false, //添加是否弹出
      formVal: {
        visId: [],
        commentsText: "",
        commentsType: "",
      },
      labelList: "",
      visitorList: "",
      orgTree: "",
      rules: {
        visId: [
          {
            type: "array",
            required: true,
            validator: validateMultipleRegular,
            trigger: "blur",
            regName: "人员",
          },
        ],
        commentsType: [
          {
            type: "array",
            required: true,
            validator: validateDimension,
            trigger: "blur",
          },
        ],

        commentsText: [
          {
            required: true,
            validator: validateDescribe,
            trigger: "change",
          },
        ],
      },
    };
  },
  props: ["rightDrawer", "type", "rowId"],
  methods: {
    open() {
      this.getList();
    },
    beforeClose() {
      this.$refs.formVal.resetFields();
      this.$parent.rightDrawer = false;
    },
    // 添加/编辑框
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.type == 1) {
            this.formVal.visId = this.rowId;
          }
          if (this.formVal.disclosureStatus) {
            this.formVal.disclosureStatus = 0;
          } else {
            this.formVal.disclosureStatus = 1;
          }
          if (this.formVal.anonymityStatus) {
            this.formVal.anonymityStatus = 0;
          } else {
            this.formVal.anonymityStatus = 1;
          }
          this.formVal.isAdmin = getStorage("isAdmin") == "2" ? "0" : "1";
          this.formVal.tenantName = getTenantName();
          this.formVal.commentsType = this.formVal.commentsType.join(",");
          addComments(this.formVal).then((res) => {
            if (res.code == "200") {
              this.$message({
                message: "添加成功",
                type: "success",
              });
              this.$refs.formVal.resetFields();
              this.$parent.rightDrawer = false;
              this.$parent.getList();
            }
          });
        }
      });
    },

    cancel(formName) {
      this.$refs[formName].resetFields();
      this.$parent.rightDrawer = false;
    },
    getList() {
      let data = {
        pageNum: 1,
        pageSize: 100000,
        orgId: getStorage("orgId"),
        userId: getStorage("userId"),
        roleId: getStorage("roleId"),
      };
      getOrgVisitor(data).then((res) => {
        this.visitorList = res.rows;
        this.visitorList.forEach((item) => {
          item.label = item.visitorName;
          item.value = item.visitorId;
        });
      });
      let data2 = {
        labelType: "2",
        orgId: getStorage("orgId"),
      };
      getLabelListAll(data2).then((res) => {
        this.labelList = res.rows;
        console.log(this.labelList, "labelList");
      });
    },
  },
  watch: {
    rightDrawer(val) {
      this.isShow = val;
    },
  },
};
</script>

<style scoped></style>
>>>>>>> remotes/origin/test
