<template>
	<div class="app-container">
		<el-form :model="queryParams" ref="queryForm" :inline="true" class="_form" 
			label-width="68px">
			<el-form-item prop="keyWord">
				<el-input  v-model="queryParams.keyWord" placeholder="请输入姓名账号"  />
			</el-form-item>
			<el-form-item prop="reply">
				<el-select placeholder="请选择回复状态" v-model="queryParams.reply">
					<el-option label="未回复" value="0" />
					<el-option label="已回复" value="1" />
				</el-select>
			</el-form-item>
			<el-form-item prop="disclosure">
				<el-select placeholder="请选择公开状态" v-model="queryParams.disclosure">
					<el-option label="未公开" value="0" />
					<el-option label="已公开" value="1" />
				</el-select>
			</el-form-item>
			<el-form-item prop="softwareBrandName">
				<el-select placeholder="请选择信件来源" v-model="queryParams.softwareBrandName" clearable>
					<el-option v-for="item in terminalList" :key="item.dictValue" :label="item.dictLabel"
						:value="item.dictValue" />
				</el-select>
			</el-form-item>
			<el-form-item prop="pickerVal">
				<el-date-picker @change="pickerChange" v-model="pickerVal" type="daterange" value-format="YYYY-MM-DD"
					start-placeholder="开始时间" end-placeholder="结束时间" />
			</el-form-item>
			<el-form-item>
				<el-button type="primary" icon="Search" @click="search">搜索</el-button>
				<el-button icon="refresh" @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-row :gutter="10" class="mb8">
			<el-col :span="1.5">
				<el-button type="warning" plain @click="exportList">数据导出</el-button>
			</el-col>
		</el-row>
		<div style="margin-top: 20px">
			<el-table :data="tableData" v-loading="loading" style="width: 100%; margin-bottom: 20px" row-key="id" border
				:tree-props="{ children: 'children', hasChildren: 'hasChildren' }" stripe ref="TABLE">
				<el-table-column type="index" width="70" align="center" label="序号" />
				<el-table-column prop="visName" label="写信人姓名" width="100" show-overflow-tooltip />
				<el-table-column prop="account" label="账号" width="150" show-overflow-tooltip />
				<el-table-column prop="mailboxContent" label="内容" width="200" show-overflow-tooltip />
				<el-table-column prop="addTime" label="写信时间" width="200" show-overflow-tooltip />
				<el-table-column prop="reply" label="是否回复" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.reply == 0">未回复</div>
						<div v-else>已回复</div>
					</template>
				</el-table-column>
				<el-table-column prop="isLogin" label="是否登录" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.isLogin == 0">未登录</div>
						<div v-else>已登录</div>
					</template>
				</el-table-column>
				<el-table-column prop="disclosure" label="是否公开" show-overflow-tooltip>
					<template #default="scope">
						<div v-if="scope.row.disclosure == 0">未公开</div>
						<div v-else>已公开</div>
					</template>
				</el-table-column>
				<el-table-column prop="softwareBrandName" label="信件来源" show-overflow-tooltip />
				<el-table-column label="操作" width="300">
					<template #default="scope">
						<el-button size="small" type="primary" link @click="goDetail(scope.row, '0')">查看
						</el-button>
						<el-button v-if="scope.row.reply == 0 && scope.row.isLogin != 0" size="small" type="primary"
							link @click="goDetail(scope.row, '1')">回复
						</el-button>
						<el-button v-if="
                scope.row.disclosure == 0 &&
                scope.row.isLogin != 0 &&
                scope.row.reply != 0
              " size="small" type="primary" link @click="openfun(scope.row)">公开
						</el-button>
						<el-button v-if="
                scope.row.disclosure == 1 &&
                scope.row.isLogin != 0 &&
                scope.row.reply != 0
              " size="small" type="primary" link @click="openfun(scope.row)">撤销公开
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<pagination :total="total" v-model:page="queryParams.pageNum" v-model:limit="queryParams.pageSize"
				@pagination="getList" />
			<el-dialog v-model="centerDialogVisible" :title="isdisclosure == 0 ? '公开' : '撤销'" width="500" align-center>
				<span v-if="isdisclosure == 0">公开后此信件将在公开平台进行展示，可供所有学生进行查看</span>
				<span v-if="isdisclosure == 1">撤销后此信件将不在公开平台进行展示。</span>
				<template #footer>
					<div class="dialog-footer">
						<el-button @click="cancel">取消</el-button>
						<el-button v-if="isdisclosure == 0" type="primary" @click="setDisclosure('1')">
							公开
						</el-button>
						<el-button v-if="isdisclosure == 1" type="primary" @click="setDisclosure('0')">
							撤销
						</el-button>
					</div>
				</template>
			</el-dialog>
			
		</div>
	</div>
</template>

<script>
	import {
		getStorage,
		getTenantName,
		setStorage
	} from "@/utils/auth";
	import {
		getData,
		getDatabase
	} from "@/api/dictionaryTable";
	import {
		getPsychologicalList,
		psychologicalReply,
		publicCancel,
	} from "@/api/system/mailbox";

	export default {
		data() {
			return {
				centerDialogVisible: false,
				isShow: false, //弹窗
				detailRow: {}, //详情数据
				queryParams: {
					pageNum: 1,
					pageSize: 10,
					orgId: getStorage("orgId"),
					userId: getStorage("userId"),
					roleId: getStorage("roleId"),
					keyWord: "",
					reply: "",
					disclosure: "",
					softwareBrandName: "",
					params: {
						beginTime: undefined,
						endTime: undefined
					},
				}, //列表接口数据
				pickerVal: "",
				tableData: [],
				terminalList: [],
				loading: true,
				total: 0,
				replyContent: "",
				replytype: "",
				isdisclosure: "",
				disclosureId: "",
			};
		},

		methods: {
			reply() {
				if (!this.replyContent) {
					this.$message.error("回复内容不能为空");
					return;
				} else {
					let data = {
						id: this.detailRow.id,
						replyContent: this.replyContent,
					};
					psychologicalReply(data).then((res) => {
						this.$message.success("回复成功");
						this.isShow = false;
						this.replyContent = "";
						this.getList();
					});
				}
			},
			pickerChange(val) {
				if (val) {
					this.queryParams.params = {
						beginTime: val[0],
						endTime: val[1],
					};
				} else {
					this.queryParams.params = {
						beginTime: undefined,
						endTime: undefined,
					};
				}
			},
			setDisclosure(type) {
				let data = {
					id: this.disclosureId,
					disclosure: type,
				};
				publicCancel(data).then((res) => {
					this.$message.success("操作成功");
					this.centerDialogVisible = false;
					this.getList();
				});
			},
			openfun(row) {
				this.isdisclosure = row.disclosure;
				this.disclosureId = row.id;
				this.centerDialogVisible = true;
			},
			cancel() {
				this.centerDialogVisible = false;
			},
			beforeClose() {
				this.isShow = false;
			},
			search() {
				this.getList();
			},
			reset() {
				//   this.$refs.queryForm.resetFields();
				this.pickerVal = "";
				this.queryParams = {
					pageNum: 1,
					pageSize: 10,
					orgId: getStorage("orgId"),
					userId: getStorage("userId"),
					roleId: getStorage("roleId"),
					keyWord: "",
					reply: "",
					disclosure: "",
					softwareBrandName: "",
					params: {
						beginTime: undefined,
						endTime: undefined
					},
				};
				this.getList();
			},
			editClient(row) {},
			goDetail(row, type) {
				this.$router.push({
					path:"/orginfo/OrgEquipmentMailboxDetail",
					query:{
						detailRow:JSON.stringify(row),
						replytype:type
					}
				})
			},
			//点击导出
			exportList() {
				let d = new Date();
				let str = "";
				str += d.getFullYear() + "-"; //获取当前年份
				str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
				str += d.getDate() + " ";
				let data = {
					orgId: getStorage("orgId"),
					userId: getStorage("userId"),
					roleId: getStorage("roleId"),
					keyWord: this.queryParams.keyWord,
				};
				this.download(
					"/system/OrgEquipmentMailbox/export", {
						...data,
					},
					`心理信箱${str}.xlsx`
				).then((res) => {
					this.$refs.TABLE.clearSelection();
				});
			},
			getList() {
				// 获取终端列表
				getData("sys_software_brand").then((res) => {
					this.terminalList = res.data;
				});
				this.loading = true;
				getPsychologicalList(this.queryParams).then((res) => {
					this.tableData = res.rows;
					this.total = res.total;
					setTimeout(() => {
						this.loading = false;
					}, 800);
				});
			},
		},
		mounted() {
			this.getList();
		},
	};
</script>
<style></style>
<style scoped>
	.ellipsis {
		margin: 3px 0 0 12px;
	}



	._bodyContent {
		padding: 30px;
	}
</style>