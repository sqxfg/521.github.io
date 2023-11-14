<template>
	<el-dialog v-model="isShow" title="人员选择" width="50%" @closed="beforeClose">

		<div class="orgVisitor">
			<div class="left">
				<el-tabs v-model="activeName" stretch type="card">
					<el-tab-pane label="按组织选择" name="left">
						<el-input v-model="orgName" placeholder="请输入组织名称/人员姓名" size="large" class="_input"
							@blur="searchVal" clearable />
						<el-breadcrumb separator-icon="ArrowRight">
							<el-breadcrumb-item v-for="(p,index) of list" @click="clickBreadcrumb(p,index)">
								<div style="100px">
									{{p.name}}
								</div>
							</el-breadcrumb-item>
						</el-breadcrumb>
						<div class="_personList">
							<div v-for="p of 3">

								<el-radio v-model="orgName" label="0">设计部</el-radio>
							</div>
						</div>
					</el-tab-pane>
					<el-tab-pane label="按人员选择" name="right">
						<el-input v-model="orgName" placeholder="搜索" size="large" class="_input" @blur="searchVal" clearable />
						<div class="_personList">
							<div v-for="p of 3">

								<el-radio v-model="orgName" label="0">设计部</el-radio>
							</div>
						</div>

					</el-tab-pane>
				</el-tabs>
			</div>
			<div class="right">
				<div class="right_header">
					已选 : 您已选择1个部门;1个员工 <el-icon @click="closeBtn">
						<Close />
					</el-icon>
					<span style="margin-left: 65px;">共计24人</span>
				</div>
				<div class="_personList">
					<div v-for="p of checkboxList1">

						<el-radio v-model="orgName" label="0">{{p}}</el-radio>
					</div>
				</div>
			</div>
		</div>
		<template #footer>
			<span class="dialog-footer">
					<el-button type="primary" @click="cancel('formVal')" class=" cancel" size="large">取消</el-button>
					<el-button type="primary" @click="submitForm('formVal')" class="" size="large">确定</el-button>
			</span>
		</template>
	</el-dialog>

</template>

<script>
	export default {
		data() {
			return {
				orgName: "",
				list: [{
					name: "全部",
					id: "1"
				}, {
					name: "全部",
					id: "1"
				}, {
					name: "济南道图信息有限公司",
					id: "1"
				}, {
					name: "济南道图信息有限公司",
					id: "1"
				}, {
					name: "济南道图信息有限公司",
					id: "1"
				}, {
					name: "济南道图信息有限公司",
					id: "1"
				}, {
					name: "济南道图信息有限公司",
					id: "1"
				}],
				checkboxList1: "",
				checkList1: [],
				checkList: [],
				checkboxList: [{
						id: "1",
						name: "啊",
					},
					{
						id: "2",
						name: "哦",
					},
					{
						id: "3",
						name: "嗯",
					},
				],



				activeName: "left",
				isShow: false,
				num: 0
			}
		},
		props: ["showVisitor", ],
		methods: {
			beforeClose() {
				this.$parent.showVisitor = false
			},
			cancel(formName) {
				console.log(this.$parent);
				this.$parent.showVisitor = false
			},
			closeBtn() {
				// 清除所有选中人员
				console.log("清除所有选中人员");
			},
			// *****************
			submit() {
				this.num++
				this.list.push({
					id: "2",
					name: `济南道图有限公司`
				})
			},
			clickBreadcrumb(item, index) {
				console.log(this.list.length - index - 1);

				this.list.splice(index + 1, this.list.length - index - 1)
			},
			handleCheckedDatesChange(value) {
				this.checkList1 = this.checkList
				let arr = []
				this.checkboxList.forEach(item => {
					this.checkList.forEach(p => {
						if (item.id == p) {
							arr.push(item)
						}
					})
				})
				this.checkboxList1 = arr
			},
			handleCheckAllChange(val) {
				this.$nextTick(() => {
					this.checkedBox = val ? this.checkboxList : [];
				})
				this.isIndeterminate = false;
			},

			// ***************
		},
		mounted() {

		},
		watch: {
			showVisitor(val) {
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
	._personList {
		height: 465px;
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
	}

	.el-breadcrumb {
		display: flex;
		overflow: auto;
		height: 50px;
	}

	:deep(.el-tabs__content) {
		height: 600px !important;
	}

	:deep(.el-dialog:not(.is-fullscreen)) {
		margin-top: 30vh !important;
	}



	.breadcrumb {
		display: flex;
		overflow-x: auto;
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
