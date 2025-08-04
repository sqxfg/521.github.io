<template>
	<el-dialog v-model="isShow" title="人员选择" width="50%" @closed="beforeClose" @open="beforeOpen">
		
		<div class="orgVisitor">
			<div class="left">
				<el-tabs v-model="activeName" stretch type="card" @tab-click="tab_click	" >
					<el-tab-pane label="按组织选择" name="left" v-if="taskType=='1'"  v-loading="loadding">
						<el-input v-model="queryParams.strName" placeholder="请输入组织名称" @input="searchVal('0')" clearable
							style="width: 100%;" />
						<div class="_personListLeft">
							<el-tree :data="orgList" show-checkbox node-key="strId" :props="defaultProps"
								:default-checked-keys="keysArr" @check-change="checkBoxClick" @check="checkBox"
								ref="tree" check-strictly  :default-expanded-keys="firstLevelExpandedKeys"/>
						</div>
					</el-tab-pane>
					<el-tab-pane label="按人员选择" name="right" v-loading="loadding">
						<el-input v-model="queryParams.visitorName" placeholder="搜索" clearable @input="searchVal('1')"
							style="width: 100%;" />
						<div class="_personList" v-if="taskType==0">
							<el-radio-group v-model="queryParams.resource" class="_checkBox" style="align-items: normal"
								@input="changeInputGroup">
								<el-radio :label="item.visitorId+'-'+item.visitorName"
									v-for="(item,index) of tableData">{{item.visitorName}} （{{item.nickName}}）</el-radio>
							</el-radio-group>
						</div>
						<div class="_personList" v-else>
							<el-checkbox-group v-model="checkList" class="_checkBox" @change="changeGroup">
								<el-checkbox :label="item.visitorId+'-'+item.visitorName" v-for="item of tableData">
									{{item.visitorName}} （{{item.nickName}}）
								</el-checkbox>
							</el-checkbox-group>
						</div>
					</el-tab-pane>
				</el-tabs>
			</div>

		</div>
		<template #footer>
			<span class="dialog-footer">
				<el-button  @click="cancel()" >取消</el-button>
				<el-button type="primary" @click="submit" class="">确定</el-button>
			</span>
		</template>
	</el-dialog>

</template>

<script>
	import {
		getOrgVisitorSimple,
	} from "@/api/system/orgVisitor";
	import {
		getStructureVisitorList,
	} from "@/api/system/orgTesttask";
	import {
		getStorage
	} from "@/utils/auth";
	export default {
		data() {
			return {
				defaultProps: {
					children: 'children',
					label: 'strName',
				},
				keysArr: [],
				orgList: [],
				radioCss: "1",
				checkList: [], //人员选择
				checkboxListPerson: [], //右侧展示拦
				checkboxListOrg: [],
				activeName: "left",
				isShow: false,
				queryParams: {
					resource: "",
					pageNum: 1,
					pageSize: 100000,
					strName: "",
					visitorName: ""
				},
				tableData: [],
				loadding:true,
        firstLevelExpandedKeys: []
      }
		},
		props: ["checkVisitor", "taskType"],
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
				if (this.taskType == '1') {
					this.$refs.tree.setCheckedNodes([])
				}
				this.checkList = []
				if(e=='0'){
					this.getOrgList()
				}else
				{
					// this.getList()
				}
			},
			beforeOpen() {
				if (this.taskType == '1') {
					this.$refs.tree.setCheckedNodes([])
				} else {
					this.activeName = "right"
					// this.getList()
				}
				
				this.getOrgList()
			},

			checkBox(e, info) {
				// if (e.remark == '1') {
				// 	if (!this.checkboxListPerson.find(item => item.strId === e.strId)) {
				// 		this.checkboxListPerson.push(e)
				// 	}
				// } else { //组织
				//
				// }
        if (this.keysArr.indexOf(e.strId) == -1) {
          this.keysArr.push(e.strId)
        }
        if (!this.checkboxListOrg.find(item => item.strId === e.strId)) {
          this.checkboxListOrg.push(e)
          if (e.children && e.children.length > 0) {
            // 合并并去重已选ID
            this.checkboxListOrg = [...new Set([...this.checkboxListOrg, ...e.children])];
            console.log(this.checkboxListOrg )
            const newIds = e.children.map(item => item.strId);
            console.log(newIds)
            this.keysArr.push(...newIds);
            this.keysArr = [...new Set(this.keysArr)];
          }
        }

			},
			checkBoxClick(e, isCheck) {
        console.log(e)
        console.log(isCheck)
        console.log(this.checkboxListOrg)
        console.log(this.keysArr)
        let that = this
				if (!isCheck) {
          setTimeout(res => {
            this.keysArr.forEach((ITEM, INDEX) => {
              if (ITEM == e.strId) {
                console.log(ITEM)
                console.log(INDEX)
                that.keysArr.splice(INDEX, 1)
                console.log(that.keysArr)
              }
            })
            this.checkboxListOrg.forEach((item, index) => {
              if (item.strId == e.strId) {
                that.checkboxListOrg.splice(index, 1)
                console.log(that.checkboxListOrg)
              }
            })
          }, 200)
					// if (e.remark == '1') {
					// 	this.checkboxListPerson.forEach((item, index) => {
					// 		if (item.strId == e.strId) {
					// 			this.checkboxListPerson.splice(index, 1)
					// 		}
					// 	})
					// } else { //组织
					// }
				}else {
          if (e.children && e.children.length > 0 && isCheck) {
            let childIds = that.getAllChildIds(e);
            console.log(childIds)
            // 合并并去重已选ID
            that.keysArr = [...new Set([...that.keysArr, ...childIds])];
            const newIds = e.children.map(item => item.strId);
            console.log(newIds)
            that.keysArr.push(...newIds);
            that.keysArr = [...new Set(that.keysArr)];
            console.log(that.keysArr )
          }
          // setTimeout(res => {
          //   childIds.forEach((num,index)=>{
          //     this.checkboxListOrg.forEach((item, index) => {
          //       if (item.strId == num) {
          //         this.checkboxListOrg.splice(index, 1)
          //       }
          //     })
          //   })
          // }, 200)
        }
			},
      // 递归获取所有子节点ID
      getAllChildIds(node) {
        console.log(node)
        let that = this
        let ids = [];
        if (node.children && node.children.length) {
          node.children.forEach(child => {
            ids.push(child.strId);
            // 递归处理子节点的子节点
            ids = [...ids, ...that.getAllChildIds(child)];
          });
        }
        return ids;
      },
			searchVal(type) {
				if (type == 0) {
					this.getOrgList()
				} else {
          if (this.queryParams.visitorName != ""){
            this.getList()
          }

				}
			},
			delectPerson(id, type) {
				this.checkboxListOrg.forEach((item, index) => {
					if (item.strId == id) {
						this.checkboxListOrg.splice(index, 1)
					}
				})
				this.checkboxListPerson.forEach((item, index) => {
					if (item.strId == id) {
						this.checkboxListPerson.splice(index, 1)
					}
				})
				this.keysArr.forEach((item, index) => {
					if (item == id) {
						this.keysArr.splice(index, 1)
					}
				})
				this.$refs.tree.setCheckedKeys(this.keysArr)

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
				if (this.activeName == 'left') {
					this.$refs.tree.setCheckedNodes([])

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
				this.checkboxListOrg.forEach(item => {
					arr.push(item.strName)
					OrgArr.push(item.strId)
				})
				this.checkboxListPerson.forEach(item => {
					if (this.activeName == 'left') {
						arr.push(item.strName)
						PersonArr.push(item.strId)
					} else {
						arr.push(item.label)
						PersonArr.push(item.id)
					}

				})
				// 父组件显示文本
				this.$parent.checkboxListPersonStr = arr
				// 选中人和组织的id集合
        console.log(arr)
        console.log(OrgArr)
        console.log(PersonArr)
				this.$parent.formVal.visitorIds = PersonArr
				this.$parent.formVal.strIds = OrgArr
				this.$parent.checkVisitor = false
			},

			getList() {
				this.loadding=true
				this.queryParams.orgId = getStorage("orgId");
				this.queryParams.status = "0";
				getOrgVisitorSimple(this.queryParams).then(res => {
					this.tableData = res.rows
					setTimeout(res=>{
						this.loadding=false
					},500)
				})
			},

			getOrgList() {
				var userId = null;
				if ("02" === getStorage("userType")) {
					userId = getStorage("userId");
				}
				let data = {
					"orgId": getStorage("orgId"),
					"roleId": getStorage("roleId"),
					"userId": userId,
					"strName": this.queryParams.strName
				}
				this.loadding=true
				getStructureVisitorList(data).then(res => {
					this.orgList = res.data
          this.firstLevelExpandedKeys = this.orgList.map(node => node.strId);
					setTimeout(res=>{
						this.loadding=false
					},500)
				})
			},
			// ***************
		},
		mounted() {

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
		height: 520px;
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
		width: 100%;
		height: 100%;
	}

	.right {
		width: 45%;
		height: 100%;
	}
</style>