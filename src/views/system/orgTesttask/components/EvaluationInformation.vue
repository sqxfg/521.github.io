<template>
	<div class="backView">
		<backTop backTitle="测评信息"></backTop>
		<div class="app-container backfroundNone">

			<UniversalTitle :Title="'测评信息'" style="margin-top: 25px;"></UniversalTitle>
			<el-form label-width="135px" class="_everyForm" label-position="left">
				<el-form-item label="测评类型 :">
					{{detailRow.taskType=='1'?'团体测评':'个体测评'}}
				</el-form-item>
        <el-form-item label="测评群体 :" >
          <div v-for="(p,index) of groupList">
            <span v-if="p.dictValue==detailRow.taskGroup">{{p.dictLabel}}</span>
          </div>
        </el-form-item>
				<el-form-item label="测评名称 :" v-if="detailRow.taskType=='1'">
					{{detailRow.taskName}}
				</el-form-item>
<!--        v-if="detailRow.taskGroup==0&&detailRow.taskType=='1'"-->
<!--				<el-form-item label="信息补充模板 :" v-if="detailRow.supplement==0">-->
<!--					<div v-if="detailRow.templateType==0">-->
<!--						简易模板-->
<!--					</div>-->
<!--					<div v-else>-->
<!--						自定义模板-->
<!--					</div>-->
<!--				</el-form-item>-->
        <el-form-item label="测评时间 :">
          <div>
            {{detailRow.dateStart}}-{{detailRow.dateEnd}}
          </div>
        </el-form-item>
        <el-form-item label="补充信息 :">
          <div>
            {{bcText}}
          </div>
        </el-form-item>
				<el-form-item label="选择量表 :">
					{{detailRow.scaleName}}
				</el-form-item>
        <el-form-item label="是否开启量表介绍 :">
          {{detailRow.scaleIntroduce=='1'?'否':'是'}}
        </el-form-item>
        <el-form-item label="是否展示报告 :">
          {{detailRow.reportDisplay=='1'?'不展示':'展示'}}
        </el-form-item>
				<el-form-item label="负责人 :">
					{{detailRow.contactName}}
				</el-form-item>
<!--				<el-form-item label="单位性质 :" v-if="detailRow.taskGroup == '1'">-->
<!--					{{orgNatureName}}-->
<!--				</el-form-item>-->
<!--				<el-form-item label="教育阶段 :" v-if="detailRow.orgNature == '0' && detailRow.taskGroup == '1'">-->
<!--					{{detailRow.stage}}-->
<!--				</el-form-item>-->
        <el-form-item label="下属单位 :" v-if="detailRow.taskGroup==1">
          {{detailRow.taskOrgName?detailRow.taskOrgName.slice(1,-1):"暂无"}}
        </el-form-item>
				<el-form-item label="关联人员类型 :" v-if="detailRow.taskType=='1' && detailRow.taskGroup != 2">
					{{visTypeName}}
				</el-form-item>
				<el-form-item label="测评对象 :" v-if="detailRow.taskGroup==0">
					<div class="_personList">
						<el-tooltip class="item" effect="dark" :content="detailRow.taskRange" placement="top-start">
							{{detailRow.taskRange}}&nbsp;
						</el-tooltip>
					</div>
				</el-form-item>
        <el-form-item label="创建时间 :">
          <div>
            {{detailRow.createTime}}
          </div>
        </el-form-item>
				<el-form-item label="测评二维码 :" v-if="detailRow.taskGroup==2">
					<div class="imgStyle">
						<img :src="imgUrl" alt="" style="width: 100%;height: 100%;" />
					</div>

				</el-form-item>
			</el-form>
		</div>
	</div>
</template>

<script>
	import {
		getData,
	} from "@/api/dictionaryTable";
  import {getQrCode,getTemInfoXq} from "@/api/system/orgTesttask";
	import {
		getPersonneTypeList
	} from "@/api/system/orgVisitor";
	import {
		getTenantName,
		getStorage
	} from "@/utils/auth"
  import {getUnitNature} from "@/api/system/orgAnizational";
	export default {
		data() {
			return {
				groupList: "",
				imgUrl: "",
				visTypeName: [],
				detailRow: "",
				typeNameList: [],
        NatureList: [],
        bcText:"",
        orgNatureName:"",
			}
		},
    methods: {
      getNature() {
        getUnitNature().then(res => {
          this.NatureList = res.data
          const matchedItem = this.NatureList.find(item => item.dictValue === this.detailRow.orgNature);
          this.orgNatureName = matchedItem.dictLabel
        })
      },
			getQrCode() {
				let tenantName = getTenantName()
				let data = {
					taskId: this.detailRow.taskId,
					tenantName: getTenantName()
				}
				getQrCode(data).then(res => {
					let objectUrl = URL.createObjectURL(res) //生成一个url
					this.imgUrl = objectUrl; //image是图片的路径
				})

			},
			getVisType() {
				this.detailRow.visType.split(",").forEach(p => {
					this.typeNameList.forEach(pp => {
						if (p == pp.typeValue) {
							this.visTypeName.push(pp.typeName)
						}
					})
				})
				this.visTypeName = this.visTypeName.join(",")
			},
      getTemDetaill() {
        let obj = {
          temId: this.detailRow.templateId,
        };
        getTemInfoXq(obj).then((res) => {
          console.log(res)
          res.rows.forEach((item,index) => {
            if (index == res.rows.length-1){
              this.bcText += item.name
            }else {
              this.bcText += item.name +","
            }

          })
        });
      },
		},
		mounted() {
			this.detailRow = JSON.parse(this.$route.query.detailRow)
      console.log("测评信息",this.detailRow )
			//测评群体
			getData("task_group").then(res => {
				this.groupList = res.data
			})
			let data = {
				typeKey: "org_members",
				pageNum: 1,
				pageSize: 100,
				orgId: getStorage("orgId")
			}
			getPersonneTypeList(data).then(res => {
				this.typeNameList = res.rows
				this.typeNameList =this.typeNameList.filter(item=>item.typeValue!=18)
				this.getVisType()
			})
			if (this.detailRow.taskGroup == "2") {
				this.getQrCode()
			}
      this.getTemDetaill()
      this.getNature()
		},

	}
</script>
<style scoped>
	.imgStyle {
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
		margin-left: 50px;
	}

	._bodyContent {
		padding: 30px;

	}
</style>