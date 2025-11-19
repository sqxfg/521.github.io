<template>
  <div class="backView">
    <backTop backTitle="咨询记录详情"></backTop>
    <div class="app-container backfroundNone">
      <div class="topShow">
        <UniversalTitle :Title="'基本信息'"></UniversalTitle>
        <el-descriptions class="el-descriptions-style" border column="2">
          <el-descriptions-item label="人员账号：">
            {{ topShowDetail.nickName }}
          </el-descriptions-item>
          <el-descriptions-item label="姓名：">
            {{ topShowDetail.visName }}
          </el-descriptions-item>
          <el-descriptions-item label="性别：">
            {{ sexName }}
          </el-descriptions-item>
          <el-descriptions-item label="出生日期：" v-if="topShowDetail.birthday">
            {{ topShowDetail.birthday }}
          </el-descriptions-item>
          <el-descriptions-item label="所属组织：" v-if="topShowDetail.strName">
            {{ topShowDetail.strName }}
          </el-descriptions-item>
          <el-descriptions-item label="危险等级：" v-if="topShowDetail.gradeLevelName">
            {{ topShowDetail.gradeLevelName }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <div v-if="detailType == 0" class="mT25">
        <UniversalTitle :Title="'咨询记录'"></UniversalTitle> 
        <div class="_timeline">
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in RecordList"
              :key="index"
              :timestamp="item.createTime"
              placement="top"
            >
              <div style="display: flex;justify-content: space-between;align-items: center;width: 85%;height: 50px;">
                <!-- <el-form class="_everyForm" label-position="left"> -->
                  <div style="width: 20%;">
                    咨询师 :{{ item.userName }}
                  </div>
                  <div style="width: 20%;">
                    咨询维度 :
                    {{ item.handleTypeVal }}
                  </div>
                  <div style="width: 20%;">
                    来源 :
                    <span v-for="(p, index) in consultingSource">
                      <span v-if="p.value == item.handleSource">
                        {{ p.label }}
                      </span>
                    </span>
                  </div>
                  <div prop="handleStatus" style="width: 10%;">
                      <div class="typeBtnBox">
                          <div v-if="item.handleStatus == 0" :class="['typeBtn', 'SelbaccGreen']">正常  
                          </div>
                          <div v-if="item.handleStatus == 1" :class="['typeBtn', 'Selnormal']">关注  
                          </div>
                          <div v-if="item.handleStatus == 2" :class="['typeBtn', 'Selbaccyellow']">风险
                          </div>
                          <div v-if="item.handleStatus == 3" :class="['typeBtn', 'SelbaccOrgin']">高危
                          </div>
                          <div v-if="item.handleStatus == 4" :class="['typeBtn', 'SelbaccRed']">管控
                          </div>
                      </div>
                  </div>
                  <div style="width: 10%;" >
                    <el-button
                    type="primary"
                    link
                    @click="editClick(item, 1)"
                    v-if="!this.isMoreThanTwoDays(item.createTime)"
                    >编辑</el-button>
                    <el-button
                    type="primary"
                    link
                    @click="editClick(item,2)"
                    v-if="this.isMoreThanTwoDays(item.createTime)"
                    >查看</el-button>
                  </div>
                <!-- </el-form> -->
              </div>
              <div style="">咨询记录 :{{ item.handleText }}</div>
              <div style="padding-top: 15px;display: flex;"  v-if="item.enclosureName">
                附件 :
                  <div>
                    <el-button
                    size="small"
                    type="primary"
                    v-for="(Item, index) of item.enclosureName"
                    :key="index"
                    link
                    @click="downLoadRecord(item, index)"
                    >{{ Item }}</el-button>
                  </div>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
      <div v-else-if="detailType == 1">
        <el-form
          :model="queryParams"
          ref="queryForm"
          :inline="true"
          class="_form"
          label-width="68px"
        >
          <el-form-item prop="commentsType">
            <el-select
              placeholder="请选择评价维度"
              v-model="queryParams.commentsType"
            >
              <el-option
                :key="item.id"
                :label="item.name"
                :value="item.id"
                v-for="item of labelList"
              />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="Search" @click="search"
              >搜索</el-button
            >
            <el-button icon="refresh" @click="reset">重置</el-button>
          </el-form-item>
        </el-form>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button class="" type="primary" plain @click="addRecord()"
              >添加评价记录</el-button
            >
          </el-col>
        </el-row>
        <div>
          <el-table
            :data="tableData"
            v-loading="loading"
            style="width: 100%; margin-bottom: 20px"
            row-key="orgId"
            border
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
            stripe
          >
            <el-table-column
              label="序号"
              type="index"
              prop="num"
              :index="indexMethod"
              show-overflow-tooltip
              width="100"
            />
            <el-table-column
              prop="userName"
              label="评价人姓名"
              show-overflow-tooltip
            />

            <el-table-column
              prop="createTime"
              label="评价时间"
              show-overflow-tooltip
            />
            <el-table-column
              prop="commentsTypeVal"
              label="评价维度"
              show-overflow-tooltip
            />
            <el-table-column
              prop="commentsText"
              label="评价记录"
              show-overflow-tooltip
            />
            <el-table-column label="操作" width="200">
              <template #default="scope">
                <el-button
                  size="small"
                  type="primary"
                  link
                  @click="delect(scope.row.id)"
                >
                  删除
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          <pagination
            :total="total"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            @pagination="getList"
          />
        </div>
        <el-dialog
          class="custom-dialog-modal"
          v-model="showDialog"
          title="删除"
          width="30%"
        >
          <span>你确定要删除该条评价记录吗？</span>
          <template #footer>
            <span class="dialog-footer">
              <el-button @click="cancel">取消</el-button>
              <el-button type="primary" @click="submit"> 确定 </el-button>
            </span>
          </template>
        </el-dialog>
        <addRecord
          :rightDrawer="rightDrawer"
          type="1"
          :rowId="queryParams.visId"
          ref="addRecord"
        ></addRecord>
      </div>
      <div v-else-if="detailType == 2">
        <div>
          <el-form class="_everyForm margin_title" label-position="left">
            <el-form-item label="姓名 :">
              {{ detailRow.visName }}
            </el-form-item>
            <el-form-item label="所属组织 :">
              {{ detailRow.strName }}
            </el-form-item>

            <el-form-item label="性别 :">
              {{ sex }}
            </el-form-item>
            <el-form-item label="谈话地点 :">
              {{ detailRow.place }}
            </el-form-item>
            <el-form-item label="谈话时间 :">
              {{ detailRow.communicateDate }}
            </el-form-item>
            <el-form-item label="心理状况 :">
              <!-- （0正常1异常） -->
              {{ detailRow.mentalityStatus == "0" ? "正常" : "异常" }}-
              {{ mentalityWarn }}
            </el-form-item>
            <el-form-item label="隐私设置 :">
              {{ detailRow.privacyStatus == "1" ? "隐私" : "公开" }}
            </el-form-item>
          </el-form>
        </div>
        <div class="margin_title">
          <span>谈话原因: </span>
          <div class="_talkContent">{{ detailRow.reason }}</div>
        </div>
        <div class="margin_title">
          <span>谈话内容: </span>
          <div class="_talkContent">
            <editor v-model="detailRow.communicateText" :min-height="200" />
          </div>
        </div>
        <div class="margin_title">
          附件 :
          <div
            v-if="detailRow.uploadName"
            style="
              display: flex;
              flex-direction: column;
              align-items: self-start;
            "
          >
            <el-button
              size="small"
              type="primary"
              style="margin: 0"
              v-for="(item, index) of detailRow.uploadName.split('#')"
              :key="index"
              link
              @click="downLoad(index)"
              >{{ item }}</el-button
            >
          </div>
          <span v-else>暂无</span>
        </div>
      </div>
    </div>
    <el-drawer
      modal-class="custom-drawer-modal"
      v-model="isShow"
      direction="rtl"
      :modal="true"
      @closed="beforeClose"
      size="28%"
      @open="open"
      class="el-drawer-pr"
      :title="title"
    >
      <div class="el-drawer-line"></div>
      <el-form
        label-width="120px"
        class="el-form-height"
        :model="formVal"
        ref="formVal"
        :rules="rules"
      >
        <el-form-item prop="handleStatus" label="危机等级 : ">
            <div class="typeBtnBox">
                <div :class="['typeBtn1', 'baccGreen',degreeType == 0 && 'SelbaccGreen' ]">正常  
                </div>
                <div :class="['typeBtn1', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
                </div>
                <div :class="['typeBtn1', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
                </div>
                <div :class="['typeBtn1', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
                </div>
                <div :class="['typeBtn1', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
                </div>
            </div>
            <div style="color: #999;">非正常的等级将自动上报至危机库进行预审入库</div>
        </el-form-item>
        <el-form-item prop="visId" label="选择人员 : " v-if="type == 0">
          <el-select
            placeholder="请选择人员"
            v-model="formVal.visId"
            filterable
            @input="serchVal"
            @clear="open"
            clearable
            class="el-drawer-input-width"
            :disabled="isDisabled"
          >
            <el-option
              :label="item.visitorName"
              :value="item.visitorId"
              v-for="(item, index) of visitorList"
              :key="index"
            />
          </el-select>
        </el-form-item>
        <el-form-item prop="HandleType" label="咨询维度 : ">
          <el-select
            placeholder="请选择咨询维度"
            v-model="formVal.HandleType"
            multiple
            class="el-drawer-input-width"
            @change="selectchange"
            :disabled="isDisabled"
          >
            <el-option
              :label="item.name"
              :value="item.id"
              v-for="(item, index) of labelList"
              :key="index"
            />
          </el-select>
        </el-form-item>
        <el-form-item prop="handleSource" label="数据来源 : ">
          <el-select
            placeholder="请选择数据来源"
            v-model="formVal.handleSource"
            class="el-drawer-input-width"
            :disabled="isDisabled"
          >
            <el-option
              :label="item.label"
              :value="item.value"
              v-for="(item, index) of consultingSource"
              :key="index"
            />
          </el-select>
        </el-form-item>
        <el-form-item prop="handleText" label="咨询内容 : ">
          <el-input
            v-model="formVal.handleText"
            placeholder="请输入..."
            class="el-drawer-input-width"
            maxlength="20000"
            type="textarea"
            :disabled="isDisabled"
          />
        </el-form-item>
        <el-form-item label="添加附件 : ">
          <el-upload
            :action="uploadUrl"
            accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
            :before-upload="handleUploadImgBefore"
            class="avatar-uploader"
            :headers="headers"
            :limit="3"
            :on-success="handleUploadSuccess"
            :on-exceed="on_exceed"
            :on-remove="handleRemove"
            :file-list="fileList"
            :disabled="isDisabled"
          >
            <el-button size="default">点击上传</el-button>
            <template #tip>
              <div class="el-upload__tip">
                支持上传jpg/jpeg/png/pdf/xlsx/xls/doc上传文件大小不能超过10M
              </div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="el-drawer-btns">
        <el-button @click="cancelBtn('formVal')">取 消</el-button>
        <el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
      </div>
    </el-drawer>
  </div>
</template>

<script>
import {
  getDetailsList,
  getRecordDetailsList,
  deleteComments,
  getCommunicateDetail,
  editConsultRecord,
  getCommentsRecordDetail 
} from "@/api/system/psychologicalWork";

import { getStructureTree } from "@/api/system/structure";
import {
  setStorage,
  getStorage,
  getTenantName, 
  getToken,
} from "@/utils/auth";
import addRecord from "../evaluationRecord/components/add.vue";
import { getData } from "@/api/dictionaryTable";
import { getLabelListAll } from "@/api/system/scale";
import {
  validateSource,
  validateDimension,
  validateInputRegular,
  validateMultipleRegular,
} from "@/utils/reg.js";
import { getOrgVisitor } from "@/api/system/orgVisitor";
import {getConsultRecordDetail} from '@/api/crisis'
export default {
  data() {
    return {
      rightDrawer: false,
      detailRow: "",
      mentalityWarn: "",
      sex: "",
      detailType: "",
      queryParams: {
        commentsType: "",
        pageNum: 1,
        pageSize: 10,
        visId: "",
      },
      RecordList: "",
      consultingSource: [
        {
          label: "服务站咨询",
          value: "0",
        },
        {
          label: "线下咨询",
          value: "1",
        },
        {
          label: "预约咨询",
          value: "2",
        },
      ],
      treeList: "",
      total: 0,
      tableData: [],
      loading: true,
      sexList: "",
      labelList: "",
      showDialog: false,
      showSearch: true,

      degreeType:'1',
      isShow: false, //添加是否弹出
      formVal: {
        handleType: "",
        HandleType: "",
        visId: [],
        handleStatus: "",
        // warnStatus: "",
        handleSource: "",
        handleText: "",
        privacyStatus:1
      },
      headers: {
        Authorization: "Bearer " + getToken(),
        Tenantname: getTenantName(),
      },
      uploadUrl: import.meta.env.VITE_APP_BASE_API + "/file/upload",
      labelList: "",
      showWarning: false, //预警程度是否展示
      fileList: [],
      consultingSource: [{
					label: "服务站咨询",
					value: "0"
				}, {
					label: "线下咨询",
					value: "1"
				}, {
					label: "预约咨询",
					value: "2"
			}],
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
        HandleType: [
          {
            type: "array",
            required: true,
            validator: validateDimension,
            trigger: "blur",
          },
        ],
        handleSource: [
          {
            required: true,
            validator: validateSource,
            trigger: "change",
          },
        ],
        handleText: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "change",
            regName: "咨询记录",
          },
        ],
        handleStatus: [
          {
            required: true,
          },
        ],
      },
      visitorList: "",
      topShowDetail:{},
      sexName:'',
      visId:'',
      isDisabled:false,
      title: ''
    };
  },

  components: {
    addRecord,
  },
  methods: {
    selectchange(item){
      
    },
    handleRemove(file, fileList) {
      this.fileList = fileList;
    },
    handleUploadSuccess(res, file) {
      if (res.code === 200) {
        let data = {
          name: res.data.name,
          url: res.data.url,
        };

        this.fileList.push(data);
        console.log(this.fileList);
        
      }
    },
    on_exceed() {
      this.$message.error("附件最多可上传3个!");
    },
    //文件上传前
    handleUploadImgBefore(file) {
      const is10M = file.size / 1024 / 1024 < 10;
      if (!is10M) {
        this.$message.error("上传附件大小不能超过 10MB!");
        return false;
      }
    },
    getList(searchVal) {
      let Data = {
        userId: getStorage("userId"),
        orgId: getStorage("orgId"),
        roleId: getStorage("roleId"),
        searchValue: searchVal,
      };
      getOrgVisitor(Data).then((res) => {
        this.visitorList = res.rows;
      });
    },
    getTopDetail(){
      if(this.detailType == 0){
         getConsultRecordDetail({id:this.$route.query.id}).then(res => {
          this.topShowDetail = res.data
          this.visId = this.topShowDetail.visId
          this.getList();
          this.sexList.forEach(item => {
            if(item.dictValue == this.topShowDetail.sex){
              this.sexName = item.dictLabel
            }
          })
        })
      } else {
        getCommentsRecordDetail({id:this.$route.query.id}).then(res => {
          this.topShowDetail = res.data
          this.visId = this.topShowDetail.visId
          this.getList();
          this.sexList.forEach(item => {
            if(item.dictValue == this.topShowDetail.sex){
              this.sexName = item.dictLabel
            }
          })
        })
      }
     
      
    },
    open() {
      let data = {
        labelType: "2",
        orgId: getStorage("orgId"),
      };
      getLabelListAll(data).then((res) => {
        this.labelList = res.rows;
        this.getList();
      });
    },
    serchVal(e) {
      this.getList(e.target.value);
    },
    beforeClose() {
      this.$refs.formVal.resetFields();
    },
    submitForm(formName) {
      this.formVal.handleStatus = this.degreeType
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.type == 1) {
            this.formVal.visId = this.rowId;
          }
          this.formVal.handleType = this.formVal.HandleType.join(",");
          this.formVal.tenantName = getTenantName();
          let enclosure = [];
          let enclosureName = [];
          if (this.fileList.length > 0) {
            this.fileList.forEach((item) => {
              enclosure.push(item.url);
              enclosureName.push(item.name);
            });
          }
          this.formVal.enclosure = enclosure.join(",");
          this.formVal.enclosureName = enclosureName.join(",");
          console.log(this.formVal);
          editConsultRecord(this.formVal).then((res) => {
            if (res.code == "200") {
              this.$message({
                message: "编辑成功",
                type: "success",
              });
              this.isShow=false
              this.$refs.formVal.resetFields();
              getStructureTree(getStorage("orgId")).then((res) => {
                this.treeList = res.data;
              });
              let data = {
                labelType: "2",
                orgId: getStorage("orgId"),
              };
              getLabelListAll(data).then((res) => {
                this.labelList = res.rows;
                this.getList();
              });
              getData("sys_user_sex").then((res) => {
                this.sexList = res.data;
              });
            }
          });
        }
      });
    },
    cancel(formName) {
      this.$refs[formName].resetFields();
      this.$parent.rightDrawer = false;
    },
    cancelBtn(formName) {
      this.$refs[formName].resetFields();
      this.isShow = false;
    },
    clickBtn(type){
      this.degreeType = type
    },
    isMoreThanTwoDays(pastDate) {
      const now = new Date();
      const date = new Date(pastDate);
      const timeDiff = now.getTime() - date.getTime();
      const daysDiff = timeDiff / (1000 * 60 * 60 * 24);
      return daysDiff > 2;
    },
    editClick(item,type){
      this.formVal = item
      this.degreeType = item.handleStatus
      this.formVal.HandleType = item.handleType
      this.fileList = []
      if(item.enclosureName && item.enclosureName.length>0){
        for (let i = 0; i < item.enclosureName.length; i++) {
          this.fileList.push({name:item.enclosureName[i]})
        }
        for (let j = 0; j < item.enclosure.length; j++) {
          this.fileList[j].url = item.enclosure[j]
        }
      }
      if(type == 1){
        this.isDisabled = false
        this.title = '编辑人员记录'
      } else {
        this.isDisabled = true
        this.title = '人员记录详情'
      }
      this.isShow=true
    },
    downLoadRecord(item, index) {
      console.log(item, "？");
      window.open(item.enclosure[index], "_self");
    },
    downLoad(index) {
      window.open(this.detailRow.uploadFile.split("#")[index], "_self");
    },
    back() {
      let status = "2";
      setStorage("menuStatus", status);
      this.$router.go(-1);
    },
    // 表格序号
    indexMethod(index) {
      return (
        (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1
      );
    },
    // 评价
    addRecord(id) {
      // type 0是上边添加 1是针对某一行添加
      this.rowId = id;
      this.rightDrawer = true;
    },
    delect(id) {
      this.$modal
        .confirm("是否确认删除选中评价？")
        .then(function () {
          return deleteComments(id);
        })
        .then(() => {
          this.loading = true;
          this.$message({
            message: "删除成功",
            type: "success",
          });
          this.getList();
          setTimeout(() => {
            this.loading = false;
          }, 800);
        })
        .catch(() => {});
    },
    search() {
      this.getList();
    },
    reset() {
      this.$refs.queryForm.resetFields();
      this.getList();
    },
    // 咨询
    getList() {
      if (this.detailType == 0) {
        this.queryParams.visId = this.visId;
        getRecordDetailsList(this.queryParams).then((res) => {
          this.RecordList = res.rows;

          this.RecordList.forEach((item) => {
            let arr = [];
            if(item.handleType){
              item.handleType = item.handleType.split(",");
              item.handleType.forEach((Item) => {
                this.labelList.forEach((p) => {
                  if (Item == p.id) {
                    arr.push(p.name);
                  }
                });
              });
              item.handleTypeVal = arr.join(",");
            }else {
              item.handleTypeVal = ''
            }
            if (item.enclosureName) {
              item.enclosureName = item.enclosureName.split(",");
              item.enclosure = item.enclosure.split(",");
            }
          });
        });
      } else if (this.detailType == 1) {
        this.loading = true;
        this.queryParams.visId = this.$route.query.visId;
        this.queryParams.examine = "0";

        getDetailsList(this.queryParams).then((res) => {
          this.tableData = res.rows;
          this.total = res.total;
          this.tableData.forEach((item) => {
            let arr = [];
            item.commentsType = item.commentsType.split(",");
            item.commentsType.forEach((Item) => {
              this.labelList.forEach((p) => {
                if (Item == p.id) {
                  arr.push(p.name);
                }
              });
            });
            item.commentsTypeVal = arr.join(",");
          });

          setTimeout(() => {
            this.loading = false;
          }, 800);
        });
      } else {
        let id = this.$route.query.sourceId;
        getCommunicateDetail(id).then((res) => {
          this.detailRow = res.data;
          if (this.detailRow.sex == 0) {
            this.sex = "男";
          } else if (this.detailRow.sex == 1) {
            this.sex = "女";
          } else {
            this.sex = "未知";
          }
          if (this.detailRow.mentalityWarn) {
            if (this.detailRow.mentalityWarn == "1") {
              this.mentalityWarn = "轻度";
            } else if (this.detailRow.mentalityWarn == "2") {
              this.mentalityWarn = "中度";
            } else {
              this.mentalityWarn = "重度";
            }
          }
        });
      }
    },
  },

  mounted() {
    this.detailType = this.$route.query.detailType;
    getStructureTree(getStorage("orgId")).then((res) => {
      this.treeList = res.data;
    });

    let data = {
      labelType: "2",
      orgId: getStorage("orgId"),
    };
    getLabelListAll(data).then((res) => {
      this.labelList = res.rows;
    });

    getData("sys_user_sex").then((res) => {
      this.sexList = res.data;
      this.getTopDetail()
    });
  },
};
</script>
<style scoped>
:deep(.el-form-item) {
  align-items: flex-start;
}
.topShow{
  padding-top: 10px;
}
.topShowContent{
  padding: 10px 20px;
  background-color: #ccc;
  display: flex;
  justify-content: space-between;
}
.mT25 {
  margin-top: 25px;
}
.typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
}
.typeBtn1{
    padding: 0 20px;
    border-radius: 5px;
    color: #fff;
    font-size: 12px;
    margin: 0 5px;
    cursor: pointer;
}
.typeBtn{
    padding: 6px 20px;
    border-radius: 5px;
    color: #fff;
    font-size: 12px;
    margin: 0 5px;
    cursor: pointer;
}
.baccGreen{
    background-color: #B9FFD8;
    border: 1px solid #13CE66;
	  color: #13CE66;
}
.SelbaccGreen{
    background-color: #13CE66;
    border: 1px solid #13CE66;
	  color: #fff;
}
.baccyellow{
    background-color: #FFEFC8;
    border: 1px solid #FFC230;
	  color: #FFC230;
}
.Selbaccyellow{
    background-color: #FFC230;
    border: 1px solid #FFC230;
	  color: #FFF;
}
.baccOrgin{
    background-color: #FFCD9E;
    border: 1px solid #EE913A;
	  color: #EE913A;
}
.SelbaccOrgin{
    background-color: #EE913A;
    border: 1px solid #EE913A;
	  color: #FFF;
}
.baccRed{
    background-color: #FFBDBE;
    border: 1px solid #FB4D4F;
	  color: #FB4D4F;
}
.SelbaccRed{
    background-color: #FB4D4F;
    border: 1px solid #FB4D4F;
	  color: #FFF;
}
.normal{
    background-color: #CCE4FF;
    border: 1px solid #3794FE;
    color:#3794FE

}
.Selnormal{
    background-color: #3794FE;  
    border: 1px solid #3794FE;
    color:#fff
}
.tipsBox{
    margin-right: 10px;
}
.fileStyle {
  display: flex;
  /* flex-direction: column; */
  align-items: self-start;
}

.margin_title {
  margin-left: 48px;
  margin-top: 50px;
}

._timeline {
  height: 720px;
  overflow-y: auto;
  padding: 10px;
}

._everyForm {
  display: flex;
  justify-content: space-between;
  width: 60%;
  flex-wrap: wrap;
}
v-deep ._timeline .el-form .el-form-item__content{
  line-height: normal !important;
}
</style>
