<template>
	<el-dialog v-model="isShow" title="人员选择" width="50%" @closed="beforeClose" @open="beforeOpen">

		<div class="orgVisitor">
			<div class="left">
				<el-tabs v-model="activeName" stretch type="card" @tab-click="tab_click	">
					<el-tab-pane label="按组织选择" name="left" v-if="taskType==1">
						<el-input v-model="queryParams.strName" placeholder="请输入组织名称" @input="searchVal('0')" clearable
							style="width: 95%;" />
						<el-breadcrumb separator-icon="ArrowRight">
							<el-breadcrumb-item v-for="(p,index) of breadList" @click="clickBreadcrumb(p,index)">
								<div style="100px">
									{{p.label}}
								</div>
							</el-breadcrumb-item>
						</el-breadcrumb>
						<div class="_personListLeft">
							<el-tree :data="orgList" show-checkbox node-key="id" :props="defaultProps"
								@node-click="textClick" @check-change="checkBoxClick" ref="tree"
								:default-checked-keys="keysArr">
								<template #default="{ node, data }">
									<el-button size="default" type="primary" link>{{ node.label }}
									</el-button>
								</template>
							</el-tree>
						</div>
					</el-tab-pane>
					<el-tab-pane label="按人员选择" name="right">
						<el-input v-model="queryParams.visitorName" placeholder="搜索" clearable @input="searchVal('1')"
							style="width: 95%;" />

						<div class="_personList" v-if="taskType==0">
							<el-radio-group v-model="queryParams.resource" class="_checkBox" style="align-items: normal"
								@input="changeInputGroup">
								<el-radio :label="item.visitorId+'-'+item.visitorName"
									v-for="(item,index) of tableData">{{item.visitorName}}</el-radio>
							</el-radio-group>
						</div>
						<div class="_personList" v-else>
							<el-checkbox-group v-model="checkList" class="_checkBox" @change="changeGroup">
								<el-checkbox :label="item.visitorId+'-'+item.visitorName" v-for="item of tableData">
									{{item.visitorName}}
								</el-checkbox>
							</el-checkbox-group>
						</div>
					</el-tab-pane>
				</el-tabs>
			</div>
			<div class="right">
				<div class="right_header">
					已选 : 您已选择<span v-if="taskType==1"><span
							v-if="checkboxListOrg.length>0">{{checkboxListOrg.length}}个部门;</span><span
							v-if="checkboxListPerson.length>0">{{checkboxListPerson.length}}个员工</span></span>

					<el-icon @click="closeBtn">
						<Close />
					</el-icon>
					<!-- <span style="margin-left: 65px;">共计{{checkboxListPerson.length}}人</span> -->
				</div>
				<div class="_personList">
					<div v-for="p of checkboxListOrg" class="rightCheckedVal">
						<el-radio v-model="radioCss" label="1">{{p.label}}</el-radio>
						<el-icon @click="delectPerson(p.id,0)">
							<CloseBold />
						</el-icon>
					</div>
					<div v-for="p of checkboxListPerson" class="rightCheckedVal">
						<el-radio v-model="radioCss" label="1">{{p.label}}</el-radio>
						<el-icon @click="delectPerson(p.id,1)">
							<CloseBold />
						</el-icon>
					</div>
				</div>

			</div>
		</div>
		<template #footer>
			<span class="dialog-footer">
				<el-button type="primary" @click="cancel()" class=" cancel">取消</el-button>
				<el-button type="primary" @click="submit" class="">确定</el-button>
			</span>
		</template>
	</el-dialog>

</template>

<script>
	import {
		getOrgVisitor,
	} from "@/api/system/orgVisitor";
	import {
		getStorage
	} from "@/utils/auth"
	import {
		getLevelList,
	} from "@/api/system/orgTesttask";
	export default {
		data() {
			return {
				orgName: "",
				defaultProps: {
					children: 'children',
					label: 'label',
				},
				keysArr: [],
				orgList: [],
				breadList: [{
					id: "",
					label: "全部"
				}],
				radioCss: "1",
				checkList: [], //人员选择
				checkboxListPerson: [], //右侧展示拦
				checkboxListOrg: [],
				checkboxList: [],
				activeName: "left",
				isShow: false,
				num: 0,
				queryParams: {
					resource: "",
					pageNum: 1,
					pageSize: 300,
					strName: "",
					strId: "",
					visitorName: ""
				},
				tableData: [],
			}
		},
		props: ["checkVisitor", "taskType", "strIds", "visitorIds"],
		methods: {
			changeInputGroup(e) {
				let personLable = []
				let data = {
					id: e.target._value.split('-')[0],
					label: e.target._value.split('-')[1]
				}
				personLable.push(data)
				this.checkboxListPerson = personLable
			},
			tab_click(e) {
				this.checkboxListOrg = []
				this.checkboxListPerson = []
				this.getLevelList("", "0")
				this.checkList = []
				this.breadList= [{
					id: "",
					label: "全部"
				}]
				this.keysArr=[]
			},
			beforeOpen() {
				if (this.taskType == 0) {
					this.activeName = "right"
				} else {
					this.activeName = "left"
				}
				this.keysArr = []
			},
			textClick(e) {
				if (!e.isEnd && !e.isDisabled) {
					let level = parseInt(parseInt(e.level) + 1)
					this.getLevelList(e.id, level)
					let data = {
						id: e.id,
						label: e.label,
						level: level
					}
					// this.$refs.tree.setCheckedNodes([])
					this.breadList.push(data)
				} else {
					return false
				}
				
			},
			checkBoxClick(e, isCheck) {
				if (isCheck) {
					e.isDisabled = true
					if (e.isEnd) {
						this.checkboxListPerson.push(e)
					} else {
						this.checkboxListOrg.push(e)
					}
					this.keysArr.push(e.id)
				} else {
					e.isDisabled = false
					this.checkboxListOrg.forEach((item, index) => {
						if (item.id == e.id) {
							this.checkboxListOrg.splice(index, 1)
							this.keysArr.splice(index, 1)
						}

					})
				}
			},
			searchVal(type) {
				if (type == 0) {
					if (this.queryParams.strName) {
						this.getLevelList("", "", type)
					} else {
						this.getLevelList("", "0", type)
					}
				} else {
					this.getList()
				}
			},
			delectPerson(id, type) {
				if (type == 0) {
					this.checkboxListOrg.forEach((item, index) => {
						if (item.id == id) {
							this.checkboxListOrg.splice(index, 1)
							this.keysArr.splice(index, 1)
						}
					})
					this.$refs.tree.setCheckedKeys(this.keysArr)
				} else {
					this.checkboxListPerson.forEach((item, index) => {
						if (item.id == id) {
							this.checkboxListPerson.splice(index, 1)
							this.checkList.splice(index, 1)
						}
					})
				}
			},
			changeGroup(e) {
				let personLable = []
				e.forEach(item => {
					let data = {
						id: item.split('-')[0],
						label: item.split('-')[1]
					}
					personLable.push(data)
				})
				this.checkboxListPerson = personLable
			},
			beforeClose() {
				this.$parent.checkVisitor = false
				this.queryParams.resource = ""
				this.checkboxListOrg = []
				this.checkboxListPerson = []
				if (this.taskType == '1') {
					this.$refs.tree.setCheckedNodes([])
					this.checkList = []
				}

			},
			cancel() {
				this.$parent.checkVisitor = false

			},
			closeBtn() {
				this.checkboxListPerson = []
				this.checkboxListOrg = []
				this.checkList = []
				if (this.$refs.tree) {
					this.$refs.tree.setCheckedKeys([])
				}
			},
			// *****************
			submit() {

				let PersonArr = []
				let OrgArr = []
				let arr = []
				this.checkboxListPerson.forEach(item => {
					arr.push(item.label)
					PersonArr.push(item.id)
				})
				this.checkboxListOrg.forEach(item => {
					arr.push(item.label)
					OrgArr.push(item.id)
				})
				this.$parent.checkboxListPersonStr = arr

				this.$parent.formVal.visitorIds = PersonArr
				this.$parent.formVal.strIds = OrgArr
				this.$parent.checkVisitor = false
			},
			clickBreadcrumb(item, index) {
				let level = ""
				if (index == 0) {
					level = index
				} else {
					level = item.level
				}
				if (index != this.breadList.length - 1) {
					this.getLevelList(item.id, level)
					this.breadList.splice(index + 1, this.breadList.length - index - 1)
				}

			},
			getList() {
        this.queryParams.userId = getStorage("userId")
				this.queryParams.orgId = getStorage("orgId")
        this.queryParams.roleId = getStorage("roleId")
				getOrgVisitor(this.queryParams).then(res => {
					this.tableData = res.rows
				})
			},
			getVisitorList(strId) {
        this.queryParams.userId = getStorage("userId")
				this.queryParams.orgId = getStorage("orgId")
        this.queryParams.roleId = getStorage("roleId")
				this.queryParams.strId = strId
				getOrgVisitor(this.queryParams).then(res => {

					let arr = []
					res.rows.forEach(item => {
						let DATA = {
							id: item.visitorId,
							label: item.visitorName,
							isEnd: true,
						}
						arr.push(DATA)
					})
					this.orgList = arr
				})
			},
			getLevelList(strId, level, type) {

				let data = {
					"superiorsId": strId,
					"level": level,
					"strName": this.queryParams.strName,
					orgId: getStorage("orgId")
				}
				getLevelList(data).then(res => {
					let arr = []
					res.data.forEach(item => {
						let DATA = {
							id: item.strId,
							label: item.strName,
							isDisabled: false,
							level: item.level,
						}
						arr.push(DATA)

					})
					this.orgList = arr
					console.log(this.orgList, "this.orgList");
					// if (arr.length == 0 && !type) {
					// 	//如果组织数组为空又不是搜索调用该方法
					// 	this.getVisitorList(strId)
					// }
				})
			},
			// ***************
		},
		mounted() {
			this.getList()
			this.getLevelList("", "0")
		},
		watch: {
			checkVisitor(val) {
				this.isShow = val
			},
		}
	}
</script>
<style>
	.el-breadcrumb__inner {
		text-align: center;
		cursor: pointer;
		white-space: nowrap;
	}
</style>
<style scoped>
	.rightCheckedVal {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 10px;
	}

	._personListLeft {
		height: 465px;
		overflow-y: auto;
		padding: 20px;
	}

	._personList {
		height: 570px;
		overflow-y: auto;
		padding: 20px;
	}

	.el-tabs {
		--el-tabs-header-height: 60px;
	}

	.right_header {
		height: 60px;
		line-height: 60px;
		padding: 0 10px;
		border: 1px solid #dcdfe6;
		display: flex;
		align-items: center;
	}

	.el-breadcrumb {
		display: flex;
		overflow: auto;
		height: 50px;
	}

	._checkBox {
		display: flex;
		flex-direction: column;
	}

	/* ------------ */
	._checkboxs {
		display: flex;
		flex-direction: column;
	}

	.orgVisitor {
		width: 100%;
		height: 600px;
		display: flex;
	}

	.left {
		width: 55%;
		height: 100%;
	}

	.right {
		width: 45%;
		height: 100%;
	}
</style>