<template>
    <div class="container">
        <div class="topTit">
                    <div class="title">
                    <div class="line"></div>
                    <div class="text">智能辅助预警</div>
                  </div>
                    <div class="tooltip">
                        <el-tooltip
        class="box-item"
        effect="dark"
      
        placement="right"
      >
      <template #content>
      <div class="temContent">
        <p>1、系统均为打开状态，如需关闭请您手动关闭对应功能。</p>
        <p>2、智能辅助功能打开后用户端的所有对话记录均会通过大模型统一筛选和评判，主动理解对话语义，智能进行预警处理。</p>
        <p>3、开启后您单位所有的相关产品，均采用智能辅助相关逻辑进行校验。</p>
        <p>4、关闭后将按照关键词进行精准匹配提醒。(不理解上下文语义)</p>
        <p>5、智能辅助预警不能100%预判风险，请您知晓。</p>
      </div>
    </template>
      <el-icon><Warning /></el-icon>
      </el-tooltip>
                    </div>
                </div>
<div  class="disflex">
    <div class="contentTitle">智能辅助预警</div>
    <div>    <el-switch
    v-model="data.one"
    size="large"
    @change="changeOnce"
    active-text=""
    inactive-text=""
  /></div>
</div>

<div class="two">
    <div class="topTit">
                    <div class="title">
                    <div class="line"></div>
                    <div class="text">预警提醒设置</div>
                  </div>
        
                </div>
<div  class="disflex">
    <div class="contentTitle">预警站内信推送</div>
    <div>    <el-switch
    v-model="data.two"
    size="large"
    @change="changeTwo"
    active-text=""
    inactive-text=""
  /></div>
</div>

<div class="contentTitle">请勾选需要推送站内信的状态</div>
<el-checkbox-group @change="changeThree" v-model="data.three">
    <el-checkbox label="轻度" value="0" />
    <el-checkbox label="中度" value="1" />
    <el-checkbox label="重度" value="2" />

 
  </el-checkbox-group>



<div class="bottom">
    <div class="contentTitle">预警短信推送</div>
    <div class="contentTitle">暂不支持</div>
</div>








</div>




    </div>
</template>

<script setup>
import { onMounted, reactive } from "vue";
import {saveAiAssistantWarning,saveEarlyWarningNotification ,getWarningSetting }  from '@/api/aiModel/screen.js'
const data=reactive({
    one:true,
    two:false,
    three:[],

})



onMounted(()=>{
    //初始化数据
    getWarningSetting().then(res=>{
    data.one=res.data.intelligentAssistanceFlag=='1'?true:false
    const alertLevels = ['轻度', '中度', '重度'];
const three = res.data.pushAlert.split('#').filter(item => item !== ''); // 过滤掉空字符串
console.log(three)
data.two= three.length?true:false
three.forEach(el => {
    const levelIndex = parseInt(el, 10); // 将字符串转换为数字
    if (levelIndex >= 0 && levelIndex < alertLevels.length) {
        const level = alertLevels[levelIndex];
        if (!data.three.includes(level)) {
            data.three.push(level);
        }
    }
});
    // data.three=res.data.pushAlert.split('#')
 
    })
})
const changeTwo=()=>{
    if(!data.two){
        data.three=[]
    }else{
        data.three=[0,1,2,'轻度','中度','重度']
    }
    changeThree()
}
const changeOnce=()=>{
   let type=data.one?'1':'0'
    saveAiAssistantWarning(type).then(res=>{
        console.log(res)
    })
}


const changeThree=()=>{
    if(!data.three.length){
    data.two=false
}else{
    data.two=true
}

    const labelToValueMap = {
        "轻度": "0",
        "中度": "1",
        "重度": "2"
      };
      let three  = data.three
    .map(label => labelToValueMap[label])
    .filter(value => value !== undefined) // 过滤掉未定义的值
    .join('#');
      let encodedThree = encodeURIComponent(three);
    saveEarlyWarningNotification(encodedThree).then(res=>{

    })




}



</script>


<style lang="scss" scoped>
.container{
    margin:  2vh ;
    width: 100%;
    height: 100%;
    background: #fff;
    padding: 20px;
}
.topTit{
    display: flex;
}
.temContent{
    font-size: 14px;
}
.tooltip{
    margin-left: 2vw;
    line-height: 2;
}
.title{
    display: flex;
    margin-bottom: 15px;
    .line{
    width: 4px;
height: 20px;
background: #3794FE;
border-radius: 3px 3px 3px 3px;
margin: 4px 4px 4px 0;
}
.text{
font-family: Alibaba PuHuiTi 2.0, Alibaba PuHuiTi 20;
font-weight: normal;
font-size: 18px;
color: #282D30;
line-height: 28px;
text-align: left;
font-style: normal;
text-transform: none;
}
}
.disflex{
    display: flex;
}
.contentTitle{
    min-width: 112px;
    line-height: 2.6;
    margin-right: 3vw;
    color: #999;
}
.two{
    margin-top: 2vh;
}
.bottom{
    margin-top: 2vh;
    display: flex;
    width: 20vw;
    justify-content: space-between;
}
</style>