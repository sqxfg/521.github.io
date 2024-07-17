<template>
	<div class="app-container">
		<el-button class="btn" type="primary" plain @click="back()">返回</el-button>
		<el-steps :space="800" :active="active" finish-status="success" align-center class="el-steps-style">
			<el-step title="选择人员"></el-step>
			<el-step title="下载模板"></el-step>
			<el-step title="导入数据"></el-step>
			<el-step title="完成"></el-step>
		</el-steps>
		<div v-if="active==1" class="div_content">
			<div class="_content_">
				<el-form label-width="170px" class="_addInputs" :model="formVal" ref="formVal" :rules="rules">
					<el-form-item prop="educational" label="组织架构范围 : ">
						<el-button type="primary" link @click="checkPerson">点击选择组织架构范围</el-button>
						<div class="_personList" v-if="checkboxListPersonStr.length>0">
							<el-tooltip class="item" effect="dark" :content="checkboxListPersonStr.toString()"
								placement="top-start">
								{{checkboxListPersonStr.toString()}}&nbsp;
							</el-tooltip>
						</div>
					</el-form-item>
					<el-form-item prop="VisType" label="请选择人员类型 : ">
						<el-select placeholder="请选择人员类型" v-model="formVal.VisType" multiple clearable>
							<el-option :label="item.typeName" :value="item.typeName"
								v-for="(item,index) of typeNameList" :key="index" />
						</el-select>
					</el-form-item>
					<el-form-item prop="templateId" label="※请选择模板 : ">
						<el-select placeholder="请选择模板" v-model="formVal.templateId" @change="templateSelect">
							<el-option :label="item.temName" :value="item.temId" v-for="(item, index) of templateList" :key="index" />
						</el-select>
					</el-form-item>
				</el-form>

				<checkVisitor :checkVisitor="checkVisitor"></checkVisitor>
			</div>
		</div>
		<div v-else-if="active==2" class="div_content">
			<div class="_content_ divStyle">
				<div>系统已帮您筛选出{{valNum}}条数据，</div>
				<div>批量导入模板已生成，请先下载导入模板</div>
				<div style="margin: 10px 0;">
					<el-button type="primary" link @click="downTemplate('0')">点击下载导入模板</el-button>
				</div>
				<div style="margin: 15px 0; font-weight: 600;font-size: 20px;">温馨提示</div>
				<div>1、请先下载导入模板，模板中的标注[请勿修改]的数据建议不要修改。</div>
				<div>2、模板带有※标识的字段为必填字段，否则信息将无法导入。</div>
				<div>3、重复数据时，后面的数据将覆盖前面的数据。</div>
			</div>
		</div>
		<div v-else-if="active==3" class="div_content">
			<el-upload ref="uploadRef" :action="uploadUrl" accept=".xlsx" :before-upload="handleUploadImgBefore"
				class="avatar-uploader" :headers="headers" :limit="1" :on-success="handleUploadSuccess" :auto-upload="false"
				:file-list="fileList" :on-change="handleChange" :on-remove="handleRemove">
				<el-button size="default">点击上传</el-button>
				<template #tip>
					<div class="el-upload__tip">
						上传文件大小不能超过10M
					</div>
				</template>
			</el-upload>
		</div>
		<div v-else-if="active==4" class="div_content">
			<div class="_content_ divStyle">
        <div v-if="successNum == 0">导入中，请耐心等待。。。</div>
        <div v-if="successNum == '-1'" style="color:red">{{errMsg}}</div>
				<div v-if="successNum > 0">您已成功导入{{successNum}}条数据。</div>
        <div v-if="failNum > 0">
          <div>有{{failNum}}条数据导入失败。</div>
          <div><br>导入失败数据具体原因：<div v-html="failInfo"></div></div>
          <div style="margin: 10px 0;">
            <el-button type="primary" link @click="downTemplate('1')">下载失败数据</el-button>
          </div>
        </div>
			</div>
		</div>

		<div class="_btns" v-if="active==4">
			<el-button type="primary" v-if="active==4" @click="againImport('formVal')" class="">重新导入数据</el-button>
			<el-button type="primary" v-if="active==4" @click="back('formVal')" class="">完成</el-button>
		</div>
		<div class="_btns" v-else>
			<el-button type="primary" v-if="active!=1" @click="lastStep('formVal')" class="">上一步</el-button>
			<el-button type="primary" v-if="active!=3" @click="submitForm('formVal')" class="">下一步</el-button>
			<el-button type="primary" v-if="active==3" @click="importVal('formVal')" class="">导入数据</el-button>
		</div>
	</div>
</template>

<script>
import {
  getPersonneTypeAllList,filterOrgVisitor,
} from "@/api/system/orgVisitor";
  import {
    getToken,
    getTenantName, getStorage
  } from "@/utils/auth";
	import {
		validateSelectRegular,
		validateMultipleRegular
	} from "@/utils/reg.js"
	import checkVisitor from "./components/checkVisitor"
  import {getTemplateList} from "@/api/system/orgTesttask";
	export default {
		data() {
			return {
				active: 1,
				formVal: {
					templateId: "",
					VisType: "",
					visitorId: "",
					strId: ""
				},
				valNum: "0",
				failNum: "0",
        errMsg: "",
        failInfo:  "", // 导入失败的信息
        failVisIds: "", // 导入失败的人员ID集合
				successNum: "0",
				checkboxListPersonStr: [],
				typeNameList: "",
        templateList: "",
        templateName: "",
				checkVisitor: false,
				rules: {
					// VisType: [{
					// 	type: "array",
					// 	required: true,
					// 	validator: validateMultipleRegular,
					// 	trigger: 'blur',
					// 	regName: "人员类型"
					// }],
					templateId: [{
						required: true,
						validator: validateSelectRegular,
            trigger: "blur",
            regName: "模板",
					}],
				},
				fileList: [],
				uploadUrl: import.meta.env.VITE_APP_BASE_API + "/system/orgVisitor/importTemplate/",
				headers: {
					Authorization: "Bearer " + getToken(),
					Tenantname: getTenantName()
				},
			}
		},
		components: {
			checkVisitor
		},
		methods: {
			// 第四步
			againImport() {
        this.active = 3;
        this.successNum = "0";
        this.failNum = "0";
        this.failInfo =  "";
        this.failVisIds = "";
      },
			back() {
				this.$router.go(-1);
        this.successNum = "0";
        this.failNum = "0";
        this.failInfo =  "";
        this.failVisIds = "";
			},
			// 第三步
			importVal() {
        if (this.fileList.length === 0) {
          this.$message.warning("请上传编辑后模板文件。")
        } else {
          // 导入
          this.active = parseInt(this.active) + 1;
          this.$refs["uploadRef"].submit();
        }
			},

      templateSelect(e) {
        this.uploadUrl += e;
        this.templateList.forEach((item) => {
          if (item.temId === e) {
            this.templateName = item.temName;
          }
        });
      },

			handleUploadSuccess(res, file) {
        this.handleRemove(file);
				if (res.code === 200) {
          this.successNum = res.data.successNum;
          this.failNum = res.data.failNum;
          this.failInfo = res.data.info;
          this.failVisIds = res.data.errorVisId;
        } else {
          this.successNum = "-1";
          this.errMsg = res.msg;
        }
			},

      handleChange(file, fileList) {
        if (file.status === 'ready') {
          // 文件选择
          this.fileList.push(file);
        } else if (file.status === 'success') {
          // 文件上传成功
        } else if (file.status === 'fail') {
          // 文件上传失败
        }
      },

      handleRemove(file, fileList) {
        // 删除文件时，从 fileList 中移除对应的文件即可
        this.fileList = this.fileList.filter(item => item !== file);
      },

			//文件上传前
			handleUploadImgBefore(file) {
				const is10M = file.size / 1024 / 1024 < 10;
				if (!is10M) {
					this.$message.error('大小不能超过 10MB!');
					return false
				}
			},
			// 第二步
			downTemplate(downType) {
        let d = new Date();
        let str = d.getTime();
				// 0 下载模板 1下载失败数据
				if (downType === '0') {
					let data = {
            // 设置选择的人员ID集合
						visitorId: this.visitorId,
            temId : this.formVal.templateId,
            orgId: getStorage("orgId"),
            userId: getStorage("userId"),
            roleId: getStorage("roleId")
					}
					this.download("system/orgVisitor/exportTemplate", {
						...data
					}, this.templateName +`-${str}.xlsx`)
				} else {
					let data = {
            // 设置失败的人员id集合
						visitorId: this.failVisIds,
            temId : this.formVal.templateId,
            orgId: getStorage("orgId"),
            userId: getStorage("userId"),
            roleId: getStorage("roleId")
					}
					this.download("system/orgVisitor/exportTemplate", {
						...data
					}, this.templateName +`-${str}.xlsx`)
				}

			},
			// 第一步
			checkPerson() {
				this.checkVisitor = true
			},
			lastStep() {
				this.active = parseInt(this.active) - 1
			},
			submitForm(formName) {
        if (this.active === 1) {
          this.$refs[formName].validate((valid) => {
            if (valid) {
              if (this.checkboxListPersonStr.length < 1) {
                this.$message.error('请选择组织架构!');
                return false
              }

              // 选择和过滤人员
              let data = {
                // 设置失败的人员id集合
                visitorIds: XXXXXXX,
                visitorStrId : XXXXXX,
                VisType : this.formVal.VisType,
                orgId: getStorage("orgId"),
                userId: getStorage("userId"),
                roleId: getStorage("roleId")
              }
              filterOrgVisitor(data).then(res => {
                this.valNum = res.data.valNum;
                this.visitorId = res.data.visitorId;
                this.active = parseInt(this.active) + 1;
              })
            }
          })
        } else {
          this.active = parseInt(this.active) + 1;
        }
			}
		},
		mounted() {
			let data = {
				typeKey: "org_members",
				pageNum: 1,
				pageSize: 10,
				orgId: localStorage.getItem("orgId")
			}
			getPersonneTypeAllList(data).then(res => {
				this.typeNameList = res.rows

			})

      let data2 = {
        orgId: localStorage.getItem("orgId"),
        persionType: "0"
      }
      getTemplateList(data2).then(res => {
        this.templateList = res.rows
      })
		}
	}
</script>

<style scoped>
	.divStyle {}

	._personList {
		width: 300px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}


	._content_ {
		width: 70%;
		height: 100%;
	}

	.div_content {
		width: 100%;
		height: 550px;
		display: flex;
		justify-content: center;
		margin-top: 30px;
	}

	.el-steps-style {
		margin-top: 150px;
	}
</style>