<template>
	<el-dialog v-model="isShow" title="人员选择" width="50%" @closed="beforeClose" @open="beforeOpen">

		<div class="orgVisitor">
			<div class="left">
				<el-tabs v-model="activeName" stretch type="card" @tab-click="tab_click	">
					<el-tab-pane label="按组织选择" name="left" >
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
								:default-checked-keys="keysArr" />
						</div>
					</el-tab-pane>
					<el-tab-pane label="按人员选择" name="right">
						<el-input v-model="queryParams.visitorName" placeholder="搜索" clearable @input="searchVal('1')"
							style="width: 95%;" />
						<div class="_personList" >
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
					已选 : 您已选择<span >{{checkboxListOrg.length}}个部门;</span>
					{{checkboxListPerson.length}}个员工
					<el-icon @click="closeBtn">
						<Close />
					</el-icon>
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
    getLevelList, getStructureVisitorList,
  } from "@/api/system/orgTesttask";
  import {getStorage} from "@/utils/auth";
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
					pageSize: 10000,
					strName: "",
					strId: "",
					visitorName: ""
				},
				tableData: [],
			}
		},
		props: ["checkVisitor", ],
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
				this.$refs.tree.setCheckedNodes([])
				this.checkList = []
			},
			beforeOpen() {
				if (this.taskType == 0) {
					this.activeName = "right"
				} else {
					this.activeName = "left"
				}
			},
			textClick(e) {
				if (!e.isEnd) {
					this.getLevelList(e.id, "")
					let data = {
						id: e.id,
						label: e.label
					}
					this.breadList.push(data)
				}

			},
			checkBoxClick(e, isCheck) {
				if (isCheck) {
					this.checkboxListOrg.push(e)
					this.keysArr.push(e.id)
				} else {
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
					this.getLevelList("", "1", type)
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
				this.queryParams.resource=""
				this.checkboxListOrg = []
				this.checkboxListPerson = []
				if(this.taskType==0){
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
				// 父组件显示文本
				this.$parent.checkboxListPersonStr = arr
				// 选中人和组织的id集合
				this.$parent.formVal.visitorIds = PersonArr
				this.$parent.formVal.strIds = OrgArr
				this.$parent.checkVisitor = false
			},
			clickBreadcrumb(item, index) {
				let level = ""
				if (index == 0) {
					level = '1'
				}
				if (index != this.breadList.length - 1) {
					this.getLevelList(item.id, level)
					this.breadList.splice(index + 1, this.breadList.length - index - 1)
				}

			},
			getList() {
        this.queryParams.orgId = getStorage("orgId");
        this.queryParams.userId = getStorage("userId");
        this.queryParams.roleId = getStorage("roleId");
				getOrgVisitor(this.queryParams).then(res => {
					this.tableData = res.rows
				})
			},
			getVisitorList(strId) {
        this.queryParams.orgId = getStorage("orgId");
        this.queryParams.userId = getStorage("userId");
        this.queryParams.roleId = getStorage("roleId");
				this.queryParams.strId = strId
				getOrgVisitor(this.queryParams).then(res => {

					let arr = []
					res.rows.forEach(item => {
						let DATA = {
							id: item.visitorId,
							label: item.visitorName,
							isEnd: true
						}
						arr.push(DATA)
					})
					this.orgList = arr
				})
			},
			getLevelList(strId, level, type) {
        var userId = null;
        if ("02" === getStorage("userType")) {
          userId = getStorage("userId");
        }
				let data = {
          "orgId": getStorage("orgId"),
          "roleId": getStorage("roleId"),
          "userId": userId,
          "status": "0",
					"superiorsId": strId,
					"level": level,
					"strName": this.queryParams.strName
				}
        getStructureVisitorList(data).then(res => {
					let arr = []
					res.data.forEach(item => {
						let DATA = {
							id: item.strId,
							label: item.strName,
              type: item.strVisType,
						}
						arr.push(DATA)
					})
					this.orgList = arr
					if (arr.length == 0 && !type) {
						//如果组织数组为空又不是搜索调用该方法时
						this.getVisitorList(strId)
					}
				})
			},
			// ***************
		},
		mounted() {
			this.getList()
			this.getLevelList("", "1")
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
