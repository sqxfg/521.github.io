<template>
	<el-drawer modal-class="custom-drawer-modal" v-model="isShow" direction="rtl" :modal="true" @closed="beforeClose"
		@open="openDrawer" class="el-drawer-pr" size="25%" :title="title">

		<div class="el-drawer-line"></div>
		11
		<!-- <el-form label-width="120px" class="el-form-height" :model="formVal" ref="formVal" :rules="rules">
			<el-form-item prop="visitorName" label="姓名 : ">
				<el-input v-model="formVal.visitorName" placeholder="请输入姓名" class="el-drawer-input-width"
					:readonly="isRead" />
			</el-form-item>
			<el-form-item prop="phonenumber" label="手机号 : " v-if="specification === '2'">
				<el-input :disabled="type == 1" v-model="formVal.phonenumber" placeholder="请输入手机号"
					class="el-drawer-input-width" type="number" :readonly="isRead" />
			</el-form-item>
			<el-form-item prop="identity" label="身份证号 : " v-if="specification === '3'">
				<el-input :disabled="type == 1" v-model="formVal.identity" placeholder="请输入身份证号"
					class="el-drawer-input-width" maxlength="50" :readonly="isRead" />
			</el-form-item>
			<el-form-item prop="nickName" label="人员账号 : " v-if="specification === '4' || specification === '5'">
				<div v-if="type==0">
					<el-input v-model="specificationVal" placeholder="请输入人员账号" style="width: 95px; "
						class="nickNameLeft" disabled />
	
					<el-input :disabled="type == 1" v-model="formVal.nickName" placeholder="请输入人员账号"
						style="width: 189px; " class="nickName" maxlength="20" :readonly="isRead" />
				</div>
				<el-input v-else :disabled="type == 1" v-model="formVal.nickName" placeholder="请输入人员账号"
					class="el-drawer-input-width" maxlength="20" :readonly="isRead" />
			</el-form-item>
			<el-form-item prop="sex" label="性别 : ">
				<el-select placeholder="请选择性别" v-model="formVal.sex" :disabled="isRead" class="el-drawer-input-width">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item, index) of sexList"
						:key="index" />
				</el-select>
			</el-form-item>
	
			<el-form-item prop="birthday" label="出生日期 : ">
				<el-date-picker v-model="formVal.birthday" :disabled="isRead" format="YYYY/MM/DD"
					value-format="YYYY-MM-DD" type="date" :disabled-date="disabledDate" placeholder="请选择出生日期"
					class="el-drawer-input-width" />
			</el-form-item>
			<el-form-item prop="nation" label="民族 : ">
				<el-select placeholder="请选择民族" v-model="formVal.nation" :disabled="isRead"
					class="el-drawer-input-width">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item, index) of nationList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="visType" label="人员类型 : ">
				<el-select placeholder="请选择人员类型" v-model="formVal.visType" :disabled="isRead"
					class="el-drawer-input-width">
					<el-option :label="item.typeName" :value="item.typeValue" v-for="(item, index) of typeNameList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="health" label="健康状态 : ">
				<el-select placeholder="请选择健康状态" v-model="formVal.health" :disabled="isRead"
					class="el-drawer-input-width">
					<el-option :label="item.dictLabel" :value="item.dictValue" v-for="(item, index) of healthList"
						:key="index" />
				</el-select>
			</el-form-item>
			<el-form-item prop="StrId" label="所属组织 : ">
				<el-cascader ref="cascader" :options="treeList" :props="{
	        value: 'strId',
	        label: 'strName',
	        checkStrictly: 'true',
	        disabled: 'isDisabled',
	      }" clearable :disabled="isRead || type == 1" placeholder="请选择所属组织" v-model="formVal.StrId"
					@change="changeStr" class="el-drawer-input-width"></el-cascader>
			</el-form-item>
			<el-form-item prop="joinTask" v-if="showJoin">
				<div class="_radios">
					<div class="_text _margin_0_auto">
						当前组织内有测评任务，新添加人员是否加入此次测评任务？
					</div>
					<el-radio-group v-model="formVal.joinTask" class="_margin_0_auto">
						<el-radio-button label="0">加入</el-radio-button>
						<el-radio-button label="1">不加入</el-radio-button>
					</el-radio-group>
	
				</div>
			</el-form-item>
		</el-form> -->
		<div slot="footer" class="el-drawer-btns" v-if="type != 2">
			<el-button @click="cancel('formVal')">取 消</el-button>
			<el-button type="primary" @click="submitForm('formVal')">确 定</el-button>
		</div>
	</el-drawer>
</template>

<script setup>
	const isShow = ref(false);
	const title = ref("");
	
	const props=defineProps({
		
		rightDrawer:{
			type:Boolean,
			default:false
		},
		type:{
			type:String,
		},
		row:{
			type:Object,
		},
	
	})
	
	
	function beforeClose() {
		
	}
	function openDrawer() {
		
		if(props.type=="0"){
			title.value="添加公告"
		}else if(props.type=="1"){
			title.value="编辑公告"
		}else{
			title.value="查看公告"
		}
	}
	watch(() => props.rightDrawer, (val) => {
		isShow.value=val
	})
</script>

<style>
</style>