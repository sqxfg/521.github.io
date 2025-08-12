<!--
 * @Author: yumengxu 2324311264@qq.com
 * @Date: 2024-04-09 11:45:44
 * @LastEditors: yumengxu 2324311264@qq.com
 * @LastEditTime: 2024-07-16 14:11:23
 * @FilePath: \daotu-cloud-vue3\src\views\reservation\counselor\appointmentDetails.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <!-- 顶部菜单 -->
    <div class="topBox">
      <div class="left">
        <el-button type="primary" plain style="margin: 0 auto" @click="backPage"
          >返回</el-button
        >
      </div>
      <div class="rightBtns">
        <el-button
          type=""
          @click="qiandao"
          v-if="
            !msg.cancelReason &&
            btnStatus == 3 &&
            msg.isUpdate == 0 &&
            otherFlag != 1
          "
          >签到</el-button
        >
        <el-button
          type=""
          @click="addNote"
          v-if="
            !msg.cancelReason &&
            btnStatus != 3 &&
            btnStatus != 5 &&
            btnStatus != 1 &&
            otherFlag != 1
          "
          >添加咨询记录</el-button
        >
      </div>
    </div>
    <!-- 本次咨询信息 -->
    <div class="askMsg">
      <!-- 排版信息 -->
      <div class="msgTitle">
        <span class="line">排班信息</span>
      </div>
      <el-row>
        <el-col :span="4">
          <div class="mL">姓名：{{ msg.counselorName }}</div>
        </el-col>
        <el-col :span="3">
          <div>手机号：{{ msg.counselorPhone }}</div>
        </el-col>
        <el-col :span="3">
          <div>排班日期：{{ msg.date }}</div>
        </el-col>
        <el-col :span="5">
          <div>咨询时间：{{ msg.consultationPeriod }}</div>
        </el-col>
      </el-row>

      <!-- 预约人员信息 -->
      <div class="msgTitle mT">
        <span class="line">预约人员信息</span>
      </div>
      <el-row>
        <el-col :span="4">
          <div class="mL">
            预约群体：{{
              msg.appointmentType == 0 ? "单位内部人员" : "社会游客人员"
            }}
          </div>
        </el-col>
        <el-col :span="3">
          <div>姓名：{{ msg.nickName }}</div>
        </el-col>
        <el-col :span="2">
          <div>
            性别：{{ msg.sex == 0 ? "男" : msg.sex == 1 ? "女" : "未知" }}
          </div>
        </el-col>
        <el-col :span="5">
          <div>手机号：{{ msg.phoneNumber }}</div>
        </el-col>
        <el-col :span="9">
          <div class="break">
            失约次数：{{ msg.missesNum }}次
            <span class="green" @click="resetUserMissess">重置失约次数</span>
            <div class="xinxi">
              <el-tooltip
                effect="dark"
                content="重置此人员的失约次数后，失约次数将归零，后期重新统计"
                placement="top"
              >
                <el-icon><QuestionFilled /></el-icon>
              </el-tooltip>

              <!-- <span class="reMsg">重置此人员的失约次数后，失约次数将归零，后期重新统计</span> -->
            </div>
          </div>
        </el-col>
      </el-row>

      <!-- 预约信息 -->
      <div class="msgTitle mT">
        <span class="line">预约信息</span>
      </div>
      <el-row>
        <el-col :span="4">
          <div class="mL">预约日期：{{ msg.date }}</div>
        </el-col>
        <el-col :span="4">
          <div>咨询时间：{{ msg.consultationPeriod }}</div>
        </el-col>
        <el-col :span="6">
          <div>咨询维度：{{ msg.counselingDimension }}</div>
        </el-col>
        <el-col :span="6">
          <!-- <div>咨询内容：{{ msg.counselingContent }}</div> -->
          <div style="display: flex">
            咨询内容：<textarea
              style="width: 80%; height: 10vh"
              disabled
              v-model="msg.counselingContent"
            ></textarea>
          </div>
        </el-col>
        <el-col :span="4">
          <div>
            预约状态：{{
              msg.status == 0
                ? "未预约"
                : msg.status == 1
                ? "已预约"
                : msg.status == 2
                ? "已签到"
                : msg.status == 4
                ? "已结束"
                : msg.status == 5
                ? "已取消"
                : msg.status == 7
                ? "未签到"
                : msg.status == 3
                ? "失约"
                : "失约"
            }}
          </div>
        </el-col>
      </el-row>
      <el-row>
        <el-col>
          <div class="mL mT">取消原因：{{ msg.cancelReason }}</div>
        </el-col>
      </el-row>
    </div>

    <!-- 分割线 -->
    <div class="waterLine"></div>
    <!-- 历史咨询信息 -->
    <div class="historyMsg">
      <el-timeline>
        <el-timeline-item
          v-for="(item, index) in history"
          :key="index"
          :timestamp="item.counselorLoginName"
        >
          <span class="msgTime">{{ item.createTime }}</span>
          {{ item.recordContent }}
        </el-timeline-item>
      </el-timeline>
    </div>
    <div>
			<el-table :data="tableData" row-key="id" style="width: 100%;  margin-bottom: 20px" border>
				<template #empty>
					<div class="empty-box">
						<img class="noDataImage" src="@/assets/images/noData.png" alt="">
						<p class='noData'>暂无数据~</p>
					</div>
				</template>
				<el-table-column type="selection" width="55" reserve-selection />
				<el-table-column label="序号" type="index" prop="num" width="100" />
				<el-table-column prop="appointmentDate" label="预约时间" show-overflow-tooltip />
				<el-table-column prop="appointmentStatusStr" label="预约状态" show-overflow-tooltip />
				<el-table-column prop="crisisLevelStatusStr" label="危险等级" show-overflow-tooltip />
				<el-table-column prop="nickName" label="添加人" show-overflow-tooltip width="200" />
				<el-table-column label="操作" width="250">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="lookDetail(scope.row)">
							查看
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getHistory" />
		</div>

    <!-- 返回按钮 -->
    <!-- <el-row style="position: absolute;bottom: 2vh;width: 100%;">
          <el-button type="" style="margin: 0 auto;" @click="backPage">返回</el-button>
        </el-row> -->

    <!-- 左侧抽屉 -->
    <el-drawer
      v-model="showDrawer"
      @closed="cancle"
      modal-class="custom-drawer-modal"
      size="600px"
      title="添加记录"
    >
      <el-form label-width="120px" :model="addData" :rules="addformRules"  ref="formRef">
         <el-form-item label="姓名 :">
            <el-input
              v-model="msg.nickName"
              class="_inputWidth"
              disabled
            />
          </el-form-item>
          <el-form-item prop="psychologicalStatus" label="危机等级 : ">
              <div v-if="!isDisabled" class="typeBtnBox">
                  <div @click="clickBtn('0')" :class="['typeBtn', 'baccGreen',degreeType == 0 && 'SelbaccGreen' ]">正常  
                  </div>
                  <div @click="clickBtn('1')" :class="['typeBtn', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
                  </div>
                  <div @click="clickBtn('2')" :class="['typeBtn', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
                  </div>
                  <div @click="clickBtn('3')" :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
                  </div>
                  <div @click="clickBtn('4')" :class="['typeBtn', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
                  </div>
              </div>
              <div v-else class="typeBtnBox">
                  <div :class="['typeBtn', 'baccGreen',degreeType == 0 && 'SelbaccGreen' ]">正常  
                  </div>
                  <div :class="['typeBtn', 'normal',degreeType == 1 && 'Selnormal' ]">关注  
                  </div>
                  <div :class="['typeBtn', 'baccyellow',degreeType == 2 && 'Selbaccyellow']">风险
                  </div>
                  <div :class="['typeBtn', 'baccOrgin',degreeType == 3 && 'SelbaccOrgin']">高危
                  </div>
                  <div :class="['typeBtn', 'baccRed',degreeType == 4 && 'SelbaccRed']">管控
                  </div>
              </div>
          </el-form-item>
          <UniversalTitle Title="咨询记录"></UniversalTitle>
          <el-form-item prop="recordContent" label="咨询内容要点 :">
            <el-input
              v-model="addData.recordContent"
              class="_inputWidth"
              type="textarea"
              :disabled="isDisabled"
            />
          </el-form-item>
          <el-form-item prop="diagnosis" label="评估与诊断 :">
            <el-input
              v-model="addData.diagnosis"
              class="_inputWidth"
              type="textarea"
              :disabled="isDisabled"
            />
          </el-form-item>
         <el-form-item prop="interventionMeasures" label="干预措施与进展 :">
            <el-input
              v-model="addData.interventionMeasures"
              class="_inputWidth"
              type="textarea"
              :disabled="isDisabled"
            />
          </el-form-item>
          <el-form-item prop="followUpPlan" label="后续计划 :">
            <el-input
              v-model="addData.followUpPlan"
              class="_inputWidth"
              type="textarea"
              :disabled="isDisabled"
            />
          </el-form-item>
          <el-form-item prop="psychologicalRecordsFlag" label="隐私设置 : " v-if="!isDisabled && crisisData.psychologicalAppointmentFlag == 1">
            <el-radio-group
              v-model="addData.psychologicalRecordsFlag"
              :disabled="isDisabled"
            >
              <el-radio-button label="1">隐私</el-radio-button>
              <el-radio-button label="0">公开</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item prop="remark" label="上传附件 : ">
            <el-upload v-if="!isDisabled" :action="uploadUrl" accept=".jpg,.jpeg,.png,.pdf,.xlsx,.xls,.doc,.docx"
              :before-upload="handleUploadImgBefore" class="avatar-uploader" :headers="headers" :limit="3"
              :on-success="handleUploadSuccess" :on-exceed="on_exceed" :on-remove="handleRemove"
              :file-list="fileList">
              <el-button v-if="!isDisabled" size="default">点击上传</el-button>
              <template #tip v-if="!isDisabled">
                <div class="el-upload__tip">
                  支持上传jpg/jpeg/png/pdf/xlsx/xls/doc上传文件大小不能超过10M
                </div>
              </template>
            </el-upload>
           <div v-else>
             <div
              v-if="addData.attachment"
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
              v-for="(item, index) of addData.attachmentName.split(',')"
              :key="index"
              link
              @click="downLoad(index)"
              >{{ item }}</el-button>
            </div>
            <span v-else style="color: #606266;">暂无</span>
           </div>
          </el-form-item>
        <el-form-item v-if="!isDisabled" style="position: absolute; bottom: 5vh">
          <el-button @click="cancle">取消</el-button>
          <el-button @click="onSubmit" type="primary">保存</el-button>
        </el-form-item>
      </el-form>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  appointmentDetail,
  getHistoryConsultationRecord,
  addConsultationRecord,
  updateStatusBatch,
  resetMisses,
  getDictDataList,
  getRecordDetail
} from "@/api/reservation/counselor.js";
import { getLabelList, getLabelListAll } from "@/api/system/scale";
import { setStorage, getStorage, getToken } from "@/utils/auth";
import { validateInputRegular, validateWarning } from "@/utils/reg.js";
import UniversalTitle from "@/components/UniversalTitle/UniversalTitle";

const { proxy } = getCurrentInstance();
const total = ref(0)
const degreeType = ref(1)
const queryParams = ref({
  pageNum:1,
  pageSize:10
})
const isDisabled = ref(false)
const tableData = ref([]);
const route = useRoute();
const router = useRouter();
const data = ref({
  date: "",
  counselorId: "",
  modelDetailId: "",
});
const addformRules= {
	psychologicalStatus: [
		{
			required: true,
			trigger: "blur",
		},
	],
  recordContent: [
		{
			required: true,
			message: "内容不能为空",
			trigger: "blur",
		},
	],
}
const uploadUrl = import.meta.env.VITE_APP_BASE_API + "/file/upload";
const fileList =ref([]);
const headers= ref({Authorization: "Bearer " + getToken()});
const dataList = ref();
const otherFlag = ref("");
// 是否能签到
const can = ref(false);
const crisisData = ref(null)
// 字典类型
const dictType = ref("sys_dimension");
const can2 = ref(false);
// 添加咨询记录
const addData = ref({
  appointmentsId: "", //预约id
  recordContent: "", 
  psychologicalStatus: "", 
  // warningDegree: "", 
  diagnosis:'',//评估与诊断
  interventionMeasures:'',//干预措施与进展
  followUpPlan:'',//后续计划
  psychologicalRecordsFlag:0,
  attachment:'',
  attachmentName:''
});
const msg = ref({});
const history = ref({});
const btnStatus = ref("");
onMounted(() => {
  getDictList();
  if (route.query) {
    data.value.date = route.query.date;
    data.value.counselorId = route.query.counselorId;
    data.value.modelDetailId = route.query.modelDetailId;
    btnStatus.value = route.query.status;
    otherFlag.value = route.query.otherFlag;
    getDetails(
      data.value.date,
      data.value.counselorId,
      data.value.modelDetailId
    );
  }
  getDictList();
  crisisData.value = JSON.parse(getStorage('crisisSeting'))
});
const lookDetail = (row) => {
  getRecordDetail({id:row.id}).then(res => {
    addData.value = res.data
    degreeType.value = res.data.psychologicalStatus
    isDisabled.value = true
    showDrawer.value = true
  })
}
const clickBtn = (type) => {
  if(!isDisabled){
    return
  }
  degreeType.value = type
  
};
const downLoad = (index) => {
  window.open(addData.value.attachment.split(",")[index], "_self");
}
// 查询咨询维度
const getDictList = () => {
  dataList.value = [];
  let data = {
    orgId: getStorage("orgId"),
    labelType: "3",
  };
  getLabelListAll(data).then((res) => {
    dataList.value = res.rows;
  });
};
const getDetails = (date, counselorId, modelDetailId) => {
  // 获取预约详情
  appointmentDetail(date, counselorId, modelDetailId).then((res) => {
    msg.value = res.data;
    // msg.value.counselingDimension = msg.value.counselingDimension.replace(
    //   "#",
    //   ","
    // );
    // msg.value.counselingDimension = msg.value.counselingDimension.split(",");
    // const a = [];
    // msg.value.counselingDimension.forEach((item2) => {
    //   dataList.value.forEach((item) => {
    //     if (item.id == item2) {
    //       a.push(item.name);
    //     }
    //   });
    //   msg.value.counselingDimension = a.join(",");
    // });
    getHistory(res.data.userId)
    const today = new Date();
    today.setHours(0, 0, 0, 0); // 清除时间部分

    const targetDate = new Date(msg.value.date);
    targetDate.setHours(0, 0, 0, 0);
    can.value = isSameDay(today, targetDate);
    can2.value = isTodayGreaterThan(msg.value.date);
  });
};
const getHistory = (userId) => {
    let data1 = {
      pageNum:queryParams.value.pageNum,
      pageSize:queryParams.value.pageSize,
      counselorId:data.value.counselorId,
      userId
    }
    getHistoryConsultationRecord(data1).then(
      (res) => {
        tableData.value = res.rows;
      }
    );
}
const isSameDay = (date1, date2) => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

function isTodayGreaterThan(dateString) {
  // 将输入的日期字符串转换为Date对象
  // 注意：这里假设dateString是有效的yyyy-mm-dd格式
  const inputDate = new Date(dateString.replace(/-/g, "/")); // 某些浏览器可能需要替换为/

  // 获取当前日期
  const today = new Date();

  // 比较两个日期
  // 注意：由于JavaScript的Date对象存储的是从1970年1月1日00:00:00 UTC到现在的毫秒数
  // 所以我们可以直接比较这两个Date对象
  return today >= inputDate;
}
const handleClose = () => {
  cancle();
};
const isDay = (date1, date2) => {
  return (
    date1.getFullYear() > date2.getFullYear() &&
    date1.getMonth() > date2.getMonth()
  );
};
const rules = ref({});
const backPage = () => {
  router.back();
};

const showDrawer = ref(false);
const addNote = () => {
  if (msg.value.appointmentType == 1) {
    proxy.$modal.msgError("当前预约人员为社会游客人员，暂不支持添加咨询记录！");
    return;
  }
  showDrawer.value = true;
  isDisabled.value = false
};

const radio = ref("");
const yujing = ref("");
const yj_options = ref([
  {
    lavel: "轻度",
    value: "轻度",
  },
  {
    lavel: "中度",
    value: "中度",
  },
  {
    lavel: "重度",
    value: "重度",
  },
]);

const formRef = ref(null);
const onSubmit = () => {
  addData.value.appointmentsId = msg.value.appointmentId;
  addData.value.psychologicalStatus = degreeType.value;
  formRef.value.validate((valid) => {
    if (valid) {
      if(fileList.value.length > 0){
        let arr1 = ref([])
        let arr2 = ref([])
        fileList.value.forEach(item => {
          arr1.value.push(item.name)
          arr2.value.push(item.url)
        })
        addData.value.attachment = arr2.value.join(',')
        addData.value.attachmentName = arr1.value.join(',')
      }
      addConsultationRecord(addData.value).then((res) => {
        if (res.code == 200) {
          proxy.$modal.msgSuccess("添加成功！");
          getDetails(
            data.value.date,
            data.value.counselorId,
            data.value.modelDetailId
          );
          cancle();
        }
      });
    }
  });
};

const cancle = () => {
  addData.value = {
      appointmentsId: "", //预约id
      recordContent: "", 
      psychologicalStatus: "", 
      // warningDegree: "", 
      diagnosis:'',//评估与诊断
      interventionMeasures:'',//干预措施与进展
      followUpPlan:'',//后续计划
      psychologicalRecordsFlag:0,
      attachment:'',
      attachmentName:''
  };
  fileList.value = []
  formRef.value.clearValidate();
  showDrawer.value = false;
};

const qiandao = () => {
  updateStatusBatch({
    ids: [msg.value.appointmentId],
    status: 2,
  }).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess("签到成功！");
      getDetails(
        data.value.date,
        data.value.counselorId,
        data.value.modelDetailId
      );
    }
  });
};
// 重置失约次数resetMisses
const resetUserMissess = () => {
  resetMisses(data.value.counselorId, msg.value.userId).then((res) => {
    if (res.code == 200) {
      proxy.$modal.msgSuccess("重置成功！");
      getDetails(
        data.value.date,
        data.value.counselorId,
        data.value.modelDetailId
      );
    }
  });
};
const handleRemove = (file, files) => {
    const arr1 =ref([]);
    files.forEach(item => {
      arr1.value.push({ name: item.response.data.name, url: item.response.data.url })
    })
    fileList.value = arr1.value
};

const handleUploadSuccess = (res, file) => {
	if (res.code === 200) {
		let data = {
			name: res.data.name,
			url: res.data.url
		}
		fileList.value.push(res.data)
	}
};
const on_exceed = () => {
	this.$message.error('附件最多可上传3个!');
};
//文件上传前
const handleUploadImgBefore = (file) => {
	const is10M = file.size / 1024 / 1024 < 10;
	if (!is10M) {
		this.$message.error('上传附件大小不能超过 10MB!');
		return false
	}
};
</script>

<style lang="scss" scoped>
.app-container {
  .topBox {
    height: 50px;
    width: 100%;
    display: flex;
    justify-content: space-between;
  }
  .askMsg {
    .msgTitle {
      .line::before {
        content: "";
        border: 2px solid #3794fe;
        border-radius: 10px;
        margin-right: 8px;
      }
      margin-bottom: 15px;
    }

    .break {
      display: flex;
      cursor: pointer;
      .xinxi {
        color: #a4a4a4;
        display: flex;
        align-items: center;
        .reMsg {
          color: #aabdd6;
          font-size: 10px;
        }
      }
    }
    .green {
      color: #00bfbf;
      margin-left: 15px;
    }

    .mL {
      margin-left: 11.5px;
    }
    .mT {
      margin-top: 40px;
    }
  }
  .waterLine {
    width: 90%;
    border-top: 1px solid #d7d7d7;
    margin: 30px 0 30px 11.5px;
  }
  .historyMsg {
    padding-left: 7vw;
    height: 40vh;
    overflow-y: scroll;
    margin-bottom: 2vh;
    .msgTime {
      position: absolute;
      left: -6.5vw;
    }
  }

  ::v-deep .el-form-item__label {
    justify-content: flex-start;
  }
  .typeBtnBox{
    display: flex;
    font-size: 14px;
    color: #606266;
  }
.typeBtn{
    padding: 0 16px;
    border-radius: 5px;
    color: #fff;
    font-size: 12px;
    margin: 0 2px;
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
// .selectDegreeBtn{
//     border-color: rgb(45, 80, 183);
//     /* color: rgb(45, 80, 183); */
// }
}
</style>
