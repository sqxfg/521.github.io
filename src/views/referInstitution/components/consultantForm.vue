<template>

	<el-drawer class="custom-drawer-modal el-drawer-pr"   v-model="data.rightDrawer"   direction="rtl" :modal="true"
		@closed="beforeClose" size="25%" @open="beforeOpen">
		<template #header>
			<span class="_title">{{data.list.title}}</span>
		</template>
		<div class="el-drawer-line"></div>
		<el-form     ref="formVal"   class="el-form-height" :model="data.list" label-width="auto" :rules="data.rules" style="max-width: 600px">
			<div class="tipOne" v-if="data.list.personNum">你当前已选择{{data.list.personNum}}条数据，是否对该数据进行处理？  </div>
        <div class="tipOne" v-else>你是否要接收{{ data.list.person.nickName }} </div>
        <div class="tips">接收后该数据将会同步到转介人员列表，请在转介人员列表进行数据的预警干预处理。</div>
			<el-form-item label="咨询师:"  prop="consultantId">
				<el-select
      v-model="data.list.consultantId"
      placeholder="请选择咨询师"
      size="large"
    >
      <el-option
        v-for="item in data.list.consultantList"
        :key="item.userId"
        :label="item.nickName"
        :value="item.userId"
      />
    </el-select>
			</el-form-item>
		</el-form>

		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class="cancel">取消</el-button>
			<el-button type="primary" @click="submit('formVal')">保存</el-button>
		</div>
	</el-drawer>
</template>

<script setup>
	import {
		ref,
		reactive,
		toRefs,
		watch,
		onMounted
	} from 'vue'
	import {
		ElMessage
	} from 'element-plus'
	import{getOrgReferralUserVoList,updateStatus,updateConsultantId,updateStatusById} from '@/api/cooperate/index'
  
	import useUserStore from '@/store/modules/user'
	import {
		getAllOrgByLoginName,
		saveBindingClient
	} from '@/api/cooperate'
	const emit=defineEmits(['setOpen'])
	const props = defineProps({
		rightDrawer:{
			type:Boolean,
		},
		list:{
			
		},
	
		parentMethod: {
			type: Function
		},
		getList: {
			type: Function,
		},
		



	})

	const user = useUserStore()
	const {
		proxy
	} = getCurrentInstance();
	onMounted(() => {
		console.log(user.userDetail.userName, user.userDetail.phonenumber)
	})
	watch(() => props.rightDrawer, (newVal, oldVal) => {
		data.rightDrawer = newVal
data.list=props.list
console.log(data.list)
	}, {
		deep: true
	})
	const data = reactive({
		list:{
			consultantId:'',
		},
		person:{
			nickName:'',
		},
		consultantList:[],
		rightDrawer: false,
		org: {},
		rules: {
			consultantId: [
        { required: true, message: "咨询师不能为空", trigger: "change" },
      ],

    },
	})
	let form = reactive({

		loginName: '',
		name: '',
		time: [],
		contactPerson: null,
		contactPhone: null,

	})
	const checkEndDate = () => {
		const today = getToday();
		if (form.time[1] && form.time[1] > today) {
			return
		} else {
			ElMessage.error('合同结束期限不能早于当前日期')
			form.time = []
		}
	}
	const getToday = () => {
		const today = new Date();
		let year = today.getFullYear();
		let month = today.getMonth() + 1;

		let day = today.getDate();
		month = month < 10 ? '0' + month : month;
		day = day < 10 ? '0' + day : day;
		return `${year}-${month}-${day}`;
	}



	const search = (name) => {
		getAllOrgByLoginName(name).then(res => {
			if (res.data) {
				console.log(res)
				data.org = res.data
				form.name = res.data.orgName
			} else {
				ElMessage.error('输入的账号有误')
			}
		})

	}
	const cancel = () => {
		emit('setOpen',false)

	}
	const beforeClose = () => {
		cancel()
	}
	const submit= async (formEl)=>{
		await proxy.$refs[formEl].validate(valid=>{
			if(valid){
				
	
      updateConsultantId({ids:data.list.ids,counselorId: data.list.consultantId
      }).then(res=>{
        if(res.data){
          proxy.$modal.msgSuccess("操作成功");
          props.getList();
         cancel()
        }else{
          proxy.$modal.msgError("操作失败");
        }
      })
	}
		})
  }

</script>

<style  lang="scss" scoped>
	/* --------添加弹出框--------------- */
	._personList {
		width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		margin: 20px auto;
	}

	.personNum {
		display: flex;
		justify-content: space-around;
	}

	._btns {
		margin-top: 20px;
	}

	._radio_group {
		height: 700px;
		overflow-y: auto;
		padding: 10px 10px;
	}

	.orgImg {
		width: 300px;
		height: 200px;
		background-color: red;
	}

	._textarea {
		width: 250px;
	}

	._title {
		color: #333;
		font-size: 18px;
		font-weight: 400;
	}

	.logName {
		display: flex;
		width: 100%;
	}

	.search {
		margin: 0.5vh 1vw 0;
		font-size: 20px;
		cursor: pointer;
		color: #D7D7D7;
	}
	.line{
    width: 98%;
    height:15px;
    margin: 0 auto;
    border-top: 1px solid #E1E3E6;
  }
  ._btns {
		position: absolute;
		right: 5%;
		bottom: 2%;
		text-align: right;
		.cancel{
			background: #fff !important;
			border: 1px solid #C0C5CB !important;
		}
button{
	width: 80px;
	height: 38px;

}
	}
	.tipOne{
    font-size: 16px;
	color: #333;
  }
  .tips{
    color: #AAAAAA;
    font-size: 12px;
    margin: 10px 0;
  }
  :deep(.el-select){
	width: 98%;
  }
.cancel{
	color: #333;
}
</style>
