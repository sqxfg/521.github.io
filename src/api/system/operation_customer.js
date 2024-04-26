import request from '@/utils/request'


// 查询客户列表
export function getCustomer(data) {
	return request({
		url: '/system/customer/list',
		method: 'get',
		params: data
	})
}
//禁用/启用客户
export function changeStatus(data) {
	return request({
		url: '/system/customer/changeStatus',
		method: 'put',
		data: data
	})
}



//编辑客户
export function editCustomer(data) {
	return request({
		url: '/system/customer',
		method: 'PUT',
		data: data
	})
}
// 添加
export function addCustomer(data) {
	return request({
		url: '/system/customer',
		method: 'POST',
		data: data
	})
}

// 重置密码
export function resetPwd(data) {
	return request({
		url: '/system/customer/resetPwd',
		method: 'put',
		data: data
	})
}

