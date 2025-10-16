<template>
  <div class="backView">
    <backTop backTitle="报告明细"></backTop>
    <div class="app-container backfroundNone">

      <div style="display: flex;">
        <div class="_tree">
          <el-input v-model="queryParams.strName" class="_input" clearable placeholder="请输入组织名称"
                    @input="searchVal"/>
          <el-tree :data="treeData" class="el_tree" @node-click="clickTree">
            <template #default="{ node, data }">
							<span class="treeContent">
								<el-tooltip :content="node.label" effect="dark" placement="top-start">
									<span>{{ node.label }}</span>
								</el-tooltip>
							</span>
            </template>
          </el-tree>
        </div>
        <div class="_table">
          <el-form ref="queryForm" :inline="true" :model="queryParams" class="_form" label-width="68px">
            <el-form-item prop="searchValue">
              <el-input v-model="queryParams.searchValue" placeholder="请输入账号/姓名"/>
            </el-form-item>
            <el-form-item prop="scaleName">
              <el-input v-model="queryParams.scaleName" placeholder="请输入量表名称"/>
            </el-form-item>
            <el-form-item prop="sex">
              <el-select v-model="queryParams.sex" placeholder="请选择性别" style="width: 130px;">
                <el-option v-for="item in sexList" :label="item.dictLabel" :value="item.dictValue"/>
              </el-select>
            </el-form-item>
            <!-- 	<el-form-item prop="valid">
          <el-select placeholder="请选择效度" v-model="queryParams.valid" style="width: 130px;">
            <el-option  label="有效" value="0" />
            <el-option  label="无效" value="1" />
          </el-select>
        </el-form-item> -->
            <el-form-item prop="status">
              <el-select v-model="queryParams.status" placeholder="请选择报告状态">
                <el-option label="未完成" value="0"/>
                <el-option label="已完成" value="1"/>
              </el-select>
            </el-form-item>
            <!--            <el-form-item prop="valid">-->
            <!--              <el-select v-model="queryParams.valid" placeholder="请选择测评效度">-->
            <!--                <el-option label="有效" value="0"/>-->
            <!--                <el-option label="无效" value="1"/>-->
            <!--              </el-select>-->
            <!--            </el-form-item>-->
            <!--            <el-form-item prop="warnLevel">-->
            <!--              <el-select v-model="queryParams.warnLevel" placeholder="请选择预警状态">-->
            <!--                <el-option label="正常" value="0"/>-->
            <!--                <el-option label="轻度" value="1"/>-->
            <!--                <el-option label="中度" value="1"/>-->
            <!--                <el-option label="重度" value="1"/>-->
            <!--              </el-select>-->
            <!--            </el-form-item>-->
            <el-form-item>
              <el-button icon="Search" type="primary" @click="search">搜索</el-button>
              <el-button icon="refresh" @click="reset">重置</el-button>
            </el-form-item>
          </el-form>
          <el-row :gutter="10" class="mb8">

            <el-col v-if="disabledBtn" :span="1.5">
              <el-button :disabled="isDisabled" plain type="primary" @click="goRepairTest('')">补测</el-button>
            </el-col>
            <!-- <el-col :span="1.5">
          <el-button type="warning" plain >批量转介</el-button>
        </el-col> -->
            <el-col :span="1.5">
              <el-dropdown ref="dropdown" size="small" trigger="click" @command="exportView">
                <el-button plain type="warning">
                  更多操作
                  <el-icon class="el-icon--right">
                    <arrow-down/>
                  </el-icon>
                </el-button>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item command="0">导出报告
                      <el-icon v-if="showReportIcon" color="red"
                               size="12px">
                        <StarFilled/>
                      </el-icon>
                    </el-dropdown-item>

                    <el-dropdown-item command="1">导出列表
                      <el-icon v-if="showListIcon" color="red"
                               size="12px">
                        <StarFilled/>
                      </el-icon>
                    </el-dropdown-item>
                    <el-dropdown-item command="2">导出原始数据
                      <el-icon v-if="showOriginalIcon" color="red"
                               size="12px">
                        <StarFilled/>
                      </el-icon>
                    </el-dropdown-item>

                    <el-dropdown-item command="3">导出选项统计
                      <el-icon v-if="showOptionIcon" color="red"
                               size="12px">
                        <StarFilled/>
                      </el-icon>
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </el-col>
          </el-row>
          <el-table v-loading="loading" :data="taskTesterListData"
                    :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
                    border row-key="id" stripe style="width: 100%; margin-bottom: 20px"
                    @select="selectVal" @select-all="getSelectAllVal">
            <el-table-column type="selection" width="55"/>
            <el-table-column :index="indexMethod" label="序号" prop="num" show-overflow-tooltip type="index"
                             width="100"/>
            <el-table-column label="人员账号" prop="nickName" show-overflow-tooltip/>
            <el-table-column label="姓名" prop="visName" show-overflow-tooltip/>
            <el-table-column label="所属组织" prop="strName" show-overflow-tooltip/>
            <el-table-column align="center" label="性别" prop="sex">
              <template #default="scope">
                <div v-for="item of sexList">
                  <div v-if="scope.row.sex==item.dictValue">{{ item.dictLabel }}</div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="是否转介" prop="strName" show-overflow-tooltip>
              <template #default="scope">
                <span v-if="scope.row.referStatus=='0'">否</span>
                <span v-if="scope.row.referStatus=='1'">是</span>
              </template>
            </el-table-column>
            <el-table-column label="报告状态" prop="status" show-overflow-tooltip>
              <!-- 报告状态(0.未完成,1.已完成) -->
              <template #default="scope">
                <div v-if="scope.row.status==0">
                  未完成
                </div>
                <div v-else>
                  已完成
                </div>
              </template>
            </el-table-column>
            <el-table-column label="量表名称" prop="scaleName" show-overflow-tooltip>
              <template #default="scope">
                <div v-for="item of scope.row.scaleName" class=" spanRowView">{{ item }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="测评效度" prop="valid" show-overflow-tooltip>
              <template #default="scope">
                <div v-for="item of scope.row.orgTaskReportList" class=" spanRowView">
                  <div v-if="item.valid=='0'">
                    无效
                  </div>
                  <div v-else-if="item.valid=='1'">
                    有效
                  </div>
                </div>
                <div v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length"
                     class=" spanRowView">
                  暂无
                </div>
              </template>
            </el-table-column>
            <el-table-column label="测评完成时间" prop="updateTime" show-overflow-tooltip>
              <template #default="scope">
                <div v-for="item of scope.row.orgTaskReportList" class=" spanRowView">
                  {{ item.createTime }}

                </div>
                <div v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length"
                     class=" spanRowView">
                  暂无
                </div>
              </template>
            </el-table-column>
            <el-table-column label="测评用时" prop="testTime" show-overflow-tooltip>
              <template #default="scope">
                <div v-for="item of scope.row.orgTaskReportList" class=" spanRowView">
                  {{ parseInt(item.testTime) }}秒

                </div>
                <div v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length"
                     class=" spanRowView">
                  暂无
                </div>
              </template>
            </el-table-column>
            <el-table-column label="预警状态" prop="warnStatus" show-overflow-tooltip>
              <!-- 报告状态(0.正常,.轻中重) -->
              <template #default="scope">
                <div v-for="item of scope.row.orgTaskReportList" class=" spanRowView">
                  <div v-if="item.warnLevel==0">
                    正常
                  </div>
                  <div v-else-if="item.warnLevel==1">
                    轻度
                  </div>
                  <div v-else-if="item.warnLevel==2">
                    中度
                  </div>
                  <div v-else-if="item.warnLevel==3">
                    重度
                  </div>

                </div>
                <div v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length"
                     class=" spanRowView">
                  暂无
                </div>

              </template>
            </el-table-column>
            <el-table-column label="预警因子" prop="warnFactor">
              <template #default="scope">
                <div v-for="item of scope.row.orgTaskReportList" class=" spanRowView">
                  <el-tooltip :content="item.factorName.toString()" class="item" effect="dark"
                              placement="top-start">
                    {{ item.factorName.toString() ? item.factorName.toString() : '正常' }}
                  </el-tooltip>
                </div>
                <div v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length"
                     class=" spanRowView">
                  暂无
                </div>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120">
              <template #default="scope">

                <div v-for="(item,index) of scope.row.orgTaskReportList" class=" spanRowView">
                  <el-button v-hasPermi="['system:report:individualReport']" link
                             size="small" type="primary"
                             @click="lookReport(scope.row,index)">
                    报告详情
                  </el-button>
                </div>
                <div v-for="item of scope.row.scaleName.length-scope.row.orgTaskReportList.length"
                     class=" spanRowView">
                  <el-button v-hasPermi="['system:report:individualReport']" disabled
                             link size="small" type="primary">
                    报告详情
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
          <pagination v-model:limit="queryParams.pageSize" v-model:page="queryParams.pageNum" :total="total"
                      @pagination="getList"/>
        </div>
        <repairTest :showRepairTest="showRepairTest" :taskId="queryParams.taskId"></repairTest>
      </div>
    </div>
    <importDataView :importData="importData" :showDialog="showDialog" @showListIconFun="changeShowList"
                    @showOptionIconFun="changeShowOption" @showOriginalIconFun="changeShowOriginal"
                    @showReportIconFun="changeShowReport">
    </importDataView>
  </div>
</template>

<script>
import repairTest from "./components/repairTest"
import {ElLoading} from 'element-plus'
import {
  getStorage,
  getTenantName,
  setStorage
} from "@/utils/auth"
import {
  taskTesterList,
  getreportState,
} from "@/api/system/orgTesttask";
import {
  getData,
} from "@/api/dictionaryTable";
import {
  getStructure,
  getAllStructure,
} from "@/api/system/structure";

export default {
  data() {
    return {
      showDialog: false,
      importData: {},
      total: 0, //列表条数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        visName: "",
        scaleName: "",
        sex: "",
        valid: "",
        status: "",
        strName: "",
        searchValue: "",
        strId: "",
      }, //列表接口数据
      treeData: [],
      loading: false,
      tableCheckedVal: [],
      rightDrawer: false,
      showRepairTest: false,
      type: "",
      isBatch: "",
      taskTesterListData: [],
      sexList: [],
      isDisabled: true,
      showReportIcon: false,
      showListIcon: false,
      showOriginalIcon: false,
      showOptionIcon: false,
      disabledBtn: false,
      visitorIds: "",
      loadingInstance: null
    }
  },
  components: {
    repairTest,
  },
  methods: {
    changeShowOption(val) {
      setStorage("showOptionIcon", val)
      this.showOptionIcon = val
    },
    changeShowOriginal(val) {
      setStorage("showOriginalIcon", val)
      this.showOriginalIcon = val
    },
    changeShowList(val) {
      setStorage("showListIcon", val)
      this.showListIcon = val
    },
    changeShowReport(val) {
      setStorage("showReportIcon", val)
      this.showReportIcon = val
    },
    exportView(e) {
      console.log(e)
      console.log(this.tableCheckedVal)
      console.log(this.visitorIds)
      if (e != '0') {
        this.showDialog = true
      }
      if (e == '1') {
        let data = {}
        if (!this.disabledBtn) {
          data = {
            taskId: this.queryParams.taskId,
            status: this.queryParams.status,
            orgId: getStorage("orgId"),
            sex: this.queryParams.sex,
            scaleName: this.queryParams.scaleName,
            searchValue: this.queryParams.searchValue,
            strId: this.queryParams.strId,
          }
        } else {
          data = {
            taskId: this.queryParams.taskId,
            status: this.queryParams.status,
            sex: this.queryParams.sex,
            scaleName: this.queryParams.scaleName,
            searchValue: this.queryParams.searchValue,
            strId: this.queryParams.strId,
          }
        }

        this.importData = {
          title: "导出列表",
          content: `您是否要导出列表数据?`,
          data: data,
          url: "testtask/testtask/exportTaskTester",
          fileName: `任务列表${this.getNowData()}.xlsx`,
          importType: e,
          showEnd: this.showListIcon
        }
      } else if (e == '2') {
        let data = {}
        if (!this.disabledBtn) {
          data = {
            taskId: this.queryParams.taskId,
            orgId: getStorage("orgId"),
            sex: this.queryParams.sex,
            scaleName: this.queryParams.scaleName,
            searchValue: this.queryParams.searchValue,
            strId: this.queryParams.strId,
          }
        } else {
          data = {
            taskId: this.queryParams.taskId,
            sex: this.queryParams.sex,
            scaleName: this.queryParams.scaleName,
            searchValue: this.queryParams.searchValue,
            strId: this.queryParams.strId,
          }
        }

        this.importData = {
          title: "导出原始数据列表",
          content: `您是否要导出原始数据列表?`,
          data: data,
          url: "testtask/testtask/exportRowData",
          fileName: `原始数据列表${this.getNowData()}.xlsx`,
          importType: e,
          showEnd: this.showOriginalIcon

        }
        if (this.tableCheckedVal.length != 0) {
          this.importData.content = "您是否要导出选中人员的数据列表?"
        }
      } else if (e == '3') {
        let data = {}
        if (!this.disabledBtn) {
          data = {
            taskId: this.queryParams.taskId,
            orgId: getStorage("orgId"),
            sex: this.queryParams.sex,
            scaleName: this.queryParams.scaleName,
            searchValue: this.queryParams.searchValue,
            strId: this.queryParams.strId,
          }
        } else {

          data = {
            taskId: this.queryParams.taskId,
            sex: this.queryParams.sex,
            scaleName: this.queryParams.scaleName,
            searchValue: this.queryParams.searchValue,
            strId: this.queryParams.strId,
          }
        }
        this.importData = {
          title: "导出选项统计列表",
          content: `您是否要导出选项统计列表?`,
          data: data,
          url: "testtask/testtask/exportTestResult",
          fileName: `选项统计列表${this.getNowData()}.xlsx`,
          importType: e,
          showEnd: this.showOptionIcon
        }
      } else {
        // 导出前判断
        let data = {}
        let reportNum = 0
        this.tableCheckedVal.forEach(item => {
          reportNum += Number(item.reportData.length)
        })
        if (!this.disabledBtn) {
          data = {
            taskId: this.queryParams.taskId,
            tenantName: getTenantName(),
            exportType: "0",
            orgId: getStorage("orgId"),
            strId: this.queryParams.strId,
            sex: this.queryParams.sex,
            scaleName: this.queryParams.scaleName,
            searchValue: this.queryParams.searchValue,
            visIds: this.visitorIds,
            visType: this.$route.query.visType ,
          }
        } else {
          data = {
            taskId: this.queryParams.taskId,
            tenantName: getTenantName(),
            exportType: "0",
            strId: this.queryParams.strId,
            sex: this.queryParams.sex,
            scaleName: this.queryParams.scaleName,
            searchValue: this.queryParams.searchValue,
            visIds: this.visitorIds,
            visType: this.$route.query.visType ,
          }
        }
        this.importData = {
          title: "导出报告",
          // content: `你已选中${this.tableCheckedVal.length}个人，共计${reportNum}份报告。您是否要导出这些人员数据报告?`,
          content: `您是否要导出所有人员数据报告?`,

          data: data,
          url: "testtask/taskReport/exportAllSingle",
          fileName: `个体报告${this.getNowData()}.zip`,
          importType: e,
          showEnd: this.showReportIcon
        }
        console.log(data)
        if (this.tableCheckedVal.length > 20) {
          this.$message({
            message: "最多选中20个人员导出！",
            type: "warning",
          });
          return
        }
        if (getStorage('reportsLimitation') == '0') {
          this.showDialog = true
        } else if (getStorage('reportsLimitation') == '1') {
          this.loadingInstance = ElLoading.service({
            lock: true,
            text: "数据加载中...",
            background: "rgba(0, 0, 0, 0.7)",
          })
          this.importData.url = "testtask/taskReport/exportAllResource"
          let data = {
            orgId:  getStorage("orgId"),
            taskId: this.$route.query.taskId,
            strId: this.queryParams.strId,
            visIds: this.visitorIds,
          }
          getreportState(data).then(res => {
            this.loadingInstance.close();
            console.log(res, res);
            if (res.reportStatus == '1') {
              if (this.tableCheckedVal.length == 0) {
                this.importData.content = "您是否要导出所有人员数据报告?大约预计时间" + this.formatSecondsToMinute(res.reportTime)+"，可能会提前可能会延迟"
              }
              if (this.tableCheckedVal.length != 0) {
                this.importData.content = `你已选中${this.tableCheckedVal.length}个人，共计${reportNum}份报告。您是否要导出这些人员数据报告?大约预计时间` + this.formatSecondsToMinute(res.reportTime)+"，可能会提前可能会延迟"
              }
              this.importData.reportTime = res.reportTime
              this.showDialog = true
            } else if (res.reportStatus == '0') {
              this.$alert('当前没有可导出的数据', '提示', {
                confirmButtonText: '确定',
                callback: action => {
                }
              });
            }
          })
        }

      }
    },
    formatSecondsToMinute(seconds) {
      // 验证输入有效性
      if (typeof seconds !== 'number' || isNaN(seconds) || seconds < 0) {
        return "0分0秒"; // 输入无效时返回默认值
      }
      // 计算分钟和剩余秒数
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = Math.floor(seconds % 60);
      if (minutes == 0){
        return `${remainingSeconds}秒`;
      }else {
        return `${minutes}分${remainingSeconds}秒`;
      }

    },

    lookReport(row, index) {
      // let scaleId = row.orgTaskReportList[index].scaleId
      // this.$router.push({
      // 	path: "individualReport",
      // 	query: {
      // 		taskId: row.taskId,
      // 		visitorId: row.visId,
      // 		scaleId: scaleId,
      // 		templateId: row.orgTesttask.templateId,
      // 	}
      // })
      if (getStorage('reportsLimitation') == '0') {

        let scaleId = row.orgTaskReportList[index].scaleId
        this.$router.push({
          path: "individualReport",
          query: {
            taskId: row.taskId,
            visitorId: row.visId,
            scaleId: scaleId,
            templateId: row.orgTesttask.templateId,
          }
        })

      } else if (getStorage('reportsLimitation') == '1') {
        let url = row.orgTaskReportList[index].reportUrl
        if (url) {
          window.open(`https://view.officeapps.live.com/op/view.aspx?src=${url}`)
        } else {
          this.$message({
            message: "报告为次日生成，暂时无法查看",
            type: "warning",
          });
        }
      }


    },
    clickTree(e, item, index) {
      this.queryParams.strId = e.strId
      this.getList()
    },
    goRepairTest() {
      this.showRepairTest = true
    },
    searchVal(e) {
      if (e == "") {
        this.queryParams.strName = ""
        this.queryParams.strId = ""
      }
      this.getTreeList()
    },
    //单选操作
    selectVal(rows, row) {
      let selected = rows.length && rows.indexOf(row) !== -1
      if (selected == true) {
        // 如果没有row的ID就添加
        if (!this.tableCheckedVal.some(item => item.id === row.id)) {
          let p = {
            id: row.id,
            visId: row.visId,
            name: row.visName,
            reportData: row.orgTaskReportList
          }
          this.tableCheckedVal.push(p)
          this.visitorIds = ""
          this.tableCheckedVal.forEach((item, index) => {
            if (index == this.tableCheckedVal.length - 1) {
              this.visitorIds = this.visitorIds + item.visId
            } else {
              this.visitorIds = this.visitorIds + item.visId + ","
            }

          })
        }
      } else {
        this.tableCheckedVal.forEach((item, index) => {
          if (item.id == row.id) {
            this.tableCheckedVal.splice(index, 1)
            this.visitorIds = ""
            this.tableCheckedVal.forEach((item, index) => {
              if (index == this.tableCheckedVal.length - 1) {
                this.visitorIds = this.visitorIds + item.visId
              } else {
                this.visitorIds = this.visitorIds + item.visId + ","
              }

            })
          }
        })

      }
    },
    //全选
    getSelectAllVal(val) {
      if (val.length == 0) {
        this.tableCheckedVal = [];
        this.visitorIds = ""
      } else {
        this.tableCheckedVal = []
        val.forEach(item => {
          let p = {
            id: item.id,
            visId: item.visId,
            name: item.visName,
            reportData: item.orgTaskReportList
          }
          this.tableCheckedVal.push(p)
          this.visitorIds = ""
          this.tableCheckedVal.forEach((item, index) => {
            if (index == this.tableCheckedVal.length - 1) {
              this.visitorIds = this.visitorIds + item.visId
            } else {
              this.visitorIds = this.visitorIds + item.visId + ","
            }

          })
        })
      }

    },

    // 表格序号
    indexMethod(index) {
      return (this.queryParams.pageNum - 1) * this.queryParams.pageSize + index + 1;
    },

    beforeClose() {
      this.$parent.reportDetail = false
    },
    changeVal(val) {
      val.forEach(item => {
        item.id = item.strId
        item.label = item.strName
        if (item.children && item.children.length > 0) {
          this.changeVal(item.children)
        }
      })
    },
    getTreeList() {
      this.queryParams.orgId = getStorage('orgId')
      this.queryParams.taskId = this.$route.query.taskId
      let orgId = this.$route.query.orgId
      // 说明这个任务是当前单位发起
      if (orgId == getStorage("orgId")) {
        if (this.$route.query.taskGroup == '1') {
          getAllStructure(this.queryParams).then(res => {
            this.treeData = res.data

            this.changeVal(this.treeData)

          })
        } else {
          getStructure(this.queryParams).then(res => {
            this.treeData = res.data

            this.changeVal(this.treeData)

          })
        }
      } else {
        getStructure(this.queryParams).then(res => {
          this.treeData = res.data

          this.changeVal(this.treeData)

        })
      }


    },

    reset() {

      this.$refs.queryForm.resetFields()
      this.queryParams.strName = ""
      this.queryParams.strId = ""
      this.getList()
    },
    search() {
      this.getList()
    },
    getList() {
      this.loading = true
      this.queryParams.taskId = this.$route.query.taskId
      taskTesterList(this.queryParams).then(res => {
        this.taskTesterListData = res.rows
        this.total = res.total

        if (this.taskTesterListData.length > 0 && (this.taskTesterListData[0].orgTesttask.taskStatus ==
            "4" || this.taskTesterListData[0].orgTesttask.taskStatus ==
            "2") && this.$route.query.repairState == '0') {
          this.isDisabled = false
        }

        this.taskTesterListData.forEach(item => {
          item.scaleName = item.scaleName.split(",")

        })

        setTimeout(() => {
          this.loading = false
        }, 800)
      })
    }
  },
  mounted() {
    this.getTreeList()
    this.getList()
    //性别
    getData("sys_user_sex").then(res => {
      this.sexList = res.data
    })
    let orgId = this.$route.query.orgId
    // 说明这个任务是当前单位发起
    if (orgId == getStorage("orgId")) {
      this.disabledBtn = true
    } else {
      this.disabledBtn = false
    }
    if (this.queryParams.taskId != getStorage("reportDetailTaskId")) {
      this.showReportIcon = false
      this.showListIcon = false
      this.showOriginalIcon = false
      this.showOptionIcon = false
    } else {

      this.showReportIcon = (getStorage('showReportIcon') == null || getStorage('showReportIcon') === 'false') ?
          false : true
      this.showListIcon = (getStorage('showListIcon') == null || getStorage('showListIcon') === 'false') ?
          false : true
      this.showOriginalIcon = (getStorage('showOriginalIcon') == null || getStorage('showOriginalIcon') ===
          'false') ? false : true
      this.showOptionIcon = (getStorage('showOptionIcon') == null || getStorage('showOptionIcon') === 'false') ?
          false : true

    }
  }
}
</script>

<style scoped>
.treeContent {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.spanRowView {
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 10px 0;
}


.el_tree {
  width: 90%;
  margin-top: 20px;
}


._input {
  width: 90%;
}

._tree {
  width: 12%;
  padding-top: 18px;
}

._table {
  width: 98%;
}
</style>