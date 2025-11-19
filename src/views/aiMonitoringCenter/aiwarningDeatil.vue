<template>
    <div  class="container">
        <backTop :routeName="'历史记录'" :export="exportss"></backTop>
        <div  class="bodyContent">
            <div class="leftContent">
                <!-- <div class="title"> 标题：心理压力咨询</div> -->
                <div class="salTitle ">
                    <UniversalTitle :Title="'基本信息'"></UniversalTitle>
                </div>
                <div class="disflex spbetn">
                   <div class="every">姓名：{{ data.userInfos.username }}</div>
                   <div class="every">性别：{{ data.userInfos.sex }}</div>
                   <div class="every">账号：{{ data.userInfos.loginName }}</div>
                   <div class="every">人员类别：{{ data.userInfos.roleName }}</div>
                </div>
                <div  class="disflex spbetn">

                    
                    <div class="every">所属单位：{{ data.userInfos.orgName }}</div>
                    <div class="every">所属组织：{{ data.userInfos.tissue }}</div>
                </div>
                <div  class="disflex spbetn">
                    <div class="every">最新时间：{{ data.userInfos.updateTime }}</div>
                    <div class="every">数据来源：{{ data.userInfos.sourceType==0?'小程序':data.userInfos.sourceType==2?'服务站':data.userInfos.sourceType==3?'快乐星球':'自助仪' }}</div>
                </div>
                <div class="salTitle">
                    <UniversalTitle :Title="'预警数据'"></UniversalTitle>
                </div>
                <div class="disflex spbetn">
                           <div class="every">是否预警：{{ data.userInfos.newWaring=='正常'?'否':'是' }}</div>
                </div>
               <div class="disflex spbetn">
                    <div class="every">共计触发：{{ data.userInfos.num}}个关键词</div>
                    <!-- <div class="every  blue">
                        定位到聊天记录
                    </div> -->
                </div>
                <!-- data.userInfos.mildNum=compressString(res.data.mildStatus)
            data.userInfos.moderNum=compressString(res.data.moderateStatus)
            data.userInfos.severeNum=compressString(res.data.severeStatus) -->
                <div class="disflex spbetn"  v-if="data.userInfos.mildNum">
                    <div class="every">触发预警词：<span >{{  data.userInfos.mildNum }}</span>  【轻度】</div>
                    
                </div>

                <div class="disflex spbetn" v-if="data.userInfos.moderNum">
                    <div class="every">触发预警词：<span >{{  data.userInfos.moderNum }}</span>  【中度】</div>
                    
                </div>
                <div class="disflex spbetn"   v-if="data.userInfos.severeNum">
                    <div class="every">触发预警词：<span>{{  data.userInfos.severeNum }}</span>  【重度】</div>
                    
                </div>
                   <div class="salTitle">
                    <UniversalTitle :Title="'状态变更记录'"></UniversalTitle>
                </div>
                <div class="disflex spbetn" v-for="item in  data.recordList"  :key="item.id">
                
                    <div class="every">{{getTime(item.createTime)}}</div>
                    <div class="every">{{ item.record }}</div>
                
                </div>

            </div>
            <div class="rightContent">
                <div class="phoneBg">
                    <div class="top">
                        <div class="back" @click="data.messsageType=0">  <el-icon><ArrowLeftBold /></el-icon>   </div>
                     
                            <div class="title">
                                <div  class="bigtit">{{data.userInfos.client}}</div>
                                <div>您身边的AI助手</div>
                            </div>
                            <div class="back">    </div>
                    </div>
                    <div class="search" @keydown.enter="setQuestion">
                        <el-input
      v-model="searchQuery"
      style="width: 100%;border-radius: 15px;margin-bottom: 10px;"
      placeholder="搜索"
    >
      <template #prefix>
        <el-icon class="el-input__icon"  @click="setQuestion"><search /></el-icon>
      </template>
    </el-input>
                    </div>
                    <div v-if="data.messsageType==0" class="content"   @scroll="handleScroll">



  <div class="message-area" >
				<div v-for="(message, index) in data.message" :key="index" :id="`message-${index}`">
					<div class="message sent" >


						<div class="user-message">
							<div class="message-content">{{message.problemText}}</div>
	
						</div>
					</div>
					<div class="message received" >

						<div class="ai-response">
							<div class="ai-avatar">
								<img class="avatar-img"  v-if="data.userInfos.client=='心悦灵' " src="@/assets/images/aiHeader.png" mode="aspectFill" />
                <img class="avatar-img" v-else src="@/assets/images/aiHeader1.png" mode="aspectFill" />
								<div class="nickname">{{ data.userInfos.client=='心悦灵'?'小白灵':'抱抱兔'}}</div>
							</div>
							<div class="response-content">

								<div class="thinking">

									<div>

                                        <div>{{ matchKh(message.answerText,1) }}</div>
                                        <img :src="data.maxkbUrl+matchKh(message.answerText)"  style="width: 200px;height: auto;"
											v-if='matchKh(message.answerText)' alt="">
									</div>


								</div>
							</div>
						</div>
					</div>
				</div>
                <div ref="observer" class="observer-element"></div>
		    </div>
                    </div>
                    <div  v-if="data.messsageType==1" class="content" >
                        <div class="titles">相关聊天记录</div>
                    <div class="dsiflex justspbtn content2" @click="getHistoryList(item)"  v-for="(item) in data.oldList" :key="item.id">  
                    <div class="leftquestion" v-html="highlightText(item.problemText)"></div>
                    <div class="rightTime">{{ item.time }}</div>
                    </div>
                    
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import backTop from '../aiModel/components/backTop.vue'
import { getCurrentInstance, reactive, ref, ref as defineRef  } from 'vue';
import { getWarningUserVo,getChatRecordList,getChatRecordSearch,getWarningRecordList,getWarningDeptUserList} from "@/api/aiModel/index";
import { Document, Packer, Paragraph, TextRun,HeadingLevel } from "docx";
import saveAs from "file-saver";
const data=reactive({
  recordList:[],
    messsageType:0,  //0为聊天记录 1为搜索记录
    search:'',
    message:[],
    id:'',
    userInfos:{},
    page:1,
    chatId:'',
    appId:'',
    loading:false,
    children:[],
    messageData:[],
    oldList:[],
    maxkbUrl: 'http://120.27.18.198:8080',
})

const scrollContainer = defineRef(null); // 引用滚动容器


const {proxy}=getCurrentInstance()
onMounted(()=>{
    console.log(proxy.$route)
       data.id=proxy.$route.query.id
     
    if (proxy.$route.query.maxkbId) {
         data.appId=proxy.$route.query.maxkbId
    data.chatId = proxy.$route.query.chatId
       getUserVo(data.id)
    getHistoryList()
    setupObserver()
    }else{
     setChatId(data.id)
    }
 

 
})
const searchQuery = ref('');
// const filteredItems = computed(() => {
//   if (!searchQuery.value) return items.value;
//   const regex = new RegExp(searchQuery.value, 'gi');
//   return items.value.filter(item => regex.test(item.text));
// });
function highlightText(text) {
  if (!searchQuery.value) return text; // 如果没有搜索关键词，则不处理文本
  const regex = new RegExp(`(${searchQuery.value})`, 'gi'); // 使用正则表达式进行匹配，并且使用括号进行分组以便替换时使用捕获组
  return text.replace(regex, '<span style="color: #3794FE;">$1</span>'); // 将匹配的文本包裹在span标签中，并设置背景颜色为黄色以高亮显示
}


const setChatId = async (id) => {
  const list = await getWarningDeptUserList({id:id});
 

          data.appId=list.rows[0].maxkbId
    data.chatId = list.rows[0].chatId
    getUserVo(data.id)
    getHistoryList()
    setupObserver()

}


const getUserVo=(id)=>{
    getWarningUserVo(id).then(res=>{
        if(res.data){
   
            data.userInfos=res.data  
            data.userInfos.num=(res.data.mildStatus?res.data.mildStatus.length:0)+(res.data.moderateStatus?res.data.moderateStatus.length:0)+(res.data.severeStatus?res.data.severeStatus.length:0)
        
            data.userInfos.mildNum=compressString(res.data.mildStatus)
            data.userInfos.moderNum=compressString(res.data.moderateStatus)
            data.userInfos.severeNum=compressString(res.data.severeStatus)
        }

    })

    getWarningRecordList(id).then(res=>{
      if(res.data){
       data.recordList=res.data
      }
    })
}
const matchKh=(str, i)=>{
     const regex = /!\[.*?\]\((.*?)\)/g; // 匹配 Markdown 图片格式 ![alt](path)
      let match;
      if ((match = regex.exec(str)) !== null) {
		if (i) {
	// 去掉 Markdown 图片格式和 <url> 标签及其内容
	  let left = str.replace(/!.*$/s, '');
			return left 
		
		} else {
			let center = match[1] ?  match[1] : ''
      console.log(center)
			return center
		
		}
		
		     

      } else if (i) {//无图片是文字
					console.log(str.trim().replace(/\\n/g, '&nbsp;')) 
				
					return str.trim().replace(/\\n/g, '&nbsp;')

				} else { //无图片的图片（不显示image标签）
					return false;
				}
			}
const  exportss=()=>{
    console.log(1233)
   // 创建一个新的 Word 文档
   getChatRecordList(
    {
        chatId: data.chatId,
        appId: data.appId,
        currentPage: 1,
	pageSize:999
    }
   ).then(res=>{
    data.messageData=res.data

 

    data.messageData.forEach((item) => {
       
            data.children.push(
                new Paragraph({
              children: [
                new TextRun({
                    text: item.problemText,
              heading: HeadingLevel.Title,
                  bold: true, // 设置加粗
                  size: 24,  // 字体大小为 24 磅（相当于 12 磅的字号）
                }),
              ],
            }),
            //     new Paragraph({
            //   text: item.problemText,
            //   heading: HeadingLevel.Title,
              
            // }),
            new Paragraph({
              text: item.answerText,
              size: 24,  // 字体大小为 24 磅（相当于 12 磅的字号）
            }),
) 
   
  
      });


   const doc = new Document({
        creator: "Your Name",
        title: "Document Title",
        description: "Document Description",
        sections: [
          {
            properties: {},
            children: data.children
          },
        ],
      });


      
      // 检查 sections 是否正确初始化
      console.log(doc.sections);

      Packer.toBlob(doc).then((blob) => {
        saveAs(blob, data.userInfos.username+"的会话记录.docx");
      });
    })
    }



const handleScroll = (event) => {
    const dialog = event.target;
      if (dialog.scrollTop+dialog.clientHeight+1==dialog.scrollHeight&&data.loading) {
        if (data.messsageType=='0') {
            getHistoryList();
            console.log(1111)
        }
        // 当内容滑动到底部时，执行想要的操作
      
      }


}; 
const getTime=(dateString)=>{
  const date = new Date(dateString);
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2); // 月份是从0开始的
    const day = ('0' + date.getDate()).slice(-2);
    const hours = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    const seconds = ('0' + date.getSeconds()).slice(-2);
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
const setupObserver=()=> {
    const observer = new IntersectionObserver(entries => {
        console.log(entries[0].isIntersecting)
    if (entries[0].isIntersecting&&data.messsageType=='0') {
        getHistoryList(); // 当元素进入视口时加载数据
    }
  }, {
    root: null, // 使用视口作为参照物
    rootMargin: '0px', // 可选，定义根元素的边缘偏移量
    threshold: 1.0 // 定义交叉比例，1.0表示完全进入视口时触发
  });
 
  if (scrollContainer.value) {
    observer.observe(scrollContainer.value); // 开始观察元素
  }
    }

    const parseDateTime=(dateTimeStr)=>{
  const parts = dateTimeStr.split('T')[0].split('-'); // 分割日期部分
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];
  return `${year}-${month}-${day}`; // 返回标准日期格式
}
 
const dateTimeStr = '2025-03-19T11:27:00.459830+08:00';
const formattedDate = parseDateTime(dateTimeStr);
console.log(formattedDate); // 输出: 2025-03-19
const setQuestion=()=>{
    data.messsageType=1
    getChatRecordSearch({
      keyword:  searchQuery.value,
      appId: data.appId,
      chatId: data.chatId ,
    }).then(res=>{
    data.oldList=res.data
    res.data.forEach(item=>{
        item.time=parseDateTime(item.updateTime)
    })

data.time= res.data
    }) 
}
const getHistoryList=(item)=>{
    let list={
        chatId: data.chatId,
        appId: data.appId,
        currentPage: data.page,
	pageSize: 3
    }
    if(item){
        data.page=item.currentPage
        data.message=[]
        data.messsageType=0
        list.currentPage=item.currentPage
        list.pageSize=item.pageSize
    }
    getChatRecordList(list).then(res=>{
      if(res.data.length){
        data.loading=true
        data.message=[...data.message,...res.data]
        data.page++
      }else{
       data.loading=false
      }
    })
}
const compressString=(words)=>{
  // 使用正则表达式匹配重复的单词
//   const words = input.split(/，/); // 按照中文逗号分隔
  const wordCount = {};

  // 统计每个单词的出现次数
  words.forEach((word) => {
    if (word) { // 忽略空字符串
      wordCount[word] = (wordCount[word] || 0) + 1;
    }
  });

  // 构造结果字符串
  let result = "";
  for (const word in wordCount) {
    if (wordCount[word] > 1) {
      result += `${word}（${wordCount[word]}）`;
    } else {
      result += word;
    }
    result += "，"; // 添加中文逗号
  }

  // 去掉最后一个多余的逗号
  return result.slice(0, -1);
}



</script>

<style  lang="scss" scoped>
.container{
	width: 100%;
		background-color: #F7F8F9;
.bodyContent{
    display: flex;
   padding: 0.5vh 5vw ;
}
.leftContent{
  width: 60%;
}
.rightContent{
    padding-left: 7vw;
    width: 40%;
 
   height: 876px;
}
.salTitle {
    margin: 5vh 0 2vh;
}
.every{
    margin: 1.5vh 0 ;
    color: #606266;
}
.blue{
    color: #409EFF;
}
.disflex{
    display: flex;
}
.spbetn{
  justify-content: space-between;  
}
}
.phoneBg{
    width: 376px;
    height: 750px;
    padding: 12% 8%;
    background: url('@/assets/images/bgImage/phoneBg.png') no-repeat;
    background-size: 100% 100%;
    text-align: center;
    .top{
        display: flex;
        justify-content: space-between;
        margin-bottom: 2%;
    }
    .back{
        margin-top: 2%;
        width: 16px;
    }
    .title{
        .bigtit{
            font-weight: bold;
            color: #333;
            font-size: 14px;
        }
  font-weight: normal;
        color: #999;
        font-size: 12px;
   text-align: center;
    }
}
:deep(.el-input__wrapper){
border-radius: 15px !important;
}
.content{
    height: 90%;
    overflow-y: auto;
}
.infinite-list {
  height: 100%;
  padding: 0;
  margin: 0;
  list-style: none;
}
.infinite-list .infinite-list-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  background: var(--el-color-primary-light-9);
  margin: 10px;
  color: var(--el-color-primary);
}
.infinite-list .infinite-list-item + .list-item {
  margin-top: 10px;
}
.user-message {
    display: flex;
    text-align: left;
    flex-direction: column;
    align-items: flex-end;
    margin-bottom: 17px;
}

.message-content{
    max-width: 66%;
    padding: 11px 17px;
    background-color: #4080FF;
    color: #FFFFFF;
    font-size: 14px;
    border-radius: 14px 0px 14px 14px;
    margin: 5px 0;
    
}
.thinking{
    padding: 11px 17px;
    background-color: #FFFFFF;
    border-radius: 0 6px 6px 6px;
    font-size: 14px;
    color: #000;
    width: 85%;
    text-align: left;
}
.ai-avatar {
		display: flex;
		flex-shrink: 0;


		.avatar-imgTit {
			width: 88px;
			height: 116px;
			margin-top: -10px;
		}
	}
	.nickname {
		font-size: 14px;
		color: #999999;
		margin-bottom: 5px;
		line-height: 40px;
		margin: 0 0 5px 4px;
	}
	.avatar-img {
		width: 30px;
		height: 30px;
		border-radius: 40rpx;
	}
    .observer-element{
        width: 100%;
        height: 1px;
    }
    
/* 滚动条整体部分 */
::-webkit-scrollbar {
    width: 3px;
    height: 12px;
}
 .dsiflex{
    display: flex;
 }
 .justspbtn{
    justify-content: space-between;
 }
 .leftquestion{
    font-family: PingFang SC, PingFang SC;
font-weight: 400;
font-size: 14px;
color: #333333;
line-height: 28px;
text-align: center;
font-style: normal;
text-transform: none;
 }
 .rightTime{
    font-family: PingFang SC, PingFang SC;
font-weight: 400;
font-size: 14px;
color: #999999;
line-height: 28px;
text-align: center;
font-style: normal;
text-transform: none;
 }
 .content2{
        padding: 10px  0;
        margin: 0 5px;
        border-bottom:1px  solid #EAEAEA;
        cursor: pointer;
 }
 .titles{
    font-family: PingFang SC, PingFang SC;
font-weight: 400;
font-size: 14px;
color: #666666;
line-height: 28px;
text-align: left;
font-style: normal;
text-transform: none;
 }
</style>