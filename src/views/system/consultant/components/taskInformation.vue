<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" title="" direction="rtl" size="35%" @open="open"
		@closed="beforeClose" class="el-drawer-pr">
		<template #header>
      <div class="_title">测评信息</div>

    </template>
	<div class="el-drawer-line"></div>
		<div>

			<el-form label-width="130px" class="_everyForm" label-position="left">
				<el-form-item label="测评群体 :">
					{{detailRow.taskGroup=='0'?'转介人员':'游客测评'}}
				</el-form-item>
				<el-form-item label="测评名称 :">
					{{detailRow.taskName}}
				</el-form-item>
        <el-form-item label="测评时间 :">
          <div>
            {{detailRow.dateStart}} 至 {{detailRow.dateEnd}}
          </div>
        </el-form-item>
        <el-form-item label="补充信息 :">
          简易信息模板
        </el-form-item>
				<el-form-item label="选择量表 :">
					{{detailRow.scaleNames}}
				</el-form-item>
				<el-form-item label="咨询师 :">
					{{detailRow.contactName}}
				</el-form-item>
				<el-form-item label="测评对象 :" v-if="detailRow.taskGroup=='0'">
          {{detailRow.visName}}
				</el-form-item>
				<el-form-item label="测评二维码 :"  v-show="detailRow.taskGroup=='0'&&detailRow.taskStatus!='0'">
					<div class="imgStyle">
						<img :src="imgUrl" alt=""  style="width: 100%;height: 100%;"/>
					</div>
				</el-form-item>
			</el-form>
		</div>
	</el-drawer>
</template>

<script>
	import {
		getData,
	} from "@/api/dictionaryTable";
	import {
		changeStatus,
		getQrCode
	} from "@/api/system/orgTesttask";
	import {
		getTenantName
	} from "@/utils/auth"
	import useUserStore from "@/store/modules/user";
	import UniversalTitle from "@/components/UniversalTitle/UniversalTitle.vue"
	export default {
		data() {
			return {
				isShow: false,
				imgUrl: "",
			}
		},
		
		components: {
			UniversalTitle,
		},

		props: ["taskInformation", "detailRow","typeNameList"],
		methods: {
			open() {
				if(this.detailRow.taskGroup=="2"){
					this.getQrCode()
				}
			},
			getQrCode() {
				let data={
					taskId:this.detailRow.taskId,
					orgId:useUserStore().userDetail.orgId,
					tenantName:getTenantName(),
					orgNature:useUserStore().userDetail.orgNature
				}
				getQrCode(data).then(res => {
					let objectUrl = URL.createObjectURL(res) //生成一个url
					this.imgUrl = objectUrl; //image是图片的路径
				})
			},
			beforeClose() {
				this.$parent.taskInformation = false
			},
		},
		watch: {
			taskInformation(val) {
				this.isShow = val
			}
		},
		mounted() {
		}
	}
</script>
<style scoped>
	.imgStyle{
		width: 120px;
		height: 120px;
	}
	._personList {
		width: 300px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	._btns {
		margin-top: 20px;
	}

	._img {
		width: 105px;
		height: 100px;
		background-color: red;
	}

	._timeline {
		height: 500px;
		overflow-y: auto;
		padding: 10px;
	}

	._everyForm {
		margin: 20px 0 0 50px;
	}

	._bodyContent {
		padding: 30px;

	}
	._title {
		color: #333;
		font-weight: 400;
		font-size: 18px;
	}
:deep(.el-form-item__label){
	color: #333;

	
}
:deep(.el-tooltip__trigger) {
  width: 85% !important;
}
.line{
    width: 98%;
    height:15px;
    margin: 0 auto;
    border-top: 1px solid #E1E3E6;
  }
</style>