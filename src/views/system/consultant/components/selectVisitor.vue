<template>
	<el-dialog v-model="isShow" title="人员选择" width="50%" @closed="beforeClose" @open="beforeOpen">
		<div class="right_header">
			已选 : 您已选择{{checkboxListPerson.length}}个人员;
			<el-icon @click="closeBtn">
				<Close />
			</el-icon>
		</div>
		<div class="orgVisitor">
			<div class="left">
				<el-tabs stretch type="card" @tab-click="tab_click	">
					<el-tab-pane label="按人员选择" name="right">
						<el-input v-model="queryParams.visitorName" placeholder="搜索" clearable @input="searchVal()"
							style="width: 100%;" />
						<div class="_personList">
							<el-radio-group v-model="queryParams.resource" class="_checkBox" style="align-items: normal"
								@input="changeInputGroup">
								<el-radio :label="item.visitorId+'-'+item.visitorName"
									v-for="(item,index) of tableData">{{item.visitorName}}</el-radio>
							</el-radio-group>
						</div>
					</el-tab-pane>
				</el-tabs>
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
	} from "@/utils/auth";
	export default {
		data() {
			return {
				defaultProps: {
					children: 'children',
					label: 'strName',
				},
				keysArr: [],
				checkList: [], //人员选择
				checkboxListPerson: [], //右侧展示拦
				isShow: false,
				queryParams: {
					resource: "",
					pageNum: 1,
					pageSize: 10000,
					strName: "",
					visitorName: ""
				},
				tableData: [],
			}
		},
		props: ["selectVisitor"],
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
				this.checkboxListPerson = []
				this.checkList = []
			},
			beforeOpen() {
				this.getList()
			},

			searchVal() {
        this.getList()
			},

			beforeClose() {
				this.$parent.selectVisitor = false
				this.queryParams.resource = ""
				this.checkboxListPerson = []
			},
			cancel() {
				this.$parent.selectVisitor = false

			},
			closeBtn() {
				this.checkboxListPerson = []
				this.checkList = []
				if (this.$refs.tree) {
					this.$refs.tree.setCheckedKeys([])
				}
			},
			// *****************
			submit() {

				let PersonArr = []
				let arr = []
				this.checkboxListPerson.forEach(item => {
          arr.push(item.label)
          PersonArr.push(item.id)
				})
				// 父组件显示文本
				this.$parent.checkboxListPersonStr = arr
				// 选中人和组织的id集合
				this.$parent.formVal.visitorIds = PersonArr
				this.$parent.selectVisitor = false
			},

			getList() {
				this.queryParams.orgId = getStorage("orgId");
				this.queryParams.userId = getStorage("userId");
				this.queryParams.roleId = getStorage("roleId");
				getOrgVisitor(this.queryParams).then(res => {
					this.tableData = res.rows
				})
			},
		},
		mounted() {

		},
		watch: {
			selectVisitor(val) {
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