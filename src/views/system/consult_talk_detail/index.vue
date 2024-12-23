<template>
  <div class="backView">
    <backTop backTitle="心理工作详情"></backTop>
    <div class="app-container backfroundNone">
      <div v-if="detailType == 0" class="mT25">
        <UniversalTitle :Title="'咨询记录'"></UniversalTitle>
        <div class="_timeline">
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in RecordList"
              :key="index"
              :timestamp="item.createTime"
            >
              <div>
                <el-form class="_everyForm" label-position="left">
                  <el-form-item label="咨询师 :">
                    {{ item.userName }}
                  </el-form-item>
                  <el-form-item label="咨询维度 :">
                    {{ item.handleTypeVal }}
                  </el-form-item>
                  <el-form-item label="来源 :">
                    <div v-for="(p, index) in consultingSource">
                      <div v-if="p.value == item.handleSource">
                        {{ p.label }}
                      </div>
                    </div>
                  </el-form-item>
                  <el-form-item label="是否上报 :">
                    <div v-if="item.handleStatus == 1">是</div>
                    <div v-else>否</div>
                  </el-form-item>
                  <el-form-item
                    label="预警程度 :"
                    v-if="item.handleStatus == 1"
                  >
                    <div v-if="item.warnStatus == 1">轻度</div>
                    <div v-else-if="item.warnStatus == 2">中度</div>
                    <div v-else-if="item.warnStatus == 3">重度</div>
                  </el-form-item>
                </el-form>
              </div>
              <div>咨询记录 :{{ item.handleText }}</div>
              <div style="margin-top: 30px" v-if="item.enclosureName">
                附件 :
                <div class="fileStyle">
                  <el-button
                    size="small"
                    type="primary"
                    style="margin: 0; margin-top: 10px"
                    v-for="(Item, index) of item.enclosureName"
                    :key="index"
                    link
                    @click="downLoadRecord(item, index)"
                    >{{ Item }}</el-button
                  >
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
              {{ detailRow.privacyStatus == "1" ? "否" : "是" }}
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
  </div>
</template>

<script>
import {
  getDetailsList,
  getRecordDetailsList,
  deleteComments,
  getCommunicateDetail,
} from "@/api/system/psychologicalWork";

import { getStructureTree } from "@/api/system/structure";
import {
  setStorage,
  getStorage,
  getMenuStatus,
  removeStorage,
} from "@/utils/auth";
import addRecord from "../evaluationRecord/components/add.vue";
import { getData } from "@/api/dictionaryTable";
import { getLabelList, getLabelListAll } from "@/api/system/scale";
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
    };
  },

  components: {
    addRecord,
  },
  methods: {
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
        this.queryParams.visId = this.$route.query.visId;
        getRecordDetailsList(this.queryParams).then((res) => {
          this.RecordList = res.rows;

          this.RecordList.forEach((item) => {
            let arr = [];
            item.handleType = item.handleType.split(",");
            item.handleType.forEach((Item) => {
              this.labelList.forEach((p) => {
                if (Item == p.id) {
                  arr.push(p.name);
                }
              });
            });
            item.handleTypeVal = arr.join(",");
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
      this.getList();
    });

    getData("sys_user_sex").then((res) => {
      this.sexList = res.data;
    });
  },
};
</script>
<style scoped>
.mT25 {
  margin-top: 25px;
}

.fileStyle {
  display: flex;
  flex-direction: column;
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
</style>
