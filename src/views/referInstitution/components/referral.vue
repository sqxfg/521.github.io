<template>

	<el-drawer    class="custom-drawer-modal el-drawer-pr" v-model="data.rightDrawer"   direction="rtl" :modal="true"
		@closed="beforeClose" size="25%" @open="beforeOpen">
		<template #header>
			<span class="_title">{{'绑定合作单位'}}</span>
		</template>
		<div class="el-drawer-line"></div>
		<el-form   ref="formVal"   class="el-form-height" :model="form" label-width="auto" :rules="data.rules" style="max-width: 600px">
			<el-form-item label="单位账号" prop="loginName">
				<div class="logName">
					<el-input v-model.trim="form.loginName" />
					<div class="search" @click="search(form.loginName)"><el-icon>
							<Search />
						</el-icon></div>
				</div>


			</el-form-item>
			<el-form-item label="单位名称"  prop="name">
				<el-input v-model="form.name" disabled />
			</el-form-item>

			<el-form-item label="合同期限" prop="time">
				<el-date-picker @change="checkEndDate" v-model="form.time" type="daterange" range-separator="-"
					value-format="YYYY-MM-DD" start-placeholder="开始时间" end-placeholder="结束时间" size="default" />
			</el-form-item>
			<el-form-item label="单位联系人">
				<el-input v-model="form.contactPerson" />
			</el-form-item>
			<el-form-item label="单位联系方式">
				<el-input v-model="form.contactPhone" />
			</el-form-item>
		</el-form>

		<div class="_btns">
			<el-button type="primary" @click="cancel('formVal')" class="cancel">取消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">保存</el-button>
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
	import useUserStore from '@/store/modules/user'
	import {
		getAllOrgByLoginName,
		saveBindingClient
	} from '@/api/cooperate'
	const props = defineProps({
		rightDrawer: {
			type: Boolean,
			default: false
		},
		parentMethod: {
			type: Function,
		},
		getList: {
			type: Function,
		},

	})
	const formVal = ref()
	const user = useUserStore()
	const {
		proxy
	} = getCurrentInstance();
	onMounted(() => {
		console.log(user.userDetail.userName, user.userDetail.phonenumber)
	})
	watch(() => props.rightDrawer, (newVal, oldVal) => {

		data.rightDrawer = newVal

	}, {
		deep: true
	})
	const data = reactive({
		timeRet:false,
		rightDrawer: false,
		org: {},
		rules: {
			loginName: [
        { required: true, message: "单位账号不能为空", trigger: "blur" },
      ],
      name: [
        { required: true, message: "单位名称不能为空", trigger: "blur" },
      ],
      time: [
        { required: true, message: "合同期限不能为空", trigger: "change" },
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
		if(name){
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


	}
	const emit = defineEmits(['childEvent']);
	const cancel = () => {
		proxy.parentMethod(false)
		form = {
			loginName: '',
			name: '',
			time: []
		}
	}
	const beforeClose = () => {
		proxy.parentMethod(false)
		cancel()
	}
	const submitForm = async (formEl) => {
		proxy.$refs[formEl].validate(valid=>{
//   await formEl.value.validate((valid, fields) => {
    if (valid) {
		let formData = {
					loginName: form.loginName,
					clientOrgId: data.org.orgId,
					startTimeCooperation: form.time[0],
					endTimeCooperation: form.time[1],
					contactPerson: form.contactPerson ? form.contactPerson : user.userDetail.userName,
					contactPhone: form.contactPhone ? form.contactPhone : user.userDetail.phonenumber
				}
				saveBindingClient(formData).then(res => {
					if (res.data) {
						proxy.getList()
						ElMessage.success('操作成功')
						cancel()
					}
				})

    } else {
      console.log('error submit!', fields)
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
			color: #333;
			background: #fff !important;
			border: 1px solid #C0C5CB !important;
		}
button{
	width: 80px;
	height: 38px;

}
	}
	.el-form-height{
		padding-right: 1.2vw;
	}
</style>