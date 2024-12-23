<template>
  <div class="app-container">
    <div class="titleStyle" style="margin-top: 20px">
      <UniversalTitle :Title="'小程序常用功能启用设置'"></UniversalTitle>
    </div>
    <div style="display: flex; flex-direction: column">
      <div class="everyView">
        <div class="label">量表介绍 :</div>
        <el-switch
          v-model="formVal.scaleIntroduce"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #c9cdd4"
          @change="changeVal('scaleIntroduce')"
        />
      </div>
      <el-divider border-style="dashed" />
      <div class="titleStyle">
        <UniversalTitle :Title="'平台科普设置'"></UniversalTitle>
        <span class="spanText">此区域只屏蔽科普资源；不屏蔽此功能内容。</span>
      </div>
      <div class="everyView">
        <div class="label">是否使用平台科普文章 :</div>
        <el-switch
          v-model="formVal.usePlatformArticle"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #c9cdd4"
          @change="changeVal('usePlatformArticle')"
        />
      </div>
      <div class="everyView">
        <div class="label">是否使用平台科普视频 :</div>
        <el-switch
          v-model="formVal.usePlatformVideo"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #c9cdd4"
          @change="changeVal('usePlatformVideo')"
        />
      </div>
      <div class="everyView">
        <div class="label">是否使用平台科普音频 :</div>
        <el-switch
          v-model="formVal.usePlatformAudio"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #c9cdd4"
          @change="changeVal('usePlatformAudio')"
        />
      </div>
      <div class="everyView">
        <div class="label">心理精选功能 :</div>
        <el-switch
          v-model="formVal.mentalTrainingHandpick"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #c9cdd4"
          @change="changeVal('mentalTrainingHandpick')"
        />
      </div>
      <el-divider border-style="dashed" />
      <div class="titleStyle">
        <UniversalTitle :Title="'自主测评设置'"></UniversalTitle>
        <span class="spanText">自主测评设置只屏蔽量表;不屏蔽功能</span>
      </div>
      <div class="everyView">
        <div class="label">是否开放自主测评 :</div>
        <el-switch
          v-model="formVal.independentEvaluation"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #c9cdd4"
          @change="changeVal('independentEvaluation')"
        />
      </div>
      <!-- <div class="titleStyle">评价功能设置</div>
			<div class="everyView">
				<div class="label">公开评价 :</div>
				<el-switch v-model="formVal.publicEvaluation"
					style="--el-switch-on-color: #13ce66; --el-switch-off-color: #C9CDD4"
					@change="changeVal('publicEvaluation')" />
			</div> -->
      <el-divider border-style="dashed" />
      <div class="titleStyle">
        <UniversalTitle :Title="'预约功能设置'"></UniversalTitle>
      </div>
      <div class="everyView">
        <div class="label">预约咨询 :</div>
        <el-switch
          v-model="formVal.appointment"
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #c9cdd4"
          @change="changeVal('appointment')"
        />
      </div>
    </div>
    <!-- <UniversalTitle :Title="'小程序常用功能设置'"></UniversalTitle>
    <div class="everyView">
      <div class="label">联系我们 :</div>
      <div v-if="showPhone">{{ linkMan }} {{ linkMobile }}</div>
      <el-button type="primary" link @click="setUp">设置</el-button>
    </div> -->
    <div v-if="showSet">
      <el-form
        label-width="100px"
        class="_addInputs"
        :model="formVal"
        ref="formVal"
        :rules="rules"
        style="margin-top: 50px"
      >
        <el-form-item prop="linkMan" label="※姓名 : ">
          <el-input
            class="_inputWidth"
            v-model="formVal.linkMan"
            placeholder="请输入姓名"
            maxlength="50"
          />
        </el-form-item>
        <el-form-item prop="linkMobile" label="※联系方式 : ">
          <el-input
            class="_inputWidth"
            v-model="formVal.linkMobile"
            placeholder="请输入联系方式"
            type="number"
            maxlength="50"
          />
        </el-form-item>
        <div class="_btns">
          <el-button type="primary" link @click="cancel()">取消</el-button>
          <el-button type="primary" link @click="submitForm('formVal')" class=""
            >保存</el-button
          >
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import {
  selectOrgOtherSetById,
  upadateOrgOtherSetById,
} from "@/api/system/orgAnizational";
import { getStorage } from "@/utils/auth";
import { validateInputRegular } from "@/utils/reg.js";
export default {
  data() {
    return {
      disabledswitch: true,
      isShow: false, //添加是否弹出
      formVal: {
        scaleIntroduce: false,
        usePlatformArticle: false,
        usePlatformVideo: false,
        usePlatformAudio: false,
        mentalTrainingHandpick: false,
        independentEvaluation: false,
        publicEvaluation: false,
        appointment: false,
        linkMobile: "",
        linkMan: "",
      },
      linkMan: "",
      linkMobile: "",
      showPhone: false,
      showSet: false,
      rules: {
        linkMan: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "change",
            regName: "姓名",
          },
        ],
        linkMobile: [
          {
            required: true,
            validator: validateInputRegular,
            trigger: "change",
            regName: "手机号",
          },
        ],
      },
    };
  },
  methods: {
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.changeVal("linkMobile");
        }
      });
    },
    cancel() {
      this.showSet = false;
    },
    setUp() {
      this.showSet = true;
    },
    changeVal(name) {
      let data = {};
      data.orgId = getStorage("orgId");
      if (name == "scaleIntroduce") {
        data.scaleIntroduce = this.formVal[name] == true ? "0" : "1";
      } else if (name == "usePlatformArticle") {
        data.usePlatformArticle = this.formVal[name] == true ? "0" : "1";
      } else if (name == "usePlatformVideo") {
        data.usePlatformVideo = this.formVal[name] == true ? "0" : "1";
      } else if (name == "usePlatformAudio") {
        data.usePlatformAudio = this.formVal[name] == true ? "0" : "1";
      } else if (name == "mentalTrainingHandpick") {
        data.mentalTrainingHandpick = this.formVal[name] == true ? "0" : "1";
      } else if (name == "independentEvaluation") {
        data.independentEvaluation = this.formVal[name] == true ? "0" : "1";
      } else if (name == "publicEvaluation") {
        data.publicEvaluation = this.formVal[name] == true ? "0" : "1";
      } else if (name == "linkMobile") {
        data.linkMobile = this.formVal.linkMobile;
        data.linkMan = this.formVal.linkMan;
      } else if (name == "appointment") {
        data.appointment = this.formVal.appointment == true ? "0" : "1";
      }

      console.log(data);
      upadateOrgOtherSetById(data).then((res) => {
        if (name == "linkMobile") {
          this.showPhone = true;
          this.showSet = false;
          this.linkMobile = this.formVal.linkMobile;
          this.linkMan = this.formVal.linkMan;
        }
        this.$message({
          message: "操作成功",
          type: "success",
        });
      });
    },
    getDetail() {
      let orgId = getStorage("orgId");
      selectOrgOtherSetById(orgId).then((res) => {
        this.formVal.scaleIntroduce =
          res.data.scaleIntroduce == "0" ? true : false;
        this.formVal.usePlatformArticle =
          res.data.usePlatformArticle == "0" ? true : false;
        this.formVal.usePlatformVideo =
          res.data.usePlatformVideo == "0" ? true : false;
        this.formVal.usePlatformAudio =
          res.data.usePlatformAudio == "0" ? true : false;
        this.formVal.mentalTrainingHandpick =
          res.data.mentalTrainingHandpick == "0" ? true : false;
        this.formVal.independentEvaluation =
          res.data.independentEvaluation == "0" ? true : false;
        this.formVal.publicEvaluation =
          res.data.publicEvaluation == "0" ? true : false;
        this.formVal.appointment = res.data.appointment == "0" ? true : false;
        this.linkMan = res.data.linkMan;
        this.linkMobile = res.data.linkMobile;
        if (this.linkMobile) {
          this.showPhone = true;
        }
      });
    },
  },
  mounted() {
    this.getDetail();
  },
};
</script>

<style lang="scss">
._addInputs {
  width: 400px;
}

.titleStyle {
  font-weight: 400;

  .spanText {
    font-size: 12px;
    color: #aaa;
  }
}

.everyView {
  display: flex;
  align-items: center;
  width: 300px;
  justify-content: space-between;
  margin: 10px 0;
  font-size: 14px;
}
</style>
