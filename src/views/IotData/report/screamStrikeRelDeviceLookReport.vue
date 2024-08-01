<!-- 物联数据--智能呐喊/击打宣泄仪 -->
<template>
    <div class="allContent"  v-loading="dataDetail.Loading">
      <div  id="exportfileOne">
        <div class="_content">
        <div class="_top">
          <div class="scaleTitle">{{ dataDetail.nickName }} 的检测报告</div>
          <div class="titles">
            <div class="scaleTit">
              <div class="w40" v-if="dataDetail.sex == 0">性别：男</div>
              <div  class="w40" v-else>性别：女</div>
              <div>宣泄主题：高</div>
            </div>
            <div class="scaleTit">
      
              <div class="w40">宣泄最大值：{{ dataDetail.valueMax }}</div>
              <div  >宣泄时间：{{ dataDetail.datetime }}</div>

            </div>
            <div class="scaleTit">
       
              <div  class="w40">宣泄时长：{{ dataDetail.duration }}</div>
              <div>检测项目名称：{{ dataDetail.type }}</div>
            </div>
          </div>
        </div>
        <div class="_body">
          <!-- <div class="scaleName"></div> -->

  
          <div class="intriduce border" style="margin-bottom: 2vh"  >
            <div class="topIcon">宣泄建议</div>
            <div class="textStyle">
              <div
                class="recommend"
                v-html="dataDetail.analyse"
              >

              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
 
      <div class="_btns">
        <el-button class="_btn" plain type="primary" @click="newimge()"
          >导出</el-button
        >
        <el-button class="_btn" plain type="primary" @click="back()"
          >返回</el-button
        >
      </div>
      <el-dialog
        v-model="showDialog"
        title="导出"
        width="500"
        @closed="dialogClosed()"
      >
        <span>请选择报告类型</span>
        <div>
          <el-radio-group v-model="reportTemplate">
            <el-radio label="0">普通版</el-radio>
            <el-radio label="1">简易版</el-radio>
          </el-radio-group>
        </div>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="showDialog = false">取消</el-button>
            <el-button type="primary" @click="exportsReport"> 确定 </el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script setup>
  import { onMounted, reactive, ref } from "vue";
  import html2canvas   from 'html2canvas'
  import { ElMessage } from 'element-plus'
import jsPDF from 'jspdf'
  import { reportPdfExport,getMethodId } from "@/api/lotData";
  const type=ref(1)
  const dataDetail = reactive({
    Loading:true,
      createTime:'',
  nickName:'',
    recommend: [],
    scaleList: [
      {
        name: null,
        status: null,
      },
      {
        name: null,
        status: null,
      },
      {
        name: null,
        status: null,
      },
    ],
  });
  const { proxy } = getCurrentInstance();
  onMounted(() => {
    let id = proxy.$route.query.reportId;
    console.log(proxy.$route.query.type)
    getReport(id)
  });
  const  back = ()=>{
      proxy.$router.back()
  }
  const	newimge=()=>{
       return new Promise(resolve => {
          setTimeout(() =>{
              html2canvas(document.querySelector('#exportfileOne'),{
                     background: "#ffffff",
                    backgroundColor: 'white',
                    useCORS: true, //支持图片跨域
                    allowTaint: true,
                    scale:1, //设置放大的倍数
                    scrollY: 1,
                    height: document.getElementById('exportfileOne').offsetHeight,
                    windowHeight:document.getElementById('exportfileOne').scrollHeight,
               
              }).then(canvas => {
			        	let histoyImage=''
                histoyImage=canvas.toDataURL("image/png")
                const img=ref([histoyImage])
				        downloadPDF(img)
              }).catch((e) => {})
          
          },200);
		})
    }
 
  

    const downloadPDF = async (base64Images) => {
        console.log(123)
		await	reportPdfExport({files:base64Images.value}).then(res=>{
      if(res.data.code==200&&res.code==200){
					ElMessage({
    message: '导出成功',
    type: 'success',
  })
					window.location.href = res.data.data
				}else{
					let msg=res.msg?res.msg:'导出失败'
					ElMessage.error(msg)
				}
			
			data.Loading=false
		})
    };
  const getReport = (id) => {
  
    getMethodId(id).then((res) => {
      if (res.data) {
      
        let data = res.data;
        dataDetail.datetime=data.datetime
          dataDetail.duration=data.duration
          dataDetail.valueMax=data.valueMax
          dataDetail.nickName=data.nickName
          dataDetail.type=data.type
          dataDetail.sex=data.sex
        dataDetail.analyse =data.analyse.replace(/2/g, "<br>2").replace(/3/g, "<br>3").replace(/4/g, "<br>4").replace(/5/g, "<br>5").replace(/6/g, "<br>6");

      dataDetail.Loading=false
      }
    });
  };

  </script>
  
  <style lang="scss" scoped>
  .w80p{
      width: 80px;
  
  }
  .zb-img {
      width: 16px;
      position: absolute;
      top: -26px;
      -webkit-transform: translateX(-50%);
      transform: translateX(-50%);
  }
  .w85{
      width: 100%;
      position: relative;
      color: #fff;
      margin-top: 2px;
      .img{
          width: 100%;
      }
  }
  .disflex{
      display: flex;
  }
  .h90p{
      height: 90px;
  }
      .border_t {
          border-bottom: 1px solid #ebeef5;
      }
  
      .spanRowView {
          width: 100%;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          padding: 10px 0;
      }
  
      .fontStyle {
          font-weight: bold;
      }
  
      ._btns {
          position: absolute;
          right: 10%;
          top: 4%;
      }
  
      .scaleName {
          font-size: 16px;
          font-weight: bold;
          width: 100%;
          height: 40px;
          line-height: 40px;
          text-align: center;
          background: rgba(175,212,255,0.4);
          margin-top: 20px;
      }
  
      .iconBox {
          width: 15px;
          height: 15px;
      }
  
      .love {
          display: flex;
          justify-content: space-around;
          width: 45px;
          align-items: center;
          margin-top: 10px;
  
      }
  
      .articleTitle {
          margin-bottom: 5px;
          font-size: 17px;
          font-weight: bold;
      }
  
      .contentStyle {
          display: -webkit-box;
          -webkit-box-orient: vertical;
          width: 100%;
          -webkit-line-clamp: 2;
          overflow: hidden;
      }
  
      .articleContent {
          width: 80%;
      }
  
      .everyArticle {
          display: flex;
          justify-content: space-around;
          margin-top: 10px;
      }
  
      ._left_img {
          width: 120px;
          height: 100px;
          border-radius: 2px;
          overflow: hidden;
      }
  
      .images {
          width: 100%;
          height: 100%;
      }
  
      .margin_t_10 {
          margin-top: 10px;
      }
  
      .factorText {
          font-size: 13px;
      }
  
      .margin_f_10 {
          margin-left: 10px;
      }
  
      .factorTitle {
          width: 100%;
          background-color: rgba(175,212,255,0.4);
          border-radius: 30px;
          color: #fff;
          height: 30px;
          line-height: 30px;
          font: 14px;
          display: flex;
          justify-content: center;
          margin-top: 20px;
      }
  
      .factorContent {
          width: 100%;
          padding: 0 10px 20px 10px;
      }
  
      .everyOne {
          display: flex;
          width: 75px;
          justify-content: space-between;
          align-items: center;
      }
  
      ._display_row {
          display: flex;
          justify-content: space-between;
          width: 280px;
      }
  
      .titleStyle {
          display: flex;
          justify-content: space-between;
      }
  
      .icon {
          width: 12px;
          height: 12px;
          border-radius: 50%;
      }
  
  
  
      .topIcon {
          width: 150px;
          height: 43px;
          background: rgba(175,212,255,0.4);
          position: absolute;
          top: 7px;
          border-radius: 15px;
          color: #3794FE;
          text-align: center;
          line-height: 54px;
          left: 50%;
          transform: translate(-50%, -50%);
          font-weight: 700;
      }
  
      .intriduce {
          width: 100%;
          min-height: 100px;
          padding: 15px   30px;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          padding-top: 50px;
          margin-top: 20px;
          color: rgba(92, 92, 92, 1);
          font-size: 14px;
  
      }
  
      .form_item_content {
          margin-left: 20px;
          width: 250px;
          margin-bottom: 0px !important;
      }
  
      :deep(.el-form-item__label) {
          color: #fff !important;
          font-weight: 100;
      }
  
      ._form {
          flex-wrap: wrap;
      }
  
      .information {
          width: 585px;
          font-size: 14px;
          border-radius: 10px;
          border: 1px dashed #fff;
          padding: 0;
          margin-top: 10px;
      }
  
      .border {
          border: 2px dashed #D2D2D2;
      }
  
      ._top {
          width: 100%;
          background-image: url("@/assets/images/bgImage/reportBG.png");
          background-size: 100% 100%;
          padding: 20px;
          color: #333;
          font-size: 34px;
      }
  
      ._content {
          width: 55vw;
          padding: 10px;
          background-color: #fff;
          height: 94vh;
          overflow-y: auto;
      }
  
      .allContent {
          width: 100%;
          background-color: #aaa;
          display: flex;
          justify-content: center;
          display: flex;
          justify-content: center;
      }
      .scale-line{
          display: inline-block;
      height: 16px;
      vertical-align: top;
      line-height: 16px;
      text-align: center;
      -webkit-box-sizing: border-box;
      box-sizing: border-box;
      border-right: 1px solid rgba(0, 0, 0, .5);
      font-size: 13px;
              &.w10 {
                  width: 10%;
              }
              &.w30 {
                  width: 30%;
              }
              &.w40 {
                  width: 40%;
              }
              &.w50 {
                  width: 50%;
              }
              &.w60 {
                  width: 60%;
              }
  
          }
          .radiusLeft{
      border-top-left-radius: 12px;
      border-bottom-left-radius: 12px;
  }
  .radiusRight{
      border-top-right-radius: 12px;
      border-bottom-right-radius: 12px;
  }
  .w60{
      width:60%
  }
  .w40{
      width:40%
  }
  .w30{
      width:30%
  }
  .w20{
      width:20%
  }
  .w50{
        width:50%
  }
  .w10{
      width:10%
  }
  .levelNum{
          font-size: 12px;
          color:#999;
      }
      .mgr10{
          margin-right: 10px;
      }
      .mgt10p{
          margin-top: 10px;
      }
      .recommend{
          font-size: 16px;
          margin-bottom: 15px;
          color: #999;
      }
      .titles{
        margin: 2.3vw  0  2vw  2vw;
      width: 70%;
      padding: 13px;
    }
    .scaleTit{
        margin-top: 15px;
   width: 90%;
   display: flex;
   font-size: 18px;

  }
  .huan {
    width: 200px;
    height: 200px;
    border-radius: 50%;
    padding-top: 38px;
  
    text-align: center;
    border: 18px solid #2ba2aa;
    .time {
      font-size: 40px;
    }
    .jg {
      font-size: 15px;
    }
  }
  .w50{
    width: 50%;
  }
  .scaleTitle{
  margin: 1.5vw 0  0  2.6vw;
}
  </style>