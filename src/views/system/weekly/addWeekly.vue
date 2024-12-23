<template>
  <div class="backView">
    <backTop backTitle="添加周报"></backTop>
    <div class="app-container backfroundNone">
      <el-form
        :model="queryParams"
        ref="queryForm"
        :inline="true"
        class="_form el-form-height"
        label-width="230px"
        :rules="rules"
      >
        <UniversalTitle :Title="'基本信息'"></UniversalTitle>
        <el-form-item label="周报编号 :" prop="code">
          <div>
            {{ weekNumber }}
          </div>
          <el-select
            placeholder="请选择周报编号"
            v-model="queryParams.code"
            filterable
            style="width: 100px; margin-left: 10px"
          >
            <el-option
              :label="item"
              :value="item"
              v-for="(item, index) of 5"
              :key="index"
            />
          </el-select>
        </el-form-item>

        <UniversalTitle :Title="'周报内容'"></UniversalTitle>
        <el-form-item prop="followStudent" label="特别关注对象 : ">
          <div class="_personList">
            <el-tooltip
              class="item"
              effect="dark"
              :content="warnVisList.toString()"
              placement="top-start"
            >
              {{ warnVisList.toString() ? warnVisList.toString() : "暂无" }}
            </el-tooltip>
          </div>
        </el-form-item>
        <el-form-item prop="studentTrends" label="本部门人员心理动向 : ">
          <el-input
            v-model="queryParams.studentTrends"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
        <el-form-item
          prop="psychologyAdvice"
          label="您对本部门人员心理健康的建议 : "
        >
          <el-input
            v-model="queryParams.psychologyAdvice"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
        <el-form-item prop="perception" label="您的经历及感悟 : ">
          <el-input
            v-model="queryParams.perception"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
        <el-form-item prop="proposal" label="其他问题及建议 : ">
          <el-input
            v-model="queryParams.proposal"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
        <el-form-item prop="evaluation" label="您对自己的工作评价 : ">
          <el-input
            v-model="queryParams.evaluation"
            placeholder="请输入..."
            class="_textarea"
            maxlength="200"
            type="textarea"
          />
        </el-form-item>
      </el-form>
      <div class="btnBox">
        <el-button @click="cancel('queryForm')">取消</el-button>
        <el-button
          type="primary"
          @click="submitForm('queryForm')"
          class="margin_f_20"
          >保存</el-button
        >
      </div>
    </div>
  </div>
</template>

<script>
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";
import { validateInputRegular, validateSelectRegular } from "@/utils/reg.js";
import { getOrgVisitor, getWarnVisitorList } from "@/api/system/orgVisitor";

import { addSummaryReport } from "@/api/system/psychologicalWork";
import { getStorage, getTenantName } from "@/utils/auth";

export default {
  data() {
    return {
      queryParams: {
        reportCode: "",
        code: "",
        reportType: "0",
        orgId: "",
        strId: "",
        StrId: "",
        followStudent: "",
        studentTrends: "",
        psychologyAdvice: "",
        perception: "",
        proposal: "",
        evaluation: "",
      }, //列表接口数据
      weekNumber: "",
      personList: [],
      warnVisList: [],
      rules: {
        code: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "编号",
          },
        ],
        StrId: [
          {
            required: true,
            validator: validateSelectRegular,
            trigger: "blur",
            regName: "组织",
          },
        ],
        studentTrends: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "学生心理动向",
          },
        ],
        evaluation: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
            regName: "工作评价",
          },
        ],
        talkContent: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "blur",
          },
        ],
      },
    };
  },
  components: {
    UniversalTitle,
  },
  methods: {
    changeStr(e) {
      let id = e.slice(-1).join(",");
      this.queryParams.followStudent = "";
      this.getPerson(id);
    },
    getPerson(strId) {
      let visData = {
        strId: strId,
        pageNum: 1,
        pageSize: 100000,
        orgId: getStorage("orgId"),
        userId: getStorage("userId"),
        roleId: getStorage("roleId"),
      };
      getOrgVisitor(visData).then((res) => {
        this.visitorList = res.rows;
        let arr = [];
        res.rows.forEach((item) => {
          let data = {};

          data.value = item.visitorId;
          data.label = item.visitorName;

          arr.push(data);
        });
        this.personList = arr;
      });
    },
    cancel() {
      this.$router.go(-1);
    },
    submitForm(queryForm) {
      const now = new Date();

      const year = now.getFullYear();

      let month = now.getMonth() + 1;
      if (month < 10) {
        month = "0" + month;
      } else {
        month = month;
      }
      let day = now.getDate();
      if (day < 10) {
        day = "0" + day;
      } else {
        day = day;
      }

      this.queryParams.tenantName = getTenantName();
      this.queryParams.escalationTime = year + "-" + month + "-" + day;
      this.queryParams.orgId = getStorage("orgId");
      this.queryParams.personnelType = "0";
      this.queryParams.commissioner = getStorage("userId");
      this.queryParams.strId = getStorage("strId");

      this.$refs[queryForm].validate((val) => {
        if (val) {
          this.queryParams.reportCode =
            this.weekNumber + "-" + this.queryParams.code;
          this.queryParams.followStudent = this.warnVisList.join(",");
          addSummaryReport(this.queryParams).then((res) => {
            if (res.code == "200") {
              this.$message({
                message: "添加成功",
                type: "success",
              });
              this.cancel();
            }
          });
        }
      });
    },
  },

  mounted() {
    this.weekNumber =
      new Date().getFullYear() + "-" + parseInt(new Date().getMonth() + 1);
    let data = {};
    data.tenantName = getTenantName();
    data.orgId = getStorage("orgId");
    getWarnVisitorList(data).then((res) => {
      let arr = [];
      res.rows.forEach((item) => {
        arr.push(item.visitorName);
      });
      this.warnVisList = arr;
    });
  },
};
</script>
<style scoped>
._textarea {
  width: 500px;
}

._personList {
  width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

._form {
  display: flex;
  flex-direction: column;
  align-items: baseline;
}

._bodyContent {
  padding: 30px;
}
</style>
