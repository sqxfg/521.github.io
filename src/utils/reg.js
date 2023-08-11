// 校验规则
//组织类型
export function validateOrgType(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择组织类型'));
	}
	return callback();
}
//组织负责人
export function validateOrgPeople(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择组织负责人'));
	}
	return callback();
}
		 
// //用户名
export function validateNickName(rule, value, callback) {
	let reg = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{7,}$/
	if (!reg.test(value)) {
		callback(new Error('用户名必须包含字母且大于6位数'));
	}
	if(value.length>50){
		callback(new Error('已超出用户名最大限度'));
	}
	return callback();
}
//姓名
export function validateUserName(rule, value, callback) {
	if (!value) {
		callback(new Error('请输入姓名'));
	}else if(value.length>50){
		callback(new Error('已超出姓名最大限度'));
		
	}
	return callback();
}
//分配角色
export function validateRole(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择分配的角色'));
	}
	return callback();
};
//数据权限
export function validateDataPower(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择数据权限'));
	}
	return callback();
};
//坐席工号
export function validateJobNumber(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择坐席工号'));
	}
	return callback();
};
//咨询师介绍
export function validateCounselorIntroduce(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择咨询师介绍'));
	}
	return callback();
};

//手机号
export function validateTelNum(rule, value, callback) {
	let reg = /^[1][3,4,5,6.7,8,9][0-9]{9}$/
	if (!reg.test(value)||value.length!=11) {
		callback(new Error('请输入规范的手机号'));
	}
	return callback();
};
//上级单位
export function validateSuperiorOrg(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择上级单位'));
	}
	return callback();
};
// 单位性质
export function validateNature(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择单位性质'));
	}
	return callback();
};
//教育阶段
export function validateStage(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择教育阶段'));
	}
	return callback();
};
// 教育学制
export function validateEducational(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择教育学制'));
	}
	return callback();
};
//单位名称
export function validateOrgName(rule, value, callback) {
	if (!value) {
		callback(new Error('请输入单位名称'));
	}
	if (value.length>50) {
		callback(new Error('已超出单位名称最大限度'));
	}
	return callback();
};
// 单位地址
export function validateAddress(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择单位地址'));
	}
	return callback();
};
// 合同期限
export function validateContracrDate(rule, value, callback) {
	if (!value) {
		callback(new Error('请选择合同期限'));
	}
	return callback();
};
