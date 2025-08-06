<template>
	<div class="backView">
		<backTop backTitle="查看电子档案"></backTop>
		<div class="app-container backfroundNone">
			<el-tabs v-model="activeName" stretch type="card" @tab-click="tab_click	" style="margin-top: 25px;">
				<el-tab-pane :label="item" :name="index" v-for="(item,index) of labelList">
					<el-col
			v-if="index==1"
        :span="1.5"
		v-hasPermi="['system:personArchives:export']"
      >
        <el-button type="primary" plain @click="exportEvallist()">导出报告</el-button>
      </el-col>
					<information v-if="index==0" :visId="visId" :temId='temId' ref="information"></information>
					<evaluationList v-else-if="index==1" :visId="visId" ref="evaluationList"></evaluationList>
					<!-- <interveneList v-else-if="index==2" :visId="visId" ref="interveneList"></interveneList> -->
					<recordList v-else-if="index==2" :visId="visId" ref="recordList"></recordList>
					<talkList v-else-if="index==3" :visId="visId" ref="talkList"></talkList>
					<evaluateList v-else-if="index==4" :visId="visId" ref="evaluateList"></evaluateList>
					<eventList v-else-if="index==5" :visId="visId" ref="eventList"></eventList>
					<fileList v-else ref="fileList" :visId="visId"></fileList>


					
				</el-tab-pane>

			</el-tabs>



		</div>
	</div>
</template>

<script>
	import information from "./components/information"
	import evaluationList from "./components/evaluationList"
	import interveneList from "./components/interveneList"
	import recordList from "./components/recordList"
	import talkList from "./components/talkList"
	import evaluateList from "./components/evaluateList"
	import eventList from "./components/eventList"
	import fileList from "./components/fileList"
	import { getTenantName, getStorage } from "@/utils/auth";
	export default {
		data() {
			return {
				idList:[],
				name:'',
				activeName: 0,
				// labelList: ["基本信息", "测评记录", "干预记录", "咨询记录", "谈心谈话", "评价记录", "危机事件处理记录", "附件记录"],
				labelList: ["基本信息", "测评记录", "咨询记录", "谈心谈话", "评价记录", "危机事件处理记录", "附件记录"],
				// ,"附件记录"
				visId: "",
				temId: ""
			}
		},
		components: {
			information,
			evaluationList,
			interveneList,
			recordList,
			talkList,
			evaluateList,
			eventList,
			fileList

		},
		methods: {

			exportEvallist() {
		let idLists=this.$refs.evaluationList[0].multipleSelection
		// console.log(idLists)
		// if(!idLists.length){
		// 	return 
		// }
				const loading = this.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
			
				let d = new Date();
      let str = "";
      str += d.getFullYear() + "-"; //获取当前年份
      str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
      str += d.getDate() + " ";

      let data = {
        orgId: getStorage("orgId"),
		visId: this.visId,
		tenantName:  getStorage("tenantName"),
		exportType:'0',
		taskIds: idLists.length?idLists.join(","):0,
	
      };

      this.download(
        "testtask/taskReport/exportSingleAll",
        {
          ...data,
        },
        `${this.name}.zip`
      ).then((res) => {
		loading.close();
        console.log("成功");
      });
    },
			back() {
				this.$router.go(-1)
			},
			tab_click(e) {

				if (e.props.name == 0) {
					this.$refs.information[0].getList()
				} else if (e.props.name == 1) {
					this.$refs.evaluationList[0].getList()
				} else if (e.props.name == 2) {
					this.$refs.interveneList[0].getList()
				} else if (e.props.name == 3) {
					this.$refs.recordList[0].getList()
				} else if (e.props.name == 4) {
					this.$refs.talkList[0].getList()
				} else if (e.props.name == 5) {
					this.$refs.evaluateList[0].getList()
				} else if (e.props.name == 6) {
					this.$refs.eventList[0].getList()
				} else {
					this.$refs.fileList[0].getList()
				}

			}
		},
		mounted() {
			this.visId = this.$route.query.visId
			this.temId = this.$route.query.temId
			this.name = this.$route.query.name
		}
	}
</script>

<style scoped>
	.btn {
		margin: 10px 0;
	}
</style>