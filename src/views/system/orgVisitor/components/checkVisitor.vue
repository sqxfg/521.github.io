<template>
	<el-dialog v-model="isShow" title="人员选择" width="50%" style="margin-top: 10vh !important;">

		<div class="orgVisitor">
			<div class="left">
				<el-tabs v-model="activeName" stretch type="card">
					<el-tab-pane label="按组织选择" name="left">
						<el-breadcrumb separator-icon="ArrowRight">
							<el-breadcrumb-item v-for="(p,index) of list" @click="clickBreadcrumb(p,index)">{{p.name}}
							</el-breadcrumb-item>
						</el-breadcrumb>

					</el-tab-pane>
					<el-tab-pane label="按人员选择" name="right">
						<el-checkbox-group v-model="checkList" @change="handleCheckedDatesChange" class="_checkboxs">
							<el-checkbox :label="p.id" v-for="p of checkboxList">{{p.name}}
							</el-checkbox>
						</el-checkbox-group>

					</el-tab-pane>
				</el-tabs>
			</div>
			<div class="right">
				<el-checkbox-group v-model="checkList1" class="_checkboxs">
					<el-checkbox :label="p.id" disabled v-for="p of checkboxList1">{{p.name}}
					</el-checkbox>
				</el-checkbox-group>
			</div>
		</div>
		<template #footer>
			<span class="dialog-footer">
				<el-button type="primary">取消</el-button>
				<el-button type="primary" class="_btn" @click="submit">
					确定
				</el-button>
			</span>
		</template>
	</el-dialog>

</template>

<script>
	export default {
		data() {
			return {
				list: [{
					name: "全部",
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
		methods: {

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
			dialogVisible(val) {
				this.isShow = val
			},
		}
	}
</script>

<style scoped>
	.el-breadcrumb {
		display: flex;
		overflow: auto;
		height: 50px;
	}

	.el-breadcrumb__item {
		min-width: 66px;
		cursor: pointer;
	}

	:deep(.el-dialog:not(.is-fullscreen)) {
		margin-top: 30vh !important;
	}

	.everyBread {

		max-width: 130px;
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
		height: 400px;
		display: flex;
	}

	.left {
		width: 65%;
		height: 100%;
	}

	.right {
		width: 35%;
		height: 100%;
	}
</style>
